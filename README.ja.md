# 冬の列車の窓

[한국어](README.md) · [English](README.en.md) · [日本語](README.ja.md) · [简体中文](README.zh-CN.md)

地下鉄に乗りながら作り始めた、窓に霜が広がる小さな作品。枝の伸び方や氷の音を一つずついじっていたら、v46 まで作っていた。

**[v45 を体験](https://wow2658.github.io/winter-train-frost/?lang=ja)** · [49 のバージョンと試作を体験](https://wow2658.github.io/winter-train-frost/play/?lang=ja) · [開発記録の全文（韓国語）](DEVLOG.md)

![スマホ、折りたたみ端末、タブレット、PCで開いた列車の窓](previews/winter-train-v39-responsive.png)

窓をタップしたり、指でなぞったりすると霜が育ちます。凍った状態のまま、白く曇った氷と透明な氷を切り替えられます。触れると氷の割れる音が鳴り、広がりが遅くなると縁で枝が伸びる音に変わります。

## バージョンごとの変更

| バージョン | 変更点 | 体験 |
| --- | --- | --- |
| [v2](DEVLOG.md#v2) | 地下鉄で作り始めた、アーチ形の窓と最初の霜の表現。 | [開く](https://wow2658.github.io/winter-train-frost/play/?lang=ja&v=v2) |
| [v3](DEVLOG.md#v3) | 融解中にタップすると霜が消える不具合を修正。触れた場所から枝が伸びる。 | [開く](https://wow2658.github.io/winter-train-frost/play/?lang=ja&v=v3) |
| [v4](DEVLOG.md#v4) | 窓枠から結氷の境界が内側へ進み、中央の透明な部分を狭める。 | [開く](https://wow2658.github.io/winter-train-frost/play/?lang=ja&v=v4) |
| [v5](DEVLOG.md#v5) | 氷の接写テクスチャを追加し、厚い氷越しにも月と暖色の光を残した。 | [開く](https://wow2658.github.io/winter-train-frost/play/?lang=ja&v=v5) |
| [v6](DEVLOG.md#v6) | 伸びる枝、薄い氷膜、厚い氷の三層に分けた。 | [開く](https://wow2658.github.io/winter-train-frost/play/?lang=ja&v=v6) |
| [v7](DEVLOG.md#v7) | 枝の間を薄い氷膜が埋め、タップごとに形が変わる。山の駅と列車の窓を追加。 | [開く](https://wow2658.github.io/winter-train-frost/play/?lang=ja&v=v7) |
| [v8](DEVLOG.md#v8) | 最初の枝を長く伸ばし、薄い氷膜が広い範囲から始まるようにした。 | [開く](https://wow2658.github.io/winter-train-frost/play/?lang=ja&v=v8) |
| [v9](DEVLOG.md#v9) | 四角く見えた氷膜を、枝ごとに異なるカーブへ変えた。 | [開く](https://wow2658.github.io/winter-train-frost/play/?lang=ja&v=v9) |
| [v10](DEVLOG.md#v10) | 枝の間を光が一度だけ外へ走り、あとに薄い氷膜を残す。 | [開く](https://wow2658.github.io/winter-train-frost/play/?lang=ja&v=v10) |
| [v11](DEVLOG.md#v11) | 光と氷膜を分け、光だけ先に消えるようにした。 | [開く](https://wow2658.github.io/winter-train-frost/play/?lang=ja&v=v11) |
| [v12](DEVLOG.md#v12) | 光のタイミングをそろえた。2秒間の追跡で、周辺セルの枝が遅れて伸び始めると分かった。 | [開く](https://wow2658.github.io/winter-train-frost/play/?lang=ja&v=v12) |
| [v13](DEVLOG.md#v13) | 周辺セルの新しい枝を予約する処理を外し、最初のタップからの到達時刻で広がりをつないだ。 | [開く](https://wow2658.github.io/winter-train-frost/play/?lang=ja&v=v13) |
| [v14](DEVLOG.md#v14) | 二度始まって見えた氷膜を、一続きの成長にまとめた。 | [開く](https://wow2658.github.io/winter-train-frost/play/?lang=ja&v=v14) |
| [v15](DEVLOG.md#v15) | 丸い氷膜のところどころから、短くとがった霜の先が出るようにした。 | [開く](https://wow2658.github.io/winter-train-frost/play/?lang=ja&v=v15) |
| [v16](DEVLOG.md#v16) | 先を長く明るくし、離れた位置の霜を減らした。比較して v15 に戻した。 | [開く](https://wow2658.github.io/winter-train-frost/play/?lang=ja&v=v16) |
| [v17](DEVLOG.md#v17) | v15 の形に戻し、内側の氷に乾いた粗い結晶を加えた。 | [開く](https://wow2658.github.io/winter-train-frost/play/?lang=ja&v=v17) |
| [v18](DEVLOG.md#v18) | 端は透明で、先に凍った内側は粗くし、駅の灯りが透けるようにした。 | [開く](https://wow2658.github.io/winter-train-frost/play/?lang=ja&v=v18) |
| [v19](DEVLOG.md#v19) | 融解が逆再生のように見えるのを抑えたが、氷が一斉に消える印象は残った。 | [開く](https://wow2658.github.io/winter-train-frost/play/?lang=ja&v=v19) |
| [v20](DEVLOG.md#v20) | いくつかの場所から融かし、薄い第2層が見える時間を延ばした。 | [開く](https://wow2658.github.io/winter-train-frost/play/?lang=ja&v=v20) |
| [v21](DEVLOG.md#v21) | 融ける斑点と氷の輪郭を不規則にし、斜めの模様の繰り返しを抑えた。 | [開く](https://wow2658.github.io/winter-train-frost/play/?lang=ja&v=v21) |
| [v22](DEVLOG.md#v22) | 角ばった氷の板と霜の密度をRGBテクスチャにまとめ、凍った面の模様に変化をつけた。 | [開く](https://wow2658.github.io/winter-train-frost/play/?lang=ja&v=v22) |
| [v23](DEVLOG.md#v23) | 固定テクスチャを外して一つずつ結晶を育てたが、小さな粒が散ったように見えた。 | [開く](https://wow2658.github.io/winter-train-frost/play/?lang=ja&v=v23) |
| [v24](DEVLOG.md#v24) | ばらばらの粒をやめ、先に生えた枝の先端や節から霜をつないだ。 | [開く](https://wow2658.github.io/winter-train-frost/play/?lang=ja&v=v24) |
| [v25](DEVLOG.md#v25) | 枝の先が進みすぎないよう、氷膜が届く時刻に合わせた。 | [開く](https://wow2658.github.io/winter-train-frost/play/?lang=ja&v=v25) |
| [v26](DEVLOG.md#v26) | 部分だけが凍る方式と、広がり続ける方式を切り替えて比べられるようにした。 | [開く](https://wow2658.github.io/winter-train-frost/play/?lang=ja&v=v26) |
| [v27](DEVLOG.md#v27) | 連打時に隣が急に凍るのを修正。広がったあと、ごくゆっくり進むようにした。 | [開く](https://wow2658.github.io/winter-train-frost/play/?lang=ja&v=v27) |
| [v28](DEVLOG.md#v28) | 駅と木をよく見えるようにし、新しい白い枝が時間とともに薄くなるようにした。 | [開く](https://wow2658.github.io/winter-train-frost/play/?lang=ja&v=v28) |
| [v29](DEVLOG.md#v29) | 点々と光る枝を一つの不規則な境界に見せ、灯りの近くに内側の霜を加えた。 | [開く](https://wow2658.github.io/winter-train-frost/play/?lang=ja&v=v29) |
| [v30](DEVLOG.md#v30) | 厚い氷を通る光を広く散らし、凍った窓越しに見える感じを強めた。 | [開く](https://wow2658.github.io/winter-train-frost/play/?lang=ja&v=v30) |
| [v31](DEVLOG.md#v31) | 背景の光のにじみを残し、細かな点を細く長い氷の稜線につないだ。 | [開く](https://wow2658.github.io/winter-train-frost/play/?lang=ja&v=v31) |
| [v32](DEVLOG.md#v32) | 広がる端に青い光を加え、通過した内側には少し遅れて v22 の結晶を残した。 | [開く](https://wow2658.github.io/winter-train-frost/play/?lang=ja&v=v32) |
| [v33](DEVLOG.md#v33) | 枝に沿って結晶を固め、結氷後の端に小さな針と切れ込みを残した。 | [開く](https://wow2658.github.io/winter-train-frost/play/?lang=ja&v=v33) |
| [v34](DEVLOG.md#v34) | 結晶が枝に付く瞬間を見やすくし、最初の雪の結晶の枝分かれを増やした。 | [開く](https://wow2658.github.io/winter-train-frost/play/?lang=ja&v=v34) |
| [v35](DEVLOG.md#v35) | 最初の雪の結晶が明るく見える時間を延ばし、ゆっくり薄くなるようにした。 | [開く](https://wow2658.github.io/winter-train-frost/play/?lang=ja&v=v35) |
| [v36](DEVLOG.md#v36) | 枝が節ごとに伸び、光が消えたあとも最初の形がうっすらと残る。 | [開く](https://wow2658.github.io/winter-train-frost/play/?lang=ja&v=v36) |
| [v37](DEVLOG.md#v37) | 氷の板と縁が見えるよう、元のテクスチャを原寸で使った。 | [開く](https://wow2658.github.io/winter-train-frost/play/?lang=ja&v=v37) |
| [v38](DEVLOG.md#v38) | 同じ結氷状態のまま、白く曇った氷と透明な氷を切り替えられるようにした。 | [開く](https://wow2658.github.io/winter-train-frost/play/?lang=ja&v=v38) |
| [v39](DEVLOG.md#v39) | スマホ、折りたたみ端末、タブレット、PC向けに操作を配置。画面を回しても凍った状態を維持。 | [開く](https://wow2658.github.io/winter-train-frost/play/?lang=ja&v=v39) |
| [v40](DEVLOG.md#v40) | 広がりが遅くなると、境界に短い枝が伸びるようにした。 | [開く](https://wow2658.github.io/winter-train-frost/play/?lang=ja&v=v40) |
| [v41](DEVLOG.md#v41) | 縁の細かい枝分かれを増やし、タップ、縁の成長、全体結氷、融解に効果音を加えた。 | [開く](https://wow2658.github.io/winter-train-frost/play/?lang=ja&v=v41) |
| [v42](DEVLOG.md#v42) | 縁の枝が伸びる音を、Track 09 の氷が割れる音に差し替えた。 | [開く](https://wow2658.github.io/winter-train-frost/play/?lang=ja&v=v42) |
| [v43](DEVLOG.md#v43) | 同じ録音から最初の雪の結晶用と遅い縁の成長用に各6音を選び、繰り返し感を抑えた。 | [開く](https://wow2658.github.io/winter-train-frost/play/?lang=ja&v=v43) |
| [v44](DEVLOG.md#v44) | 連打で音が重ならないよう余韻を短くした。広がる間が無音で、足音のように聞こえた。 | [開く](https://wow2658.github.io/winter-train-frost/play/?lang=ja&v=v44) |
| [v45](DEVLOG.md#v45) | **採用版。** 霜が広がる間は割れる音が続き、減速すると縁の成長音へ移る。 | [開く](https://wow2658.github.io/winter-train-frost/play/?lang=ja&v=v45) |
| [v46](DEVLOG.md#v46) | 枝が伸びるたびに不規則に音を強調し、減速で間隔を開けた。比較後は v45 を採用。 | [開く](https://wow2658.github.io/winter-train-frost/play/?lang=ja&v=v46) |

v6 と v7 の間に作った4つの試作も体験できます。

[三層の試作](https://wow2658.github.io/winter-train-frost/play/?lang=ja&v=layer-study) · [速度と細部の中間案](https://wow2658.github.io/winter-train-frost/play/?lang=ja&v=mid-study) · [結氷の境界案](https://wow2658.github.io/winter-train-frost/play/?lang=ja&v=front-study) · [同時成長案](https://wow2658.github.io/winter-train-frost/play/?lang=ja&v=sync-study)

[開発記録の全文](DEVLOG.md)には、うまくいかなかったことと変更の理由を、比較画像や音と一緒に残しています。現在の体験版は [index.html](index.html)、当時の HTML は [versions](versions/) にあります。各 HTML をブラウザーで直接開くこともできます。

## ライセンス

プロジェクトのコードは [MIT License](LICENSE) で公開しています。同梱の画像・音源の出典と利用範囲は [クレジットと利用範囲](NOTICE.md) をご覧ください。

## クレジット

- 氷の効果音には ALL SOUND EFFECT の Track 09 を編集して使用しました。 [制作者の動画](https://www.youtube.com/watch?v=OcaoD_MsE1Q&t=81s) · [配布元フォルダー](https://drive.google.com/drive/folders/1OP3KdueMz8FIaTTN5EKkRZbm5mrVpxXQ)
- 車窓の背景と氷のテクスチャは制作中に作成・加工しました。 [背景とテクスチャ](assets/)
