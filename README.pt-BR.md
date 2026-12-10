# Janela do trem no inverno

[한국어](README.md) · [English](README.en.md) · [日本語](README.ja.md)\
[简体中文](README.zh-CN.md) · [Español](README.es.md) · [Deutsch](README.de.md)\
[Português (Brasil)](README.pt-BR.md) · [Français](README.fr.md)\
[Bahasa Indonesia](README.id.md) · [Tiếng Việt](README.vi.md)

Toque na janela e um floco de neve cresce bem ali. À medida que a geada se espalha, as luzes da estação ficam difusas e o gelo estala.

**[Testar a v45](https://wow2658.github.io/winter-train-frost/?lang=pt-BR)**

- [Testar as 45 versões e os 4 protótipos](https://wow2658.github.io/winter-train-frost/play/?lang=pt-BR)
- [Diário de desenvolvimento da v2 à v46](#diário-de-desenvolvimento)

![A janela do trem em celular, dobrável, tablet e computador](previews/winter-train-v39-responsive.png)

Deslize sobre o vidro para espalhar a geada. Com a janela congelada, dá para alternar entre **gelo fosco** e **gelo transparente**.

Quando a geada desacelera, os estalos cedem lugar ao som mais suave dos raminhos crescendo na borda.

Para testar no seu computador, baixe o repositório e abra [index.html](index.html) no navegador. As versões anteriores estão na [pasta versions](versions/).

## Diário de desenvolvimento

Escolha uma prévia para abrir aquela versão da janela.

### v2–v7 · Primeira geada e três camadas de gelo

#### v2

[![Prévia de v2](previews/readme/v2-before-and-after.webp)](https://wow2658.github.io/winter-train-frost/play/?lang=pt-BR&v=v2)

A primeira janela arqueada com geada, iniciada no metrô.

**[Testar v2](https://wow2658.github.io/winter-train-frost/play/?lang=pt-BR&v=v2)**

[Ler as notas de desenvolvimento em coreano](README.md#v2)

#### v3

[![Prévia de v3](previews/window-frost-v3-preview.png)](https://wow2658.github.io/winter-train-frost/play/?lang=pt-BR&v=v3)

A geada não some mais ao tocar durante o degelo. Os ramos crescem a partir do toque.

**[Testar v3](https://wow2658.github.io/winter-train-frost/play/?lang=pt-BR&v=v3)**

[Ler as notas de desenvolvimento em coreano](README.md#v3)

#### v4

[![Prévia de v4](previews/window-frost-v4-preview.png)](https://wow2658.github.io/winter-train-frost/play/?lang=pt-BR&v=v4)

O gelo avança da moldura para dentro e fecha a área clara no centro.

**[Testar v4](https://wow2658.github.io/winter-train-frost/play/?lang=pt-BR&v=v4)**

[Ler as notas de desenvolvimento em coreano](README.md#v4)

#### v5

[![Prévia de v5](previews/window-frost-v5-preview.png)](https://wow2658.github.io/winter-train-frost/play/?lang=pt-BR&v=v5)

A textura de gelo em close deixa a lua e a luz quente visíveis mesmo atrás do gelo espesso.

**[Testar v5](https://wow2658.github.io/winter-train-frost/play/?lang=pt-BR&v=v5)**

[Ler as notas de desenvolvimento em coreano](README.md#v5)

#### v6

[![Prévia de v6](previews/window-frost-v6-growth.gif)](https://wow2658.github.io/winter-train-frost/play/?lang=pt-BR&v=v6)

Três camadas separam os ramos em crescimento, a película fina e o gelo espesso.

**[Testar v6](https://wow2658.github.io/winter-train-frost/play/?lang=pt-BR&v=v6)**

[Ler as notas de desenvolvimento em coreano](README.md#v6)

##### Testes entre v6 e v7

###### Teste de camadas

[![Prévia de Teste de camadas](previews/window-frost-layer-study.gif)](https://wow2658.github.io/winter-train-frost/play/?lang=pt-BR&v=layer-study)

Os ramos e a película fina começam juntos. O gelo espesso cobre os grandes ramos laterais.

**[Testar Teste de camadas](https://wow2658.github.io/winter-train-frost/play/?lang=pt-BR&v=layer-study)**

[Ler as notas de desenvolvimento em coreano](README.md#3층-시안)

###### Teste de velocidade e detalhe

[![Prévia de Teste de velocidade e detalhe](previews/window-frost-mid-study.png)](https://wow2658.github.io/winter-train-frost/play/?lang=pt-BR&v=mid-study)

A geada se espalha mais rápido e recupera parte dos cristais diagonais e dos detalhes perto das luzes.

**[Testar Teste de velocidade e detalhe](https://wow2658.github.io/winter-train-frost/play/?lang=pt-BR&v=mid-study)**

[Ler as notas de desenvolvimento em coreano](README.md#속도디테일-중간-시안)

###### Teste da frente de congelamento

[![Prévia de Teste da frente de congelamento](previews/window-frost-front-study.gif)](https://wow2658.github.io/winter-train-frost/play/?lang=pt-BR&v=front-study)

A velocidade varia conforme a direção. A película fina surge na raiz quando os ramos começam a crescer.

**[Testar Teste da frente de congelamento](https://wow2658.github.io/winter-train-frost/play/?lang=pt-BR&v=front-study)**

[Ler as notas de desenvolvimento em coreano](README.md#결빙-전선-시안)

###### Teste de crescimento simultâneo

[![Prévia de Teste de crescimento simultâneo](previews/window-frost-sync-first-frame.png)](https://wow2658.github.io/winter-train-frost/play/?lang=pt-BR&v=sync-study)

Os ramos e a película fina aparecem no mesmo quadro.

**[Testar Teste de crescimento simultâneo](https://wow2658.github.io/winter-train-frost/play/?lang=pt-BR&v=sync-study)**

[Ler as notas de desenvolvimento em coreano](README.md#동시-시작-시안)

#### v7

[![Prévia de v7](previews/winter-train-window-v7-preview.png)](https://wow2658.github.io/winter-train-frost/play/?lang=pt-BR&v=v7)

Uma película preenche os espaços. Cada toque cria um formato diferente e surge a estação na montanha.

**[Testar v7](https://wow2658.github.io/winter-train-frost/play/?lang=pt-BR&v=v7)**

[Ler as notas de desenvolvimento em coreano](README.md#v7)

### v8–v16 · A janela do trem e uma frente contínua

#### v8

[![Prévia de v8](previews/winter-train-v7-v8-tap.png)](https://wow2658.github.io/winter-train-frost/play/?lang=pt-BR&v=v8)

Os primeiros ramos ficam mais longos e a película inicial cobre uma área maior.

**[Testar v8](https://wow2658.github.io/winter-train-frost/play/?lang=pt-BR&v=v8)**

[Ler as notas de desenvolvimento em coreano](README.md#v8)

#### v9

[![Prévia de v9](previews/winter-train-v8-v9-ice-film.png)](https://wow2658.github.io/winter-train-frost/play/?lang=pt-BR&v=v9)

A película perde o formato quadrado e ganha curvas diferentes entre os ramos.

**[Testar v9](https://wow2658.github.io/winter-train-frost/play/?lang=pt-BR&v=v9)**

[Ler as notas de desenvolvimento em coreano](README.md#v9)

#### v10

[![Prévia de v10](previews/winter-train-v10-film-sweep.gif)](https://wow2658.github.io/winter-train-frost/play/?lang=pt-BR&v=v10)

A luz passa uma vez entre os ramos e deixa uma película fina para trás.

**[Testar v10](https://wow2658.github.io/winter-train-frost/play/?lang=pt-BR&v=v10)**

[Ler as notas de desenvolvimento em coreano](README.md#v10)

#### v11

[![Prévia de v11](previews/winter-train-v11-brief-glow.gif)](https://wow2658.github.io/winter-train-frost/play/?lang=pt-BR&v=v11)

O brilho fica separado da película para apagar primeiro.

**[Testar v11](https://wow2658.github.io/winter-train-frost/play/?lang=pt-BR&v=v11)**

[Ler as notas de desenvolvimento em coreano](README.md#v11)

#### v12

[![Prévia de v12](previews/winter-train-v12-single-sweep.gif)](https://wow2658.github.io/winter-train-frost/play/?lang=pt-BR&v=v12)

O brilho é sincronizado. A análise de dois segundos mostra ramos surgindo com atraso nas células vizinhas.

**[Testar v12](https://wow2658.github.io/winter-train-frost/play/?lang=pt-BR&v=v12)**

[Ler as notas de desenvolvimento em coreano](README.md#v12)

#### v13

[![Prévia de v13](previews/winter-train-v13-continuous-freeze.gif)](https://wow2658.github.io/winter-train-frost/play/?lang=pt-BR&v=v13)

Os brotos agendados nas células vizinhas são removidos. O primeiro toque determina a propagação.

**[Testar v13](https://wow2658.github.io/winter-train-frost/play/?lang=pt-BR&v=v13)**

[Ler as notas de desenvolvimento em coreano](README.md#v13)

#### v14

[![Prévia de v14](previews/winter-train-v14-one-start.gif)](https://wow2658.github.io/winter-train-frost/play/?lang=pt-BR&v=v14)

Os dois inícios aparentes viram uma frente contínua de gelo.

**[Testar v14](https://wow2658.github.io/winter-train-frost/play/?lang=pt-BR&v=v14)**

[Ler as notas de desenvolvimento em coreano](README.md#v14)

#### v15

[![Prévia de v15](previews/winter-train-v15-frost-tips.png)](https://wow2658.github.io/winter-train-frost/play/?lang=pt-BR&v=v15)

Algumas pontas curtas e agudas saem da borda arredondada.

**[Testar v15](https://wow2658.github.io/winter-train-frost/play/?lang=pt-BR&v=v15)**

[Ler as notas de desenvolvimento em coreano](README.md#v15)

#### v16

[![Prévia de v16](previews/winter-train-v16-connected-tips.gif)](https://wow2658.github.io/winter-train-frost/play/?lang=pt-BR&v=v16)

Pontas mais longas e brilhantes e menos brotos distantes entram no teste. A comparação leva de volta à v15.

**[Testar v16](https://wow2658.github.io/winter-train-frost/play/?lang=pt-BR&v=v16)**

[Ler as notas de desenvolvimento em coreano](README.md#v16)

### v17–v25 · Superfície do gelo, degelo e ramos ligados

#### v17

[![Prévia de v17](previews/winter-train-v15-v17-rough-ice.png)](https://wow2658.github.io/winter-train-frost/play/?lang=pt-BR&v=v17)

O formato da v15 volta e o gelo mais antigo ganha uma textura seca e áspera.

**[Testar v17](https://wow2658.github.io/winter-train-frost/play/?lang=pt-BR&v=v17)**

[Ler as notas de desenvolvimento em coreano](README.md#v17)

#### v18

[![Prévia de v18](previews/winter-train-v18-balanced-ice.png)](https://wow2658.github.io/winter-train-frost/play/?lang=pt-BR&v=v18)

A borda fica clara e o interior fica áspero, deixando passar a luz da estação.

**[Testar v18](https://wow2658.github.io/winter-train-frost/play/?lang=pt-BR&v=v18)**

[Ler as notas de desenvolvimento em coreano](README.md#v18)

#### v19

[![Prévia de v19](previews/winter-train-v19-thaw-comparison.png)](https://wow2658.github.io/winter-train-frost/play/?lang=pt-BR&v=v19)

O degelo perde o aspecto de vídeo invertido, mas o gelo ainda parece sumir de uma vez.

**[Testar v19](https://wow2658.github.io/winter-train-frost/play/?lang=pt-BR&v=v19)**

[Ler as notas de desenvolvimento em coreano](README.md#v19)

#### v20

[![Prévia de v20](previews/winter-train-v20-patch-thaw.png)](https://wow2658.github.io/winter-train-frost/play/?lang=pt-BR&v=v20)

O degelo começa em vários pontos e a segunda camada fina fica visível por mais tempo.

**[Testar v20](https://wow2658.github.io/winter-train-frost/play/?lang=pt-BR&v=v20)**

[Ler as notas de desenvolvimento em coreano](README.md#v20)

#### v21

[![Prévia de v21](previews/winter-train-v21-pattern-comparison.png)](https://wow2658.github.io/winter-train-frost/play/?lang=pt-BR&v=v21)

As áreas de degelo e o contorno variam para quebrar as diagonais repetidas.

**[Testar v21](https://wow2658.github.io/winter-train-frost/play/?lang=pt-BR&v=v21)**

[Ler as notas de desenvolvimento em coreano](README.md#v21)

#### v22

[![Prévia de v22](previews/winter-train-v22-crystal-surface.png)](https://wow2658.github.io/winter-train-frost/play/?lang=pt-BR&v=v22)

Uma textura RGB combina placas angulosas e densidade de geada para variar a superfície.

**[Testar v22](https://wow2658.github.io/winter-train-frost/play/?lang=pt-BR&v=v22)**

[Ler as notas de desenvolvimento em coreano](README.md#v22)

#### v23

[![Prévia de v23](previews/winter-train-v23-growing-crystals.gif)](https://wow2658.github.io/winter-train-frost/play/?lang=pt-BR&v=v23)

Cristais crescem separados e acabam parecendo grãos.

**[Testar v23](https://wow2658.github.io/winter-train-frost/play/?lang=pt-BR&v=v23)**

[Ler as notas de desenvolvimento em coreano](README.md#v23)

#### v24

[![Prévia de v24](previews/winter-train-v24-connected-rime.gif)](https://wow2658.github.io/winter-train-frost/play/?lang=pt-BR&v=v24)

A geada passa a crescer nas pontas e junções dos ramos já formados.

**[Testar v24](https://wow2658.github.io/winter-train-frost/play/?lang=pt-BR&v=v24)**

[Ler as notas de desenvolvimento em coreano](README.md#v24)

#### v25

[![Prévia de v25](previews/winter-train-v25-edge-and-branches.png)](https://wow2658.github.io/winter-train-frost/play/?lang=pt-BR&v=v25)

O tempo de chegada da película mantém as pontas próximas da borda do gelo.

**[Testar v25](https://wow2658.github.io/winter-train-frost/play/?lang=pt-BR&v=v25)**

[Ler as notas de desenvolvimento em coreano](README.md#v25)

### v26–v33 · Resposta ao toque e acabamentos do gelo

#### v26

[![Prévia de v26](previews/winter-train-v26-play-comparison.png)](https://wow2658.github.io/winter-train-frost/play/?lang=pt-BR&v=v26)

Um seletor permite comparar o congelamento parcial com a propagação contínua.

**[Testar v26](https://wow2658.github.io/winter-train-frost/play/?lang=pt-BR&v=v26)**

[Ler as notas de desenvolvimento em coreano](README.md#v26)

#### v27

[![Prévia de v27](previews/winter-train-v27-translucent-frost.png)](https://wow2658.github.io/winter-train-frost/play/?lang=pt-BR&v=v27)

As manchas que apareciam de repente com toques próximos são corrigidas. O gelo se espalha e depois avança devagar.

**[Testar v27](https://wow2658.github.io/winter-train-frost/play/?lang=pt-BR&v=v27)**

[Ler as notas de desenvolvimento em coreano](README.md#v27)

#### v28

[![Prévia de v28](previews/winter-train-v28-clear-ice.png)](https://wow2658.github.io/winter-train-frost/play/?lang=pt-BR&v=v28)

A estação e as árvores ficam mais nítidas. Os ramos novos são brancos e aos poucos perdem brilho.

**[Testar v28](https://wow2658.github.io/winter-train-frost/play/?lang=pt-BR&v=v28)**

[Ler as notas de desenvolvimento em coreano](README.md#v28)

#### v29

[![Prévia de v29](previews/readme/winter-train-v29-growing-rim.webp)](https://wow2658.github.io/winter-train-frost/play/?lang=pt-BR&v=v29)

Os clarões soltos formam uma só frente irregular. Perto das luzes, a geada ganha detalhe no interior.

**[Testar v29](https://wow2658.github.io/winter-train-frost/play/?lang=pt-BR&v=v29)**

[Ler as notas de desenvolvimento em coreano](README.md#v29)

#### v30

[![Prévia de v30](previews/readme/winter-train-v30-frosted-transmission.webp)](https://wow2658.github.io/winter-train-frost/play/?lang=pt-BR&v=v30)

O gelo espesso espalha mais a luz e muda a paisagem vista pelo vidro.

**[Testar v30](https://wow2658.github.io/winter-train-frost/play/?lang=pt-BR&v=v30)**

[Ler as notas de desenvolvimento em coreano](README.md#v30)

#### v31

[![Prévia de v31](previews/winter-train-v31-lit-ice-comparison.png)](https://wow2658.github.io/winter-train-frost/play/?lang=pt-BR&v=v31)

A luz continua suave e os pontos brilhantes viram veios finos e contínuos.

**[Testar v31](https://wow2658.github.io/winter-train-frost/play/?lang=pt-BR&v=v31)**

[Ler as notas de desenvolvimento em coreano](README.md#v31)

#### v32

[![Prévia de v32](previews/readme/winter-train-v32-growing-and-setting.webp)](https://wow2658.github.io/winter-train-frost/play/?lang=pt-BR&v=v32)

A frente brilha em azul. A textura da v22 se firma pouco depois que ela passa.

**[Testar v32](https://wow2658.github.io/winter-train-frost/play/?lang=pt-BR&v=v32)**

[Ler as notas de desenvolvimento em coreano](README.md#v32)

#### v33

[![Prévia de v33](previews/readme/winter-train-v33-branch-frost.webp)](https://wow2658.github.io/winter-train-frost/play/?lang=pt-BR&v=v33)

Os cristais se firmam sobre os ramos e deixam agulhas finas e pequenos entalhes na borda.

**[Testar v33](https://wow2658.github.io/winter-train-frost/play/?lang=pt-BR&v=v33)**

[Ler as notas de desenvolvimento em coreano](README.md#v33)

### v34–v40 · Flocos de neve e telas responsivas

#### v34

[![Prévia de v34](previews/winter-train-v34-first-snowflake-comparison.png)](https://wow2658.github.io/winter-train-frost/play/?lang=pt-BR&v=v34)

Os cristais ficam mais visíveis ao se firmar e o primeiro floco ganha mais ramificações.

**[Testar v34](https://wow2658.github.io/winter-train-frost/play/?lang=pt-BR&v=v34)**

[Ler as notas de desenvolvimento em coreano](README.md#v34)

#### v35

[![Prévia de v35](previews/readme/winter-train-v35-snowflake-hold.webp)](https://wow2658.github.io/winter-train-frost/play/?lang=pt-BR&v=v35)

O primeiro floco fica brilhante por mais tempo e vai perdendo o brilho devagar.

**[Testar v35](https://wow2658.github.io/winter-train-frost/play/?lang=pt-BR&v=v35)**

[Ler as notas de desenvolvimento em coreano](README.md#v35)

#### v36

[![Prévia de v36](previews/readme/winter-train-v36-snowflake-imprint.webp)](https://wow2658.github.io/winter-train-frost/play/?lang=pt-BR&v=v36)

O primeiro floco cresce de junção em junção e deixa uma marca sutil depois que o brilho some.

**[Testar v36](https://wow2658.github.io/winter-train-frost/play/?lang=pt-BR&v=v36)**

[Ler as notas de desenvolvimento em coreano](README.md#v36)

#### v37

[![Prévia de v37](previews/readme/winter-train-v37-original-ice-growth.webp)](https://wow2658.github.io/winter-train-frost/play/?lang=pt-BR&v=v37)

A textura original em tamanho completo revela as placas de gelo e suas bordas.

**[Testar v37](https://wow2658.github.io/winter-train-frost/play/?lang=pt-BR&v=v37)**

[Ler as notas de desenvolvimento em coreano](README.md#v37)

#### v38

[![Prévia de v38](previews/winter-train-v38-mist-vs-clear.png)](https://wow2658.github.io/winter-train-frost/play/?lang=pt-BR&v=v38)

Dá para alternar entre gelo fosco e transparente na mesma janela congelada.

**[Testar v38](https://wow2658.github.io/winter-train-frost/play/?lang=pt-BR&v=v38)**

[Ler as notas de desenvolvimento em coreano](README.md#v38)

#### v39

[![Prévia de v39](previews/winter-train-v39-responsive.png)](https://wow2658.github.io/winter-train-frost/play/?lang=pt-BR&v=v39)

Os controles se adaptam a celulares, dobráveis, tablets e computadores. Girar a tela mantém o gelo.

**[Testar v39](https://wow2658.github.io/winter-train-frost/play/?lang=pt-BR&v=v39)**

[Ler as notas de desenvolvimento em coreano](README.md#v39)

#### v40

[![Prévia de v40](previews/readme/winter-train-v40-late-edge-growth.webp)](https://wow2658.github.io/winter-train-frost/play/?lang=pt-BR&v=v40)

Quando o gelo desacelera, ramos curtos de geada crescem na borda.

**[Testar v40](https://wow2658.github.io/winter-train-frost/play/?lang=pt-BR&v=v40)**

[Ler as notas de desenvolvimento em coreano](README.md#v40)

### v41–v46 · Estalos do gelo

#### v41

[![Prévia de v41](previews/readme/v41-growth.webp)](https://wow2658.github.io/winter-train-frost/play/?lang=pt-BR&v=v41)

A borda ganha ramificações finas. Entram sons de toque, crescimento, congelamento e degelo.

**[Testar v41](https://wow2658.github.io/winter-train-frost/play/?lang=pt-BR&v=v41)**\
[Crescimento da borda com som](previews/winter-train-v41-edge-with-sound.mp4)

[Ler as notas de desenvolvimento em coreano](README.md#v41)

#### v42

[![Prévia de v42](previews/readme/v42-growth.webp)](https://wow2658.github.io/winter-train-frost/play/?lang=pt-BR&v=v42)

O crescimento na borda usa o estalo de gelo da faixa 09.

**[Testar v42](https://wow2658.github.io/winter-train-frost/play/?lang=pt-BR&v=v42)**\
[Trecho do som original](previews/winter-train-v42-ice-track09-preview.wav)

[Ler as notas de desenvolvimento em coreano](README.md#v42)

#### v43

[![Prévia de v43](previews/readme/v43-growth.webp)](https://wow2658.github.io/winter-train-frost/play/?lang=pt-BR&v=v43)

O primeiro floco e a borda tardia usam seis trechos diferentes da mesma gravação cada um.

**[Testar v43](https://wow2658.github.io/winter-train-frost/play/?lang=pt-BR&v=v43)**\
[Estalos do início e da borda](previews/winter-train-v43-ice-variations.wav)

[Ler as notas de desenvolvimento em coreano](README.md#v43)

#### v44

[![Prévia de v44](previews/readme/v44-growth.webp)](https://wow2658.github.io/winter-train-frost/play/?lang=pt-BR&v=v44)

Toques seguidos se sobrepõem menos. O silêncio durante o crescimento faz o toque soar como um passo.

**[Testar v44](https://wow2658.github.io/winter-train-frost/play/?lang=pt-BR&v=v44)**\
[Toques isolados e seguidos](previews/winter-train-v44-ice-rapid-clicks.wav)

[Ler as notas de desenvolvimento em coreano](README.md#v44)

#### v45

[![Prévia de v45](previews/readme/v45-growth.webp)](https://wow2658.github.io/winter-train-frost/play/?lang=pt-BR&v=v45)

**Versão escolhida.** O gelo estala enquanto a geada se espalha. Depois, fica o som mais suave da borda.

**[Testar v45](https://wow2658.github.io/winter-train-frost/play/?lang=pt-BR&v=v45)**\
[Som completo depois de um toque](previews/winter-train-v45-freezing-growth.wav)

[Ler as notas de desenvolvimento em coreano](README.md#v45)

#### v46

[![Prévia de v46](previews/readme/v46-growth.webp)](https://wow2658.github.io/winter-train-frost/play/?lang=pt-BR&v=v46)

Estalos irregulares ficam mais espaçados à medida que o gelo desacelera. Depois da comparação, a v45 é mantida.

**[Testar v46](https://wow2658.github.io/winter-train-frost/play/?lang=pt-BR&v=v46)**\
[Comparação de áudio · a v46 começa em 8,6 s](previews/winter-train-v45-v46-audio-comparison.wav)

[Ler as notas de desenvolvimento em coreano](README.md#v46)

## Licença

O código é publicado sob a [licença MIT](LICENSE). O [aviso de créditos e uso](NOTICE.md) traz as fontes e condições de uso das imagens e dos sons incluídos nos arquivos HTML.

## Créditos

- Os estalos usam trechos editados da faixa 09 de ALL SOUND EFFECT. [Vídeo do autor](https://www.youtube.com/watch?v=OcaoD_MsE1Q&t=81s) · [Pasta original de download](https://drive.google.com/drive/folders/1OP3KdueMz8FIaTTN5EKkRZbm5mrVpxXQ)
- O fundo da estação e as texturas de gelo foram criados durante o desenvolvimento. [Fundo e texturas](assets/)
