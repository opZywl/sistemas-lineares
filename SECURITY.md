[![EN](https://img.shields.io/badge/lang-EN-blue)](SECURITY.md) [![PT-BR](https://img.shields.io/badge/lang-PT--BR-green)](docs/pt-BR/SECURITY.md)

# Security policy

## Supported versions

Security fixes go to the [latest release](https://github.com/opZywl/sistemas-lineares/releases/latest) and to the [online version](https://opzywl.github.io/sistemas-lineares/). Older versions are not updated.

## Reporting a vulnerability

Do not open a public issue. Use one of these private channels:

- the **Report a vulnerability** button in the repository's [Security](https://github.com/opZywl/sistemas-lineares/security/advisories/new) tab;
- or the email contato@lucas-lima.dev.

Include the version, the system, what happens, how to reproduce it and what the impact is. One person maintains the project, so there is no set deadline for the answer.

## What is in scope

| Part | How it works | What would be a flaw |
|---|---|---|
| What you type | Read as a number, up to 100 characters, with limits for exponents and powers | A value that runs something, or that freezes or closes the app |
| Windows and Linux apps | Don't connect to the internet and don't open files. They write only their own preferences, and the link on the author's name opens your browser | Reading, sending or writing anything else, or asking for an administrator |
| Installing and removing | For one user, in `%LOCALAPPDATA%\Programs\Sistemas Lineares` or in `~/.local`. Removing erases only what the installation created | Erasing or replacing a file that isn't from the app |
| Browser version | One page that calls no other address. What you type becomes text, never HTML | A link that runs something in the page, or a request to another site |
| Releases | Built by GitHub from the tag, with the SHA-256 of each file | A file that doesn't match the code of its tag |

## What happens to your data

- **The numbers you type** stay on the screen. They are never saved or sent.
- **The preferences** are the position and size of the window, 2×2 or 3×3, and the last method. [Where they are](docs/INSTALL.md#what-is-saved).
- **The online version** is hosted on GitHub Pages, so GitHub gets the usual data of a visit, such as the IP address. The project adds no analytics, ads or cookies.

## Before you open the `.exe`

It has no digital signature, so Windows may warn you. Download it only from the [releases of this repository](https://github.com/opZywl/sistemas-lineares/releases) and [check the SHA-256](docs/INSTALL.md#checking-the-sha-256) if you have doubts. You can also use the online version, or build the app from the source.

## How the project checks itself

On each push to `main` and on each pull request, GitHub runs the tests and CodeQL, which runs again every week over the Rust, JavaScript and C# code and the workflows. Dependabot opens the updates every month.

## Out of scope

- Flaws in Windows, Linux, the browsers or GitHub. Report them to each one.
- Copies of the app downloaded from somewhere else.
- Someone who already controls your computer changing the app or its preferences.
- A wrong answer or a drawing that looks strange. That is a bug: open an [issue](https://github.com/opZywl/sistemas-lineares/issues/new/choose).
