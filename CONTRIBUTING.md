[![EN](https://img.shields.io/badge/lang-EN-blue)](CONTRIBUTING.md) [![PT-BR](https://img.shields.io/badge/lang-PT--BR-green)](docs/pt-BR/CONTRIBUTING.md)

# Contributing

Thanks for your interest in Sistemas Lineares! Bugs, ideas and pull requests are welcome.

## Before you start

- **Found a wrong answer, a problem or something confusing?** Open an [issue](https://github.com/opZywl/sistemas-lineares/issues/new/choose) using one of the templates. For a wrong answer, send the numbers as you typed them.
- **Found a security flaw?** Do not open a public issue. See the [security policy](SECURITY.md).
- **Planning a big change?** Talk about it in an issue first.
- Issues and pull requests can be written in English or Portuguese.
- By taking part, you agree to the [code of conduct](CODE_OF_CONDUCT.md).
- Contributions are published under the project's [GPL-3.0 license](LICENSE).

## Setting up the environment

On Windows, run `.\abrir.cmd`. On Linux, run `./abrir.sh`. Each one checks what is missing, builds, tests and opens the app. The requirements and the commands are in [BUILD.md](docs/BUILD.md), and what each folder does is in [ARCHITECTURE.md](docs/ARCHITECTURE.md).

To change only the browser version, you need [Node.js 18](https://nodejs.org) or newer and Google Chrome. Nothing else is installed.

## Good places to start

- **A clearer explanation in Modo pensar.** The texts of each step are in [`steps.rs`](native/core/src/steps.rs) and [`solver.js`](portable/solver.js).
- **A better error message.** They are in [`lib.rs`](native/core/src/lib.rs) and [`solver.js`](portable/solver.js).
- **The graph in a case that looks strange.** The geometry is in [`graph.rs`](native/ui/src/graph.rs) and [`graph.js`](portable/graph.js). Send the numbers in the issue, and the case goes into the tests.
- **Accessibility.** Keyboard, screen reader, contrast, scale and reduced motion, in any of the three versions.

## Making a change

1. Create a branch from `main`.
2. Make the change. The three versions go together, so look at what else has to follow:

   | You changed | Also |
   |---|---|
   | The math, the reading of the numbers or the text of the answer | Change it in `native/core`, in `portable/solver.js` and in `legado/csharp/src/Solver.cs`. The tests compare the three byte by byte |
   | Powers and parentheses | Only Rust and JavaScript have them. New cases go in `tools/gerar-potencias.py`, which calculates the answers with Python and writes `tests/potencias.txt` |
   | The behavior or a text of the screen | Change `native/ui/src/model.rs` and `portable/app.js` |
   | The graph | Change `native/ui/src/graph.rs` and `portable/graph.js`, with the same operations in the same order |
   | Something in `portable/` or `assets/` | Run `node tools/build-portable.cjs` and commit the `SistemasLineares.html` it writes |
   | A document | Change it in both languages and run `node tests/Documentos.cjs` |

3. Run `.\testar-tudo.cmd`, which has to end with **OK**. On Linux, run the [commands of the packages](docs/BUILD.md#by-hand).
4. In `native/`, run `cargo fmt --all` and `cargo clippy --all-targets --locked -- -D warnings`.
5. Write the change down in the **[Não lançado]** section of [CHANGELOG.md](CHANGELOG.md), in Portuguese.
6. If a screen changed, attach images of before and after. The [`capturas` examples](docs/BUILD.md#pictures-of-the-screens) save every state.
7. Open the pull request and fill in the template. The **Build**, **Lint** and **CodeQL** checks must pass before the merge.

### Commits

In Portuguese, in the format `type: (scope) description`, short and with no period at the end:

```
feat: (app) lembra a dimensão 2×2 ou 3×3 entre aberturas
fix: (core) rejeita expoente fora de -1000 a 1000 com a mensagem certa
docs: (readme) explica como conferir o SHA-256
```

The types are `feat`, `fix`, `docs`, `style`, `refactor`, `perf`, `test`, `build`, `ci` and `chore`. The most common scopes are `core`, `ui`, `app`, `linux`, `html`, `legado`, `docs`, `ci` and `repo`. Stage files by path, never with `git add -A`, and leave out the `Co-Authored-By` lines that automatic tools add.

## Project rules

- **The answer is exact.** No floating point decides anything: it is only for drawing.
- **Nothing typed leaves the computer.** No analytics, ads, accounts or requests.
- **The app never shows an empty window.** Where something can fail while it runs, treat the error instead of using `unwrap` or `expect`.
- Interface in Brazilian Portuguese. The README and these documents in English and Portuguese.
- No code comments. Clear names and small functions explain it.
- A new dependency needs a good reason: discuss it in an issue first.
- Built files stay out of the repository, except for `SistemasLineares.html`.

## Publishing a version

1. Change the version in `native/Cargo.toml`, in `native/app/app.rc` (four places) and in `native/app/app.manifest`.
2. In the changelog, turn **[Não lançado]** into `[X.Y.Z] - YYYY-MM-DD`, open a new empty section above it and update the links at the end of the file. The **Destaques** section becomes the text of the release.
3. Commit, then create and push the tag: `git tag vX.Y.Z` and `git push origin vX.Y.Z`.
4. The [Release](.github/workflows/release.yml) workflow checks that the versions match, tests, builds on Windows and Linux and publishes the three files with `SHA256SUMS.txt`.
