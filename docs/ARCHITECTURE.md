[![EN](https://img.shields.io/badge/lang-EN-blue)](ARCHITECTURE.md) [![PT-BR](https://img.shields.io/badge/lang-PT--BR-green)](pt-BR/ARQUITETURA.md)

# Architecture of Sistemas Lineares

The same math is written three times, in Rust, JavaScript and C#, and gives the same answers byte by byte. The two native apps share one model of the screen, and the browser version is a faithful port of it.

| Part | Folder | Technology | Role |
|---|---|---|---|
| Core | `native/core` | Rust and `num-bigint` | Exact fractions, reading of the numbers, Gauss-Jordan, text of the answer and Modo pensar |
| Screen model | `native/ui` | Rust | State of the screen, layout, theme, graph, text wrapping and layout of Modo pensar |
| Windows app | `native/app` | Win32, Direct2D and DirectWrite | `SistemasLineares-Windows.exe` in the releases |
| Linux app | `native/linux` | eframe, egui and AccessKit | `SistemasLineares-Linux` in the releases |
| Browser version | `portable/` | JavaScript with BigInt, HTML and CSS | `SistemasLineares.html`, a single file that opens without internet |
| Online version | `site/` | GitHub Pages | The same page, with a manifest, icons and offline use |
| Legacy | `legado/csharp` | C# and WinForms | The previous version, now the reference for the answers |

The names in the code are in English. The texts of the interface, the tests and the commits are in Portuguese.

## Folders

```
native/              Rust workspace
  core/              core: lib.rs, power.rs (powers) and steps.rs (Modo pensar)
  ui/                screen model, layout, theme and graph
  app/               Windows app, with the icon, the manifest and the screen capture example
  linux/             Linux app
portable/            sources of the browser version
site/                what the online version adds
assets/              Space Grotesk, icons of the interface and icon of the app
tools/               build-portable.cjs, build-site.cjs, gerar-icones.cjs and gerar-potencias.py
tests/               tests of the browser version, the site and these documents
legado/csharp/       previous version, in C#
docs/                guides and images
.github/             workflows, issue templates and release scripts
SistemasLineares.html  browser version, generated
abrir.cmd, abrir.sh    check, build, test and open
testar-tudo.cmd        full validation
```

## Core

- **`Rational`** keeps a numerator and a denominator as `BigInt`, always reduced and with a positive denominator. The four operations are exact. `to_f64`, used only to draw, gives the same number in Rust and in JavaScript.
- **`Rational::parse`** reads what was typed: comma or point, the typographic minus sign (`−`), `a/b` fractions with decimals and exponents on both sides, and scientific notation. The limits are 100 characters, counted in UTF-16 as in C#, and exponents from −1000 to 1000.
- **`power`** comes in when the text has `^`, `**`, parentheses, a superscript exponent or a multiplication sign. The power comes before the sign (`-2²` is −4), and a power of a power needs parentheses. Every value that goes through a power has to stay below 10^300, in the numerator and in the denominator, which keeps the answer instant.
- **`solve`** takes the augmented matrix and applies Gauss-Jordan. The pivot is the first nonzero row of the column: since the math is exact, there is no need to pick the largest. A row 0 = c, with c other than zero, gives `None`; a pivot in every column gives `Unique`; the rest gives `Infinite`.
- **`format`** writes the answer: the value of each variable, or the general form with `t1` and `t2`.
- **`walkthrough`** builds Modo pensar for one of the three methods. Each step has a title, an explanation, the arithmetic, the matrix with the pivot and the changed rows marked, and the row operations, which the tests do again. When D = 0, Cramer's rule goes on by Gauss-Jordan.
- **Live answer:** `looks_incomplete` spots a number still being typed, such as `2^` or `1/`, and `within_live_budget` limits the automatic answer to 8,000 bits, adding up numerators and denominators. Above that, the app waits for `Enter`.

## Screen model

| Module | What it decides |
|---|---|
| `model` | The state and what each action does: editing, focus, pause in the typing, Enter, arrows, example, clear, size, links, copy and Modo pensar. It also holds every text of the interface |
| `layout` | Where each element goes, from the screen scale, the size of the window and the size of the system |
| `graph` | The graph: lines, planes, caption, animations and the order of painting |
| `theme` | Colors, fonts and sizes, also in high contrast |
| `thinking` | The layout of Modo pensar: texts, matrices and arithmetic |
| `text` | Line breaks and ellipses. Keeps together pairs like "(2, 1)" and equalities like "0 = 5/2" |
| `icons` | Reads the SVG icons of `assets/` |

The apps only draw what the model says:

- **Live:** each key calls `edit`. With every field valid, the answer comes up at once. If there was one already and the change left the system incomplete, it stays dimmed until 700 ms go by without typing or the field loses the focus.
- **Errors:** an invalid field only turns red when you leave it, on `Enter` or on the pause, never in the middle of the typing. When it becomes valid again, the error goes away at once.
- **Waiting:** while something is missing, the card shows the reason (empty, incomplete, invalid or too large) and a preview of the equations, with `?` in place of what is missing.
- **Hint:** next to the graph goes the error of the field, the value of a field with a power, or the caption of the drawing.
- **Screen reader:** only results are announced. While you type, the announcement waits for the pause.

### The graph

`graph` paints nothing: it returns a list of shapes (segments, polygons, discs, rings and texts) that each version translates to the screen.

- **From exact to drawn:** each complete equation is normalized with exact fractions and only then becomes floating point. Whether there is a point, a line, a plane or nothing in common comes from the exact answer.
- **The 3×3 box turns.** The angle is a pair, turn and tilt. Dragging changes both, and two clicks go back to the start. When the answer comes up, the box sways once, to show that it can turn.
- **The planes cut each other.** Each plane is clipped by the box and divided where it meets the others. The pieces are painted from the farthest to the nearest, so what is in front covers what is behind at any angle.
- **`Motion` animates the changes:** the line that appears or slides, the area that adjusts and the point that pops up. It also tells when it is over, so that the app stops painting.
- **Labels keep off the lines.** Coordinates and axis letters look for a free spot, and the side is decided by the final scene, so that it doesn't change halfway through an animation.

## Windows app

| Module | What it does |
|---|---|
| `window` | The window, the fields, the buttons, the scrolling, the tooltips and the accessibility |
| `gfx` and `plot` | The drawing with Direct2D and DirectWrite, with GDI as a fallback |
| `fonts` | Space Grotesk, embedded and loaded from memory |
| `settings` and `registry` | The preferences, in `HKCU\Software\Lucas Lima\Sistemas Lineares` |
| `install` | The command line, the installation and the removal |
| `clipboard` | The answer and the steps as text |

- **Everything inside the `.exe`:** the fonts and the icons of the interface go in with `include_bytes!`, and `build.rs` adds the icon, the manifest and the version. The app reads no file.
- **Fields from Windows itself:** they are EDIT controls, so the context menu, the shortcuts, the keyboards of other languages and the screen readers work as in any app.
- **Scale per monitor and high contrast** change with the app open, without a restart.
- **The graph is only repainted while it moves,** and stops by itself. Without Direct2D, the drawing falls back to GDI, which has no transparency: the halo of the point and the fill of the planes are left out.

| Argument | What it does | Exit code |
|---|---|---|
| none | Opens the app | 0 |
| `--instalar` | Installs for your user | 0 installed, 1 error |
| `--desinstalar` | Asks and removes | 0 removed, 1 error, 2 canceled |
| `--silencioso` | With one of the two above, asks nothing | the one of the command |

## Linux app

| Module | What it does |
|---|---|
| `app` | The window, with the same layout and the same model as on Windows |
| `paint` and `fonts` | The drawing with egui, with the same margins and text measures as on Windows |
| `contrast` and `animation` | High contrast and reduced motion, from the portal, from GNOME or by option |
| `install` and `cli` | The installation in the folders of the user and the command line |

AccessKit publishes the screen to Orca, with the same names and descriptions as on Windows. The graphics libraries of the system (OpenGL, X11 or Wayland) are loaded when the app opens, and the variable `SISTEMAS_LINEARES_ANIMACOES` forces the animations: 0 turns them off and 1 turns them on.

## Browser version

- **`solver.js`** is the port of the core with BigInt, powers and Modo pensar included.
- **`graph.js`** is the port of the graph, operation by operation. It doesn't depend on the page, so it runs in the tests too.
- **`app.js`**, **`styles.css`** and **`shell.html`** are the interface. `app.js` follows `model.rs`.
- **`build-portable.cjs`** puts everything in `SistemasLineares.html`, with the font and the icons inside. The generated file is kept in git, and Lint checks that it is up to date.
- **`build-site.cjs`** starts from that same file and adds what is in `site/`: address, sharing image, manifest and `sw.js`, which keeps the page for use without internet.

## Icon

`tools/gerar-icones.cjs` draws the icon in each size, with the measures fitted to the pixels, instead of stretching one image. From it come `app.ico`, the PNGs for Linux, the ones for the site and `icone.svg`. To change the icon, edit that file and run `node tools/gerar-icones.cjs`.

## Tests

| Where | What it checks |
|---|---|
| `native/core/tests` | 76,674 systems through ways the app doesn't use: ranks by minors, determinants and substitution. The three methods of Modo pensar on 57,991 systems, with each row operation done again. The reading of the numbers, the limits and the powers, with answers calculated apart in Python |
| `native/ui/tests` | The model in every state, the texts equal to the ones in the browser, the layout in several scales and 2,128 scenes of the graph, also turned, with nothing outside the area |
| `native/app/tests` | The real window: typing, keyboard, drawing in Direct2D and GDI, high contrast, scale, icon, installation and preferences |
| `native/linux/tests` | The app through its accessibility tree, the command line and the installation |
| `tests/PortableTests.cjs` | JavaScript against Rust: answers, steps, readings and drawings |
| `tests/InterfaceHtml.cjs` | The page in Chrome, used like a person would, also as on a phone |
| `tests/Site.cjs` | The online version: the whole page, the icons, the manifest and the offline use |
| `tests/Documentos.cjs` | The links and the two languages of these documents |

`testar-tudo.cmd` compares them like this:

1. The Rust tests save the answers of the 76,674 systems, the text of 1,827 explanations, the reading of 200,000 numbers and the 2,128 scenes of the graph.
2. C# solves the same systems, and the two files are compared byte by byte.
3. JavaScript reads the four files and has to get to the same result, line by line.
4. Chrome opens the page and goes through the interface.

C# has no powers, so they are compared only between Rust and JavaScript.

## On GitHub

| Workflow | When it runs | What it does |
|---|---|---|
| Build | Push and pull request on `main` | Runs `testar-tudo.cmd` on Windows and the tests on Linux, and keeps the built files for 7 days |
| Lint | Push and pull request on `main` | Checks the format, Clippy on both systems, the generated page and these documents |
| CodeQL | Push, pull request and every week | Looks for flaws in Rust, JavaScript, C# and the workflows themselves |
| Pages | Push on `main` that changes the page | Builds, checks and publishes the online version |
| Release | Tag `vX.Y.Z` | Checks the version and the changelog, tests, builds and publishes the three files with `SHA256SUMS.txt` |

## Decisions

- **Fractions instead of floating point.** With coefficients such as `1e-50`, floating point takes small values for zero and picks the wrong case. With fractions, it is always the right one.
- **Win32 and Direct2D instead of an embedded browser.** An `.exe` of about 1 MB, with nothing to install, native fields and a sharp drawing in any scale.
- **One model for the two apps.** Windows and Linux can't drift apart, and the browser has a single reference to follow.
- **The graph is calculated once and painted three times.** The geometry lives in one place, with the same operations in Rust and in JavaScript, and the tests compare the lists of shapes byte by byte.
- **The limit of 300 digits for powers.** Numbers like 101/137 raised to high exponents give huge fractions, slow to reduce. With the limit, the worst case still answers at once.
- **C# stays in the repository.** It was the app before Rust, and today it points out any difference in the answers.
- **The generated page stays in git.** If you can't run the `.exe`, open the HTML straight from the repository.
