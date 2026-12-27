<div align="center">
<img src="docs/assets/sistemas-lineares-banner.svg" alt="Sistemas Lineares: três equações viram três planos coloridos que giram e se cruzam na solução, x = 1, y = 2, z = 3" width="100%">
<h3>Resolva sistemas lineares 2×2 e 3×3 com frações exatas e veja por que a resposta está certa.</h3>
<p>Cada equação vira uma reta ou um plano que você pode girar, e cada passo da conta é explicado. Nativo no Windows e no Linux, e igual no navegador.</p>

<a href="https://github.com/opZywl/sistemas-lineares/actions/workflows/build.yml?query=branch%3Amain"><img src="https://img.shields.io/github/actions/workflow/status/opZywl/sistemas-lineares/build.yml?branch=main&label=build&color=CEA9F3&style=flat-square&labelColor=111010" alt="Build"></a>
<a href="https://github.com/opZywl/sistemas-lineares/actions/workflows/codeql.yml?query=branch%3Amain"><img src="https://img.shields.io/github/actions/workflow/status/opZywl/sistemas-lineares/codeql.yml?branch=main&label=seguran%C3%A7a&color=CEA9F3&style=flat-square&labelColor=111010" alt="Segurança"></a>
<a href="https://opzywl.github.io/sistemas-lineares/"><img src="https://img.shields.io/badge/testar-online-CEA9F3?style=flat-square&labelColor=111010" alt="Testar online"></a>
<a href="https://github.com/opZywl/sistemas-lineares/releases/latest"><img src="https://img.shields.io/github/v/release/opZywl/sistemas-lineares?label=baixar&color=CEA9F3&style=flat-square&labelColor=111010" alt="Última versão"></a>
<img src="https://img.shields.io/badge/Rust-1.99-CEA9F3?style=flat-square&labelColor=111010" alt="Rust 1.99">
<a href="LICENSE"><img src="https://img.shields.io/badge/licen%C3%A7a-GPL--3.0-CEA9F3?style=flat-square&labelColor=111010" alt="Licença GPL-3.0"></a>

Abra: <a href="https://opzywl.github.io/sistemas-lineares/">opzywl.github.io/sistemas-lineares</a><br>
Baixe: <a href="https://github.com/opZywl/sistemas-lineares/releases/latest">Windows e Linux</a><br>
Read it in <a href="README.md">English</a><br>
</div>

## Demonstração
<p align="center">
<img src="docs/assets/demo.webp" alt="Um sistema 3×3 resolvido. O gráfico sai da janela e gira com as equações escritas nos planos, o Modo pensar mostra os passos por Gauss-Jordan e Cramer, um sistema 2×2 com frações é digitado, e o 3×3 é digitado de novo até a resposta aparecer" width="100%">
</p>

<p align="center"><sub>Gravado a partir do app para Windows. O gráfico saindo da janela é um efeito da gravação: no app, ele gira no lugar.</sub></p>

## A ideia
Resolver um sistema à mão leva uma página de contas, e um sinal errado estraga todas. A calculadora dá os números, mas não o que eles querem dizer. Aqui a resposta aparece sozinha quando você preenche o último campo, em fração exata, com o gráfico ao lado das equações e a conta inteira a um clique.

| As equações | No gráfico | A resposta |
|---|---|---|
| Concordam em um ponto (SPD) | Retas ou planos que se cruzam em um ponto marcado | Um valor para cada variável, como `8/5` |
| Concordam em uma reta ou em um plano inteiro (SPI) | Planos que dividem uma reta ou ficam um sobre o outro | A forma geral, com `t1` e `t2` livres |
| Nunca concordam (SI) | Retas paralelas, ou planos sem nenhum ponto em comum | **Sem solução**, e os passos mostram a linha que não pode ser verdade |

## Dos números à resposta
<table>
<tr>
<td width="50%"><img src="docs/assets/01-digitar.webp" alt="Duas equações completas e a terceira sendo digitada: o gráfico mostra dois planos, e o cartão da direita diz que faltam dois campos"></td>
<td width="50%"><img src="docs/assets/02-resposta.webp" alt="Um sistema 2×2 digitado com 2^3, 1,5, 3/4 e 1e-2: duas retas se cruzam no gráfico, e a resposta é x = 2003/1825 e y = 1484/1825"></td>
</tr>
<tr>
<td valign="top"><b>1. Digite.</b> Cada equação é desenhada assim que a linha dela fica completa, na cor do seu número. O cartão da direita mostra o que você já tem e quantos campos faltam.</td>
<td valign="top"><b>2. Receba a resposta exata.</b> Entram frações, decimais, potências e notação científica, e nada é arredondado. Um campo com potência diz quanto vale: <code>2^3</code> é 8.</td>
</tr>
<tr>
<td><img src="docs/assets/03-girar.webp" alt="Gráfico de perto sendo arrastado: embaixo das três equações, três planos coloridos se cruzam em um ponto dentro de uma caixa"></td>
<td><img src="docs/assets/04-modo-pensar.webp" alt="Modo pensar com os três métodos no alto, o sistema, a resposta e os primeiros passos de Gauss-Jordan com as matrizes"></td>
</tr>
<tr>
<td valign="top"><b>3. Gire o gráfico.</b> Arraste com o mouse ou com o dedo para ver os planos de qualquer lado. O que está na frente cobre o que está atrás. Dois cliques voltam ao começo.</td>
<td valign="top"><b>4. Veja cada passo.</b> O <b>Modo pensar</b> explica a conta por Gauss-Jordan, pela regra de Cramer ou por escalonamento, e confere a resposta nas suas equações.</td>
</tr>
<tr>
<td><img src="docs/assets/05-infinitas.webp" alt="Um sistema 3×3 com infinitas soluções: os três planos dividem uma reta, e o cartão mostra a forma geral com o parâmetro t1"></td>
<td><img src="docs/assets/06-versoes.webp" alt="A janela do Linux e, na frente dela, a versão do navegador, as duas com o mesmo sistema resolvido"></td>
</tr>
<tr>
<td valign="top"><b>5. Quando não é um ponto só.</b> Com infinitas soluções, você recebe a forma geral e vê a reta ou o plano onde elas estão. Sem nenhuma, o app diz por quê.</td>
<td valign="top"><b>6. Use onde quiser.</b> O Windows, o Linux e o navegador têm a mesma tela, os mesmos textos e as mesmas respostas, byte a byte.</td>
</tr>
</table>

<p align="center">
<img src="docs/assets/celular.webp" alt="A versão do navegador no celular: as equações, o gráfico girado, a resposta e o Modo pensar" width="100%">
</p>

## Como começar
O jeito mais rápido é [abrir no navegador](https://opzywl.github.io/sistemas-lineares/), no computador ou no celular. Depois da primeira visita ele funciona sem internet, e o navegador pode instalar como aplicativo. Para abrir com um 3×3 já resolvido, ponha [`#exemplo`](https://opzywl.github.io/sistemas-lineares/#exemplo) no fim do endereço.

Para ter no computador, baixe um arquivo da [última versão](https://github.com/opZywl/sistemas-lineares/releases/latest):

| Sistema | Arquivo | Para abrir |
|---|---|---|
| Windows 10 e 11, 64 bits | `SistemasLineares-Windows.exe` | Dê dois cliques |
| Linux, 64 bits, com X11 ou Wayland | `SistemasLineares-Linux` | `chmod +x SistemasLineares-Linux` e depois `./SistemasLineares-Linux` |
| Qualquer outro, também sem internet | `SistemasLineares-Navegador.html` | Dê dois cliques. Abre no seu navegador |

Não há nada para instalar nem para baixar além disso. O `.exe` não tem assinatura digital, então o Windows pode avisar na primeira vez: escolha **Mais informações** e depois **Executar assim mesmo**. O [guia de instalação](docs/pt-BR/INSTALANDO.md) mostra como conferir o arquivo, pôr o app no menu Iniciar e remover.

### Pelo código
No Windows, você precisa do [Git](https://git-scm.com/download/win), do [rustup](https://rustup.rs) e do [Visual Studio Build Tools](https://visualstudio.microsoft.com/pt-br/visual-cpp-build-tools/) com **Desenvolvimento para desktop com C++**.

```bat
git clone https://github.com/opZywl/sistemas-lineares.git
cd sistemas-lineares
.\abrir.cmd
```

O `abrir.cmd` confere o computador, compila o app, roda os testes, espera a janela abrir e avisa se faltar alguma coisa. A primeira vez leva alguns minutos. No Linux, o `./abrir.sh` faz o mesmo e aceita as mesmas opções.

| Comando | O que faz |
|---|---|
| `.\abrir.cmd` | Compila, testa e abre o app |
| `.\abrir.cmd html` | Gera a versão do navegador e abre no Chrome |
| `.\abrir.cmd instalar` | Compila, testa e põe o app no menu Iniciar |
| `.\abrir.cmd desinstalar` | Remove o app |

### O que você pode digitar
| Formato | Exemplos |
|---|---|
| Inteiros e decimais, com vírgula ou ponto | `-2`, `1,5`, `1.5` |
| Frações | `3/4`, `2,5/0,5` |
| Potências | `2^3`, `10^-2`, `(1/2)^3`, `10²` |
| Notação científica | `1e-6` |

| Teclas | O que fazem |
|---|---|
| `Enter` | Vai ao próximo campo vazio. Com todos preenchidos, resolve |
| `↑` e `↓` | Mudam de equação, na mesma coluna |
| `Tab` e `Shift+Tab` | Passam pelos campos e botões |
| `Esc` | Sai do Modo pensar |

## Como funciona
```mermaid
flowchart LR
  T[O que você digita] --> N[Frações exatas<br>inteiros de qualquer tamanho]
  N --> S[Gauss-Jordan<br>a cada tecla]
  S --> M[Um modelo só da tela<br>resposta, passos e gráfico]
  M --> W[Windows<br>Win32 e Direct2D]
  M --> L[Linux<br>egui e OpenGL]
  M -. portado para JavaScript .-> B[Navegador<br>HTML e SVG]
```

### Sem arredondar
- **Todo número é uma fração.** Ela é um par de inteiros de qualquer tamanho, sempre reduzido, então um coeficiente minúsculo nunca é confundido com zero.
- **Quem decide o caso é a conta exata.** Uma solução, infinitas ou nenhuma nunca depende do desenho. O gráfico só vira decimal na hora de pintar.
- **Digitar nunca trava.** A resposta sai a cada tecla. Com números de milhares de algarismos, o app espera o `Enter`.

### Três caminhos para a mesma resposta
- **Gauss-Jordan** transforma o lado esquerdo na matriz identidade. Cada passo tem a operação de linha, a conta e a matriz, com o pivô marcado.
- **A regra de Cramer** trabalha com determinantes, com a regra de Sarrus no 3×3. Quando D = 0, ela não separa infinitas soluções de nenhuma, então o app diz isso e continua por escalonamento.
- **O escalonamento de Gauss** zera o que está embaixo de cada pivô e resolve de baixo para cima.

### Um gráfico que gira
- **Os planos se cruzam de verdade.** Eles são cortados onde se encontram e pintados de trás para a frente, então dá para saber qual está na frente.
- **Ele acompanha os números.** Mude um valor e a reta desliza ou o plano se inclina, junto com o ponto.
- **Ele pode ficar parado.** Se você desligou as animações do sistema, o gráfico muda sem se mexer.

### Conferido contra si mesmo
A matemática está escrita três vezes: em Rust para os apps, em JavaScript para o navegador e em C#, da versão anterior do app. A cada mudança, os testes comparam as três byte a byte.

| O que é comparado | Quantos | Entre |
|---|---|---|
| Sistemas e as respostas deles | 76.674 | Rust, JavaScript e C# |
| Explicações do Modo pensar | 1.827 | Rust e JavaScript |
| Números, certos e errados | 200.000 | Rust e JavaScript |
| Desenhos do gráfico | 2.128 | Rust e JavaScript |

As respostas também passam por caminhos que o app não usa para resolver: posto, determinantes e os valores de volta nas equações.

### À vontade em cada sistema
- **Um arquivo só.** A fonte e os ícones vão dentro. O app para Windows tem cerca de 1 MB, o do Linux, 11 MB, e o do navegador, 200 KB.
- **Leitor de tela.** Narrador e NVDA no Windows, Orca no Linux. Cada campo diz a equação e a variável dele, e a resposta é lida em voz alta.
- **Vale o que você configurou.** Alto contraste, escala da tela e menos movimento seguem o sistema.
- **Abre como você deixou:** a mesma janela, o mesmo tamanho de sistema e o mesmo método.

### O que sai do seu computador
Nada. Não há cadastro, anúncio nem rastreio, e os apps não se conectam à internet: o link no nome do autor só abre o seu navegador. Eles guardam a posição e o tamanho da janela, se era 2×2 ou 3×3 e o último método escolhido, nunca os números. A versão online é uma página no GitHub Pages: o que você digita fica nela, e só o método é guardado.

## Desenvolvimento
| Comando | O que faz |
|---|---|
| `.\testar-tudo.cmd` | Todos os testes de uma vez, no Windows: Rust, C#, JavaScript e a página no Chrome |
| `cargo test --release`, em `native` | Testes do Rust: a matemática, o modelo da tela e a janela de verdade |
| `cargo clippy --all-targets --locked -- -D warnings`, em `native` | Lint |
| `node tools/build-portable.cjs` | Junta `portable/` e `assets/` no `SistemasLineares.html` |
| `node tests/InterfaceHtml.cjs` | Usa a página no Chrome como uma pessoa usaria, sem abrir janela |
| `node tests/Site.cjs` | Monta a versão online em `_site/` e confere |
| `node tests/Documentos.cjs` | Confere os links destes documentos, nos dois idiomas |

A cada pull request e a cada push na `main`, o [Build](.github/workflows/build.yml) roda os testes no Windows e no Linux, o [Lint](.github/workflows/lint.yml) confere o estilo, a página gerada e estes documentos, e o [CodeQL](.github/workflows/codeql.yml) procura falhas. O [Pages](.github/workflows/pages.yml) põe a versão do navegador no ar, e uma tag como `v1.1.0` publica uma [release](.github/workflows/release.yml).

```
abrir.cmd, abrir.sh  conferem, compilam, testam e abrem o app
native/core/         frações exatas, solução e Modo pensar
native/ui/           modelo da tela, layout e gráfico, comuns aos apps
native/app/          app para Windows
native/linux/        app para Linux
portable/            versão do navegador
site/                o que a versão online acrescenta a ela
legado/csharp/       versão anterior, guardada para comparar as respostas
tests/ e tools/      testes do navegador e o que monta a página
docs/                guias e imagens
```

- [Compilando](docs/pt-BR/COMPILANDO.md): requisitos, comandos e problemas comuns.
- [Arquitetura](docs/pt-BR/ARQUITETURA.md): cada parte, os testes e o porquê das decisões.
- [Apresentando](docs/pt-BR/APRESENTACAO.md): um roteiro com exemplos prontos para a aula.
- [Changelog](CHANGELOG.md): o que mudou em cada versão.

## Resolução de problemas
- **O Windows diz que protegeu o computador:** o `.exe` não tem assinatura digital. Escolha **Mais informações** e **Executar assim mesmo**, ou [confira o arquivo antes](docs/pt-BR/INSTALANDO.md#conferindo-o-sha-256).
- **No Linux não acontece nada:** torne o arquivo executável com `chmod +x SistemasLineares-Linux`.
- **Um campo ficou vermelho:** a dica ao lado do gráfico diz o que há de errado nele. Campo vazio não é zero: digite `0` para a variável que não aparece na equação.
- **`link.exe` não encontrado:** instale o Visual Studio Build Tools com **Desenvolvimento para desktop com C++**.
- **O `abrir.cmd` não consegue atualizar o app:** feche a janela do Sistemas Lineares e rode de novo.

## Como contribuir
Erros, ideias e pull requests são bem-vindos. Veja [como contribuir](docs/pt-BR/CONTRIBUTING.md), o [código de conduta](docs/pt-BR/CODE_OF_CONDUCT.md) e a [política de segurança](docs/pt-BR/SECURITY.md). Para conversar, entre no [Discord](https://discord.com/invite/3XRFGeqEYD).

## Licença
O código e a arte são abertos, sob a [GNU General Public License v3.0](LICENSE). Você pode usar, mudar e compartilhar, também em um negócio. Se compartilhar uma versão com as suas mudanças, ela precisa manter esta licença e vir com o código-fonte. Isto é um resumo, e o que vale é a licença.

As letras são da Space Grotesk, sob a [SIL Open Font License 1.1](assets/SpaceGrotesk-LICENSE.txt).

<p align="center">
<img src="docs/assets/sistemas-lineares-icon.svg" alt="Uma matriz com seis entradas entre colchetes" width="96"><br>
<sub>Criado por <a href="https://lucas-lima.xyz">Lucas Lima (Zywl)</a> · RA 185964 · <a href="https://github.com/opZywl">@opZywl</a></sub>
</p>
