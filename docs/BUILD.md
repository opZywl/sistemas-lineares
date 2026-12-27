[![EN](https://img.shields.io/badge/lang-EN-blue)](BUILD.md) [![PT-BR](https://img.shields.io/badge/lang-PT--BR-green)](pt-BR/COMPILANDO.md)

# Building Sistemas Lineares

The apps are a Rust workspace in `native/`. Rust 1.99.0 is pinned in `rust-toolchain.toml`, and [rustup](https://rustup.rs) installs it on the first build.

## Windows

You need:

- Windows 10 or 11, 64-bit;
- [Git](https://git-scm.com/download/win) and [rustup](https://rustup.rs);
- [Visual Studio Build Tools](https://visualstudio.microsoft.com/visual-cpp-build-tools/) 2022 or newer, with **Desktop development with C++**. It brings the linker and the Windows SDK, which puts the icon and the version in the `.exe`.

For the full validation, also [Node.js 18](https://nodejs.org) or newer and Google Chrome. The C# compiler comes with Windows, in .NET Framework 4. Without one of them, `testar-tudo.cmd` skips that part and says so.

```bat
git clone https://github.com/opZywl/sistemas-lineares.git
cd sistemas-lineares
.\abrir.cmd
```

| Command | What it does |
|---|---|
| `.\abrir.cmd` | Checks Rust, builds, tests, updates the `SistemasLineares.exe` of the root folder and opens it. Without Rust, opens the one that is there |
| `.\abrir.cmd html` | Builds `SistemasLineares.html` and opens it in Chrome |
| `.\abrir.cmd instalar` | Builds, tests and installs in the Start menu |
| `.\abrir.cmd desinstalar` | Removes the installation |
| `.\testar-tudo.cmd` | Runs every test and compares Rust, C# and JavaScript |

Add `--no-pause` to any of them to close at the end without waiting for a key.

## Linux

You need a 64-bit distribution with X11 or Wayland, [rustup](https://rustup.rs), a C compiler and `pkg-config`. On Ubuntu and Debian:

```bash
sudo apt install build-essential pkg-config
git clone https://github.com/opZywl/sistemas-lineares.git
cd sistemas-lineares
./abrir.sh
```

`./abrir.sh` checks what is missing, builds, tests and opens the app. It takes the same options: `html`, `instalar` and `desinstalar`.

On WSL, with the repository in `/mnt/c`, it builds in `~/.cache/sistemas-lineares/target`, because building in a Windows folder is much slower. The app opens through WSLg.

## By hand

Run `cargo` inside `native/`, so that it uses the pinned version. Without `-p`, it takes the Windows crates: `core`, `ui` and `app`.

```bash
cd native
cargo build --release --locked
cargo test --release
cargo fmt --all
cargo clippy --all-targets --locked -- -D warnings
```

The app is `native\target\release\SistemasLineares.exe`. On Linux, name the packages:

```bash
cargo build --release --locked -p sistemas-lineares-linux
cargo test --release -p sistemas-lineares-core -p sistemas-lineares-ui -p sistemas-lineares-linux
cargo clippy -p sistemas-lineares-core -p sistemas-lineares-ui -p sistemas-lineares-linux --all-targets --locked -- -D warnings
```

The app is `native/target/release/sistemas-lineares`. The font and the icons go inside both, which read no file to work.

## Browser version

| Command | What it does |
|---|---|
| `node tools/build-portable.cjs` | Puts `portable/` and `assets/` together in `SistemasLineares.html`, which is kept in the repository |
| `node tests/InterfaceHtml.cjs` | Uses that page in Chrome, without a window |
| `node tools/build-site.cjs` | Builds the online version in `_site/`, with what is in `site/` |
| `node tests/Site.cjs` | Builds the online version and checks it |

None of them installs packages. The previous version of the app, in C#, builds with `legado\csharp\compilar.cmd`.

## Pictures of the screens

These examples save a picture of every state of the app, which helps to compare before and after a change:

```bash
cargo run --release -p sistemas-lineares --example capturas -- folder
cargo run --release -p sistemas-lineares-linux --example capturas -- folder
```

On Windows, `--gdi` draws without Direct2D and `--alto-contraste` uses the system colors.

## Releases

The binaries stay out of git. A tag like `v1.1.0` starts the [Release](../.github/workflows/release.yml) workflow, which tests, builds and publishes `SistemasLineares-Windows.exe`, `SistemasLineares-Linux`, `SistemasLineares-Navegador.html` and `SHA256SUMS.txt`. The steps are in [CONTRIBUTING.md](../CONTRIBUTING.md#publishing-a-version).

## Common problems

- **`link.exe` not found:** install Visual Studio Build Tools with **Desktop development with C++**.
- **`rc.exe` not found:** add the Windows SDK in the Visual Studio installer.
- **`cc` not found, on Linux:** install `build-essential`, or what your distribution calls it.
- **A warning about Node.js, Chrome or .NET Framework in `testar-tudo.cmd`:** that part was skipped. Install the tool to run it.
- **The `.exe` in the root folder doesn't change:** close Sistemas Lineares before building again.
