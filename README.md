<div align="center">
<img src="docs/assets/sistemas-lineares-banner.svg" alt="Sistemas Lineares: three equations become three colored planes that turn and cross at the solution, x = 1, y = 2, z = 3" width="100%">
<h3>Solve 2×2 and 3×3 linear systems with exact fractions, and see why the answer is right.</h3>
<p>Each equation becomes a line or a plane that you can turn, and every step of the calculation is explained. Native on Windows and Linux, and the same in your browser.</p>

<a href="https://github.com/opZywl/sistemas-lineares/actions/workflows/build.yml?query=branch%3Amain"><img src="https://img.shields.io/github/actions/workflow/status/opZywl/sistemas-lineares/build.yml?branch=main&label=build&color=CEA9F3&style=flat-square&labelColor=111010" alt="Build"></a>
<a href="https://github.com/opZywl/sistemas-lineares/actions/workflows/codeql.yml?query=branch%3Amain"><img src="https://img.shields.io/github/actions/workflow/status/opZywl/sistemas-lineares/codeql.yml?branch=main&label=security&color=CEA9F3&style=flat-square&labelColor=111010" alt="Security"></a>
<a href="https://opzywl.github.io/sistemas-lineares/"><img src="https://img.shields.io/badge/try%20it-online-CEA9F3?style=flat-square&labelColor=111010" alt="Try it online"></a>
<a href="https://github.com/opZywl/sistemas-lineares/releases/latest"><img src="https://img.shields.io/github/v/release/opZywl/sistemas-lineares?label=download&color=CEA9F3&style=flat-square&labelColor=111010" alt="Latest release"></a>
<img src="https://img.shields.io/badge/Rust-1.99-CEA9F3?style=flat-square&labelColor=111010" alt="Rust 1.99">
<a href="LICENSE"><img src="https://img.shields.io/badge/license-GPL--3.0-CEA9F3?style=flat-square&labelColor=111010" alt="GPL-3.0 license"></a>

Open it: <a href="https://opzywl.github.io/sistemas-lineares/">opzywl.github.io/sistemas-lineares</a><br>
Download it: <a href="https://github.com/opZywl/sistemas-lineares/releases/latest">Windows and Linux</a><br>
Leia em <a href="README.pt-BR.md">português</a><br>
</div>

## Demo
<p align="center">
<img src="docs/assets/demo.webp" alt="A solved 3×3 system. The graph leaves the window and turns with the equations written on the planes, Modo pensar shows the steps by Gauss-Jordan and Cramer, a 2×2 system with fractions is typed, and the 3×3 is typed again until the answer comes up" width="100%">
</p>

<p align="center"><sub>Recorded from the Windows app. The graph leaving the window is an effect of the recording: in the app, it turns in place.</sub></p>

## The idea
Solving a system by hand takes a page of arithmetic, and one wrong sign spoils all of it. A calculator gives you the numbers, but not what they mean. Here the answer comes up by itself when you fill in the last field, as an exact fraction, with the graph next to the equations and the whole calculation one click away.

| The equations | On the graph | The answer |
|---|---|---|
| Agree at one point | Lines or planes that cross at a marked point | One value for each variable, like `8/5` |
| Agree along a whole line or plane | Planes that share a line, or lie on top of each other | The general form, with `t1` and `t2` free |
| Never agree | Parallel lines, or planes with no point in common | **Sem solução** (no solution), and the steps show the row that can't be true |

The interface is in Brazilian Portuguese.

## From the numbers to the answer
<table>
<tr>
<td width="50%"><img src="docs/assets/01-digitar.webp" alt="Two complete equations and a third one being typed: the graph shows two planes, and the card on the right says that two fields are missing"></td>
<td width="50%"><img src="docs/assets/02-resposta.webp" alt="A 2×2 system typed with 2^3, 1,5, 3/4 and 1e-2: two lines cross on the graph, and the answer is x = 2003/1825 and y = 1484/1825"></td>
</tr>
<tr>
<td valign="top"><b>1. Type it.</b> Each equation is drawn as soon as its row is complete, in the color of its number. The card on the right shows what you have so far and how many fields are missing.</td>
<td valign="top"><b>2. Get the exact answer.</b> Fractions, decimals, powers and scientific notation go in, and nothing is rounded. A field with a power tells you its value: <code>2^3</code> is 8.</td>
</tr>
<tr>
<td><img src="docs/assets/03-girar.webp" alt="Close view of the graph being dragged: under the three equations, three colored planes cross at a point inside a box"></td>
<td><img src="docs/assets/04-modo-pensar.webp" alt="Modo pensar with the three methods at the top, the system, the answer and the first steps of Gauss-Jordan with their matrices"></td>
</tr>
<tr>
<td valign="top"><b>3. Turn the graph.</b> Drag it with the mouse or a finger to see the planes from any side. What is in front covers what is behind. Two clicks bring it back.</td>
<td valign="top"><b>4. See every step.</b> <b>Modo pensar</b> (thinking mode) explains the calculation by Gauss-Jordan, Cramer's rule or Gaussian elimination, and checks the answer on your equations.</td>
</tr>
<tr>
<td><img src="docs/assets/05-infinitas.webp" alt="A 3×3 system with infinitely many solutions: the three planes share a line, and the card shows the general form with the parameter t1"></td>
<td><img src="docs/assets/06-versoes.webp" alt="The Linux window and, in front of it, the browser version, both with the same system solved"></td>
</tr>
<tr>
<td valign="top"><b>5. When it isn't one point.</b> With infinitely many solutions, you get the general form and the line or plane where they are. With none, the app says why.</td>
<td valign="top"><b>6. Use it anywhere.</b> Windows, Linux and the browser have the same screen, the same texts and the same answers, byte for byte.</td>
</tr>
</table>

<p align="center">
<img src="docs/assets/celular.webp" alt="The browser version on a phone: the equations, the graph turned, the answer and Modo pensar" width="100%">
</p>

## Getting started
The quickest way is to [open it in the browser](https://opzywl.github.io/sistemas-lineares/), on a computer or a phone. After the first visit it works without internet, and the browser can install it as an app. To open it with a 3×3 already solved, add [`#exemplo`](https://opzywl.github.io/sistemas-lineares/#exemplo) to the address.

To have it on your computer, download one file from the [latest release](https://github.com/opZywl/sistemas-lineares/releases/latest):

| System | File | To open it |
|---|---|---|
| Windows 10 and 11, 64-bit | `SistemasLineares-Windows.exe` | Double-click it |
| Linux, 64-bit, with X11 or Wayland | `SistemasLineares-Linux` | `chmod +x SistemasLineares-Linux`, then `./SistemasLineares-Linux` |
| Any other, also offline | `SistemasLineares-Navegador.html` | Double-click it. It opens in your browser |

There is nothing to install and nothing else to download. The `.exe` isn't signed, so Windows may warn you the first time: choose **More info** and then **Run anyway**. The [installation guide](docs/INSTALL.md) shows how to check the file, put the app in the Start menu and remove it.

### From the source
On Windows you need [Git](https://git-scm.com/download/win), [rustup](https://rustup.rs) and [Visual Studio Build Tools](https://visualstudio.microsoft.com/visual-cpp-build-tools/) with **Desktop development with C++**.

```bat
git clone https://github.com/opZywl/sistemas-lineares.git
cd sistemas-lineares
.\abrir.cmd
```

`abrir.cmd` checks your setup, builds the app, runs the tests, waits until the window is up and tells you if anything is missing. The first run takes a few minutes. On Linux, `./abrir.sh` does the same and takes the same options.

| Command | What it does |
|---|---|
| `.\abrir.cmd` | Builds, tests and opens the app |
| `.\abrir.cmd html` | Builds the browser version and opens it in Chrome |
| `.\abrir.cmd instalar` | Builds, tests and puts the app in the Start menu |
| `.\abrir.cmd desinstalar` | Removes it |

### What you can type
| Format | Examples |
|---|---|
| Whole numbers and decimals, with a comma or a point | `-2`, `1,5`, `1.5` |
| Fractions | `3/4`, `2,5/0,5` |
| Powers | `2^3`, `10^-2`, `(1/2)^3`, `10²` |
| Scientific notation | `1e-6` |

| Keys | What they do |
|---|---|
| `Enter` | Goes to the next empty field. With all of them filled in, solves |
| `↑` and `↓` | Change equation, in the same column |
| `Tab` and `Shift+Tab` | Go through the fields and buttons |
| `Esc` | Leaves Modo pensar |

## How it works
```mermaid
flowchart LR
  T[What you type] --> N[Exact fractions<br>integers of any size]
  N --> S[Gauss-Jordan<br>at each key]
  S --> M[One model of the screen<br>answer, steps and graph]
  M --> W[Windows<br>Win32 and Direct2D]
  M --> L[Linux<br>egui and OpenGL]
  M -. ported to JavaScript .-> B[Browser<br>HTML and SVG]
```

### No rounding
- **Every number is a fraction.** It is a pair of integers of any size, always reduced, so a tiny coefficient is never taken for zero.
- **The case is decided by the exact math.** One solution, infinitely many or none never depends on the drawing. The graph turns fractions into decimals only to paint.
- **Typing never freezes.** The answer comes at each key. With numbers of thousands of digits, the app waits for `Enter`.

### Three ways to the same answer
- **Gauss-Jordan** turns the left side into the identity matrix. Each step has the row operation, the arithmetic and the matrix, with the pivot marked.
- **Cramer's rule** works with determinants, using the rule of Sarrus on the 3×3. When D = 0 it can't tell infinitely many solutions from none, so the app says that and goes on by elimination.
- **Gaussian elimination**, called **Escalonamento** in the app, clears what is below each pivot and solves from the bottom up.

### A graph that turns
- **The planes really cross.** They are cut where they meet and painted from back to front, so you can tell which one is in front.
- **It follows the numbers.** Change a value and the line slides or the plane tilts, along with the point.
- **It can stay still.** If you turned animations off in your system, the graph changes without moving.

### Checked against itself
The math is written three times: in Rust for the apps, in JavaScript for the browser and in C#, from the previous version of the app. On every change, the tests compare them byte by byte.

| What is compared | How many | Between |
|---|---|---|
| Systems and their answers | 76,674 | Rust, JavaScript and C# |
| Explanations of Modo pensar | 1,827 | Rust and JavaScript |
| Numbers, right and wrong | 200,000 | Rust and JavaScript |
| Drawings of the graph | 2,128 | Rust and JavaScript |

The answers also go through methods the app doesn't use to solve: ranks, determinants and the values put back in the equations.

### At home in each system
- **A single file.** The font and the icons are inside. The Windows app has about 1 MB, the Linux one 11 MB and the browser one 200 KB.
- **Screen readers.** Narrator and NVDA on Windows, Orca on Linux. Each field says its equation and variable, and the answer is read out.
- **Your settings count.** High contrast, screen scale and reduced motion follow the system.
- **It opens as you left it:** same window, same size of system and same method.

### What leaves your computer
Nothing. There is no account, no ad and no tracking, and the apps don't connect to the internet: the link on the author's name just opens your browser. They save the position and size of the window, 2×2 or 3×3, and the last method you chose, never the numbers. The online version is a page on GitHub Pages: what you type stays in it, and only the method is saved.

## Development
| Command | What it does |
|---|---|
| `.\testar-tudo.cmd` | Every test at once, on Windows: Rust, C#, JavaScript and the page in Chrome |
| `cargo test --release`, in `native` | Rust tests: math, screen model and the real window |
| `cargo clippy --all-targets --locked -- -D warnings`, in `native` | Lint |
| `node tools/build-portable.cjs` | Puts `portable/` and `assets/` together in `SistemasLineares.html` |
| `node tests/InterfaceHtml.cjs` | Uses the page in Chrome like a person would, without a window |
| `node tests/Site.cjs` | Builds the online version in `_site/` and checks it |
| `node tests/Documentos.cjs` | Checks the links of these documents, in both languages |

On each pull request and on each push to `main`, [Build](.github/workflows/build.yml) runs the tests on Windows and Linux, [Lint](.github/workflows/lint.yml) checks the style, the generated page and these documents, and [CodeQL](.github/workflows/codeql.yml) looks for flaws. [Pages](.github/workflows/pages.yml) puts the browser version online, and a tag like `v1.1.0` publishes a [release](.github/workflows/release.yml).

```
abrir.cmd, abrir.sh  check, build, test and open the app
native/core/         exact fractions, solver and Modo pensar
native/ui/           screen model, layout and graph, shared by the apps
native/app/          Windows app
native/linux/        Linux app
portable/            browser version
site/                what the online version adds to it
legado/csharp/       previous version, kept to compare the answers
tests/ and tools/    browser tests and what builds the page
docs/                guides and images
```

- [Building it](docs/BUILD.md): requirements, commands and common problems.
- [Architecture](docs/ARCHITECTURE.md): each part, the tests and the decisions behind them.
- [Presenting it](docs/pt-BR/APRESENTACAO.md), in Portuguese: a script with ready examples for class.
- [Changelog](CHANGELOG.md), in Portuguese.

## Troubleshooting
- **Windows says it protected your PC:** the `.exe` isn't signed. Choose **More info** and **Run anyway**, or [check the file first](docs/INSTALL.md#checking-the-sha-256).
- **On Linux nothing happens:** make the file executable with `chmod +x SistemasLineares-Linux`.
- **A field turned red:** the hint next to the graph says what is wrong with it. An empty field isn't zero: type `0` for a variable that isn't in the equation.
- **`link.exe` not found:** install Visual Studio Build Tools with **Desktop development with C++**.
- **`abrir.cmd` can't update the app:** close the Sistemas Lineares window and run it again.

## Contributing
Bugs, ideas and pull requests are welcome. See [how to contribute](CONTRIBUTING.md), the [code of conduct](CODE_OF_CONDUCT.md) and the [security policy](SECURITY.md). To talk, join the [Discord](https://discord.com/invite/3XRFGeqEYD).

## License
The code and the art are open source, under the [GNU General Public License v3.0](LICENSE). You can use, change and share them, also for business. If you share a version with your changes, it has to keep this license and come with its source code. This is a summary, and the license is what counts.

The letters are from Space Grotesk, under the [SIL Open Font License 1.1](assets/SpaceGrotesk-LICENSE.txt).

<p align="center">
<img src="docs/assets/sistemas-lineares-icon.svg" alt="A matrix with six entries between brackets" width="96"><br>
<sub>Created by <a href="https://lucas-lima.xyz">Lucas Lima (Zywl)</a> · RA 185964 · <a href="https://github.com/opZywl">@opZywl</a></sub>
</p>
