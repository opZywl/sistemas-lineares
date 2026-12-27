[![EN](https://img.shields.io/badge/lang-EN-blue)](INSTALL.md) [![PT-BR](https://img.shields.io/badge/lang-PT--BR-green)](pt-BR/INSTALANDO.md)

# Installing Sistemas Lineares

There are three versions, with the same screen and the same answers. Pick the one that suits you:

| You want to | Use |
|---|---|
| Try it now, on a computer or a phone | The [online version](https://opzywl.github.io/sistemas-lineares/) |
| Have it on Windows 10 or 11, 64-bit | `SistemasLineares-Windows.exe` |
| Have it on 64-bit Linux, with X11 or Wayland | `SistemasLineares-Linux` |
| Keep a copy that opens in any browser, on any system | `SistemasLineares-Navegador.html` |

The files are in the [latest release](https://github.com/opZywl/sistemas-lineares/releases/latest). None of them needs .NET, an account or the internet.

## Online

Open [opzywl.github.io/sistemas-lineares](https://opzywl.github.io/sistemas-lineares/). After the first visit, it works without internet.

- **Install it as an app:** in Chrome and Edge, use the install icon in the address bar. On a phone, use **Add to Home Screen** in the browser menu.
- **Open it solved:** [`#exemplo`](https://opzywl.github.io/sistemas-lineares/#exemplo) at the end of the address fills in a 3×3.

## Windows

1. Download `SistemasLineares-Windows.exe` from the [latest release](https://github.com/opZywl/sistemas-lineares/releases/latest).
2. Double-click it. It is portable and runs from any folder.
3. To have it in the Start menu, install it as shown below. This step is optional.

### The SmartScreen warning

The `.exe` has no digital signature. The browser may say that the file isn't commonly downloaded, and Windows may show **Windows protected your PC** the first time. Choose **More info** and then **Run anyway**. If you prefer, [check the SHA-256](#checking-the-sha-256) first.

### Installing and removing

The installation is for your user only and doesn't ask for an administrator. It copies the app to `%LOCALAPPDATA%\Programs\Sistemas Lineares`, puts it in the Start menu and lists it in **Settings > Apps > Installed apps**.

```powershell
.\SistemasLineares-Windows.exe --instalar
```

To update, download the new version and run the same command. To remove it, use **Installed apps**, or run it with `--desinstalar`. That erases the folder, the shortcut and the saved preferences.

With the repository cloned, `.\abrir.cmd instalar` and `.\abrir.cmd desinstalar` do the same.

## Linux

Download `SistemasLineares-Linux` from the [latest release](https://github.com/opZywl/sistemas-lineares/releases/latest). In the folder of the download:

```bash
chmod +x SistemasLineares-Linux
./SistemasLineares-Linux
```

To have it in the applications menu, run `./SistemasLineares-Linux --instalar`. It doesn't ask for `sudo`: it copies the app to `~/.local/bin/sistemas-lineares` and creates the shortcut and the icons in your own folders. After that, the command is `sistemas-lineares`, and `sistemas-lineares --desinstalar` removes everything, including the preferences.

| Option | What it does |
|---|---|
| `--instalar` and `--desinstalar` | Install and remove, for your user |
| `--silencioso` | With one of the two above, asks nothing |
| `--alto-contraste` | Opens with the high contrast colors |
| `--versao` and `--ajuda` | Show the version and the options |

The app also follows the high contrast and the reduced motion of the desktop when it informs them, like GNOME does.

## Using it

1. Choose **2 × 2** or **3 × 3**. Each size keeps its own system, so changing from one to the other mixes nothing.
2. Fill in the coefficient of each variable and the number after the equals sign. Use `0` for a variable that isn't in the equation.
3. The answer comes up when the last field is filled in. Until then, the card shows how many are missing.
4. **Copiar** copies the whole answer. **Modo pensar** shows how it was calculated, and **Copiar passos** copies the explanation.

**Usar exemplo** fills in a system, and **Limpar** clears both sizes. On the 3×3, drag the graph to turn it, and use two clicks to go back.

### Keyboard

| Keys | What they do |
|---|---|
| `Enter` | Goes to the next empty field. With all of them filled in, solves |
| `↑` and `↓` | Change equation, in the same column |
| `Tab` and `Shift+Tab` | Go through the fields and buttons |
| `Esc` | Leaves Modo pensar |

At the bottom, **Gauss-Jordan**, **Cramer** and **Escalonamento** open Modo pensar in that method.

### What a field accepts

- **Whole numbers, decimals and fractions:** `-2`, `1,5` or `1.5`, `3/4` and even `2,5/0,5`.
- **Powers:** `2^3`, `2**3`, `10^-2`, `(1/2)^3` and `10²`. The power comes before the sign, as in math: `-2²` is −4 and `(-2)²` is 4. A power of a power needs parentheses, as in `(2^3)^2`.
- **Scientific notation:** `1e-6`. For 1.5 × 10³, type `1,5e3` or `1500`.
- **Limits:** 100 characters per field, exponents from −1000 to 1000, and 300 digits for a value with a power.

Thousands separators and expressions such as `√2` are not accepted. When something is wrong with a field, it turns red and the hint next to the graph says why.

## Checking the SHA-256

Each release has a `SHA256SUMS.txt` with the SHA-256 of the three files, and the same table in its notes. On Windows, in PowerShell:

```powershell
Get-FileHash .\SistemasLineares-Windows.exe -Algorithm SHA256
```

The value has to be the same as in the release, in upper or lower case. In the Command Prompt, use `certutil -hashfile SistemasLineares-Windows.exe SHA256`.

On Linux, with `SHA256SUMS.txt` in the same folder:

```bash
sha256sum -c --ignore-missing SHA256SUMS.txt
```

## What is saved

| Version | Where |
|---|---|
| Windows | `HKCU\Software\Lucas Lima\Sistemas Lineares`, in the registry |
| Linux | `~/.config/sistemas-lineares/preferencias.ron` |
| Browser | `localStorage`, only the last method of Modo pensar |

The two apps save the position and size of the window, 2×2 or 3×3, and the last method. The numbers you type are never saved, and nothing is sent over the internet.
