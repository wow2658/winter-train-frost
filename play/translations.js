'use strict';

const translatedGroups = {
  "첫 서리와 3층 결빙": [
    "First frost and three layers",
    "最初の霜と三層の氷",
    "初霜与三层冰",
    "Primera escarcha y tres capas de hielo",
    "Primeira geada e três camadas de gelo",
    "Premier givre et trois couches de glace",
    "Erster Reif und drei Eisschichten",
    "Embun beku pertama dan tiga lapisan es",
    "Sương giá đầu tiên và ba lớp băng"
  ],
  "v6와 v7 사이의 중간 시안": [
    "Studies between v6 and v7",
    "v6とv7の間の試作",
    "v6 与 v7 之间的试作",
    "Pruebas entre v6 y v7",
    "Testes entre v6 e v7",
    "Essais entre la v6 et la v7",
    "Versuche zwischen v6 und v7",
    "Uji coba antara v6 dan v7",
    "Các thử nghiệm giữa v6 và v7"
  ],
  "열차 창문과 한 번에 퍼지는 막": [
    "The train window and one continuous front",
    "列車の窓と一続きの氷膜",
    "列车车窗与连续冰膜",
    "La ventana del tren y un frente continuo",
    "A janela do trem e uma frente contínua",
    "La fenêtre du train et un front continu",
    "Das Zugfenster und eine durchgehende Eisfront",
    "Jendela kereta dan rambatan yang menyatu",
    "Cửa sổ tàu và rìa băng lan liền mạch"
  ],
  "표면과 해동, 이어지는 가지": [
    "Ice surface, thawing, and connected branches",
    "氷の表面、融解、つながる枝",
    "冰面、融化与相连的冰枝",
    "Superficie, deshielo y ramas conectadas",
    "Superfície do gelo, degelo e ramos ligados",
    "Surface, dégel et branches reliées",
    "Eisoberfläche, Tauwetter und verbundene Zweige",
    "Permukaan es, pencairan, dan cabang yang terhubung",
    "Bề mặt băng, tan băng và các nhánh nối nhau"
  ],
  "클릭 속도와 재질": [
    "Tap behavior and ice finishes",
    "タップでの広がりと質感",
    "点击后的扩散与冰层材质",
    "Respuesta al toque y acabados del hielo",
    "Resposta ao toque e acabamentos do gelo",
    "Réponse au toucher et aspects de la glace",
    "Antippverhalten und Eisoberflächen",
    "Respons sentuhan dan tampilan es",
    "Phản ứng khi chạm và bề mặt băng"
  ],
  "눈꽃과 반응형 창문": [
    "Snowflakes and responsive layouts",
    "雪の結晶と画面レイアウト",
    "雪花与响应式车窗",
    "Copos de nieve y pantallas adaptables",
    "Flocos de neve e telas responsivas",
    "Flocons et mise en page adaptative",
    "Schneeflocken und flexible Layouts",
    "Keping salju dan tata letak responsif",
    "Bông tuyết và bố cục thích ứng"
  ],
  "갈라지는 소리": [
    "Crackling sounds",
    "氷が割れる音",
    "冰裂声",
    "Sonidos del hielo al crujir",
    "Estalos do gelo",
    "Craquements de la glace",
    "Das Knacken des Eises",
    "Suara retakan es",
    "Tiếng băng rạn"
  ]
};

const translatedStudies = {
  "layer-study": {
    "name": [
      "Layer study",
      "三層の試作",
      "三层冰方案",
      "Prueba de capas",
      "Teste de camadas",
      "Essai des couches",
      "Schichtversuch",
      "Uji lapisan",
      "Thử nghiệm các lớp"
    ],
    "summary": [
      "Started branches and the thin film together and used the thick ice to cover large wing shapes.",
      "枝と薄い氷膜を同時に始め、厚い氷で大きな羽のような模様を隠した。",
      "让冰枝和薄冰同时开始，再用厚冰盖住显眼的翼状纹路。",
      "Las ramas y la película fina arrancan juntas. El hielo grueso cubre las ramas laterales grandes.",
      "Os ramos e a película fina começam juntos. O gelo espesso cobre os grandes ramos laterais.",
      "Les branches et la fine pellicule se forment ensemble. La glace épaisse couvre les grandes ramifications latérales.",
      "Zweige und dünner Eisfilm entstehen gleichzeitig. Dickes Eis bedeckt die großen Seitenzweige.",
      "Cabang dan lapisan tipis mulai bersama. Es tebal menutupi cabang samping yang besar.",
      "Nhánh và lớp băng mỏng xuất hiện cùng lúc. Băng dày phủ lên những nhánh bên lớn."
    ]
  },
  "mid-study": {
    "name": [
      "Speed and detail study",
      "速度と細部の中間案",
      "速度与细节方案",
      "Prueba de velocidad y detalle",
      "Teste de velocidade e detalhe",
      "Essai de vitesse et de détails",
      "Versuch zu Tempo und Details",
      "Uji kecepatan dan detail",
      "Thử nghiệm tốc độ và chi tiết"
    ],
    "summary": [
      "Spread faster while bringing back some diagonal crystals and detail near the lights.",
      "広がる速さを上げ、斜めの結晶と灯り近くの細部を少し戻した。",
      "加快扩散，同时恢复部分斜向冰晶和灯光附近的细节。",
      "La escarcha se extiende más deprisa y recupera parte de los cristales diagonales y los detalles junto a las luces.",
      "A geada se espalha mais rápido e recupera parte dos cristais diagonais e dos detalhes perto das luzes.",
      "Le givre s’étend plus vite et retrouve une partie des cristaux diagonaux et des détails près des lumières.",
      "Der Reif breitet sich schneller aus. Einige diagonale Kristalle und Details an den Lichtern kehren zurück.",
      "Embun beku merambat lebih cepat, dengan sebagian kristal miring dan detail dekat lampu kembali terlihat.",
      "Sương giá lan nhanh hơn, đồng thời khôi phục một phần tinh thể chéo và chi tiết gần đèn."
    ]
  },
  "front-study": {
    "name": [
      "Growth front study",
      "結氷の境界案",
      "结冰边界方案",
      "Prueba del frente de hielo",
      "Teste da frente de congelamento",
      "Essai du front de gel",
      "Versuch zur Gefrierfront",
      "Uji batas rambatan es",
      "Thử nghiệm rìa đóng băng"
    ],
    "summary": [
      "Varied the spread by direction and let the thin film start at the roots alongside the branches.",
      "方向によって広がる速さを変え、枝が伸び始めると根元から薄い膜もできるようにした。",
      "让各方向以不同速度扩散，并在冰枝开始伸长时从根部形成薄膜。",
      "La velocidad varía según la dirección. La película fina nace en la base de las ramas al mismo tiempo que estas.",
      "A velocidade varia conforme a direção. A película fina surge na raiz quando os ramos começam a crescer.",
      "La vitesse dépend de la direction. La fine pellicule apparaît à la base des branches au début de leur croissance.",
      "Je nach Richtung ändert sich das Tempo. Der dünne Eisfilm entsteht an den Wurzeln, sobald die Zweige wachsen.",
      "Laju rambatan berbeda menurut arah. Lapisan tipis muncul di pangkal saat cabang mulai tumbuh.",
      "Tốc độ lan thay đổi theo hướng. Lớp băng mỏng xuất hiện ở gốc ngay khi nhánh bắt đầu mọc."
    ]
  },
  "sync-study": {
    "name": [
      "Simultaneous growth study",
      "同時成長案",
      "同步结冰方案",
      "Prueba de crecimiento simultáneo",
      "Teste de crescimento simultâneo",
      "Essai de croissance simultanée",
      "Versuch zum gleichzeitigen Wachstum",
      "Uji pertumbuhan serentak",
      "Thử nghiệm mọc đồng thời"
    ],
    "summary": [
      "Drew the branches and thin film in the same frame to line up the first instant.",
      "枝と薄い氷膜を同じフレームに描き、始まる瞬間をそろえた。",
      "在同一帧绘制冰枝和薄冰，让两者同时开始。",
      "Las ramas y la película fina se dibujan en el mismo fotograma.",
      "Os ramos e a película fina aparecem no mesmo quadro.",
      "Les branches et la fine pellicule apparaissent sur la même image.",
      "Zweige und dünner Eisfilm werden im selben Einzelbild gezeichnet.",
      "Cabang dan lapisan tipis digambar pada bingkai yang sama.",
      "Nhánh và lớp băng mỏng được vẽ trong cùng một khung hình."
    ]
  }
};

const translatedSummaries = {
  "v2": [
    "The first arch-shaped window and frost effect, started on the subway.",
    "地下鉄で作り始めた、アーチ形の窓と最初の霜の表現。",
    "在地铁上开始制作的第一个版本，带拱形窗和基础结霜效果。",
    "La primera ventana arqueada con escarcha, empezada en el metro.",
    "A primeira janela arqueada com geada, iniciada no metrô.",
    "La première fenêtre voûtée et son givre, commencés dans le métro.",
    "Das erste Bogenfenster mit Reif, begonnen in der U-Bahn.",
    "Jendela lengkung pertama dengan efek embun beku, mulai dibuat di kereta bawah tanah.",
    "Cửa sổ vòm và hiệu ứng sương giá đầu tiên, bắt đầu làm trên tàu điện ngầm."
  ],
  "v3": [
    "Fixed frost disappearing when you tap during a thaw. Branches now grow from the point you touch.",
    "融解中にタップすると霜が消える不具合を修正。触れた場所から枝が伸びる。",
    "修复融化时再次点击会擦掉霜的问题，冰枝从触点长出。",
    "La escarcha ya no desaparece al tocar durante el deshielo. Las ramas crecen donde tocas.",
    "A geada não some mais ao tocar durante o degelo. Os ramos crescem a partir do toque.",
    "Le givre ne disparaît plus quand on touche pendant le dégel. Les branches poussent au point de contact.",
    "Beim Antippen während des Auftauens verschwindet der Reif nicht mehr. Zweige wachsen an der berührten Stelle.",
    "Embun beku tidak lagi hilang jika disentuh saat mencair. Cabang tumbuh dari titik sentuh.",
    "Sương giá không còn biến mất khi chạm trong lúc tan băng. Nhánh mọc từ điểm chạm."
  ],
  "v4": [
    "Freeze all now moves the ice front inward from the frame, closing the clear center.",
    "窓枠から結氷の境界が内側へ進み、中央の透明な部分を狭める。",
    "结冰边缘从窗框向内推进，逐渐缩小中央的透明区域。",
    "El hielo avanza del marco hacia dentro hasta cerrar el claro central.",
    "O gelo avança da moldura para dentro e fecha a área clara no centro.",
    "La glace avance du cadre vers l’intérieur jusqu’à refermer la zone claire au centre.",
    "Die Eisfront wandert vom Rahmen nach innen und schließt die klare Mitte.",
    "Es merambat dari bingkai ke dalam hingga bagian tengah yang jernih tertutup.",
    "Băng lan từ khung vào trong và lấp vùng trong ở giữa."
  ],
  "v5": [
    "Added close-up ice texture while keeping the moon and warm light visible through thick ice.",
    "氷の接写テクスチャを追加し、厚い氷越しにも月と暖色の光を残した。",
    "加入冰晶特写纹理，并让月亮和暖光仍能穿透厚冰。",
    "Una textura de hielo en primer plano deja ver la luna y la luz cálida a través del hielo grueso.",
    "A textura de gelo em close deixa a lua e a luz quente visíveis mesmo atrás do gelo espesso.",
    "La texture de glace en gros plan laisse voir la lune et la lumière chaude à travers la glace épaisse.",
    "Eine Nahaufnahme dient als Eistextur. Mond und warmes Licht bleiben durch das dicke Eis sichtbar.",
    "Tekstur es dari jarak dekat tetap memperlihatkan bulan dan cahaya hangat di balik es tebal.",
    "Vân băng cận cảnh vẫn cho thấy mặt trăng và ánh sáng ấm xuyên qua lớp băng dày."
  ],
  "v6": [
    "Separated the effect into growing branches, a thin film, and thick ice.",
    "伸びる枝、薄い氷膜、厚い氷の三層に分けた。",
    "将效果分成生长的冰枝、薄冰膜和厚冰三层。",
    "Tres capas separan las ramas que crecen, la película fina y el hielo grueso.",
    "Três camadas separam os ramos em crescimento, a película fina e o gelo espesso.",
    "Trois couches séparent les branches en croissance, la fine pellicule et la glace épaisse.",
    "Drei Schichten trennen wachsende Zweige, dünnen Eisfilm und dickes Eis.",
    "Tiga lapisan memisahkan cabang yang tumbuh, lapisan tipis, dan es tebal.",
    "Ba lớp tách riêng nhánh đang mọc, màng băng mỏng và băng dày."
  ],
  "v7": [
    "A thin film fills the gaps, every tap makes a different shape, and the mountain station appears.",
    "枝の間を薄い氷膜が埋め、タップごとに形が変わる。山の駅と列車の窓を追加。",
    "薄冰填满冰枝之间的缝隙，每次点击的形状不同，并加入山间车站和列车车窗。",
    "Una película rellena los huecos. Cada toque crea otra forma y aparece la estación de montaña.",
    "Uma película preenche os espaços. Cada toque cria um formato diferente e surge a estação na montanha.",
    "Une pellicule remplit les espaces. Chaque toucher crée une forme différente et la gare de montagne apparaît.",
    "Ein Eisfilm füllt die Lücken. Jeder Tipp erzeugt eine andere Form, und der Bergbahnhof kommt hinzu.",
    "Lapisan es mengisi celah. Setiap sentuhan membuat bentuk berbeda, dan stasiun pegunungan mulai terlihat.",
    "Màng băng lấp các khe. Mỗi lần chạm tạo hình khác nhau và khung cảnh ga miền núi xuất hiện."
  ],
  "v8": [
    "Made the first branches longer and the initial thin film wider.",
    "最初の枝を長く伸ばし、薄い氷膜が広い範囲から始まるようにした。",
    "让第一批冰枝伸得更远，薄冰膜从更宽的范围开始形成。",
    "Las primeras ramas son más largas y la película inicial cubre más cristal.",
    "Os primeiros ramos ficam mais longos e a película inicial cobre uma área maior.",
    "Les premières branches s’allongent et la pellicule initiale couvre plus de surface.",
    "Die ersten Zweige werden länger und der anfängliche Eisfilm bedeckt mehr Fläche.",
    "Cabang awal memanjang dan lapisan tipis awal menutupi area yang lebih luas.",
    "Nhánh đầu mọc dài hơn và màng băng ban đầu phủ rộng hơn."
  ],
  "v9": [
    "Replaced the square-looking film with a curve that bends differently between branches.",
    "四角く見えた氷膜を、枝ごとに異なるカーブへ変えた。",
    "将看起来方方正正的冰膜改成在各冰枝之间起伏不同的曲线。",
    "La película pierde su forma cuadrada y dibuja curvas distintas entre las ramas.",
    "A película perde o formato quadrado e ganha curvas diferentes entre os ramos.",
    "La pellicule perd sa forme carrée et dessine des courbes différentes entre les branches.",
    "Der eckige Eisfilm weicht Kurven, die zwischen den Zweigen unterschiedlich verlaufen.",
    "Lapisan yang tampak kotak diganti kurva yang berbeda di sela cabang.",
    "Màng băng vuông được thay bằng các đường cong khác nhau giữa những nhánh."
  ],
  "v10": [
    "Light sweeps outward between the branches once, leaving a thin film behind.",
    "枝の間を光が一度だけ外へ走り、あとに薄い氷膜を残す。",
    "亮光沿冰枝间隙向外扫过一次，身后留下一层薄冰。",
    "La luz recorre una vez el espacio entre las ramas y deja una película fina.",
    "A luz passa uma vez entre os ramos e deixa uma película fina para trás.",
    "La lumière balaie une fois l’espace entre les branches et laisse une fine pellicule.",
    "Ein Licht läuft einmal zwischen den Zweigen nach außen und hinterlässt einen dünnen Eisfilm.",
    "Cahaya menyapu sela cabang sekali dan meninggalkan lapisan es tipis.",
    "Ánh sáng quét một lần giữa các nhánh và để lại lớp băng mỏng."
  ],
  "v11": [
    "Separated the glow from the ice film so the glow can fade first.",
    "光と氷膜を分け、光だけ先に消えるようにした。",
    "将发光效果与冰膜分开，让光先消退。",
    "El brillo se separa de la película para apagarse primero.",
    "O brilho fica separado da película para apagar primeiro.",
    "La lueur est dissociée de la pellicule pour s’éteindre avant elle.",
    "Das Leuchten wird vom Eisfilm getrennt und klingt zuerst ab.",
    "Kilau dipisahkan dari lapisan es agar bisa padam lebih dulu.",
    "Ánh sáng được tách khỏi màng băng để mờ đi trước."
  ],
  "v12": [
    "Synced the glow. A two-second trace revealed that nearby cells were still starting new branches late.",
    "光のタイミングをそろえた。2秒間の追跡で、周辺セルの枝が遅れて伸び始めると分かった。",
    "同步发光节奏。追踪前两秒后发现，附近网格仍会延迟长出新冰枝。",
    "Se sincroniza el brillo. Al seguir dos segundos de la animación aparecen ramas tardías en celdas vecinas.",
    "O brilho é sincronizado. A análise de dois segundos mostra ramos surgindo com atraso nas células vizinhas.",
    "La lueur est synchronisée. Deux secondes de suivi révèlent des branches tardives dans les cellules voisines.",
    "Das Leuchten läuft synchron. Zwei Sekunden Beobachtung zeigen verspätete Zweige in benachbarten Zellen.",
    "Kilau diselaraskan. Pengamatan dua detik menunjukkan cabang baru muncul terlambat di petak sekitar.",
    "Ánh sáng được đồng bộ. Theo dõi hai giây cho thấy những ô lân cận vẫn mọc nhánh muộn."
  ],
  "v13": [
    "Removed scheduled sprouts in nearby cells. One tap's arrival times drive the spread.",
    "周辺セルの新しい枝を予約する処理を外し、最初のタップからの到達時刻で広がりをつないだ。",
    "移除附近网格的新冰枝预约，用首次点击产生的到达时间串起扩散。",
    "Se quitan los brotes programados en celdas vecinas. El primer toque determina la propagación.",
    "Os brotos agendados nas células vizinhas são removidos. O primeiro toque determina a propagação.",
    "Les pousses programmées dans les cellules voisines sont supprimées. Le premier toucher détermine la propagation.",
    "Geplante Triebe in Nachbarzellen entfallen. Der erste Tipp gibt die Ausbreitung vor.",
    "Tunas terjadwal di petak sekitar dihapus. Sentuhan pertama menentukan rambatan.",
    "Bỏ các nhánh mọc theo lịch ở ô lân cận. Lần chạm đầu tiên quyết định hướng lan."
  ],
  "v14": [
    "Merged the two apparent starts into one continuous ice front.",
    "二度始まって見えた氷膜を、一続きの成長にまとめた。",
    "将看起来启动两次的冰膜合并为连续的结冰过程。",
    "Los dos arranques aparentes se funden en un frente continuo de hielo.",
    "Os dois inícios aparentes viram uma frente contínua de gelo.",
    "Les deux départs apparents se rejoignent en un front de glace continu.",
    "Die scheinbaren zwei Starts laufen zu einer durchgehenden Eisfront zusammen.",
    "Dua awal yang tampak terpisah menyatu menjadi satu rambatan es.",
    "Hai đợt khởi đầu tưởng như tách rời được gộp thành một rìa băng liên tục."
  ],
  "v15": [
    "A few short, sharp tips extend beyond an otherwise round ice front.",
    "丸い氷膜のところどころから、短くとがった霜の先が出るようにした。",
    "让圆润的冰膜边缘有少量短而尖的霜枝向外伸出。",
    "Unas puntas cortas y afiladas sobresalen del borde redondeado.",
    "Algumas pontas curtas e agudas saem da borda arredondada.",
    "Quelques pointes fines et courtes dépassent du bord arrondi.",
    "Einige kurze Reifspitzen ragen über den runden Eisrand hinaus.",
    "Beberapa ujung pendek dan tajam menonjol dari tepi es yang bulat.",
    "Vài đầu nhọn ngắn nhô ra khỏi rìa băng tròn."
  ],
  "v16": [
    "Tried longer, brighter tips and fewer distant sprouts. The comparison led back to v15.",
    "先を長く明るくし、離れた位置の霜を減らした。比較して v15 に戻した。",
    "尝试加长并提亮尖端，减少远处突现的霜枝。比较后回到 v15。",
    "Se prueban puntas más largas y brillantes y menos brotes lejanos. Tras comparar, vuelve v15.",
    "Pontas mais longas e brilhantes e menos brotos distantes entram no teste. A comparação leva de volta à v15.",
    "Des pointes plus longues et lumineuses et moins de pousses éloignées sont essayées. La comparaison ramène à la v15.",
    "Längere, hellere Spitzen und weniger entfernte Triebe werden getestet. Der Vergleich führt zurück zu v15.",
    "Ujung yang lebih panjang dan terang serta lebih sedikit tunas jauh dicoba. Setelah dibandingkan, v15 dipilih lagi.",
    "Thử đầu nhánh dài và sáng hơn, giảm nhánh mọc xa. Sau khi so sánh, quay lại v15."
  ],
  "v17": [
    "Returned to the v15 shape and gave the older ice a rough, dry grain.",
    "v15 の形に戻し、内側の氷に乾いた粗い結晶を加えた。",
    "回到 v15 的形状，在内侧冰层上增加干燥粗糙的晶纹。",
    "Vuelve la forma de v15 y el hielo antiguo gana un grano seco y áspero.",
    "O formato da v15 volta e o gelo mais antigo ganha uma textura seca e áspera.",
    "La forme de la v15 revient et la glace plus ancienne prend un grain sec et rugueux.",
    "Die Form von v15 kehrt zurück. Älteres Eis erhält eine raue, trockene Körnung.",
    "Bentuk v15 kembali dan es lama mendapat tekstur kering serta kasar.",
    "Trở lại hình dạng v15, thêm vân khô và nhám cho phần băng đã đóng lâu."
  ],
  "v18": [
    "Kept the edge clear and made the older inner ice rough, so the station light still shows through.",
    "端は透明で、先に凍った内側は粗くし、駅の灯りが透けるようにした。",
    "边缘保持通透，先冻结的内部更粗糙，让车站的灯光仍能透出来。",
    "El borde queda claro y el interior se vuelve áspero sin ocultar la luz de la estación.",
    "A borda fica clara e o interior fica áspero, deixando passar a luz da estação.",
    "Le bord reste clair et l’intérieur devient rugueux, tout en laissant passer la lumière de la gare.",
    "Der Rand bleibt klar und das Innere wird rau, sodass das Bahnhofslicht durchscheint.",
    "Tepi tetap bening dan bagian dalam menjadi kasar, tetapi cahaya stasiun masih tampak.",
    "Rìa vẫn trong, bên trong nhám hơn và ánh đèn nhà ga vẫn xuyên qua."
  ],
  "v19": [
    "Reduced the rewind look when melting. The ice still seemed to fade all at once.",
    "融解が逆再生のように見えるのを抑えたが、氷が一斉に消える印象は残った。",
    "减弱融化时像倒放一样的效果，但冰层仍像是一起淡出。",
    "El deshielo parece menos una animación al revés, aunque el hielo aún se desvanece de golpe.",
    "O degelo perde o aspecto de vídeo invertido, mas o gelo ainda parece sumir de uma vez.",
    "Le dégel ressemble moins à un retour en arrière, mais la glace semble encore s’estomper d’un coup.",
    "Das Auftauen wirkt weniger wie Rückspulen. Das Eis verblasst aber noch scheinbar auf einmal.",
    "Pencairan tidak terlalu terlihat seperti gerakan mundur, tetapi es masih tampak memudar serentak.",
    "Tan băng bớt giống tua ngược, nhưng lớp băng vẫn có vẻ mờ đi cùng lúc."
  ],
  "v20": [
    "Started thawing in several places and gave the thin second layer more time on screen.",
    "いくつかの場所から融かし、薄い第2層が見える時間を延ばした。",
    "让融化从多个位置开始，并延长第二层薄冰可见的时间。",
    "El deshielo empieza en varios puntos y la segunda capa fina se ve durante más tiempo.",
    "O degelo começa em vários pontos e a segunda camada fina fica visível por mais tempo.",
    "Le dégel commence à plusieurs endroits et la deuxième couche fine reste visible plus longtemps.",
    "Das Auftauen beginnt an mehreren Stellen. Die dünne zweite Schicht bleibt länger sichtbar.",
    "Pencairan mulai di beberapa titik dan lapisan tipis kedua terlihat lebih lama.",
    "Băng bắt đầu tan ở nhiều điểm và lớp mỏng thứ hai hiện lâu hơn."
  ],
  "v21": [
    "Varied the thaw patches and ice outline to break up repeated diagonal shapes.",
    "融ける斑点と氷の輪郭を不規則にし、斜めの模様の繰り返しを抑えた。",
    "打破融化斑块和冰层边缘的规律，减少重复的斜纹。",
    "Se varían las zonas de deshielo y el contorno para romper las diagonales repetidas.",
    "As áreas de degelo e o contorno variam para quebrar as diagonais repetidas.",
    "Les zones de dégel et le contour varient pour casser la répétition des diagonales.",
    "Unterschiedliche Tauzonen und Konturen lösen das wiederkehrende Diagonalmuster auf.",
    "Area pencairan dan kontur dibuat lebih beragam supaya pola diagonal tidak berulang.",
    "Thay đổi vùng tan và đường viền để giảm họa tiết chéo lặp lại."
  ],
  "v22": [
    "Packed angular plates and frost density into an RGB texture to vary the frozen surface.",
    "角ばった氷の板と霜の密度をRGBテクスチャにまとめ、凍った面の模様に変化をつけた。",
    "把棱角分明的冰片和霜的密度合入 RGB 纹理，减少已冻表面的重复。",
    "Una textura RGB combina placas angulosas y densidad de escarcha para variar el hielo.",
    "Uma textura RGB combina placas angulosas e densidade de geada para variar a superfície.",
    "Une texture RVB combine plaques anguleuses et densité du givre pour varier la surface.",
    "Eine RGB-Textur kombiniert kantige Platten und Reifdichte für eine abwechslungsreichere Oberfläche.",
    "Tekstur RGB menggabungkan lempeng bersudut dan kepadatan embun beku agar permukaan lebih beragam.",
    "Vân RGB kết hợp các mảng băng góc cạnh và mật độ sương giá để bề mặt đa dạng hơn."
  ],
  "v23": [
    "Grew separate crystals instead of revealing a fixed texture. They ended up looking like small grains.",
    "固定テクスチャを外して一つずつ結晶を育てたが、小さな粒が散ったように見えた。",
    "不再揭开固定纹理，改为生长单独的冰晶，但看起来像撒了小颗粒。",
    "Crecen cristales separados y el resultado parece un puñado de granos.",
    "Cristais crescem separados e acabam parecendo grãos.",
    "Des cristaux poussent séparément et finissent par ressembler à de petits grains.",
    "Einzelne Kristalle wachsen getrennt und sehen schließlich wie kleine Körner aus.",
    "Kristal tumbuh terpisah dan hasilnya tampak seperti butiran kecil.",
    "Tinh thể mọc riêng lẻ và cuối cùng trông như những hạt nhỏ."
  ],
  "v24": [
    "Made frost grow from the tips and joints of existing branches, replacing isolated grains.",
    "ばらばらの粒をやめ、先に生えた枝の先端や節から霜をつないだ。",
    "用沿既有冰枝尖端和节点生长的霜，替换各自长大的颗粒。",
    "La escarcha nace en las puntas y uniones de las ramas existentes.",
    "A geada passa a crescer nas pontas e junções dos ramos já formados.",
    "Le givre pousse désormais aux pointes et aux nœuds des branches existantes.",
    "Der Reif wächst von den Spitzen und Knoten bestehender Zweige aus.",
    "Embun beku tumbuh dari ujung dan ruas cabang yang sudah ada.",
    "Sương giá mọc từ đầu và mắt của những nhánh đã có."
  ],
  "v25": [
    "Used the film's arrival time to stop branch tips getting too far ahead.",
    "枝の先が進みすぎないよう、氷膜が届く時刻に合わせた。",
    "让冰枝尖端跟随冰膜到达的时机，避免伸得过远。",
    "La llegada de la película mantiene las puntas cerca del borde del hielo.",
    "O tempo de chegada da película mantém as pontas próximas da borda do gelo.",
    "L’arrivée de la pellicule garde les pointes près du bord de la glace.",
    "Die Ankunft des Eisfilms hält die Zweigspitzen in der Nähe des Eisrands.",
    "Waktu kedatangan lapisan menjaga ujung cabang tetap dekat dengan tepi es.",
    "Thời điểm màng băng chạm tới giữ đầu nhánh gần rìa băng."
  ],
  "v26": [
    "Added a toggle to compare a tap that freezes part of the window with one that keeps spreading.",
    "部分だけが凍る方式と、広がり続ける方式を切り替えて比べられるようにした。",
    "加入切换按钮，对比点击后局部冻结与持续扩散。",
    "Un selector permite comparar la congelación parcial y la propagación continua.",
    "Um seletor permite comparar o congelamento parcial com a propagação contínua.",
    "Un sélecteur permet de comparer le gel partiel à la propagation continue.",
    "Ein Schalter vergleicht teilweises Gefrieren mit kontinuierlicher Ausbreitung.",
    "Sakelar membandingkan pembekuan sebagian dengan rambatan berkelanjutan.",
    "Công tắc cho phép so sánh đóng băng một phần với lan liên tục."
  ],
  "v27": [
    "Fixed sudden ice patches on nearby taps. Ice spreads wide, then creeps outward slowly.",
    "連打時に隣が急に凍るのを修正。広がったあと、ごくゆっくり進むようにした。",
    "修复连点时邻近区域突然出现冰块的问题，让冰层先扩散，再缓慢前进。",
    "Se corrigen las manchas que saltaban con toques cercanos. El hielo se extiende y después avanza despacio.",
    "As manchas que apareciam de repente com toques próximos são corrigidas. O gelo se espalha e depois avança devagar.",
    "Les taches soudaines lors de touches proches sont corrigées. La glace s’étend puis progresse lentement.",
    "Plötzliche Eisflecken bei nahen Tipps werden behoben. Das Eis breitet sich aus und kriecht dann langsam weiter.",
    "Bercak mendadak saat menyentuh titik berdekatan diperbaiki. Es menyebar lebar lalu merambat perlahan.",
    "Sửa các mảng băng xuất hiện đột ngột khi chạm gần nhau. Băng lan rộng rồi chậm lại."
  ],
  "v28": [
    "Made the station and trees clearer, with fresh white branches that fade as they age.",
    "駅と木をよく見えるようにし、新しい白い枝が時間とともに薄くなるようにした。",
    "让车站和树木更清晰，新冰枝先呈白色，再随时间变淡。",
    "La estación y los árboles se ven más claros. Las ramas nuevas son blancas y luego pierden brillo.",
    "A estação e as árvores ficam mais nítidas. Os ramos novos são brancos e aos poucos perdem brilho.",
    "La gare et les arbres sont plus nets. Les jeunes branches blanches s’estompent en vieillissant.",
    "Bahnhof und Bäume sind klarer. Neue Zweige leuchten weiß und verblassen später.",
    "Stasiun dan pepohonan terlihat lebih jelas. Cabang baru putih lalu memudar.",
    "Nhà ga và cây cối rõ hơn. Nhánh mới có màu trắng rồi nhạt dần."
  ],
  "v29": [
    "Turned scattered flashes into one ragged front and added interior frost near the lights.",
    "点々と光る枝を一つの不規則な境界に見せ、灯りの近くに内側の霜を加えた。",
    "将零散发亮的冰枝变成一条起伏的结冰前沿，并加强灯光附近的内侧冰纹。",
    "Los destellos sueltos forman un solo frente irregular. Cerca de las luces se añade escarcha en el interior.",
    "Os clarões soltos formam uma só frente irregular. Perto das luzes, a geada ganha detalhe no interior.",
    "Les éclats dispersés forment un front irrégulier. Du givre apparaît à l’intérieur près des lumières.",
    "Einzelne Lichtblitze bilden eine unregelmäßige Front. An den Lichtern kommt Reif im Inneren hinzu.",
    "Kilatan terpisah menyatu menjadi satu batas tak beraturan. Embun beku ditambah di bagian dalam dekat lampu.",
    "Các đốm sáng rời hợp thành một rìa gồ ghề. Thêm vân sương bên trong gần đèn."
  ],
  "v30": [
    "Let light scatter farther through thick ice so the view looks more like it's behind frozen glass.",
    "厚い氷を通る光を広く散らし、凍った窓越しに見える感じを強めた。",
    "让厚冰将光散得更开，强化透过结冰玻璃看风景的感觉。",
    "El hielo grueso dispersa más la luz y cambia la vista a través del cristal.",
    "O gelo espesso espalha mais a luz e muda a paisagem vista pelo vidro.",
    "La glace épaisse diffuse davantage la lumière et change la vue derrière la vitre.",
    "Dickes Eis streut das Licht weiter und verändert den Blick durch die Scheibe.",
    "Es tebal menyebarkan lebih banyak cahaya dan mengubah pemandangan di balik kaca.",
    "Băng dày tán xạ ánh sáng rộng hơn, làm đổi cảnh nhìn qua kính."
  ],
  "v31": [
    "Kept the soft light and replaced bright speckles with thin, continuous icy ridges.",
    "背景の光のにじみを残し、細かな点を細く長い氷の稜線につないだ。",
    "保留背景光的晕染，将亮点换成细长、连贯的冰脊。",
    "La luz sigue siendo suave y los puntos brillantes pasan a ser vetas finas y continuas.",
    "A luz continua suave e os pontos brilhantes viram veios finos e contínuos.",
    "La lumière reste douce et les points brillants deviennent de fines crêtes continues.",
    "Das Licht bleibt weich. Helle Sprenkel werden zu feinen, durchgehenden Eisrippen.",
    "Cahaya tetap lembut dan bintik terang diganti gurat es tipis yang menyambung.",
    "Ánh sáng vẫn dịu, các đốm sáng được thay bằng gờ băng mảnh liền nét."
  ],
  "v32": [
    "Added a blue glow at the advancing edge. The v22 grain settles a little later behind it.",
    "広がる端に青い光を加え、通過した内側には少し遅れて v22 の結晶を残した。",
    "在扩散边缘加入蓝光，经过后的内侧稍晚才显出 v22 的冰纹。",
    "El frente brilla en azul. La textura de v22 se asienta poco después de su paso.",
    "A frente brilha em azul. A textura da v22 se firma pouco depois que ela passa.",
    "Le front brille en bleu. Le grain de la v22 se fixe peu après son passage.",
    "Die Front leuchtet blau. Die Körnung aus v22 setzt sich kurz danach ab.",
    "Batas rambatan berkilau biru. Tekstur v22 mengeras tak lama setelah dilewati.",
    "Rìa lan phát sáng xanh. Vân v22 kết lại một lúc sau khi rìa đi qua."
  ],
  "v33": [
    "Crystals set along branches, with fine needles and notches left at the final edge.",
    "枝に沿って結晶を固め、結氷後の端に小さな針と切れ込みを残した。",
    "让冰晶沿冰枝凝结，并在冻结完成的边缘留下细针和缺口。",
    "Los cristales se asientan sobre las ramas y dejan agujas finas y pequeñas muescas en el borde.",
    "Os cristais se firmam sobre os ramos e deixam agulhas finas e pequenos entalhes na borda.",
    "Les cristaux se fixent le long des branches et laissent de fines aiguilles et des encoches sur le bord.",
    "Kristalle setzen sich an den Zweigen fest. Feine Nadeln und Kerben bleiben am Rand zurück.",
    "Kristal mengeras di sepanjang cabang dan menyisakan jarum halus serta takik kecil di tepi.",
    "Tinh thể kết dọc theo nhánh, để lại kim mảnh và vết khía ở rìa."
  ],
  "v34": [
    "Made setting crystals easier to see and added forks to the first snowflake.",
    "結晶が枝に付く瞬間を見やすくし、最初の雪の結晶の枝分かれを増やした。",
    "让冰纹附上冰枝的瞬间更明显，并增加初始雪花的分叉。",
    "Los cristales se ven mejor al asentarse y el primer copo gana más ramificaciones.",
    "Os cristais ficam mais visíveis ao se firmar e o primeiro floco ganha mais ramificações.",
    "On voit mieux les cristaux se fixer et le premier flocon gagne de nouvelles ramifications.",
    "Das Ansetzen der Kristalle ist deutlicher, und die erste Schneeflocke verzweigt sich stärker.",
    "Kristal lebih terlihat saat mengeras, dan keping salju pertama mendapat lebih banyak percabangan.",
    "Tinh thể dễ thấy hơn khi kết lại và bông tuyết đầu tiên có thêm nhánh."
  ],
  "v35": [
    "Kept the first snowflake bright longer, then let it fade slowly.",
    "最初の雪の結晶が明るく見える時間を延ばし、ゆっくり薄くなるようにした。",
    "让第一朵雪花亮得更久，再缓慢变淡。",
    "El primer copo conserva el brillo más tiempo y se apaga despacio.",
    "O primeiro floco fica brilhante por mais tempo e vai perdendo o brilho devagar.",
    "Le premier flocon reste lumineux plus longtemps et s’efface lentement.",
    "Die erste Schneeflocke bleibt länger hell und verblasst langsam.",
    "Keping salju pertama tetap cerah lebih lama lalu memudar perlahan.",
    "Bông tuyết đầu tiên sáng lâu hơn rồi nhạt dần."
  ],
  "v36": [
    "The first snowflake grows joint by joint and leaves a faint imprint after the light fades.",
    "枝が節ごとに伸び、光が消えたあとも最初の形がうっすらと残る。",
    "第一朵雪花沿节点依次生长，光退去后仍保留淡淡的轮廓。",
    "El primer copo crece de nudo en nudo y deja una huella leve cuando se apaga.",
    "O primeiro floco cresce de junção em junção e deixa uma marca sutil depois que o brilho some.",
    "Le premier flocon pousse de nœud en nœud et laisse une marque discrète en s’éteignant.",
    "Die erste Schneeflocke wächst von Knoten zu Knoten und hinterlässt beim Verblassen einen schwachen Abdruck.",
    "Keping salju pertama tumbuh dari ruas ke ruas dan meninggalkan jejak tipis setelah kilau hilang.",
    "Bông tuyết đầu tiên mọc qua từng mắt nhánh và để lại dấu mờ khi ánh sáng tắt."
  ],
  "v37": [
    "Used the original texture at full size so the ice plates and their rims are visible.",
    "氷の板と縁が見えるよう、元のテクスチャを原寸で使った。",
    "使用全尺寸原始纹理，让冰片及其边缘更明显。",
    "La textura original a tamaño completo deja ver las placas de hielo y sus bordes.",
    "A textura original em tamanho completo revela as placas de gelo e suas bordas.",
    "La texture originale en pleine résolution révèle les plaques de glace et leurs bords.",
    "Die Originaltextur in voller Auflösung zeigt Eisplatten und ihre Kanten.",
    "Tekstur asli dalam ukuran penuh memperlihatkan lempeng es dan tepinya.",
    "Dùng vân gốc ở kích thước đầy đủ để thấy rõ các mảng băng và mép của chúng."
  ],
  "v38": [
    "Switch between frosted and clear ice on the same frozen window.",
    "同じ結氷状態のまま、白く曇った氷と透明な氷を切り替えられるようにした。",
    "可在相同结冰状态下切换雾面冰和透明冰。",
    "Se puede alternar entre hielo mate y transparente en la misma ventana congelada.",
    "Dá para alternar entre gelo fosco e transparente na mesma janela congelada.",
    "On peut passer de la glace dépolie à la glace transparente sur la même vitre gelée.",
    "Auf derselben gefrorenen Scheibe kann man zwischen mattem und klarem Eis wechseln.",
    "Es buram dan bening dapat ditukar pada jendela beku yang sama.",
    "Có thể đổi giữa băng mờ và băng trong trên cùng cửa sổ đã đóng băng."
  ],
  "v39": [
    "Rearranged controls for phones, foldables, tablets, and desktops. Rotating keeps the ice.",
    "スマホ、折りたたみ端末、タブレット、PC向けに操作を配置。画面を回しても凍った状態を維持。",
    "为手机、折叠屏、平板和电脑调整控制布局，旋转屏幕也能保留冰层。",
    "Los controles se adaptan a móviles, plegables, tabletas y ordenadores. Al girar la pantalla se conserva el hielo.",
    "Os controles se adaptam a celulares, dobráveis, tablets e computadores. Girar a tela mantém o gelo.",
    "Les commandes s’adaptent aux téléphones, pliables, tablettes et ordinateurs. La rotation conserve la glace.",
    "Die Bedienung passt sich an Handys, Faltgeräte, Tablets und PCs an. Beim Drehen bleibt das Eis erhalten.",
    "Kontrol menyesuaikan ponsel, perangkat lipat, tablet, dan komputer. Es tetap ada saat layar diputar.",
    "Điều khiển thích ứng với điện thoại, máy gập, máy tính bảng và máy tính. Xoay màn hình vẫn giữ băng."
  ],
  "v40": [
    "Short frost branches grow on the rim as the spreading ice slows.",
    "広がりが遅くなると、境界に短い枝が伸びるようにした。",
    "扩散减速时，让边缘长出短冰枝。",
    "Al frenarse el hielo, crecen ramas cortas de escarcha en el borde.",
    "Quando o gelo desacelera, ramos curtos de geada crescem na borda.",
    "Quand la propagation ralentit, de petites branches de givre poussent sur le bord.",
    "Wenn die Eisfront langsamer wird, wachsen am Rand kurze Reifzweige.",
    "Saat rambatan es melambat, cabang embun beku pendek tumbuh di tepi.",
    "Khi băng lan chậm lại, những nhánh sương ngắn mọc ở rìa."
  ],
  "v41": [
    "Added finer rim forks and sounds for tapping, rim growth, freezing, and thawing.",
    "縁の細かい枝分かれを増やし、タップ、縁の成長、全体結氷、融解に効果音を加えた。",
    "让边缘分叉更细密，并添加点击、边缘生长、全部冻结和融化的音效。",
    "El borde gana puntas finas. Se añaden sonidos de toque, crecimiento, congelación y deshielo.",
    "A borda ganha ramificações finas. Entram sons de toque, crescimento, congelamento e degelo.",
    "Le bord gagne de fines ramifications. Des sons accompagnent le toucher, la croissance, le gel et le dégel.",
    "Am Rand kommen feine Verzweigungen hinzu. Tippen, Wachstum, Gefrieren und Auftauen erhalten Geräusche.",
    "Tepi mendapat cabang yang lebih halus. Ditambahkan suara sentuhan, pertumbuhan, pembekuan, dan pencairan.",
    "Rìa có thêm nhánh nhỏ. Thêm âm thanh khi chạm, mọc nhánh, đóng băng và tan băng."
  ],
  "v42": [
    "Replaced the rim-growth sound with crackling ice from Track 09.",
    "縁の枝が伸びる音を、Track 09 の氷が割れる音に差し替えた。",
    "将边缘生长音换成 Track 09 的冰裂声。",
    "El crecimiento del borde usa el crujido de hielo de la pista 09.",
    "O crescimento na borda usa o estalo de gelo da faixa 09.",
    "La croissance du bord utilise un craquement de glace tiré de la piste 09.",
    "Das Wachstum am Rand verwendet Eisknacken aus Track 09.",
    "Pertumbuhan di tepi memakai suara retakan es dari trek 09.",
    "Khi rìa phát triển, dùng tiếng băng rạn từ bản âm thanh số 09."
  ],
  "v43": [
    "Varied the first snowflake and late rim sounds with six excerpts each from the same recording.",
    "同じ録音から最初の雪の結晶用と遅い縁の成長用に各6音を選び、繰り返し感を抑えた。",
    "从同一段录音中为初始雪花和后期边缘生长各选六段，减少重复感。",
    "El primer copo y el borde tardío usan seis recortes distintos de la misma grabación cada uno.",
    "O primeiro floco e a borda tardia usam seis trechos diferentes da mesma gravação cada um.",
    "Le premier flocon et le bord tardif utilisent chacun six extraits du même enregistrement.",
    "Für die erste Schneeflocke und das späte Randwachstum werden je sechs Ausschnitte derselben Aufnahme verwendet.",
    "Keping salju pertama dan tepi yang tumbuh belakangan masing-masing memakai enam cuplikan dari rekaman yang sama.",
    "Bông tuyết đầu tiên và rìa mọc muộn mỗi bên dùng sáu đoạn khác nhau từ cùng một bản ghi."
  ],
  "v44": [
    "Shortened tap tails so clicks wouldn't overlap. The silence during growth sounded like a footstep.",
    "連打で音が重ならないよう余韻を短くした。広がる間が無音で、足音のように聞こえた。",
    "缩短连续点击的尾音，避免重叠。扩散过程没有声音，听起来像脚步声。",
    "Los toques rápidos se pisan menos. El silencio durante el crecimiento hace que el toque suene a pisada.",
    "Toques seguidos se sobrepõem menos. O silêncio durante o crescimento faz o toque soar como um passo.",
    "Les sons des touches rapprochées se chevauchent moins. Le silence pendant la croissance rappelle un bruit de pas.",
    "Schnelle Tipps überlagern sich weniger. Die Stille beim Wachstum lässt den Tipp wie einen Schritt klingen.",
    "Suara sentuhan beruntun tidak terlalu bertumpuk. Hening saat es tumbuh membuatnya terdengar seperti langkah kaki.",
    "Âm các lần chạm liên tiếp bớt chồng lên nhau. Khoảng lặng khi băng lan khiến tiếng chạm nghe như bước chân."
  ],
  "v45": [
    "Crackling continues while frost spreads, then gives way to the quieter rim-growth sound.",
    "霜が広がる間は割れる音が続き、減速すると縁の成長音へ移る。",
    "冰霜扩散时持续发出冰裂声，减速后转为边缘生长音。",
    "El crujido acompaña a la escarcha y cede a un sonido más suave en el borde.",
    "O gelo estala enquanto a geada se espalha. Depois, fica o som mais suave da borda.",
    "Le craquement accompagne le givre, puis laisse place à un son plus discret au bord.",
    "Das Knacken begleitet den wachsenden Reif und geht in ein leiseres Geräusch am Rand über.",
    "Suara retakan mengiringi rambatan embun beku, lalu berganti menjadi suara tepi yang lebih pelan.",
    "Tiếng rạn kéo dài khi sương giá lan, rồi chuyển thành âm nhẹ hơn ở rìa."
  ],
  "v46": [
    "Tried irregular crackle accents that thin out as growth slows. Kept v45 after comparing.",
    "枝が伸びるたびに不規則に音を強調し、減速で間隔を開けた。比較後は v45 を採用。",
    "尝试在冰枝伸长时不规则地强调冰裂声，并随减速拉长间隔。对比后选用 v45。",
    "Se prueban crujidos irregulares que se espacian al frenarse el crecimiento. Tras comparar, se mantiene v45.",
    "Estalos irregulares ficam mais espaçados à medida que o gelo desacelera. Depois da comparação, a v45 é mantida.",
    "Des craquements irréguliers s’espacent en ralentissant. Après comparaison, la v45 est retenue.",
    "Unregelmäßiges Knacken wird mit langsamerem Wachstum seltener. Nach dem Vergleich bleibt v45.",
    "Retakan tak beraturan makin jarang saat pertumbuhan melambat. Setelah dibandingkan, v45 tetap dipilih.",
    "Thử tiếng rạn không đều, thưa dần khi băng lan chậm. Sau khi so sánh, giữ v45."
  ]
};
