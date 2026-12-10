# 冬の列車の窓

[한국어](README.md) · [English](README.en.md) · [日本語](README.ja.md)\
[简体中文](README.zh-CN.md) · [Español](README.es.md) · [Deutsch](README.de.md)\
[Português (Brasil)](README.pt-BR.md) · [Français](README.fr.md)\
[Bahasa Indonesia](README.id.md) · [Tiếng Việt](README.vi.md)

- [45のバージョンと4つの試作を体験](https://wow2658.github.io/winter-train-frost/play/?lang=ja)
- [v2〜v46の開発記録（韓国語）](README.md#개발-기록)

![スマホ、折りたたみ端末、タブレット、PCで開いた列車の窓](previews/winter-train-v39-responsive.png)

窓をクリックしたり、タップしたり、すっとドラッグしたりすると霜が広がるエフェクトを作ってみました。<br>
氷は**白く曇った氷**と**透明な氷**の2種類を作りました。

[**wow2658.github.io/winter-train-frost/**](https://wow2658.github.io/winter-train-frost/?lang=ja)

簡単そうに見えるんですが、まだワンクリックではできないですね……結局50回も直しました。

ローカルで試すには、リポジトリをダウンロードしてブラウザーで [index.html](index.html) を開く。以前のバージョンの HTML は [versions フォルダー](versions/) にある。

## 開発記録

プレビューを選ぶと、そのバージョンの窓が開く。

### v2〜v7 · 列車の窓ができるまで

#### v2

[![v2のプレビュー](previews/readme/v2-before-and-after.webp)](https://wow2658.github.io/winter-train-frost/play/?lang=ja&v=v2)

地下鉄で作り始めた、アーチ形の窓と最初の霜の表現。

**[v2 を体験](https://wow2658.github.io/winter-train-frost/play/?lang=ja&v=v2)**

[詳しい開発記録（韓国語）](README.md#v2)

#### v3

[![v3のプレビュー](previews/window-frost-v3-preview.png)](https://wow2658.github.io/winter-train-frost/play/?lang=ja&v=v3)

融解中にタップすると霜が消える不具合を修正。触れた場所から枝が伸びる。

**[v3 を体験](https://wow2658.github.io/winter-train-frost/play/?lang=ja&v=v3)**

[詳しい開発記録（韓国語）](README.md#v3)

#### v4

[![v4のプレビュー](previews/window-frost-v4-preview.png)](https://wow2658.github.io/winter-train-frost/play/?lang=ja&v=v4)

窓枠から結氷の境界が内側へ進み、中央の透明な部分を狭める。

**[v4 を体験](https://wow2658.github.io/winter-train-frost/play/?lang=ja&v=v4)**

[詳しい開発記録（韓国語）](README.md#v4)

#### v5

[![v5のプレビュー](previews/window-frost-v5-preview.png)](https://wow2658.github.io/winter-train-frost/play/?lang=ja&v=v5)

氷の接写テクスチャを追加し、厚い氷越しにも月と暖色の光を残した。

**[v5 を体験](https://wow2658.github.io/winter-train-frost/play/?lang=ja&v=v5)**

[詳しい開発記録（韓国語）](README.md#v5)

#### v6

[![v6のプレビュー](previews/window-frost-v6-growth.gif)](https://wow2658.github.io/winter-train-frost/play/?lang=ja&v=v6)

伸びる枝、薄い氷膜、厚い氷の三層に分けた。

**[v6 を体験](https://wow2658.github.io/winter-train-frost/play/?lang=ja&v=v6)**

[詳しい開発記録（韓国語）](README.md#v6)

##### v6 と v7 の間に作った4つの試作

###### 三層の試作

[![三層の試作のプレビュー](previews/window-frost-layer-study.gif)](https://wow2658.github.io/winter-train-frost/play/?lang=ja&v=layer-study)

枝と薄い氷膜が同時に伸び始める。大きな横枝は厚い氷で覆った。

**[三層の試作を体験](https://wow2658.github.io/winter-train-frost/play/?lang=ja&v=layer-study)**

[詳しい開発記録（韓国語）](README.md#3층-시안)

###### 速度と細部の中間案

[![速度と細部の中間案のプレビュー](previews/window-frost-mid-study.png)](https://wow2658.github.io/winter-train-frost/play/?lang=ja&v=mid-study)

霜が広がる速度を上げ、斜めに伸びる結晶と明かりの近くの細部を一部戻した。

**[速度と細部の中間案を体験](https://wow2658.github.io/winter-train-frost/play/?lang=ja&v=mid-study)**

[詳しい開発記録（韓国語）](README.md#속도디테일-중간-시안)

###### 結氷の境界案

[![結氷の境界案のプレビュー](previews/window-frost-front-study.gif)](https://wow2658.github.io/winter-train-frost/play/?lang=ja&v=front-study)

方向ごとに広がる速度を変え、枝が伸び始めると根元に薄い氷膜ができるようにした。

**[結氷の境界案を体験](https://wow2658.github.io/winter-train-frost/play/?lang=ja&v=front-study)**

[詳しい開発記録（韓国語）](README.md#결빙-전선-시안)

###### 同時成長案

[![同時成長案のプレビュー](previews/window-frost-sync-first-frame.png)](https://wow2658.github.io/winter-train-frost/play/?lang=ja&v=sync-study)

枝と薄い氷膜を同じフレームで描いた。

**[同時成長案を体験](https://wow2658.github.io/winter-train-frost/play/?lang=ja&v=sync-study)**

[詳しい開発記録（韓国語）](README.md#동시-시작-시안)

#### v7

[![v7のプレビュー](previews/winter-train-window-v7-preview.png)](https://wow2658.github.io/winter-train-frost/play/?lang=ja&v=v7)

枝の間を薄い氷膜が埋め、タップごとに形が変わる。山の駅と列車の窓を追加。

**[v7 を体験](https://wow2658.github.io/winter-train-frost/play/?lang=ja&v=v7)**

[詳しい開発記録（韓国語）](README.md#v7)

### v8〜v16 · 一度に広がる霜

#### v8

[![v8のプレビュー](previews/winter-train-v7-v8-tap.png)](https://wow2658.github.io/winter-train-frost/play/?lang=ja&v=v8)

最初の枝を長く伸ばし、薄い氷膜が広い範囲から始まるようにした。

**[v8 を体験](https://wow2658.github.io/winter-train-frost/play/?lang=ja&v=v8)**

[詳しい開発記録（韓国語）](README.md#v8)

#### v9

[![v9のプレビュー](previews/winter-train-v8-v9-ice-film.png)](https://wow2658.github.io/winter-train-frost/play/?lang=ja&v=v9)

四角く見えた氷膜を、枝ごとに異なるカーブへ変えた。

**[v9 を体験](https://wow2658.github.io/winter-train-frost/play/?lang=ja&v=v9)**

[詳しい開発記録（韓国語）](README.md#v9)

#### v10

[![v10のプレビュー](previews/winter-train-v10-film-sweep.gif)](https://wow2658.github.io/winter-train-frost/play/?lang=ja&v=v10)

枝の間を光が一度だけ外へ走り、あとに薄い氷膜を残す。

**[v10 を体験](https://wow2658.github.io/winter-train-frost/play/?lang=ja&v=v10)**

[詳しい開発記録（韓国語）](README.md#v10)

#### v11

[![v11のプレビュー](previews/winter-train-v11-brief-glow.gif)](https://wow2658.github.io/winter-train-frost/play/?lang=ja&v=v11)

光と氷膜を分け、光だけ先に消えるようにした。

**[v11 を体験](https://wow2658.github.io/winter-train-frost/play/?lang=ja&v=v11)**

[詳しい開発記録（韓国語）](README.md#v11)

#### v12

[![v12のプレビュー](previews/winter-train-v12-single-sweep.gif)](https://wow2658.github.io/winter-train-frost/play/?lang=ja&v=v12)

光のタイミングをそろえた。2秒間の追跡で、周辺セルの枝が遅れて伸び始めると分かった。

**[v12 を体験](https://wow2658.github.io/winter-train-frost/play/?lang=ja&v=v12)**

[詳しい開発記録（韓国語）](README.md#v12)

#### v13

[![v13のプレビュー](previews/winter-train-v13-continuous-freeze.gif)](https://wow2658.github.io/winter-train-frost/play/?lang=ja&v=v13)

周辺セルの新しい枝を予約する処理を外し、最初のタップからの到達時刻で広がりをつないだ。

**[v13 を体験](https://wow2658.github.io/winter-train-frost/play/?lang=ja&v=v13)**

[詳しい開発記録（韓国語）](README.md#v13)

#### v14

[![v14のプレビュー](previews/winter-train-v14-one-start.gif)](https://wow2658.github.io/winter-train-frost/play/?lang=ja&v=v14)

二度始まって見えた氷膜を、一続きの成長にまとめた。

**[v14 を体験](https://wow2658.github.io/winter-train-frost/play/?lang=ja&v=v14)**

[詳しい開発記録（韓国語）](README.md#v14)

#### v15

[![v15のプレビュー](previews/winter-train-v15-frost-tips.png)](https://wow2658.github.io/winter-train-frost/play/?lang=ja&v=v15)

丸い氷膜のところどころから、短くとがった霜の先が出るようにした。

**[v15 を体験](https://wow2658.github.io/winter-train-frost/play/?lang=ja&v=v15)**

[詳しい開発記録（韓国語）](README.md#v15)

#### v16

[![v16のプレビュー](previews/winter-train-v16-connected-tips.gif)](https://wow2658.github.io/winter-train-frost/play/?lang=ja&v=v16)

先を長く明るくし、離れた位置の霜を減らした。比較して v15 に戻した。

**[v16 を体験](https://wow2658.github.io/winter-train-frost/play/?lang=ja&v=v16)**

[詳しい開発記録（韓国語）](README.md#v16)

### v17〜v25 · 霜の模様と結晶の成長

#### v17

[![v17のプレビュー](previews/winter-train-v15-v17-rough-ice.png)](https://wow2658.github.io/winter-train-frost/play/?lang=ja&v=v17)

v15 の形に戻し、内側の氷に乾いた粗い結晶を加えた。

**[v17 を体験](https://wow2658.github.io/winter-train-frost/play/?lang=ja&v=v17)**

[詳しい開発記録（韓国語）](README.md#v17)

#### v18

[![v18のプレビュー](previews/winter-train-v18-balanced-ice.png)](https://wow2658.github.io/winter-train-frost/play/?lang=ja&v=v18)

端は透明で、先に凍った内側は粗くし、駅の灯りが透けるようにした。

**[v18 を体験](https://wow2658.github.io/winter-train-frost/play/?lang=ja&v=v18)**

[詳しい開発記録（韓国語）](README.md#v18)

#### v19

[![v19のプレビュー](previews/winter-train-v19-thaw-comparison.png)](https://wow2658.github.io/winter-train-frost/play/?lang=ja&v=v19)

融解が逆再生のように見えるのを抑えたが、氷が一斉に消える印象は残った。

**[v19 を体験](https://wow2658.github.io/winter-train-frost/play/?lang=ja&v=v19)**

[詳しい開発記録（韓国語）](README.md#v19)

#### v20

[![v20のプレビュー](previews/winter-train-v20-patch-thaw.png)](https://wow2658.github.io/winter-train-frost/play/?lang=ja&v=v20)

いくつかの場所から融かし、薄い第2層が見える時間を延ばした。

**[v20 を体験](https://wow2658.github.io/winter-train-frost/play/?lang=ja&v=v20)**

[詳しい開発記録（韓国語）](README.md#v20)

#### v21

[![v21のプレビュー](previews/winter-train-v21-pattern-comparison.png)](https://wow2658.github.io/winter-train-frost/play/?lang=ja&v=v21)

融ける斑点と氷の輪郭を不規則にし、斜めの模様の繰り返しを抑えた。

**[v21 を体験](https://wow2658.github.io/winter-train-frost/play/?lang=ja&v=v21)**

[詳しい開発記録（韓国語）](README.md#v21)

#### v22

[![v22のプレビュー](previews/winter-train-v22-crystal-surface.png)](https://wow2658.github.io/winter-train-frost/play/?lang=ja&v=v22)

角ばった氷の板と霜の密度をRGBテクスチャにまとめ、凍った面の模様に変化をつけた。

**[v22 を体験](https://wow2658.github.io/winter-train-frost/play/?lang=ja&v=v22)**

[詳しい開発記録（韓国語）](README.md#v22)

#### v23

[![v23のプレビュー](previews/winter-train-v23-growing-crystals.gif)](https://wow2658.github.io/winter-train-frost/play/?lang=ja&v=v23)

固定テクスチャを外して一つずつ結晶を育てたが、小さな粒が散ったように見えた。

**[v23 を体験](https://wow2658.github.io/winter-train-frost/play/?lang=ja&v=v23)**

[詳しい開発記録（韓国語）](README.md#v23)

#### v24

[![v24のプレビュー](previews/winter-train-v24-connected-rime.gif)](https://wow2658.github.io/winter-train-frost/play/?lang=ja&v=v24)

ばらばらの粒をやめ、先に生えた枝の先端や節から霜をつないだ。

**[v24 を体験](https://wow2658.github.io/winter-train-frost/play/?lang=ja&v=v24)**

[詳しい開発記録（韓国語）](README.md#v24)

#### v25

[![v25のプレビュー](previews/winter-train-v25-edge-and-branches.png)](https://wow2658.github.io/winter-train-frost/play/?lang=ja&v=v25)

枝の先が進みすぎないよう、氷膜が届く時刻に合わせた。

**[v25 を体験](https://wow2658.github.io/winter-train-frost/play/?lang=ja&v=v25)**

[詳しい開発記録（韓国語）](README.md#v25)

### v26〜v33 · 繰り返し凍らせる操作と氷越しの光

#### v26

[![v26のプレビュー](previews/winter-train-v26-play-comparison.png)](https://wow2658.github.io/winter-train-frost/play/?lang=ja&v=v26)

部分だけが凍る方式と、広がり続ける方式を切り替えて比べられるようにした。

**[v26 を体験](https://wow2658.github.io/winter-train-frost/play/?lang=ja&v=v26)**

[詳しい開発記録（韓国語）](README.md#v26)

#### v27

[![v27のプレビュー](previews/winter-train-v27-translucent-frost.png)](https://wow2658.github.io/winter-train-frost/play/?lang=ja&v=v27)

連打時に隣が急に凍るのを修正。広がったあと、ごくゆっくり進むようにした。

**[v27 を体験](https://wow2658.github.io/winter-train-frost/play/?lang=ja&v=v27)**

[詳しい開発記録（韓国語）](README.md#v27)

#### v28

[![v28のプレビュー](previews/winter-train-v28-clear-ice.png)](https://wow2658.github.io/winter-train-frost/play/?lang=ja&v=v28)

駅と木をよく見えるようにし、新しい白い枝が時間とともに薄くなるようにした。

**[v28 を体験](https://wow2658.github.io/winter-train-frost/play/?lang=ja&v=v28)**

[詳しい開発記録（韓国語）](README.md#v28)

#### v29

[![v29のプレビュー](previews/readme/winter-train-v29-growing-rim.webp)](https://wow2658.github.io/winter-train-frost/play/?lang=ja&v=v29)

点々と光る枝を一つの不規則な境界に見せ、灯りの近くに内側の霜を加えた。

**[v29 を体験](https://wow2658.github.io/winter-train-frost/play/?lang=ja&v=v29)**

[詳しい開発記録（韓国語）](README.md#v29)

#### v30

[![v30のプレビュー](previews/readme/winter-train-v30-frosted-transmission.webp)](https://wow2658.github.io/winter-train-frost/play/?lang=ja&v=v30)

厚い氷を通る光を広く散らし、凍った窓越しに見える感じを強めた。

**[v30 を体験](https://wow2658.github.io/winter-train-frost/play/?lang=ja&v=v30)**

[詳しい開発記録（韓国語）](README.md#v30)

#### v31

[![v31のプレビュー](previews/winter-train-v31-lit-ice-comparison.png)](https://wow2658.github.io/winter-train-frost/play/?lang=ja&v=v31)

背景の光のにじみを残し、細かな点を細く長い氷の稜線につないだ。

**[v31 を体験](https://wow2658.github.io/winter-train-frost/play/?lang=ja&v=v31)**

[詳しい開発記録（韓国語）](README.md#v31)

#### v32

[![v32のプレビュー](previews/readme/winter-train-v32-growing-and-setting.webp)](https://wow2658.github.io/winter-train-frost/play/?lang=ja&v=v32)

広がる端に青い光を加え、通過した内側には少し遅れて v22 の結晶を残した。

**[v32 を体験](https://wow2658.github.io/winter-train-frost/play/?lang=ja&v=v32)**

[詳しい開発記録（韓国語）](README.md#v32)

#### v33

[![v33のプレビュー](previews/readme/winter-train-v33-branch-frost.webp)](https://wow2658.github.io/winter-train-frost/play/?lang=ja&v=v33)

枝に沿って結晶を固め、結氷後の端に小さな針と切れ込みを残した。

**[v33 を体験](https://wow2658.github.io/winter-train-frost/play/?lang=ja&v=v33)**

[詳しい開発記録（韓国語）](README.md#v33)

### v34〜v40 · 最初の雪の結晶、元の氷模様、画面対応

#### v34

[![v34のプレビュー](previews/winter-train-v34-first-snowflake-comparison.png)](https://wow2658.github.io/winter-train-frost/play/?lang=ja&v=v34)

結晶が枝に付く瞬間を見やすくし、最初の雪の結晶の枝分かれを増やした。

**[v34 を体験](https://wow2658.github.io/winter-train-frost/play/?lang=ja&v=v34)**

[詳しい開発記録（韓国語）](README.md#v34)

#### v35

[![v35のプレビュー](previews/readme/winter-train-v35-snowflake-hold.webp)](https://wow2658.github.io/winter-train-frost/play/?lang=ja&v=v35)

最初の雪の結晶が明るく見える時間を延ばし、ゆっくり薄くなるようにした。

**[v35 を体験](https://wow2658.github.io/winter-train-frost/play/?lang=ja&v=v35)**

[詳しい開発記録（韓国語）](README.md#v35)

#### v36

[![v36のプレビュー](previews/readme/winter-train-v36-snowflake-imprint.webp)](https://wow2658.github.io/winter-train-frost/play/?lang=ja&v=v36)

枝が節ごとに伸び、光が消えたあとも最初の形がうっすらと残る。

**[v36 を体験](https://wow2658.github.io/winter-train-frost/play/?lang=ja&v=v36)**

[詳しい開発記録（韓国語）](README.md#v36)

#### v37

[![v37のプレビュー](previews/readme/winter-train-v37-original-ice-growth.webp)](https://wow2658.github.io/winter-train-frost/play/?lang=ja&v=v37)

氷の板と縁が見えるよう、元のテクスチャを原寸で使った。

**[v37 を体験](https://wow2658.github.io/winter-train-frost/play/?lang=ja&v=v37)**

[詳しい開発記録（韓国語）](README.md#v37)

#### v38

[![v38のプレビュー](previews/winter-train-v38-mist-vs-clear.png)](https://wow2658.github.io/winter-train-frost/play/?lang=ja&v=v38)

同じ結氷状態のまま、白く曇った氷と透明な氷を切り替えられるようにした。

**[v38 を体験](https://wow2658.github.io/winter-train-frost/play/?lang=ja&v=v38)**

[詳しい開発記録（韓国語）](README.md#v38)

#### v39

[![v39のプレビュー](previews/winter-train-v39-responsive.png)](https://wow2658.github.io/winter-train-frost/play/?lang=ja&v=v39)

スマホ、折りたたみ端末、タブレット、PC向けに操作を配置。画面を回しても凍った状態を維持。

**[v39 を体験](https://wow2658.github.io/winter-train-frost/play/?lang=ja&v=v39)**

[詳しい開発記録（韓国語）](README.md#v39)

#### v40

[![v40のプレビュー](previews/readme/winter-train-v40-late-edge-growth.webp)](https://wow2658.github.io/winter-train-frost/play/?lang=ja&v=v40)

広がりが遅くなると、境界に短い枝が伸びるようにした。

**[v40 を体験](https://wow2658.github.io/winter-train-frost/play/?lang=ja&v=v40)**

[詳しい開発記録（韓国語）](README.md#v40)

### v41〜v46 · 氷の音と v45 の採用

#### v41

[![v41のプレビュー](previews/readme/v41-growth.webp)](https://wow2658.github.io/winter-train-frost/play/?lang=ja&v=v41)

縁の細かい枝分かれを増やし、タップ、縁の成長、全体結氷、融解に効果音を加えた。

**[v41 を体験](https://wow2658.github.io/winter-train-frost/play/?lang=ja&v=v41)**\
[縁の成長と効果音](previews/winter-train-v41-edge-with-sound.mp4)

[詳しい開発記録（韓国語）](README.md#v41)

#### v42

[![v42のプレビュー](previews/readme/v42-growth.webp)](https://wow2658.github.io/winter-train-frost/play/?lang=ja&v=v42)

縁の枝が伸びる音を、Track 09 の氷が割れる音に差し替えた。

**[v42 を体験](https://wow2658.github.io/winter-train-frost/play/?lang=ja&v=v42)**\
[使用した元の音](previews/winter-train-v42-ice-track09-preview.wav)

[詳しい開発記録（韓国語）](README.md#v42)

#### v43

[![v43のプレビュー](previews/readme/v43-growth.webp)](https://wow2658.github.io/winter-train-frost/play/?lang=ja&v=v43)

同じ録音から最初の雪の結晶用と遅い縁の成長用に各6音を選び、繰り返し感を抑えた。

**[v43 を体験](https://wow2658.github.io/winter-train-frost/play/?lang=ja&v=v43)**\
[最初と縁の割れる音](previews/winter-train-v43-ice-variations.wav)

[詳しい開発記録（韓国語）](README.md#v43)

#### v44

[![v44のプレビュー](previews/readme/v44-growth.webp)](https://wow2658.github.io/winter-train-frost/play/?lang=ja&v=v44)

連打で音が重ならないよう余韻を短くした。広がる間が無音で、足音のように聞こえた。

**[v44 を体験](https://wow2658.github.io/winter-train-frost/play/?lang=ja&v=v44)**\
[単発と連続タップ](previews/winter-train-v44-ice-rapid-clicks.wav)

[詳しい開発記録（韓国語）](README.md#v44)

#### v45

[![v45のプレビュー](previews/readme/v45-growth.webp)](https://wow2658.github.io/winter-train-frost/play/?lang=ja&v=v45)

**採用版。** 霜が広がる間は割れる音が続き、減速すると縁の成長音へ移る。

**[v45 を体験](https://wow2658.github.io/winter-train-frost/play/?lang=ja&v=v45)**\
[一度触れたあとの音](previews/winter-train-v45-freezing-growth.wav)

[詳しい開発記録（韓国語）](README.md#v45)

#### v46

[![v46のプレビュー](previews/readme/v46-growth.webp)](https://wow2658.github.io/winter-train-frost/play/?lang=ja&v=v46)

枝が伸びるたびに不規則に音を強調し、減速で間隔を開けた。比較後は v45 を採用。

**[v46 を体験](https://wow2658.github.io/winter-train-frost/play/?lang=ja&v=v46)**\
[比較音源 · v46 は8.6秒から](previews/winter-train-v45-v46-audio-comparison.wav)

[詳しい開発記録（韓国語）](README.md#v46)

## ライセンス

プロジェクトのコードは [MIT License](LICENSE) で公開している。HTML に含まれる画像・音源の出典と利用範囲は [クレジットと利用範囲](NOTICE.md) にまとめた。

## クレジット

- 氷の効果音には、ALL SOUND EFFECT の Track 09 を編集して使った。 [制作者の動画](https://www.youtube.com/watch?v=OcaoD_MsE1Q&t=81s) · [配布元フォルダー](https://drive.google.com/drive/folders/1OP3KdueMz8FIaTTN5EKkRZbm5mrVpxXQ)
- 車窓の背景と氷のテクスチャは制作中に作成し、加工した。 [背景とテクスチャ](assets/)
