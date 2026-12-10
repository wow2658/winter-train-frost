# 冬日列车车窗

[한국어](README.md) · [English](README.en.md) · [日本語](README.ja.md)\
[简体中文](README.zh-CN.md) · [Español](README.es.md) · [Deutsch](README.de.md)\
[Português (Brasil)](README.pt-BR.md) · [Français](README.fr.md)\
[Bahasa Indonesia](README.id.md) · [Tiếng Việt](README.vi.md)

- [体验 45 个版本和 4 个试作](https://wow2658.github.io/winter-train-frost/play/?lang=zh-Hans)
- [v2 至 v46 的开发记录（韩语）](README.md#개발-기록)

![手机、折叠屏、平板和电脑上的列车车窗](previews/winter-train-v39-responsive.png)

我做了个车窗结霜特效，点击、轻触或在玻璃上划一下，冰霜就会蔓延开来。<br>
冰做了两种，一种是**雾面冰**，另一种是**透明冰**。

[**wow2658.github.io/winter-train-frost/**](https://wow2658.github.io/winter-train-frost/?lang=zh-Hans)

看着挺简单，可到现在还是没法一键搞定……我前前后后改了足足 50 次。

想在本地试试，可以下载仓库，再用浏览器打开 [index.html](index.html)。早期版本放在 [versions 目录](versions/) 中。

## 开发记录

点开预览，就能体验对应版本的车窗。

### v2 至 v7 · 第一扇列车车窗

#### v2

[![v2预览](previews/readme/v2-before-and-after.webp)](https://wow2658.github.io/winter-train-frost/play/?lang=zh-Hans&v=v2)

在地铁上开始制作的第一个版本，带拱形窗和基础结霜效果。

**[体验 v2](https://wow2658.github.io/winter-train-frost/play/?lang=zh-Hans&v=v2)**

[详细开发记录（韩语）](README.md#v2)

#### v3

[![v3预览](previews/window-frost-v3-preview.png)](https://wow2658.github.io/winter-train-frost/play/?lang=zh-Hans&v=v3)

修复融化时再次点击会擦掉霜的问题，冰枝从触点长出。

**[体验 v3](https://wow2658.github.io/winter-train-frost/play/?lang=zh-Hans&v=v3)**

[详细开发记录（韩语）](README.md#v3)

#### v4

[![v4预览](previews/window-frost-v4-preview.png)](https://wow2658.github.io/winter-train-frost/play/?lang=zh-Hans&v=v4)

结冰边缘从窗框向内推进，逐渐缩小中央的透明区域。

**[体验 v4](https://wow2658.github.io/winter-train-frost/play/?lang=zh-Hans&v=v4)**

[详细开发记录（韩语）](README.md#v4)

#### v5

[![v5预览](previews/window-frost-v5-preview.png)](https://wow2658.github.io/winter-train-frost/play/?lang=zh-Hans&v=v5)

加入冰晶特写纹理，并让月亮和暖光仍能穿透厚冰。

**[体验 v5](https://wow2658.github.io/winter-train-frost/play/?lang=zh-Hans&v=v5)**

[详细开发记录（韩语）](README.md#v5)

#### v6

[![v6预览](previews/window-frost-v6-growth.gif)](https://wow2658.github.io/winter-train-frost/play/?lang=zh-Hans&v=v6)

将效果分成生长的冰枝、薄冰膜和厚冰三层。

**[体验 v6](https://wow2658.github.io/winter-train-frost/play/?lang=zh-Hans&v=v6)**

[详细开发记录（韩语）](README.md#v6)

##### v6 和 v7 之间的 4 个试作

###### 三层冰方案

[![三层冰方案预览](previews/window-frost-layer-study.gif)](https://wow2658.github.io/winter-train-frost/play/?lang=zh-Hans&v=layer-study)

冰枝和薄冰膜同时开始生长，较厚的冰层盖住了过大的侧枝。

**[体验三层冰方案](https://wow2658.github.io/winter-train-frost/play/?lang=zh-Hans&v=layer-study)**

[详细开发记录（韩语）](README.md#3층-시안)

###### 速度与细节方案

[![速度与细节方案预览](previews/window-frost-mid-study.png)](https://wow2658.github.io/winter-train-frost/play/?lang=zh-Hans&v=mid-study)

冰霜蔓延得更快，也恢复了部分斜向晶枝和灯光周围的细节。

**[体验速度与细节方案](https://wow2658.github.io/winter-train-frost/play/?lang=zh-Hans&v=mid-study)**

[详细开发记录（韩语）](README.md#속도디테일-중간-시안)

###### 结冰边界方案

[![结冰边界方案预览](previews/window-frost-front-study.gif)](https://wow2658.github.io/winter-train-frost/play/?lang=zh-Hans&v=front-study)

冰霜往各个方向蔓延的速度不同，冰枝刚开始生长时，薄冰膜就从根部铺开。

**[体验结冰边界方案](https://wow2658.github.io/winter-train-frost/play/?lang=zh-Hans&v=front-study)**

[详细开发记录（韩语）](README.md#결빙-전선-시안)

###### 同步结冰方案

[![同步结冰方案预览](previews/window-frost-sync-first-frame.png)](https://wow2658.github.io/winter-train-frost/play/?lang=zh-Hans&v=sync-study)

在同一帧画出冰枝和薄冰膜。

**[体验同步结冰方案](https://wow2658.github.io/winter-train-frost/play/?lang=zh-Hans&v=sync-study)**

[详细开发记录（韩语）](README.md#동시-시작-시안)

#### v7

[![v7预览](previews/winter-train-window-v7-preview.png)](https://wow2658.github.io/winter-train-frost/play/?lang=zh-Hans&v=v7)

薄冰填满冰枝之间的缝隙，每次点击的形状不同，并加入山间车站和列车车窗。

**[体验 v7](https://wow2658.github.io/winter-train-frost/play/?lang=zh-Hans&v=v7)**

[详细开发记录（韩语）](README.md#v7)

### v8 至 v16 · 让冰霜一次铺开

#### v8

[![v8预览](previews/winter-train-v7-v8-tap.png)](https://wow2658.github.io/winter-train-frost/play/?lang=zh-Hans&v=v8)

让第一批冰枝伸得更远，薄冰膜从更宽的范围开始形成。

**[体验 v8](https://wow2658.github.io/winter-train-frost/play/?lang=zh-Hans&v=v8)**

[详细开发记录（韩语）](README.md#v8)

#### v9

[![v9预览](previews/winter-train-v8-v9-ice-film.png)](https://wow2658.github.io/winter-train-frost/play/?lang=zh-Hans&v=v9)

将看起来方方正正的冰膜改成在各冰枝之间起伏不同的曲线。

**[体验 v9](https://wow2658.github.io/winter-train-frost/play/?lang=zh-Hans&v=v9)**

[详细开发记录（韩语）](README.md#v9)

#### v10

[![v10预览](previews/winter-train-v10-film-sweep.gif)](https://wow2658.github.io/winter-train-frost/play/?lang=zh-Hans&v=v10)

亮光沿冰枝间隙向外扫过一次，身后留下一层薄冰。

**[体验 v10](https://wow2658.github.io/winter-train-frost/play/?lang=zh-Hans&v=v10)**

[详细开发记录（韩语）](README.md#v10)

#### v11

[![v11预览](previews/winter-train-v11-brief-glow.gif)](https://wow2658.github.io/winter-train-frost/play/?lang=zh-Hans&v=v11)

将发光效果与冰膜分开，让光先消退。

**[体验 v11](https://wow2658.github.io/winter-train-frost/play/?lang=zh-Hans&v=v11)**

[详细开发记录（韩语）](README.md#v11)

#### v12

[![v12预览](previews/winter-train-v12-single-sweep.gif)](https://wow2658.github.io/winter-train-frost/play/?lang=zh-Hans&v=v12)

同步发光节奏。追踪前两秒后发现，附近网格仍会延迟长出新冰枝。

**[体验 v12](https://wow2658.github.io/winter-train-frost/play/?lang=zh-Hans&v=v12)**

[详细开发记录（韩语）](README.md#v12)

#### v13

[![v13预览](previews/winter-train-v13-continuous-freeze.gif)](https://wow2658.github.io/winter-train-frost/play/?lang=zh-Hans&v=v13)

移除附近网格的新冰枝预约，用首次点击产生的到达时间串起扩散。

**[体验 v13](https://wow2658.github.io/winter-train-frost/play/?lang=zh-Hans&v=v13)**

[详细开发记录（韩语）](README.md#v13)

#### v14

[![v14预览](previews/winter-train-v14-one-start.gif)](https://wow2658.github.io/winter-train-frost/play/?lang=zh-Hans&v=v14)

将看起来启动两次的冰膜合并为连续的结冰过程。

**[体验 v14](https://wow2658.github.io/winter-train-frost/play/?lang=zh-Hans&v=v14)**

[详细开发记录（韩语）](README.md#v14)

#### v15

[![v15预览](previews/winter-train-v15-frost-tips.png)](https://wow2658.github.io/winter-train-frost/play/?lang=zh-Hans&v=v15)

让圆润的冰膜边缘有少量短而尖的霜枝向外伸出。

**[体验 v15](https://wow2658.github.io/winter-train-frost/play/?lang=zh-Hans&v=v15)**

[详细开发记录（韩语）](README.md#v15)

#### v16

[![v16预览](previews/winter-train-v16-connected-tips.gif)](https://wow2658.github.io/winter-train-frost/play/?lang=zh-Hans&v=v16)

尝试加长并提亮尖端，减少远处突现的霜枝。比较后回到 v15。

**[体验 v16](https://wow2658.github.io/winter-train-frost/play/?lang=zh-Hans&v=v16)**

[详细开发记录（韩语）](README.md#v16)

### v17 至 v25 · 霜纹和晶枝生长

#### v17

[![v17预览](previews/winter-train-v15-v17-rough-ice.png)](https://wow2658.github.io/winter-train-frost/play/?lang=zh-Hans&v=v17)

回到 v15 的形状，在内侧冰层上增加干燥粗糙的晶纹。

**[体验 v17](https://wow2658.github.io/winter-train-frost/play/?lang=zh-Hans&v=v17)**

[详细开发记录（韩语）](README.md#v17)

#### v18

[![v18预览](previews/winter-train-v18-balanced-ice.png)](https://wow2658.github.io/winter-train-frost/play/?lang=zh-Hans&v=v18)

边缘保持通透，先冻结的内部更粗糙，让车站的灯光仍能透出来。

**[体验 v18](https://wow2658.github.io/winter-train-frost/play/?lang=zh-Hans&v=v18)**

[详细开发记录（韩语）](README.md#v18)

#### v19

[![v19预览](previews/winter-train-v19-thaw-comparison.png)](https://wow2658.github.io/winter-train-frost/play/?lang=zh-Hans&v=v19)

减弱融化时像倒放一样的效果，但冰层仍像是一起淡出。

**[体验 v19](https://wow2658.github.io/winter-train-frost/play/?lang=zh-Hans&v=v19)**

[详细开发记录（韩语）](README.md#v19)

#### v20

[![v20预览](previews/winter-train-v20-patch-thaw.png)](https://wow2658.github.io/winter-train-frost/play/?lang=zh-Hans&v=v20)

让融化从多个位置开始，并延长第二层薄冰可见的时间。

**[体验 v20](https://wow2658.github.io/winter-train-frost/play/?lang=zh-Hans&v=v20)**

[详细开发记录（韩语）](README.md#v20)

#### v21

[![v21预览](previews/winter-train-v21-pattern-comparison.png)](https://wow2658.github.io/winter-train-frost/play/?lang=zh-Hans&v=v21)

打破融化斑块和冰层边缘的规律，减少重复的斜纹。

**[体验 v21](https://wow2658.github.io/winter-train-frost/play/?lang=zh-Hans&v=v21)**

[详细开发记录（韩语）](README.md#v21)

#### v22

[![v22预览](previews/winter-train-v22-crystal-surface.png)](https://wow2658.github.io/winter-train-frost/play/?lang=zh-Hans&v=v22)

把棱角分明的冰片和霜的密度合入 RGB 纹理，减少已冻表面的重复。

**[体验 v22](https://wow2658.github.io/winter-train-frost/play/?lang=zh-Hans&v=v22)**

[详细开发记录（韩语）](README.md#v22)

#### v23

[![v23预览](previews/winter-train-v23-growing-crystals.gif)](https://wow2658.github.io/winter-train-frost/play/?lang=zh-Hans&v=v23)

不再揭开固定纹理，改为生长单独的冰晶，但看起来像撒了小颗粒。

**[体验 v23](https://wow2658.github.io/winter-train-frost/play/?lang=zh-Hans&v=v23)**

[详细开发记录（韩语）](README.md#v23)

#### v24

[![v24预览](previews/winter-train-v24-connected-rime.gif)](https://wow2658.github.io/winter-train-frost/play/?lang=zh-Hans&v=v24)

用沿既有冰枝尖端和节点生长的霜，替换各自长大的颗粒。

**[体验 v24](https://wow2658.github.io/winter-train-frost/play/?lang=zh-Hans&v=v24)**

[详细开发记录（韩语）](README.md#v24)

#### v25

[![v25预览](previews/winter-train-v25-edge-and-branches.png)](https://wow2658.github.io/winter-train-frost/play/?lang=zh-Hans&v=v25)

让冰枝尖端跟随冰膜到达的时机，避免伸得过远。

**[体验 v25](https://wow2658.github.io/winter-train-frost/play/?lang=zh-Hans&v=v25)**

[详细开发记录（韩语）](README.md#v25)

### v26 至 v33 · 多次点击与冰层透光

#### v26

[![v26预览](previews/winter-train-v26-play-comparison.png)](https://wow2658.github.io/winter-train-frost/play/?lang=zh-Hans&v=v26)

加入切换按钮，对比点击后局部冻结与持续扩散。

**[体验 v26](https://wow2658.github.io/winter-train-frost/play/?lang=zh-Hans&v=v26)**

[详细开发记录（韩语）](README.md#v26)

#### v27

[![v27预览](previews/winter-train-v27-translucent-frost.png)](https://wow2658.github.io/winter-train-frost/play/?lang=zh-Hans&v=v27)

修复连点时邻近区域突然出现冰块的问题，让冰层先扩散，再缓慢前进。

**[体验 v27](https://wow2658.github.io/winter-train-frost/play/?lang=zh-Hans&v=v27)**

[详细开发记录（韩语）](README.md#v27)

#### v28

[![v28预览](previews/winter-train-v28-clear-ice.png)](https://wow2658.github.io/winter-train-frost/play/?lang=zh-Hans&v=v28)

让车站和树木更清晰，新冰枝先呈白色，再随时间变淡。

**[体验 v28](https://wow2658.github.io/winter-train-frost/play/?lang=zh-Hans&v=v28)**

[详细开发记录（韩语）](README.md#v28)

#### v29

[![v29预览](previews/readme/winter-train-v29-growing-rim.webp)](https://wow2658.github.io/winter-train-frost/play/?lang=zh-Hans&v=v29)

将零散发亮的冰枝变成一条起伏的结冰前沿，并加强灯光附近的内侧冰纹。

**[体验 v29](https://wow2658.github.io/winter-train-frost/play/?lang=zh-Hans&v=v29)**

[详细开发记录（韩语）](README.md#v29)

#### v30

[![v30预览](previews/readme/winter-train-v30-frosted-transmission.webp)](https://wow2658.github.io/winter-train-frost/play/?lang=zh-Hans&v=v30)

让厚冰将光散得更开，强化透过结冰玻璃看风景的感觉。

**[体验 v30](https://wow2658.github.io/winter-train-frost/play/?lang=zh-Hans&v=v30)**

[详细开发记录（韩语）](README.md#v30)

#### v31

[![v31预览](previews/winter-train-v31-lit-ice-comparison.png)](https://wow2658.github.io/winter-train-frost/play/?lang=zh-Hans&v=v31)

保留背景光的晕染，将亮点换成细长、连贯的冰脊。

**[体验 v31](https://wow2658.github.io/winter-train-frost/play/?lang=zh-Hans&v=v31)**

[详细开发记录（韩语）](README.md#v31)

#### v32

[![v32预览](previews/readme/winter-train-v32-growing-and-setting.webp)](https://wow2658.github.io/winter-train-frost/play/?lang=zh-Hans&v=v32)

在扩散边缘加入蓝光，经过后的内侧稍晚才显出 v22 的冰纹。

**[体验 v32](https://wow2658.github.io/winter-train-frost/play/?lang=zh-Hans&v=v32)**

[详细开发记录（韩语）](README.md#v32)

#### v33

[![v33预览](previews/readme/winter-train-v33-branch-frost.webp)](https://wow2658.github.io/winter-train-frost/play/?lang=zh-Hans&v=v33)

让冰晶沿冰枝凝结，并在冻结完成的边缘留下细针和缺口。

**[体验 v33](https://wow2658.github.io/winter-train-frost/play/?lang=zh-Hans&v=v33)**

[详细开发记录（韩语）](README.md#v33)

### v34 至 v40 · 第一朵冰花、原始纹理与尺寸适配

#### v34

[![v34预览](previews/winter-train-v34-first-snowflake-comparison.png)](https://wow2658.github.io/winter-train-frost/play/?lang=zh-Hans&v=v34)

让冰纹附上冰枝的瞬间更明显，并增加初始雪花的分叉。

**[体验 v34](https://wow2658.github.io/winter-train-frost/play/?lang=zh-Hans&v=v34)**

[详细开发记录（韩语）](README.md#v34)

#### v35

[![v35预览](previews/readme/winter-train-v35-snowflake-hold.webp)](https://wow2658.github.io/winter-train-frost/play/?lang=zh-Hans&v=v35)

让第一朵雪花亮得更久，再缓慢变淡。

**[体验 v35](https://wow2658.github.io/winter-train-frost/play/?lang=zh-Hans&v=v35)**

[详细开发记录（韩语）](README.md#v35)

#### v36

[![v36预览](previews/readme/winter-train-v36-snowflake-imprint.webp)](https://wow2658.github.io/winter-train-frost/play/?lang=zh-Hans&v=v36)

第一朵雪花沿节点依次生长，光退去后仍保留淡淡的轮廓。

**[体验 v36](https://wow2658.github.io/winter-train-frost/play/?lang=zh-Hans&v=v36)**

[详细开发记录（韩语）](README.md#v36)

#### v37

[![v37预览](previews/readme/winter-train-v37-original-ice-growth.webp)](https://wow2658.github.io/winter-train-frost/play/?lang=zh-Hans&v=v37)

使用全尺寸原始纹理，让冰片及其边缘更明显。

**[体验 v37](https://wow2658.github.io/winter-train-frost/play/?lang=zh-Hans&v=v37)**

[详细开发记录（韩语）](README.md#v37)

#### v38

[![v38预览](previews/winter-train-v38-mist-vs-clear.png)](https://wow2658.github.io/winter-train-frost/play/?lang=zh-Hans&v=v38)

可在相同结冰状态下切换雾面冰和透明冰。

**[体验 v38](https://wow2658.github.io/winter-train-frost/play/?lang=zh-Hans&v=v38)**

[详细开发记录（韩语）](README.md#v38)

#### v39

[![v39预览](previews/winter-train-v39-responsive.png)](https://wow2658.github.io/winter-train-frost/play/?lang=zh-Hans&v=v39)

为手机、折叠屏、平板和电脑调整控制布局，旋转屏幕也能保留冰层。

**[体验 v39](https://wow2658.github.io/winter-train-frost/play/?lang=zh-Hans&v=v39)**

[详细开发记录（韩语）](README.md#v39)

#### v40

[![v40预览](previews/readme/winter-train-v40-late-edge-growth.webp)](https://wow2658.github.io/winter-train-frost/play/?lang=zh-Hans&v=v40)

扩散减速时，让边缘长出短冰枝。

**[体验 v40](https://wow2658.github.io/winter-train-frost/play/?lang=zh-Hans&v=v40)**

[详细开发记录（韩语）](README.md#v40)

### v41 至 v46 · 冰裂声与 v45 的选用

#### v41

[![v41预览](previews/readme/v41-growth.webp)](https://wow2658.github.io/winter-train-frost/play/?lang=zh-Hans&v=v41)

让边缘分叉更细密，并添加点击、边缘生长、全部冻结和融化的音效。

**[体验 v41](https://wow2658.github.io/winter-train-frost/play/?lang=zh-Hans&v=v41)**\
[边缘生长与音效](previews/winter-train-v41-edge-with-sound.mp4)

[详细开发记录（韩语）](README.md#v41)

#### v42

[![v42预览](previews/readme/v42-growth.webp)](https://wow2658.github.io/winter-train-frost/play/?lang=zh-Hans&v=v42)

将边缘生长音换成 Track 09 的冰裂声。

**[体验 v42](https://wow2658.github.io/winter-train-frost/play/?lang=zh-Hans&v=v42)**\
[使用的原声音片段](previews/winter-train-v42-ice-track09-preview.wav)

[详细开发记录（韩语）](README.md#v42)

#### v43

[![v43预览](previews/readme/v43-growth.webp)](https://wow2658.github.io/winter-train-frost/play/?lang=zh-Hans&v=v43)

从同一段录音中为初始雪花和后期边缘生长各选六段，减少重复感。

**[体验 v43](https://wow2658.github.io/winter-train-frost/play/?lang=zh-Hans&v=v43)**\
[起始和边缘的冰裂声](previews/winter-train-v43-ice-variations.wav)

[详细开发记录（韩语）](README.md#v43)

#### v44

[![v44预览](previews/readme/v44-growth.webp)](https://wow2658.github.io/winter-train-frost/play/?lang=zh-Hans&v=v44)

缩短连续点击的尾音，避免重叠。扩散过程没有声音，听起来像脚步声。

**[体验 v44](https://wow2658.github.io/winter-train-frost/play/?lang=zh-Hans&v=v44)**\
[单击与连击](previews/winter-train-v44-ice-rapid-clicks.wav)

[详细开发记录（韩语）](README.md#v44)

#### v45

[![v45预览](previews/readme/v45-growth.webp)](https://wow2658.github.io/winter-train-frost/play/?lang=zh-Hans&v=v45)

**正式版。** 冰霜扩散时持续发出冰裂声，减速后转为边缘生长音。

**[体验 v45](https://wow2658.github.io/winter-train-frost/play/?lang=zh-Hans&v=v45)**\
[点击一次后的完整声音](previews/winter-train-v45-freezing-growth.wav)

[详细开发记录（韩语）](README.md#v45)

#### v46

[![v46预览](previews/readme/v46-growth.webp)](https://wow2658.github.io/winter-train-frost/play/?lang=zh-Hans&v=v46)

尝试在冰枝伸长时不规则地强调冰裂声，并随减速拉长间隔。对比后选用 v45。

**[体验 v46](https://wow2658.github.io/winter-train-frost/play/?lang=zh-Hans&v=v46)**\
[音频对比 · 8.6 秒起是 v46](previews/winter-train-v45-v46-audio-comparison.wav)

[详细开发记录（韩语）](README.md#v46)

## 许可证

项目代码以 [MIT License](LICENSE) 发布。HTML 中内嵌的图片和音频的来源及使用范围见[制作与使用范围](NOTICE.md)。

## 素材来源

- 冰裂声剪辑自 ALL SOUND EFFECT 的 Track 09。 [原作者视频](https://www.youtube.com/watch?v=OcaoD_MsE1Q&t=81s) · [原始下载目录](https://drive.google.com/drive/folders/1OP3KdueMz8FIaTTN5EKkRZbm5mrVpxXQ)
- 车窗外的背景和冰层纹理是在制作过程中生成并处理的。 [背景和纹理](assets/)
