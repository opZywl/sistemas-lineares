[![EN](https://img.shields.io/badge/lang-EN-blue)](../ARCHITECTURE.md) [![PT-BR](https://img.shields.io/badge/lang-PT--BR-green)](ARQUITETURA.md)

# Arquitetura do Sistemas Lineares

A mesma matemática está escrita três vezes, em Rust, JavaScript e C#, e dá as mesmas respostas byte a byte. Os dois apps nativos dividem um único modelo da tela, e a versão do navegador é um porte fiel dele.

| Parte | Pasta | Tecnologia | Papel |
|---|---|---|---|
| Núcleo | `native/core` | Rust e `num-bigint` | Frações exatas, leitura dos números, Gauss-Jordan, texto da resposta e Modo pensar |
| Modelo da tela | `native/ui` | Rust | Estado da tela, layout, tema, gráfico, quebra de texto e layout do Modo pensar |
| App para Windows | `native/app` | Win32, Direct2D e DirectWrite | O `SistemasLineares-Windows.exe` das releases |
| App para Linux | `native/linux` | eframe, egui e AccessKit | O `SistemasLineares-Linux` das releases |
| Versão do navegador | `portable/` | JavaScript com BigInt, HTML e CSS | O `SistemasLineares.html`, um arquivo só, que abre sem internet |
| Versão online | `site/` | GitHub Pages | A mesma página, com manifesto, ícones e uso sem internet |
| Legado | `legado/csharp` | C# e WinForms | A versão anterior, que hoje serve de referência das respostas |

Os nomes no código estão em inglês. Os textos da interface, os testes e os commits estão em português.

## Pastas

```
native/              workspace Rust
  core/              núcleo: lib.rs, power.rs (potências) e steps.rs (Modo pensar)
  ui/                modelo da tela, layout, tema e gráfico
  app/               app para Windows, com o ícone, o manifesto e os exemplos de captura
  linux/             app para Linux
portable/            fontes da versão do navegador
site/                o que a versão online acrescenta
assets/              Space Grotesk, ícones da interface e o ícone do app
tools/               build-portable.cjs, build-site.cjs, gerar-icones.cjs e gerar-potencias.py
tests/               testes do navegador, do site e destes documentos
legado/csharp/       versão anterior, em C#
docs/                guias e imagens
.github/             fluxos, modelos de issue e scripts das releases
SistemasLineares.html  versão do navegador, gerada
abrir.cmd, abrir.sh    conferem, compilam, testam e abrem
testar-tudo.cmd        validação completa
```

## Núcleo

- **`Rational`** guarda numerador e denominador como `BigInt`, sempre reduzidos e com o denominador positivo. As quatro operações são exatas. A conversão `to_f64`, usada só para desenhar, dá o mesmo número no Rust e no JavaScript.
- **`Rational::parse`** lê o que foi digitado: vírgula ou ponto, o sinal de menos tipográfico (`−`), frações `a/b` com decimais e expoente nos dois lados e notação científica. Os limites são 100 caracteres, contados em UTF-16 como no C#, e expoente de −1000 a 1000.
- **`power`** entra quando o texto tem `^`, `**`, parênteses, expoente sobrescrito ou sinal de multiplicação. A potência vale antes do sinal (`-2²` é −4), e potência de potência pede parênteses. Todo valor que passa por uma potência precisa ficar abaixo de 10^300 no numerador e no denominador, o que mantém a resposta instantânea.
- **`solve`** recebe a matriz aumentada e aplica Gauss-Jordan. O pivô é a primeira linha não nula da coluna; como a conta é exata, não é preciso escolher o maior. Uma linha 0 = c, com c diferente de zero, dá `None`; pivô em todas as colunas dá `Unique`; o resto dá `Infinite`.
- **`format`** escreve a resposta: o valor de cada variável ou a forma geral com `t1`, `t2`.
- **`walkthrough`** monta o Modo pensar em um dos três métodos. Cada passo tem título, explicação, contas, a matriz com o pivô e as linhas em destaque e as operações de linha, que os testes refazem. Com D = 0, a regra de Cramer continua por Gauss-Jordan.
- **Resposta ao vivo:** `looks_incomplete` reconhece um número ainda sendo digitado, como `2^` ou `1/`, e `within_live_budget` limita a resposta automática a 8.000 bits, somando numeradores e denominadores. Acima disso, a conta espera o `Enter`.

## Modelo da tela

| Módulo | O que decide |
|---|---|
| `model` | O estado e o que cada ação faz: edição, foco, pausa na digitação, Enter, setas, exemplo, limpar, tamanho, links, copiar e Modo pensar. Também guarda todos os textos da interface |
| `layout` | A posição de cada elemento, a partir da escala da tela, do tamanho da janela e do tamanho do sistema |
| `graph` | O gráfico: retas, planos, legenda, animações e a ordem de pintura |
| `theme` | Cores, fontes e tamanhos, inclusive no alto contraste |
| `thinking` | O layout do Modo pensar: textos, matrizes e contas |
| `text` | Quebra de linha e reticências. Mantém juntos pares como "(2, 1)" e igualdades como "0 = 5/2" |
| `icons` | Lê os ícones SVG de `assets/` |

Os apps só desenham o que o modelo diz:

- **Ao vivo:** cada tecla chama `edit`. Com todos os campos válidos, a resposta aparece na hora. Se já havia uma e a edição deixou o sistema incompleto, ela fica esmaecida até 700 ms sem digitar ou até sair do campo.
- **Erros:** um campo inválido só fica vermelho ao sair dele, no `Enter` ou na pausa, nunca no meio da digitação. Quando volta a ser válido, o erro some na hora.
- **Espera:** enquanto falta algo, o cartão mostra o motivo (vazio, incompleto, inválido ou grande demais) e a prévia das equações, com `?` no lugar do que falta.
- **Dica:** ao lado do gráfico aparece o erro do campo, o valor de um campo com potência ou a legenda do desenho.
- **Leitor de tela:** só os estados de resultado são anunciados. Durante a digitação, o anúncio espera a pausa.

### O gráfico

O `graph` não pinta nada: devolve uma lista de formas (segmentos, polígonos, discos, anéis e textos) que cada versão traduz para a tela.

- **Do exato ao desenho:** cada equação completa é normalizada com frações exatas e só então vira ponto flutuante. A classificação, que decide se há um ponto, uma reta, um plano ou nada em comum, vem da resposta exata.
- **A caixa do 3×3 gira.** O ângulo é um par, giro e inclinação. Arrastar muda os dois, e dois cliques voltam ao começo. Quando a resposta aparece, a caixa balança uma vez, para mostrar que dá para girar.
- **Os planos se cortam.** Cada plano é recortado pela caixa e dividido onde encontra os outros. Os pedaços são pintados do mais distante ao mais próximo, então o que está na frente cobre o que está atrás em qualquer ângulo.
- **O `Motion` anima as mudanças:** a reta que surge ou desliza, a área que se ajusta e o ponto que aparece. Ele também diz quando acabou, para o app parar de pintar.
- **Os rótulos fogem das linhas.** Coordenadas e letras dos eixos procuram um lugar livre, e o lado é decidido pela cena final, para não trocar no meio da animação.

## App para Windows

| Módulo | O que faz |
|---|---|
| `window` | A janela, os campos, os botões, a rolagem, as dicas e a acessibilidade |
| `gfx` e `plot` | O desenho com Direct2D e DirectWrite, com o GDI de reserva |
| `fonts` | A Space Grotesk embutida, carregada da memória |
| `settings` e `registry` | As preferências em `HKCU\Software\Lucas Lima\Sistemas Lineares` |
| `install` | A linha de comando, a instalação e a remoção |
| `clipboard` | A resposta e os passos como texto |

- **Tudo dentro do `.exe`:** as fontes e os ícones da interface entram com `include_bytes!`, e o `build.rs` põe o ícone, o manifesto e a versão. O app não lê nenhum arquivo.
- **Campos do próprio Windows:** são controles EDIT, então menu de contexto, atalhos, teclado de outros idiomas e leitor de tela funcionam como em qualquer app.
- **Escala por monitor e alto contraste** mudam com o app aberto, sem reiniciar.
- **O gráfico só repinta enquanto se move,** e para sozinho. Sem Direct2D, o desenho cai para o GDI, que não tem transparência: o halo do ponto e o preenchimento dos planos ficam de fora.

| Argumento | O que faz | Código de saída |
|---|---|---|
| nenhum | Abre o app | 0 |
| `--instalar` | Instala para o seu usuário | 0 instalado, 1 erro |
| `--desinstalar` | Pede confirmação e remove | 0 removido, 1 erro, 2 cancelado |
| `--silencioso` | Com um dos dois acima, não pergunta nada | o do comando |

## App para Linux

| Módulo | O que faz |
|---|---|
| `app` | A janela, com o mesmo layout e o mesmo modelo do Windows |
| `paint` e `fonts` | O desenho com o egui, com as mesmas margens e medidas de texto do Windows |
| `contrast` e `animation` | O alto contraste e o movimento reduzido, pelo portal, pelo GNOME ou por opção |
| `install` e `cli` | A instalação nas pastas do usuário e a linha de comando |

O AccessKit publica a tela para o Orca, com os mesmos nomes e descrições do Windows. As bibliotecas gráficas do sistema (OpenGL, X11 ou Wayland) são carregadas na hora de abrir, e a variável `SISTEMAS_LINEARES_ANIMACOES` força as animações: 0 desliga e 1 liga.

## Versão do navegador

- **`solver.js`** é o porte do núcleo com BigInt, inclusive das potências e do Modo pensar.
- **`graph.js`** é o porte do gráfico, operação por operação. Como não depende da página, roda também nos testes.
- **`app.js`**, **`styles.css`** e **`shell.html`** são a interface. O `app.js` segue o `model.rs`.
- **`build-portable.cjs`** junta tudo no `SistemasLineares.html`, com a fonte e os ícones dentro. O arquivo gerado fica no git, e o Lint confere que ele está em dia.
- **`build-site.cjs`** parte desse mesmo arquivo e acrescenta o que está em `site/`: endereço, imagem de compartilhamento, manifesto e o `sw.js`, que guarda a página para uso sem internet.

## Ícone

O `tools/gerar-icones.cjs` desenha o ícone em cada tamanho, com as medidas ajustadas aos pixels, em vez de esticar uma imagem só. Dele saem o `app.ico`, os PNGs do Linux, os do site e o `icone.svg`. Para mudar o ícone, edite esse arquivo e rode `node tools/gerar-icones.cjs`.

## Testes

| Onde | O que confere |
|---|---|
| `native/core/tests` | 76.674 sistemas por caminhos que o app não usa: posto por menores, determinantes e substituição. Os três métodos do Modo pensar em 57.991 sistemas, com cada operação de linha refeita. A leitura dos números, os limites e as potências, com respostas calculadas à parte em Python |
| `native/ui/tests` | O modelo em todos os estados, os textos iguais aos do navegador, o layout em várias escalas e 2.128 cenas do gráfico, inclusive giradas, sem nada fora da área |
| `native/app/tests` | A janela de verdade: digitação, teclado, desenho em Direct2D e GDI, alto contraste, escala, ícone, instalação e preferências |
| `native/linux/tests` | O app pela árvore de acessibilidade, a linha de comando e a instalação |
| `tests/PortableTests.cjs` | O JavaScript contra o Rust: respostas, passos, leituras e desenhos |
| `tests/InterfaceHtml.cjs` | A página no Chrome, usada como uma pessoa usaria, também no celular |
| `tests/Site.cjs` | A versão online: a página inteira, os ícones, o manifesto e o uso sem internet |
| `tests/Documentos.cjs` | Os links e os dois idiomas destes documentos |

O `testar-tudo.cmd` roda a comparação assim:

1. Os testes do Rust gravam as respostas dos 76.674 sistemas, o texto de 1.827 explicações, a leitura de 200.000 números e as 2.128 cenas do gráfico.
2. O C# resolve os mesmos sistemas, e os dois arquivos são comparados byte a byte.
3. O JavaScript lê os quatro arquivos e precisa chegar ao mesmo resultado, linha por linha.
4. O Chrome abre a página e passa pela interface.

O C# não tem potências, então elas são comparadas só entre o Rust e o JavaScript.

## No GitHub

| Fluxo | Quando roda | O que faz |
|---|---|---|
| Build | Push e pull request na `main` | Roda o `testar-tudo.cmd` no Windows e os testes no Linux e guarda os arquivos prontos por 7 dias |
| Lint | Push e pull request na `main` | Confere a formatação, o Clippy nos dois sistemas, a página gerada e estes documentos |
| CodeQL | Push, pull request e toda semana | Procura falhas em Rust, JavaScript, C# e nos próprios fluxos |
| Pages | Push na `main` que muda a página | Monta, confere e publica a versão online |
| Release | Tag `vX.Y.Z` | Confere a versão e o changelog, testa, compila e publica os três arquivos com o `SHA256SUMS.txt` |

## Decisões

- **Frações em vez de ponto flutuante.** Com coeficientes como `1e-50`, o ponto flutuante confunde valores pequenos com zero e classifica errado. Com frações, a classificação é sempre certa.
- **Win32 e Direct2D em vez de um navegador embutido.** Um `.exe` de cerca de 1 MB, sem nada para instalar, com campos nativos e desenho nítido em qualquer escala.
- **Um modelo só para os dois apps.** O Windows e o Linux não têm como divergir, e o navegador tem uma referência única para seguir.
- **O gráfico é calculado uma vez e pintado três.** A geometria fica em um lugar só, com as mesmas operações no Rust e no JavaScript, e os testes comparam as listas de formas byte a byte.
- **O limite de 300 algarismos nas potências.** Números como 101/137 elevados a expoentes altos dão frações enormes, lentas de reduzir. Com o limite, o pior caso ainda responde na hora.
- **O C# continua no repositório.** Ele era o app antes do Rust e hoje acusa qualquer diferença nas respostas.
- **A página gerada fica no git.** Quem não pode rodar o `.exe` abre o HTML direto do repositório.
