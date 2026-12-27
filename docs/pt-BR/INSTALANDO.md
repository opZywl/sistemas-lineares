[![EN](https://img.shields.io/badge/lang-EN-blue)](../INSTALL.md) [![PT-BR](https://img.shields.io/badge/lang-PT--BR-green)](INSTALANDO.md)

# Instalando o Sistemas Lineares

São três versões, com a mesma tela e as mesmas respostas. Escolha a que serve para você:

| Você quer | Use |
|---|---|
| Testar agora, no computador ou no celular | A [versão online](https://opzywl.github.io/sistemas-lineares/) |
| Ter no Windows 10 ou 11 de 64 bits | `SistemasLineares-Windows.exe` |
| Ter no Linux de 64 bits, com X11 ou Wayland | `SistemasLineares-Linux` |
| Guardar uma cópia que abre em qualquer navegador e sistema | `SistemasLineares-Navegador.html` |

Os arquivos estão na [última versão](https://github.com/opZywl/sistemas-lineares/releases/latest). Nenhum deles precisa de .NET, de cadastro nem de internet.

## Online

Abra [opzywl.github.io/sistemas-lineares](https://opzywl.github.io/sistemas-lineares/). Depois da primeira visita, funciona sem internet.

- **Instalar como aplicativo:** no Chrome e no Edge, use o ícone de instalar na barra de endereço. No celular, use **Adicionar à tela inicial**, no menu do navegador.
- **Abrir já resolvido:** com [`#exemplo`](https://opzywl.github.io/sistemas-lineares/#exemplo) no fim do endereço, a página abre com um 3×3 preenchido.

## Windows

1. Baixe o `SistemasLineares-Windows.exe` da [última versão](https://github.com/opZywl/sistemas-lineares/releases/latest).
2. Dê dois cliques. Ele é portátil e roda de qualquer pasta.
3. Para ter o app no menu Iniciar, instale como explicado abaixo. Este passo é opcional.

### O aviso do SmartScreen

O `.exe` não tem assinatura digital. O navegador pode dizer que o arquivo não é baixado com frequência, e o Windows pode mostrar **O Windows protegeu o computador** na primeira vez. Escolha **Mais informações** e depois **Executar assim mesmo**. Se preferir, [confira o SHA-256](#conferindo-o-sha-256) antes.

### Instalar e remover

A instalação é só para o seu usuário e não pede administrador. Ela copia o app para `%LOCALAPPDATA%\Programs\Sistemas Lineares`, põe um atalho no menu Iniciar e registra o app em **Configurações > Aplicativos > Aplicativos instalados**.

```powershell
.\SistemasLineares-Windows.exe --instalar
```

Para atualizar, baixe a versão nova e rode o mesmo comando. Para remover, use **Aplicativos instalados** ou rode com `--desinstalar`. Isso apaga a pasta, o atalho e as preferências salvas.

Com o repositório clonado, `.\abrir.cmd instalar` e `.\abrir.cmd desinstalar` fazem o mesmo.

## Linux

Baixe o `SistemasLineares-Linux` da [última versão](https://github.com/opZywl/sistemas-lineares/releases/latest). Na pasta do download:

```bash
chmod +x SistemasLineares-Linux
./SistemasLineares-Linux
```

Para ter o app no menu de aplicativos, rode `./SistemasLineares-Linux --instalar`. Ele não pede `sudo`: copia o app para `~/.local/bin/sistemas-lineares` e cria o atalho e os ícones nas suas próprias pastas. Depois disso, o comando é `sistemas-lineares`, e `sistemas-lineares --desinstalar` remove tudo, inclusive as preferências.

| Opção | O que faz |
|---|---|
| `--instalar` e `--desinstalar` | Instala e remove, para o seu usuário |
| `--silencioso` | Com uma das duas acima, não pergunta nada |
| `--alto-contraste` | Abre com as cores de alto contraste |
| `--versao` e `--ajuda` | Mostram a versão e as opções |

O app também segue o alto contraste e o movimento reduzido do desktop, quando ele informa essas preferências, como o GNOME.

## Usando

1. Escolha **2 × 2** ou **3 × 3**. Cada tamanho guarda o próprio sistema, então trocar de um para o outro não mistura nada.
2. Preencha o coeficiente de cada variável e o número depois do sinal de igual. Use `0` para a variável que não aparece na equação.
3. A resposta aparece quando o último campo é preenchido. Até lá, o cartão mostra quantos faltam.
4. **Copiar** copia a resposta inteira. O **Modo pensar** mostra como ela foi calculada, e **Copiar passos** copia a explicação.

**Usar exemplo** preenche um sistema, e **Limpar** apaga os dois tamanhos. No 3×3, arraste o gráfico para girar e dê dois cliques para voltar.

### Teclado

| Teclas | O que fazem |
|---|---|
| `Enter` | Vai ao próximo campo vazio. Com todos preenchidos, resolve |
| `↑` e `↓` | Mudam de equação, na mesma coluna |
| `Tab` e `Shift+Tab` | Passam pelos campos e botões |
| `Esc` | Sai do Modo pensar |

No rodapé, **Gauss-Jordan**, **Cramer** e **Escalonamento** abrem o Modo pensar direto no método.

### O que um campo aceita

- **Inteiros, decimais e frações:** `-2`, `1,5` ou `1.5`, `3/4` e até `2,5/0,5`.
- **Potências:** `2^3`, `2**3`, `10^-2`, `(1/2)^3` e `10²`. A potência vale antes do sinal, como na matemática: `-2²` é −4 e `(-2)²` é 4. Potência de potência pede parênteses, como em `(2^3)^2`. No teclado ABNT2, `AltGr+2` e `AltGr+3` digitam ² e ³.
- **Notação científica:** `1e-6`. Para 1,5 × 10³, digite `1,5e3` ou `1500`.
- **Limites:** 100 caracteres por campo, expoentes de −1000 a 1000 e 300 algarismos para um valor com potência.

Separador de milhar e expressões como `√2` não são aceitos. Quando há algo errado em um campo, ele fica vermelho e a dica ao lado do gráfico diz o motivo.

## Conferindo o SHA-256

Cada release traz o `SHA256SUMS.txt`, com o SHA-256 dos três arquivos, e a mesma tabela nas notas. No Windows, pelo PowerShell:

```powershell
Get-FileHash .\SistemasLineares-Windows.exe -Algorithm SHA256
```

O valor tem que ser igual ao da release, em maiúsculas ou minúsculas. No Prompt de Comando, use `certutil -hashfile SistemasLineares-Windows.exe SHA256`.

No Linux, com o `SHA256SUMS.txt` na mesma pasta:

```bash
sha256sum -c --ignore-missing SHA256SUMS.txt
```

## O que fica guardado

| Versão | Onde |
|---|---|
| Windows | `HKCU\Software\Lucas Lima\Sistemas Lineares`, no registro |
| Linux | `~/.config/sistemas-lineares/preferencias.ron` |
| Navegador | `localStorage`, só o último método do Modo pensar |

Os dois apps guardam a posição e o tamanho da janela, se era 2×2 ou 3×3 e o último método. Os números digitados nunca são guardados, e nada é enviado pela internet.
