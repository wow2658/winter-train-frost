'use strict';

const translatedGroups = {
  "첫 서리와 3층 결빙": ["First frost and three layers","最初の霜と三層の氷","初霜与三层冰"],
  "v6와 v7 사이의 중간 시안": ["Studies between v6 and v7","v6とv7の間の試作","v6 与 v7 之间的试作"],
  "열차 창문과 한 번에 퍼지는 막": ["The train window and one continuous front","列車の窓と一続きの氷膜","列车车窗与连续冰膜"],
  "표면과 해동, 이어지는 가지": ["Ice surface, thawing, and connected branches","氷の表面、融解、つながる枝","冰面、融化与相连的冰枝"],
  "클릭 속도와 재질": ["Tap behavior and ice finishes","タップでの広がりと質感","点击后的扩散与冰层材质"],
  "눈꽃과 반응형 창문": ["Snowflakes and responsive layouts","雪の結晶と画面レイアウト","雪花与响应式车窗"],
  "갈라지는 소리": ["Crackling sounds","氷が割れる音","冰裂声"]
};

const translatedStudies = {
  "layer-study": {"name":["Layer study","三層の試作","三层冰方案"],"summary":["Started branches and the thin film together and used the thick ice to cover large wing shapes.","枝と薄い氷膜を同時に始め、厚い氷で大きな羽のような模様を隠した。","让冰枝和薄冰同时开始，再用厚冰盖住显眼的翼状纹路。"]},
  "mid-study": {"name":["Speed and detail study","速度と細部の中間案","速度与细节方案"],"summary":["Spread faster while bringing back some diagonal crystals and detail near the lights.","広がる速さを上げ、斜めの結晶と灯り近くの細部を少し戻した。","加快扩散，同时恢复部分斜向冰晶和灯光附近的细节。"]},
  "front-study": {"name":["Growth front study","結氷の境界案","结冰边界方案"],"summary":["Varied the spread by direction and let the thin film start at the roots alongside the branches.","方向によって広がる速さを変え、枝が伸び始めると根元から薄い膜もできるようにした。","让各方向以不同速度扩散，并在冰枝开始伸长时从根部形成薄膜。"]},
  "sync-study": {"name":["Simultaneous growth study","同時成長案","同步结冰方案"],"summary":["Drew the branches and thin film in the same frame to line up the first instant.","枝と薄い氷膜を同じフレームに描き、始まる瞬間をそろえた。","在同一帧绘制冰枝和薄冰，让两者同时开始。"]}
};

const translatedSummaries = {
  "v2": ["The first arch-shaped window and frost effect, started on the subway.","地下鉄で作り始めた、アーチ形の窓と最初の霜の表現。","在地铁上开始制作的第一个版本，带拱形窗和基础结霜效果。"],
  "v3": ["Fixed frost disappearing when you tap during a thaw. Branches now grow from the point you touch.","融解中にタップすると霜が消える不具合を修正。触れた場所から枝が伸びる。","修复融化时再次点击会擦掉霜的问题，冰枝从触点长出。"],
  "v4": ["Freeze all now moves the ice front inward from the frame, closing the clear center.","窓枠から結氷の境界が内側へ進み、中央の透明な部分を狭める。","结冰边缘从窗框向内推进，逐渐缩小中央的透明区域。"],
  "v5": ["Added close-up ice texture while keeping the moon and warm light visible through thick ice.","氷の接写テクスチャを追加し、厚い氷越しにも月と暖色の光を残した。","加入冰晶特写纹理，并让月亮和暖光仍能穿透厚冰。"],
  "v6": ["Separated the effect into growing branches, a thin film, and thick ice.","伸びる枝、薄い氷膜、厚い氷の三層に分けた。","将效果分成生长的冰枝、薄冰膜和厚冰三层。"],
  "v7": ["A thin film fills the gaps, every tap makes a different shape, and the mountain station appears.","枝の間を薄い氷膜が埋め、タップごとに形が変わる。山の駅と列車の窓を追加。","薄冰填满冰枝之间的缝隙，每次点击的形状不同，并加入山间车站和列车车窗。"],
  "v8": ["Made the first branches longer and the initial thin film wider.","最初の枝を長く伸ばし、薄い氷膜が広い範囲から始まるようにした。","让第一批冰枝伸得更远，薄冰膜从更宽的范围开始形成。"],
  "v9": ["Replaced the square-looking film with a curve that bends differently between branches.","四角く見えた氷膜を、枝ごとに異なるカーブへ変えた。","将看起来方方正正的冰膜改成在各冰枝之间起伏不同的曲线。"],
  "v10": ["Light sweeps outward between the branches once, leaving a thin film behind.","枝の間を光が一度だけ外へ走り、あとに薄い氷膜を残す。","亮光沿冰枝间隙向外扫过一次，身后留下一层薄冰。"],
  "v11": ["Separated the glow from the ice film so the glow can fade first.","光と氷膜を分け、光だけ先に消えるようにした。","将发光效果与冰膜分开，让光先消退。"],
  "v12": ["Synced the glow. A two-second trace revealed that nearby cells were still starting new branches late.","光のタイミングをそろえた。2秒間の追跡で、周辺セルの枝が遅れて伸び始めると分かった。","同步发光节奏。追踪前两秒后发现，附近网格仍会延迟长出新冰枝。"],
  "v13": ["Removed scheduled sprouts in nearby cells. One tap's arrival times drive the spread.","周辺セルの新しい枝を予約する処理を外し、最初のタップからの到達時刻で広がりをつないだ。","移除附近网格的新冰枝预约，用首次点击产生的到达时间串起扩散。"],
  "v14": ["Merged the two apparent starts into one continuous ice front.","二度始まって見えた氷膜を、一続きの成長にまとめた。","将看起来启动两次的冰膜合并为连续的结冰过程。"],
  "v15": ["A few short, sharp tips extend beyond an otherwise round ice front.","丸い氷膜のところどころから、短くとがった霜の先が出るようにした。","让圆润的冰膜边缘有少量短而尖的霜枝向外伸出。"],
  "v16": ["Tried longer, brighter tips and fewer distant sprouts. The comparison led back to v15.","先を長く明るくし、離れた位置の霜を減らした。比較して v15 に戻した。","尝试加长并提亮尖端，减少远处突现的霜枝。比较后回到 v15。"],
  "v17": ["Returned to the v15 shape and gave the older ice a rough, dry grain.","v15 の形に戻し、内側の氷に乾いた粗い結晶を加えた。","回到 v15 的形状，在内侧冰层上增加干燥粗糙的晶纹。"],
  "v18": ["Kept the edge clear and made the older inner ice rough, so the station light still shows through.","端は透明で、先に凍った内側は粗くし、駅の灯りが透けるようにした。","边缘保持通透，先冻结的内部更粗糙，让车站的灯光仍能透出来。"],
  "v19": ["Reduced the rewind look when melting. The ice still seemed to fade all at once.","融解が逆再生のように見えるのを抑えたが、氷が一斉に消える印象は残った。","减弱融化时像倒放一样的效果，但冰层仍像是一起淡出。"],
  "v20": ["Started thawing in several places and gave the thin second layer more time on screen.","いくつかの場所から融かし、薄い第2層が見える時間を延ばした。","让融化从多个位置开始，并延长第二层薄冰可见的时间。"],
  "v21": ["Varied the thaw patches and ice outline to break up repeated diagonal shapes.","融ける斑点と氷の輪郭を不規則にし、斜めの模様の繰り返しを抑えた。","打破融化斑块和冰层边缘的规律，减少重复的斜纹。"],
  "v22": ["Packed angular plates and frost density into an RGB texture to vary the frozen surface.","角ばった氷の板と霜の密度をRGBテクスチャにまとめ、凍った面の模様に変化をつけた。","把棱角分明的冰片和霜的密度合入 RGB 纹理，减少已冻表面的重复。"],
  "v23": ["Grew separate crystals instead of revealing a fixed texture. They ended up looking like small grains.","固定テクスチャを外して一つずつ結晶を育てたが、小さな粒が散ったように見えた。","不再揭开固定纹理，改为生长单独的冰晶，但看起来像撒了小颗粒。"],
  "v24": ["Made frost grow from the tips and joints of existing branches, replacing isolated grains.","ばらばらの粒をやめ、先に生えた枝の先端や節から霜をつないだ。","用沿既有冰枝尖端和节点生长的霜，替换各自长大的颗粒。"],
  "v25": ["Used the film's arrival time to stop branch tips getting too far ahead.","枝の先が進みすぎないよう、氷膜が届く時刻に合わせた。","让冰枝尖端跟随冰膜到达的时机，避免伸得过远。"],
  "v26": ["Added a toggle to compare a tap that freezes part of the window with one that keeps spreading.","部分だけが凍る方式と、広がり続ける方式を切り替えて比べられるようにした。","加入切换按钮，对比点击后局部冻结与持续扩散。"],
  "v27": ["Fixed sudden ice patches on nearby taps. Ice spreads wide, then creeps outward slowly.","連打時に隣が急に凍るのを修正。広がったあと、ごくゆっくり進むようにした。","修复连点时邻近区域突然出现冰块的问题，让冰层先扩散，再缓慢前进。"],
  "v28": ["Made the station and trees clearer, with fresh white branches that fade as they age.","駅と木をよく見えるようにし、新しい白い枝が時間とともに薄くなるようにした。","让车站和树木更清晰，新冰枝先呈白色，再随时间变淡。"],
  "v29": ["Turned scattered flashes into one ragged front and added interior frost near the lights.","点々と光る枝を一つの不規則な境界に見せ、灯りの近くに内側の霜を加えた。","将零散发亮的冰枝变成一条起伏的结冰前沿，并加强灯光附近的内侧冰纹。"],
  "v30": ["Let light scatter farther through thick ice so the view looks more like it's behind frozen glass.","厚い氷を通る光を広く散らし、凍った窓越しに見える感じを強めた。","让厚冰将光散得更开，强化透过结冰玻璃看风景的感觉。"],
  "v31": ["Kept the soft light and replaced bright speckles with thin, continuous icy ridges.","背景の光のにじみを残し、細かな点を細く長い氷の稜線につないだ。","保留背景光的晕染，将亮点换成细长、连贯的冰脊。"],
  "v32": ["Added a blue glow at the advancing edge. The v22 grain settles a little later behind it.","広がる端に青い光を加え、通過した内側には少し遅れて v22 の結晶を残した。","在扩散边缘加入蓝光，经过后的内侧稍晚才显出 v22 的冰纹。"],
  "v33": ["Crystals set along branches, with fine needles and notches left at the final edge.","枝に沿って結晶を固め、結氷後の端に小さな針と切れ込みを残した。","让冰晶沿冰枝凝结，并在冻结完成的边缘留下细针和缺口。"],
  "v34": ["Made setting crystals easier to see and added forks to the first snowflake.","結晶が枝に付く瞬間を見やすくし、最初の雪の結晶の枝分かれを増やした。","让冰纹附上冰枝的瞬间更明显，并增加初始雪花的分叉。"],
  "v35": ["Kept the first snowflake bright longer, then let it fade slowly.","最初の雪の結晶が明るく見える時間を延ばし、ゆっくり薄くなるようにした。","让第一朵雪花亮得更久，再缓慢变淡。"],
  "v36": ["The first snowflake grows joint by joint and leaves a faint imprint after the light fades.","枝が節ごとに伸び、光が消えたあとも最初の形がうっすらと残る。","第一朵雪花沿节点依次生长，光退去后仍保留淡淡的轮廓。"],
  "v37": ["Used the original texture at full size so the ice plates and their rims are visible.","氷の板と縁が見えるよう、元のテクスチャを原寸で使った。","使用全尺寸原始纹理，让冰片及其边缘更明显。"],
  "v38": ["Switch between frosted and clear ice on the same frozen window.","同じ結氷状態のまま、白く曇った氷と透明な氷を切り替えられるようにした。","可在相同结冰状态下切换雾面冰和透明冰。"],
  "v39": ["Rearranged controls for phones, foldables, tablets, and desktops. Rotating keeps the ice.","スマホ、折りたたみ端末、タブレット、PC向けに操作を配置。画面を回しても凍った状態を維持。","为手机、折叠屏、平板和电脑调整控制布局，旋转屏幕也能保留冰层。"],
  "v40": ["Short frost branches grow on the rim as the spreading ice slows.","広がりが遅くなると、境界に短い枝が伸びるようにした。","扩散减速时，让边缘长出短冰枝。"],
  "v41": ["Added finer rim forks and sounds for tapping, rim growth, freezing, and thawing.","縁の細かい枝分かれを増やし、タップ、縁の成長、全体結氷、融解に効果音を加えた。","让边缘分叉更细密，并添加点击、边缘生长、全部冻结和融化的音效。"],
  "v42": ["Replaced the rim-growth sound with crackling ice from Track 09.","縁の枝が伸びる音を、Track 09 の氷が割れる音に差し替えた。","将边缘生长音换成 Track 09 的冰裂声。"],
  "v43": ["Varied the first snowflake and late rim sounds with six excerpts each from the same recording.","同じ録音から最初の雪の結晶用と遅い縁の成長用に各6音を選び、繰り返し感を抑えた。","从同一段录音中为初始雪花和后期边缘生长各选六段，减少重复感。"],
  "v44": ["Shortened tap tails so clicks wouldn't overlap. The silence during growth sounded like a footstep.","連打で音が重ならないよう余韻を短くした。広がる間が無音で、足音のように聞こえた。","缩短连续点击的尾音，避免重叠。扩散过程没有声音，听起来像脚步声。"],
  "v45": ["Crackling continues while frost spreads, then gives way to the quieter rim-growth sound.","霜が広がる間は割れる音が続き、減速すると縁の成長音へ移る。","冰霜扩散时持续发出冰裂声，减速后转为边缘生长音。"],
  "v46": ["Tried irregular crackle accents that thin out as growth slows. Kept v45 after comparing.","枝が伸びるたびに不規則に音を強調し、減速で間隔を開けた。比較後は v45 を採用。","尝试在冰枝伸长时不规则地强调冰裂声，并随减速拉长间隔。对比后选用 v45。"]
};
