[![EN](https://img.shields.io/badge/lang-EN-blue)](../../SECURITY.md) [![PT-BR](https://img.shields.io/badge/lang-PT--BR-green)](SECURITY.md)

# Política de segurança

## Versões com suporte

As correções de segurança vão para a [última versão](https://github.com/opZywl/sistemas-lineares/releases/latest) e para a [versão online](https://opzywl.github.io/sistemas-lineares/). As versões antigas não são atualizadas.

## Como relatar uma vulnerabilidade

Não abra issue pública. Use um destes canais privados:

- o botão **Report a vulnerability** na aba [Security](https://github.com/opZywl/sistemas-lineares/security/advisories/new) do repositório;
- ou o e-mail contato@lucas-lima.dev.

Inclua a versão, o sistema, o que acontece, como reproduzir e qual o impacto. Uma pessoa só cuida do projeto, por isso não há prazo definido para a resposta.

## O que está no escopo

| Parte | Como funciona | O que seria uma falha |
|---|---|---|
| O que você digita | Lido como número, com até 100 caracteres e limites para expoentes e potências | Um valor que rode algo, ou que trave ou feche o app |
| Apps para Windows e Linux | Não se conectam à internet nem abrem arquivos. Só escrevem as próprias preferências, e o link no nome do autor abre o seu navegador | Ler, enviar ou escrever qualquer outra coisa, ou pedir administrador |
| Instalar e remover | Para um usuário só, em `%LOCALAPPDATA%\Programs\Sistemas Lineares` ou em `~/.local`. A remoção só apaga o que a instalação criou | Apagar ou trocar um arquivo que não é do app |
| Versão do navegador | Uma página que não chama nenhum outro endereço. O que você digita vira texto, nunca HTML | Um link que rode algo na página, ou uma chamada a outro site |
| Releases | Compiladas pelo GitHub a partir da tag, com o SHA-256 de cada arquivo | Um arquivo que não corresponda ao código da tag |

## O que acontece com os seus dados

- **Os números digitados** ficam na tela. Nunca são guardados nem enviados.
- **As preferências** são a posição e o tamanho da janela, se era 2×2 ou 3×3 e o último método. [Onde elas ficam](INSTALANDO.md#o-que-fica-guardado).
- **A versão online** fica no GitHub Pages, então o GitHub recebe os dados comuns de uma visita, como o endereço IP. O projeto não acrescenta métricas, anúncios nem cookies.

## Antes de abrir o `.exe`

Ele não tem assinatura digital, então o Windows pode avisar. Baixe só pelas [releases deste repositório](https://github.com/opZywl/sistemas-lineares/releases) e [confira o SHA-256](INSTALANDO.md#conferindo-o-sha-256) se tiver dúvida. Você também pode usar a versão online ou compilar o app pelo código.

## Como o projeto se confere

A cada push na `main` e a cada pull request, o GitHub roda os testes e o CodeQL, que roda de novo toda semana sobre o código em Rust, JavaScript e C# e sobre os fluxos. O Dependabot abre as atualizações todo mês.

## Fora do escopo

- Falhas do Windows, do Linux, dos navegadores ou do GitHub. Relate a cada um deles.
- Cópias do app baixadas de outro lugar.
- Alguém que já controla o seu computador mudar o app ou as preferências dele.
- Uma resposta errada ou um desenho estranho. Isso é um erro: abra uma [issue](https://github.com/opZywl/sistemas-lineares/issues/new/choose).
