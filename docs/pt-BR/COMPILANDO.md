[![EN](https://img.shields.io/badge/lang-EN-blue)](../BUILD.md) [![PT-BR](https://img.shields.io/badge/lang-PT--BR-green)](COMPILANDO.md)

# Compilando o Sistemas Lineares

Os apps formam um workspace Rust em `native/`. O Rust 1.99.0 fica fixado no `rust-toolchain.toml`, e o [rustup](https://rustup.rs) o instala na primeira compilação.

## Windows

Você precisa de:

- Windows 10 ou 11 de 64 bits;
- [Git](https://git-scm.com/download/win) e [rustup](https://rustup.rs);
- [Visual Studio Build Tools](https://visualstudio.microsoft.com/pt-br/visual-cpp-build-tools/) 2022 ou mais novo, com **Desenvolvimento para desktop com C++**. Ele traz o linker e o Windows SDK, que põe o ícone e a versão no `.exe`.

Para a validação completa, também o [Node.js 18](https://nodejs.org) ou mais novo e o Google Chrome. O compilador de C# já vem no Windows, no .NET Framework 4. Sem um deles, o `testar-tudo.cmd` pula aquela parte e avisa.

```bat
git clone https://github.com/opZywl/sistemas-lineares.git
cd sistemas-lineares
.\abrir.cmd
```

| Comando | O que faz |
|---|---|
| `.\abrir.cmd` | Confere o Rust, compila, testa, atualiza o `SistemasLineares.exe` da raiz e abre. Sem o Rust, abre o que estiver lá |
| `.\abrir.cmd html` | Gera o `SistemasLineares.html` e abre no Chrome |
| `.\abrir.cmd instalar` | Compila, testa e instala no menu Iniciar |
| `.\abrir.cmd desinstalar` | Remove a instalação |
| `.\testar-tudo.cmd` | Roda todos os testes e compara o Rust, o C# e o JavaScript |

Junte `--no-pause` a qualquer um deles para terminar sem esperar uma tecla.

## Linux

Você precisa de uma distribuição de 64 bits com X11 ou Wayland, do [rustup](https://rustup.rs), de um compilador C e do `pkg-config`. No Ubuntu e no Debian:

```bash
sudo apt install build-essential pkg-config
git clone https://github.com/opZywl/sistemas-lineares.git
cd sistemas-lineares
./abrir.sh
```

O `./abrir.sh` confere o que falta, compila, testa e abre o app. Ele aceita as mesmas opções: `html`, `instalar` e `desinstalar`.

No WSL, com o repositório em `/mnt/c`, ele compila em `~/.cache/sistemas-lineares/target`, porque compilar em uma pasta do Windows é bem mais lento. O app abre pelo WSLg.

## Na mão

Rode o `cargo` dentro de `native/`, para usar a versão fixada. Sem `-p`, ele pega os crates do Windows: `core`, `ui` e `app`.

```bash
cd native
cargo build --release --locked
cargo test --release
cargo fmt --all
cargo clippy --all-targets --locked -- -D warnings
```

O app é o `native\target\release\SistemasLineares.exe`. No Linux, diga os pacotes:

```bash
cargo build --release --locked -p sistemas-lineares-linux
cargo test --release -p sistemas-lineares-core -p sistemas-lineares-ui -p sistemas-lineares-linux
cargo clippy -p sistemas-lineares-core -p sistemas-lineares-ui -p sistemas-lineares-linux --all-targets --locked -- -D warnings
```

O app é o `native/target/release/sistemas-lineares`. A fonte e os ícones vão dentro dos dois, que não leem nenhum arquivo para funcionar.

## Versão do navegador

| Comando | O que faz |
|---|---|
| `node tools/build-portable.cjs` | Junta `portable/` e `assets/` no `SistemasLineares.html`, que fica no repositório |
| `node tests/InterfaceHtml.cjs` | Usa essa página no Chrome, sem abrir janela |
| `node tools/build-site.cjs` | Monta a versão online em `_site/`, com o que está em `site/` |
| `node tests/Site.cjs` | Monta a versão online e confere |

Nenhum deles instala pacotes. A versão anterior do app, em C#, compila com `legado\csharp\compilar.cmd`.

## Imagens das telas

Estes exemplos salvam uma imagem de cada estado do app, o que ajuda a comparar o antes e o depois de uma mudança:

```bash
cargo run --release -p sistemas-lineares --example capturas -- pasta
cargo run --release -p sistemas-lineares-linux --example capturas -- pasta
```

No Windows, `--gdi` desenha sem o Direct2D e `--alto-contraste` usa as cores do sistema.

## Releases

Os binários ficam fora do git. Uma tag como `v1.1.0` dispara o workflow [Release](../../.github/workflows/release.yml), que testa, compila e publica o `SistemasLineares-Windows.exe`, o `SistemasLineares-Linux`, o `SistemasLineares-Navegador.html` e o `SHA256SUMS.txt`. O passo a passo está no [CONTRIBUTING.md](CONTRIBUTING.md#publicando-uma-versão).

## Problemas comuns

- **`link.exe` não encontrado:** instale o Visual Studio Build Tools com **Desenvolvimento para desktop com C++**.
- **`rc.exe` não encontrado:** adicione o Windows SDK pelo instalador do Visual Studio.
- **`cc` não encontrado, no Linux:** instale o `build-essential`, ou o equivalente da sua distribuição.
- **Aviso sobre Node.js, Chrome ou .NET Framework no `testar-tudo.cmd`:** aquela parte foi pulada. Instale a ferramenta para rodar.
- **O `.exe` da raiz não muda:** feche o Sistemas Lineares antes de compilar de novo.
