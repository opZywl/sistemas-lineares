[![EN](https://img.shields.io/badge/lang-EN-blue)](../../CONTRIBUTING.md) [![PT-BR](https://img.shields.io/badge/lang-PT--BR-green)](CONTRIBUTING.md)

# Como contribuir

Obrigado pelo interesse no Sistemas Lineares! Erros, ideias e pull requests são bem-vindos.

## Antes de começar

- **Encontrou uma resposta errada, um problema ou algo confuso?** Abra uma [issue](https://github.com/opZywl/sistemas-lineares/issues/new/choose) usando um dos modelos. Para uma resposta errada, mande os números como você digitou.
- **Encontrou uma falha de segurança?** Não abra issue pública. Veja a [política de segurança](SECURITY.md).
- **Pensando em uma mudança grande?** Converse antes em uma issue.
- Issues e pull requests podem ser escritos em português ou em inglês.
- Ao participar, você concorda com o [código de conduta](CODE_OF_CONDUCT.md).
- As contribuições são publicadas sob a [licença GPL-3.0](../../LICENSE) do projeto.

## Preparando o ambiente

No Windows, rode `.\abrir.cmd`. No Linux, rode `./abrir.sh`. Os dois conferem o que falta, compilam, testam e abrem o app. Os requisitos e os comandos estão no [COMPILANDO.md](COMPILANDO.md), e o que cada pasta faz está na [ARQUITETURA.md](ARQUITETURA.md).

Para mudar só a versão do navegador, você precisa do [Node.js 18](https://nodejs.org) ou mais novo e do Google Chrome. Nada mais é instalado.

## Por onde começar

- **Uma explicação mais clara no Modo pensar.** Os textos de cada passo estão no [`steps.rs`](../../native/core/src/steps.rs) e no [`solver.js`](../../portable/solver.js).
- **Uma mensagem de erro melhor.** Elas estão no [`lib.rs`](../../native/core/src/lib.rs) e no [`solver.js`](../../portable/solver.js).
- **O gráfico em um caso que fica estranho.** A geometria está no [`graph.rs`](../../native/ui/src/graph.rs) e no [`graph.js`](../../portable/graph.js). Mande os números na issue, e o caso entra nos testes.
- **Acessibilidade.** Teclado, leitor de tela, contraste, escala e movimento reduzido, em qualquer uma das três versões.

## Fazendo uma mudança

1. Crie uma branch a partir da `main`.
2. Faça a mudança. As três versões andam juntas, então veja o que mais precisa acompanhar:

   | Você mudou | Também |
   |---|---|
   | A matemática, a leitura dos números ou o texto da resposta | Mude no `native/core`, no `portable/solver.js` e no `legado/csharp/src/Solver.cs`. Os testes comparam os três byte a byte |
   | Potências e parênteses | Só o Rust e o JavaScript têm. Casos novos entram no `tools/gerar-potencias.py`, que calcula as respostas com o Python e escreve o `tests/potencias.txt` |
   | O comportamento ou um texto da tela | Mude o `native/ui/src/model.rs` e o `portable/app.js` |
   | O gráfico | Mude o `native/ui/src/graph.rs` e o `portable/graph.js`, com as mesmas operações na mesma ordem |
   | Algo em `portable/` ou `assets/` | Rode `node tools/build-portable.cjs` e faça commit do `SistemasLineares.html` que ele escreve |
   | Um documento | Mude nos dois idiomas e rode `node tests/Documentos.cjs` |

3. Rode o `.\testar-tudo.cmd`, que precisa terminar com **OK**. No Linux, rode os [comandos dos pacotes](COMPILANDO.md#na-mão).
4. Em `native/`, rode `cargo fmt --all` e `cargo clippy --all-targets --locked -- -D warnings`.
5. Registre a mudança na seção **[Não lançado]** do [CHANGELOG.md](../../CHANGELOG.md).
6. Se uma tela mudou, anexe imagens de antes e depois. Os [exemplos `capturas`](COMPILANDO.md#imagens-das-telas) salvam todos os estados.
7. Abra o pull request e preencha o modelo. As verificações **Build**, **Lint** e **CodeQL** precisam passar antes do merge.

### Commits

Em português, no formato `tipo: (escopo) descrição`, curtos e sem ponto no fim:

```
feat: (app) lembra a dimensão 2×2 ou 3×3 entre aberturas
fix: (core) rejeita expoente fora de -1000 a 1000 com a mensagem certa
docs: (readme) explica como conferir o SHA-256
```

Os tipos são `feat`, `fix`, `docs`, `style`, `refactor`, `perf`, `test`, `build`, `ci` e `chore`. Os escopos mais comuns são `core`, `ui`, `app`, `linux`, `html`, `legado`, `docs`, `ci` e `repo`. Adicione os arquivos pelo caminho, nunca com `git add -A`, e deixe de fora as linhas `Co-Authored-By` que ferramentas automáticas acrescentam.

## Regras do projeto

- **A resposta é exata.** Ponto flutuante não decide nada: ele só serve para desenhar.
- **Nada do que se digita sai do computador.** Sem métricas, anúncios, cadastro ou chamadas à internet.
- **O app nunca mostra uma janela vazia.** Onde algo pode falhar em execução, trate o erro em vez de usar `unwrap` ou `expect`.
- Interface em português do Brasil. O README e estes documentos em inglês e português.
- Sem comentários no código. Nomes claros e funções pequenas explicam.
- Uma dependência nova precisa de um bom motivo: converse antes em uma issue.
- Arquivos compilados ficam fora do repositório, menos o `SistemasLineares.html`.

## Publicando uma versão

1. Mude a versão no `native/Cargo.toml`, no `native/app/app.rc` (quatro lugares) e no `native/app/app.manifest`.
2. No changelog, troque **[Não lançado]** por `[X.Y.Z] - AAAA-MM-DD`, abra uma seção nova e vazia acima dela e atualize os links do fim do arquivo. A seção **Destaques** vira o texto da release.
3. Faça o commit, crie a tag e envie: `git tag vX.Y.Z` e `git push origin vX.Y.Z`.
4. O fluxo [Release](../../.github/workflows/release.yml) confere se as versões batem, testa, compila no Windows e no Linux e publica os três arquivos com o `SHA256SUMS.txt`.
