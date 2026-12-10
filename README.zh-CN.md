# 冬日列车车窗

[한국어](README.md) · [English](README.en.md) · [日本語](README.ja.md) · [简体中文](README.zh-CN.md)

这是在坐地铁时开始做的车窗结霜效果。先是改冰枝怎么长，又开始调冰裂声，一点点改到了 v46。

**[体验 v45](https://wow2658.github.io/winter-train-frost/?lang=zh-Hans)** · [体验全部 49 个版本和试作](https://wow2658.github.io/winter-train-frost/play/?lang=zh-Hans) · [完整开发记录（韩语）](DEVLOG.md)

![手机、折叠屏、平板和电脑上的列车车窗](previews/winter-train-v39-responsive.png)

点击或拖动车窗就会长出霜。可以在同一结冰状态下切换雾面冰和透明冰。第一次触碰时会响起冰裂声，扩散减慢后会听到边缘冰枝生长的声音。

## 各版本的改动

| 版本 | 变更 | 体验 |
| --- | --- | --- |
| [v2](DEVLOG.md#v2) | 在地铁上开始制作的第一个版本，带拱形窗和基础结霜效果。 | [打开](https://wow2658.github.io/winter-train-frost/play/?lang=zh-Hans&v=v2) |
| [v3](DEVLOG.md#v3) | 修复融化时再次点击会擦掉霜的问题，冰枝从触点长出。 | [打开](https://wow2658.github.io/winter-train-frost/play/?lang=zh-Hans&v=v3) |
| [v4](DEVLOG.md#v4) | 结冰边缘从窗框向内推进，逐渐缩小中央的透明区域。 | [打开](https://wow2658.github.io/winter-train-frost/play/?lang=zh-Hans&v=v4) |
| [v5](DEVLOG.md#v5) | 加入冰晶特写纹理，并让月亮和暖光仍能穿透厚冰。 | [打开](https://wow2658.github.io/winter-train-frost/play/?lang=zh-Hans&v=v5) |
| [v6](DEVLOG.md#v6) | 将效果分成生长的冰枝、薄冰膜和厚冰三层。 | [打开](https://wow2658.github.io/winter-train-frost/play/?lang=zh-Hans&v=v6) |
| [v7](DEVLOG.md#v7) | 薄冰填满冰枝之间的缝隙，每次点击的形状不同，并加入山间车站和列车车窗。 | [打开](https://wow2658.github.io/winter-train-frost/play/?lang=zh-Hans&v=v7) |
| [v8](DEVLOG.md#v8) | 让第一批冰枝伸得更远，薄冰膜从更宽的范围开始形成。 | [打开](https://wow2658.github.io/winter-train-frost/play/?lang=zh-Hans&v=v8) |
| [v9](DEVLOG.md#v9) | 将看起来方方正正的冰膜改成在各冰枝之间起伏不同的曲线。 | [打开](https://wow2658.github.io/winter-train-frost/play/?lang=zh-Hans&v=v9) |
| [v10](DEVLOG.md#v10) | 亮光沿冰枝间隙向外扫过一次，身后留下一层薄冰。 | [打开](https://wow2658.github.io/winter-train-frost/play/?lang=zh-Hans&v=v10) |
| [v11](DEVLOG.md#v11) | 将发光效果与冰膜分开，让光先消退。 | [打开](https://wow2658.github.io/winter-train-frost/play/?lang=zh-Hans&v=v11) |
| [v12](DEVLOG.md#v12) | 同步发光节奏。追踪前两秒后发现，附近网格仍会延迟长出新冰枝。 | [打开](https://wow2658.github.io/winter-train-frost/play/?lang=zh-Hans&v=v12) |
| [v13](DEVLOG.md#v13) | 移除附近网格的新冰枝预约，用首次点击产生的到达时间串起扩散。 | [打开](https://wow2658.github.io/winter-train-frost/play/?lang=zh-Hans&v=v13) |
| [v14](DEVLOG.md#v14) | 将看起来启动两次的冰膜合并为连续的结冰过程。 | [打开](https://wow2658.github.io/winter-train-frost/play/?lang=zh-Hans&v=v14) |
| [v15](DEVLOG.md#v15) | 让圆润的冰膜边缘有少量短而尖的霜枝向外伸出。 | [打开](https://wow2658.github.io/winter-train-frost/play/?lang=zh-Hans&v=v15) |
| [v16](DEVLOG.md#v16) | 尝试加长并提亮尖端，减少远处突现的霜枝。比较后回到 v15。 | [打开](https://wow2658.github.io/winter-train-frost/play/?lang=zh-Hans&v=v16) |
| [v17](DEVLOG.md#v17) | 回到 v15 的形状，在内侧冰层上增加干燥粗糙的晶纹。 | [打开](https://wow2658.github.io/winter-train-frost/play/?lang=zh-Hans&v=v17) |
| [v18](DEVLOG.md#v18) | 边缘保持通透，先冻结的内部更粗糙，让车站的灯光仍能透出来。 | [打开](https://wow2658.github.io/winter-train-frost/play/?lang=zh-Hans&v=v18) |
| [v19](DEVLOG.md#v19) | 减弱融化时像倒放一样的效果，但冰层仍像是一起淡出。 | [打开](https://wow2658.github.io/winter-train-frost/play/?lang=zh-Hans&v=v19) |
| [v20](DEVLOG.md#v20) | 让融化从多个位置开始，并延长第二层薄冰可见的时间。 | [打开](https://wow2658.github.io/winter-train-frost/play/?lang=zh-Hans&v=v20) |
| [v21](DEVLOG.md#v21) | 打破融化斑块和冰层边缘的规律，减少重复的斜纹。 | [打开](https://wow2658.github.io/winter-train-frost/play/?lang=zh-Hans&v=v21) |
| [v22](DEVLOG.md#v22) | 把棱角分明的冰片和霜的密度合入 RGB 纹理，减少已冻表面的重复。 | [打开](https://wow2658.github.io/winter-train-frost/play/?lang=zh-Hans&v=v22) |
| [v23](DEVLOG.md#v23) | 不再揭开固定纹理，改为生长单独的冰晶，但看起来像撒了小颗粒。 | [打开](https://wow2658.github.io/winter-train-frost/play/?lang=zh-Hans&v=v23) |
| [v24](DEVLOG.md#v24) | 用沿既有冰枝尖端和节点生长的霜，替换各自长大的颗粒。 | [打开](https://wow2658.github.io/winter-train-frost/play/?lang=zh-Hans&v=v24) |
| [v25](DEVLOG.md#v25) | 让冰枝尖端跟随冰膜到达的时机，避免伸得过远。 | [打开](https://wow2658.github.io/winter-train-frost/play/?lang=zh-Hans&v=v25) |
| [v26](DEVLOG.md#v26) | 加入切换按钮，对比点击后局部冻结与持续扩散。 | [打开](https://wow2658.github.io/winter-train-frost/play/?lang=zh-Hans&v=v26) |
| [v27](DEVLOG.md#v27) | 修复连点时邻近区域突然出现冰块的问题，让冰层先扩散，再缓慢前进。 | [打开](https://wow2658.github.io/winter-train-frost/play/?lang=zh-Hans&v=v27) |
| [v28](DEVLOG.md#v28) | 让车站和树木更清晰，新冰枝先呈白色，再随时间变淡。 | [打开](https://wow2658.github.io/winter-train-frost/play/?lang=zh-Hans&v=v28) |
| [v29](DEVLOG.md#v29) | 将零散发亮的冰枝变成一条起伏的结冰前沿，并加强灯光附近的内侧冰纹。 | [打开](https://wow2658.github.io/winter-train-frost/play/?lang=zh-Hans&v=v29) |
| [v30](DEVLOG.md#v30) | 让厚冰将光散得更开，强化透过结冰玻璃看风景的感觉。 | [打开](https://wow2658.github.io/winter-train-frost/play/?lang=zh-Hans&v=v30) |
| [v31](DEVLOG.md#v31) | 保留背景光的晕染，将亮点换成细长、连贯的冰脊。 | [打开](https://wow2658.github.io/winter-train-frost/play/?lang=zh-Hans&v=v31) |
| [v32](DEVLOG.md#v32) | 在扩散边缘加入蓝光，经过后的内侧稍晚才显出 v22 的冰纹。 | [打开](https://wow2658.github.io/winter-train-frost/play/?lang=zh-Hans&v=v32) |
| [v33](DEVLOG.md#v33) | 让冰晶沿冰枝凝结，并在冻结完成的边缘留下细针和缺口。 | [打开](https://wow2658.github.io/winter-train-frost/play/?lang=zh-Hans&v=v33) |
| [v34](DEVLOG.md#v34) | 让冰纹附上冰枝的瞬间更明显，并增加初始雪花的分叉。 | [打开](https://wow2658.github.io/winter-train-frost/play/?lang=zh-Hans&v=v34) |
| [v35](DEVLOG.md#v35) | 让第一朵雪花亮得更久，再缓慢变淡。 | [打开](https://wow2658.github.io/winter-train-frost/play/?lang=zh-Hans&v=v35) |
| [v36](DEVLOG.md#v36) | 第一朵雪花沿节点依次生长，光退去后仍保留淡淡的轮廓。 | [打开](https://wow2658.github.io/winter-train-frost/play/?lang=zh-Hans&v=v36) |
| [v37](DEVLOG.md#v37) | 使用全尺寸原始纹理，让冰片及其边缘更明显。 | [打开](https://wow2658.github.io/winter-train-frost/play/?lang=zh-Hans&v=v37) |
| [v38](DEVLOG.md#v38) | 可在相同结冰状态下切换雾面冰和透明冰。 | [打开](https://wow2658.github.io/winter-train-frost/play/?lang=zh-Hans&v=v38) |
| [v39](DEVLOG.md#v39) | 为手机、折叠屏、平板和电脑调整控制布局，旋转屏幕也能保留冰层。 | [打开](https://wow2658.github.io/winter-train-frost/play/?lang=zh-Hans&v=v39) |
| [v40](DEVLOG.md#v40) | 扩散减速时，让边缘长出短冰枝。 | [打开](https://wow2658.github.io/winter-train-frost/play/?lang=zh-Hans&v=v40) |
| [v41](DEVLOG.md#v41) | 让边缘分叉更细密，并添加点击、边缘生长、全部冻结和融化的音效。 | [打开](https://wow2658.github.io/winter-train-frost/play/?lang=zh-Hans&v=v41) |
| [v42](DEVLOG.md#v42) | 将边缘生长音换成 Track 09 的冰裂声。 | [打开](https://wow2658.github.io/winter-train-frost/play/?lang=zh-Hans&v=v42) |
| [v43](DEVLOG.md#v43) | 从同一段录音中为初始雪花和后期边缘生长各选六段，减少重复感。 | [打开](https://wow2658.github.io/winter-train-frost/play/?lang=zh-Hans&v=v43) |
| [v44](DEVLOG.md#v44) | 缩短连续点击的尾音，避免重叠。扩散过程没有声音，听起来像脚步声。 | [打开](https://wow2658.github.io/winter-train-frost/play/?lang=zh-Hans&v=v44) |
| [v45](DEVLOG.md#v45) | **正式版。** 冰霜扩散时持续发出冰裂声，减速后转为边缘生长音。 | [打开](https://wow2658.github.io/winter-train-frost/play/?lang=zh-Hans&v=v45) |
| [v46](DEVLOG.md#v46) | 尝试在冰枝伸长时不规则地强调冰裂声，并随减速拉长间隔。对比后选用 v45。 | [打开](https://wow2658.github.io/winter-train-frost/play/?lang=zh-Hans&v=v46) |

v6 和 v7 之间制作的四个试作也可以体验。

[三层冰方案](https://wow2658.github.io/winter-train-frost/play/?lang=zh-Hans&v=layer-study) · [速度与细节方案](https://wow2658.github.io/winter-train-frost/play/?lang=zh-Hans&v=mid-study) · [结冰边界方案](https://wow2658.github.io/winter-train-frost/play/?lang=zh-Hans&v=front-study) · [同步结冰方案](https://wow2658.github.io/winter-train-frost/play/?lang=zh-Hans&v=sync-study)

[完整开发记录](DEVLOG.md)保留了每次尝试、遇到的问题、画面与音效对比。当前体验版是 [index.html](index.html)，历代原始 HTML 在 [versions](versions/) 目录中。也可以在本地直接用浏览器打开。

## 许可证

项目代码使用 [MIT License](LICENSE) 发布。内嵌图像和音频的来源与使用范围见[制作与使用范围](NOTICE.md)。

## 素材来源

- 冰裂声剪辑自 ALL SOUND EFFECT 的 Track 09。 [原作者视频](https://www.youtube.com/watch?v=OcaoD_MsE1Q&t=81s) · [原始下载目录](https://drive.google.com/drive/folders/1OP3KdueMz8FIaTTN5EKkRZbm5mrVpxXQ)
- 车窗外的背景和冰层纹理是在制作过程中生成并处理的。 [背景和纹理](assets/)
