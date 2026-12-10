'use strict';

const uiTranslations = {
  "겨울 열차 창문": [
    "Winter Train Window",
    "冬の列車の窓",
    "冬日列车车窗",
    "Ventana de tren en invierno",
    "Janela do trem no inverno",
    "Fenêtre de train en hiver",
    "Zugfenster im Winter",
    "Jendela Kereta di Musim Dingin",
    "Cửa sổ tàu mùa đông"
  ],
  "열차 창문": [
    "Train window",
    "列車の窓",
    "列车车窗",
    "Ventana del tren",
    "Janela do trem",
    "Fenêtre du train",
    "Zugfenster",
    "Jendela kereta",
    "Cửa sổ tàu"
  ],
  "눌러서 서리를 키우는 창문": [
    "Window where you can grow frost",
    "霜を育てられる窓",
    "点击让霜生长的车窗",
    "Ventana donde crece la escarcha al tocarla",
    "Janela em que a geada cresce ao toque",
    "Fenêtre où le givre pousse au toucher",
    "Fenster, an dem beim Antippen Reif wächst",
    "Jendela tempat embun beku tumbuh saat disentuh",
    "Cửa sổ nơi sương giá mọc lên khi chạm"
  ],
  "창문을 눌러 보세요": [
    "Tap the window",
    "窓をタップ",
    "点击车窗",
    "Toca la ventana",
    "Toque na janela",
    "Touchez la vitre",
    "Tippe auf das Fenster",
    "Sentuh jendelanya",
    "Chạm vào cửa sổ"
  ],
  "창문을 터치하거나 문질러 얼려보세요": [
    "Tap or drag across the glass to freeze it",
    "窓をタップしたりなぞったりして凍らせよう",
    "点击或拖动，让玻璃结冰",
    "Toca o desliza sobre el cristal para congelarlo",
    "Toque ou deslize sobre o vidro para congelá-lo",
    "Touchez ou faites glisser le doigt pour geler la vitre",
    "Tippe auf die Scheibe oder streiche darüber, damit sie gefriert",
    "Sentuh atau usap kaca untuk membekukannya",
    "Chạm hoặc vuốt kính để làm kính đóng băng"
  ],
  "유리를 문지르거나 창틀부터 얼려보세요": [
    "Drag on the glass or freeze from the frame",
    "ガラスをなぞるか、窓枠から凍らせよう",
    "拖动手指，或从窗框开始结冰",
    "Desliza sobre el cristal o congela desde el marco",
    "Deslize sobre o vidro ou congele a partir da moldura",
    "Glissez sur la vitre ou gelez-la à partir du cadre",
    "Streiche über die Scheibe oder lass sie vom Rahmen her gefrieren",
    "Usap kaca atau bekukan dari bingkai",
    "Vuốt kính hoặc làm kính đóng băng từ khung"
  ],
  "유리에 손끝을 대 보세요": [
    "Touch the glass",
    "ガラスに触れてみよう",
    "触碰玻璃",
    "Toca el cristal",
    "Toque no vidro",
    "Touchez la vitre",
    "Berühre die Scheibe",
    "Sentuh kacanya",
    "Chạm vào kính"
  ],
  "광학 서리 파라미터 v2": [
    "Frost optics · v2",
    "霜の光学設定 · v2",
    "霜的光学参数 · v2",
    "Óptica de la escarcha · v2",
    "Óptica da geada · v2",
    "Optique du givre · v2",
    "Optik des Reifs · v2",
    "Optik embun beku · v2",
    "Quang học sương giá · v2"
  ],
  "순수 굴절 · 중앙→외곽 노멀": [
    "Refraction · normals from center to rim",
    "屈折 · 中心から外周への法線",
    "折射 · 从中心向外缘的法线",
    "Refracción · normales del centro al borde",
    "Refração · normais do centro à borda",
    "Réfraction · normales du centre au bord",
    "Brechung · Normalen von der Mitte zum Rand",
    "Pembiasan · normal dari tengah ke tepi",
    "Khúc xạ · pháp tuyến từ tâm ra rìa"
  ],
  "확산 속도": [
    "Spread speed",
    "広がる速さ",
    "扩散速度",
    "Velocidad de propagación",
    "Velocidade de propagação",
    "Vitesse de propagation",
    "Ausbreitungstempo",
    "Kecepatan rambat",
    "Tốc độ lan"
  ],
  "노멀 번짐 폭": [
    "Normal blur radius",
    "法線のぼかし幅",
    "法线模糊半径",
    "Radio de difuminado de las normales",
    "Raio de desfoque das normais",
    "Rayon de flou des normales",
    "Unschärferadius der Normalen",
    "Radius kabur normal",
    "Bán kính làm mờ pháp tuyến"
  ],
  "얼음결의 번짐": [
    "Frost blur",
    "霜のにじみ",
    "冰纹模糊",
    "Difuminado de escarcha",
    "Desfoque da geada",
    "Flou du givre",
    "Unschärfe des Reifs",
    "Kekaburan embun beku",
    "Độ nhòe vân sương giá"
  ],
  "굴절 강도": [
    "Refraction",
    "屈折の強さ",
    "折射强度",
    "Refracción",
    "Refração",
    "Réfraction",
    "Brechung",
    "Pembiasan",
    "Khúc xạ"
  ],
  "얼음 투명도": [
    "Ice transparency",
    "氷の透明度",
    "冰层透明度",
    "Transparencia del hielo",
    "Transparência do gelo",
    "Transparence de la glace",
    "Transparenz des Eises",
    "Kejernihan es",
    "Độ trong của băng"
  ],
  "녹이기": [
    "Melt",
    "溶かす",
    "融化",
    "Derretir",
    "Derreter",
    "Dégeler",
    "Auftauen",
    "Cairkan",
    "Làm tan"
  ],
  "전체 얼리기": [
    "Freeze all",
    "すべて凍らせる",
    "全部冻结",
    "Congelar todo",
    "Congelar tudo",
    "Tout geler",
    "Alles einfrieren",
    "Bekukan semua",
    "Đóng băng hết"
  ],
  "🔥 녹이기": [
    "🔥 Melt",
    "🔥 溶かす",
    "🔥 融化",
    "🔥 Derretir",
    "🔥 Derreter",
    "🔥 Dégeler",
    "🔥 Auftauen",
    "🔥 Cairkan",
    "🔥 Làm tan"
  ],
  "❄️ 전체 얼리기": [
    "❄️ Freeze all",
    "❄️ すべて凍らせる",
    "❄️ 全部冻结",
    "❄️ Congelar todo",
    "❄️ Congelar tudo",
    "❄️ Tout geler",
    "❄️ Alles einfrieren",
    "❄️ Bekukan semua",
    "❄️ Đóng băng hết"
  ],
  "설정 열기": [
    "Open settings",
    "設定を開く",
    "打开设置",
    "Abrir ajustes",
    "Abrir configurações",
    "Ouvrir les réglages",
    "Einstellungen öffnen",
    "Buka pengaturan",
    "Mở cài đặt"
  ],
  "창문 조작": [
    "Window controls",
    "窓の操作",
    "车窗操作",
    "Controles de la ventana",
    "Controles da janela",
    "Commandes de la fenêtre",
    "Fenstersteuerung",
    "Kontrol jendela",
    "Điều khiển cửa sổ"
  ],
  "설정": [
    "Settings",
    "設定",
    "设置",
    "Ajustes",
    "Configurações",
    "Réglages",
    "Einstellungen",
    "Pengaturan",
    "Cài đặt"
  ],
  "서리 설정": [
    "Frost settings",
    "霜の設定",
    "结霜设置",
    "Ajustes de la escarcha",
    "Configurações da geada",
    "Réglages du givre",
    "Reifeinstellungen",
    "Pengaturan embun beku",
    "Cài đặt sương giá"
  ],
  "닫기": [
    "Close",
    "閉じる",
    "关闭",
    "Cerrar",
    "Fechar",
    "Fermer",
    "Schließen",
    "Tutup",
    "Đóng"
  ],
  "얼음 재질": [
    "Ice finish",
    "氷の質感",
    "冰层材质",
    "Acabado del hielo",
    "Acabamento do gelo",
    "Aspect de la glace",
    "Eisoberfläche",
    "Tampilan es",
    "Bề mặt băng"
  ],
  "뿌연 얼음": [
    "Frosted ice",
    "白く曇った氷",
    "雾面冰",
    "Hielo mate",
    "Gelo fosco",
    "Glace dépolie",
    "Mattes Eis",
    "Es buram",
    "Băng mờ"
  ],
  "투명 얼음": [
    "Clear ice",
    "透明な氷",
    "透明冰",
    "Hielo transparente",
    "Gelo transparente",
    "Glace transparente",
    "Klares Eis",
    "Es bening",
    "Băng trong"
  ],
  "디버그 뷰": [
    "Debug view",
    "デバッグ表示",
    "调试视图",
    "Vista de depuración",
    "Vista de depuração",
    "Vue de débogage",
    "Debugansicht",
    "Tampilan debug",
    "Chế độ gỡ lỗi"
  ],
  "렌더링 보기": [
    "Render view",
    "レンダリング表示",
    "渲染视图",
    "Vista de renderizado",
    "Vista de renderização",
    "Vue du rendu",
    "Renderansicht",
    "Tampilan render",
    "Chế độ kết xuất"
  ],
  "최종 결과": [
    "Final image",
    "最終画像",
    "最终画面",
    "Imagen final",
    "Imagem final",
    "Image finale",
    "Endbild",
    "Gambar akhir",
    "Hình ảnh cuối"
  ],
  "노멀맵": [
    "Normal map",
    "法線マップ",
    "法线贴图",
    "Mapa de normales",
    "Mapa de normais",
    "Carte de normales",
    "Normalenkarte",
    "Peta normal",
    "Bản đồ pháp tuyến"
  ],
  "필드/마스크": [
    "Field / mask",
    "フィールド／マスク",
    "场 / 遮罩",
    "Campo / máscara",
    "Campo / máscara",
    "Champ / masque",
    "Feld / Maske",
    "Medan / mask",
    "Trường / mặt nạ"
  ],
  "빨강은 얇은 막, 초록은 자라는 가지, 파랑은 얼음 두께": [
    "Red: thin ice. Green: growing branches. Blue: ice thickness.",
    "赤は薄い氷、緑は伸びる枝、青は氷の厚さ。",
    "红色是薄冰，绿色是正在生长的冰枝，蓝色是冰层厚度。",
    "Rojo: hielo fino. Verde: ramas en crecimiento. Azul: grosor del hielo.",
    "Vermelho: gelo fino. Verde: ramos crescendo. Azul: espessura do gelo.",
    "Rouge : glace fine. Vert : branches en croissance. Bleu : épaisseur de la glace.",
    "Rot: dünnes Eis. Grün: wachsende Zweige. Blau: Eisdicke.",
    "Merah: es tipis. Hijau: cabang yang tumbuh. Biru: ketebalan es.",
    "Đỏ: băng mỏng. Xanh lá: nhánh đang mọc. Xanh dương: độ dày của băng."
  ],
  "확산 방식": [
    "Spread mode",
    "広がり方",
    "扩散方式",
    "Modo de propagación",
    "Modo de propagação",
    "Mode de propagation",
    "Ausbreitungsmodus",
    "Mode perambatan",
    "Chế độ lan"
  ],
  "방식을 바꾸면 창을 비웁니다": [
    "Switching modes clears the window",
    "モードを変えると窓の氷が消えます",
    "切换模式会清除车窗上的冰",
    "Cambiar de modo limpia el cristal",
    "Trocar de modo limpa o vidro",
    "Changer de mode fait disparaître la glace",
    "Beim Moduswechsel verschwindet das Eis",
    "Mengganti mode membersihkan kaca",
    "Đổi chế độ sẽ xóa băng trên kính"
  ],
  "부분 결빙": [
    "Partial freeze",
    "部分結氷",
    "局部结冰",
    "Congelación parcial",
    "Congelamento parcial",
    "Gel partiel",
    "Teilweise gefrieren",
    "Beku sebagian",
    "Đóng băng một phần"
  ],
  "감속 확산": [
    "Slowing spread",
    "徐々に減速",
    "减速扩散",
    "Propagación gradual",
    "Propagação desacelerada",
    "Propagation ralentie",
    "Langsamer werdende Ausbreitung",
    "Rambatan melambat",
    "Lan chậm dần"
  ],
  "계속 확산": [
    "Continuous spread",
    "広がり続ける",
    "持续扩散",
    "Propagación continua",
    "Propagação contínua",
    "Propagation continue",
    "Kontinuierliche Ausbreitung",
    "Rambatan berkelanjutan",
    "Lan liên tục"
  ],
  "효과음": [
    "Sound effects",
    "効果音",
    "音效",
    "Efectos de sonido",
    "Efeitos sonoros",
    "Effets sonores",
    "Soundeffekte",
    "Efek suara",
    "Hiệu ứng âm thanh"
  ],
  "켜짐": [
    "On",
    "オン",
    "开启",
    "Activado",
    "Ligado",
    "Activé",
    "An",
    "Aktif",
    "Bật"
  ],
  "꺼짐": [
    "Off",
    "オフ",
    "关闭",
    "Desactivado",
    "Desligado",
    "Désactivé",
    "Aus",
    "Nonaktif",
    "Tắt"
  ],
  "결빙률": [
    "Frozen",
    "結氷",
    "冻结",
    "Congelado",
    "Congelado",
    "Gelé à",
    "Gefroren",
    "Beku",
    "Đóng băng"
  ],
  "다시 열기": [
    "Reload",
    "開き直す",
    "重新打开",
    "Volver a cargar",
    "Recarregar",
    "Recharger",
    "Neu laden",
    "Muat ulang",
    "Tải lại"
  ],
  "창문을 띄우지 못했어요": [
    "Couldn't open the window",
    "窓を表示できませんでした",
    "无法显示车窗",
    "No se pudo abrir la ventana",
    "Não foi possível abrir a janela",
    "Impossible d’ouvrir la fenêtre",
    "Das Fenster konnte nicht geöffnet werden",
    "Jendela tidak dapat dibuka",
    "Không mở được cửa sổ"
  ],
  "WebGL을 초기화할 수 없습니다": [
    "Couldn't initialize WebGL",
    "WebGL を初期化できません",
    "无法初始化 WebGL",
    "No se pudo iniciar WebGL",
    "Não foi possível iniciar o WebGL",
    "Impossible d’initialiser WebGL",
    "WebGL konnte nicht gestartet werden",
    "WebGL tidak dapat dimulai",
    "Không thể khởi tạo WebGL"
  ],
  "현재 브라우저 또는 기기에서 WebGL1을 지원하지 않습니다.": [
    "This browser or device does not support WebGL 1.",
    "このブラウザーまたは端末は WebGL 1 に対応していません。",
    "当前浏览器或设备不支持 WebGL 1。",
    "Este navegador o dispositivo no admite WebGL 1.",
    "Este navegador ou dispositivo não é compatível com WebGL 1.",
    "Ce navigateur ou appareil ne prend pas en charge WebGL 1.",
    "Dieser Browser oder dieses Gerät unterstützt WebGL 1 nicht.",
    "Peramban atau perangkat ini tidak mendukung WebGL 1.",
    "Trình duyệt hoặc thiết bị này không hỗ trợ WebGL 1."
  ],
  "그래픽 연결이 끊겼어요. 창문을 다시 열어 주세요.": [
    "The graphics context was lost. Reload the window.",
    "グラフィック接続が切れました。窓を開き直してください。",
    "图形上下文已丢失，请重新打开车窗。",
    "Se perdió el contexto gráfico. Vuelve a cargar la ventana.",
    "O contexto gráfico foi perdido. Recarregue a janela.",
    "Le contexte graphique a été perdu. Rechargez la fenêtre.",
    "Der Grafikkontext ging verloren. Lade das Fenster neu.",
    "Konteks grafis terputus. Muat ulang jendela.",
    "Đã mất ngữ cảnh đồ họa. Hãy tải lại cửa sổ."
  ],
  "인터랙티브 유리창 서리 시뮬레이터": [
    "Interactive Window Frost",
    "窓の霜シミュレーター",
    "交互式车窗结霜模拟",
    "Escarcha interactiva en el cristal",
    "Geada interativa no vidro",
    "Givre interactif sur la vitre",
    "Interaktiver Fensterreif",
    "Embun beku interaktif di kaca",
    "Sương giá tương tác trên kính"
  ],
  "결빙 경계 시안": [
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
  "결빙 시안": [
    "Layer study",
    "氷の層の試作",
    "冰层方案",
    "Prueba de capas",
    "Teste de camadas",
    "Essai des couches",
    "Schichtversuch",
    "Uji lapisan",
    "Thử nghiệm các lớp"
  ],
  "결빙 중간 시안": [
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
  "동시 결빙 시안": [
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
  "겨울 열차 창문 · 서리": [
    "Winter Train Window · Frost",
    "冬の列車の窓 · 霜",
    "冬日列车车窗 · 结霜",
    "Ventana de tren en invierno · Escarcha",
    "Janela do trem no inverno · Geada",
    "Fenêtre de train en hiver · Givre",
    "Zugfenster im Winter · Reif",
    "Jendela Kereta di Musim Dingin · Embun Beku",
    "Cửa sổ tàu mùa đông · Sương giá"
  ],
  "언어": [
    "Language",
    "言語",
    "语言",
    "Idioma",
    "Idioma",
    "Langue",
    "Sprache",
    "Bahasa",
    "Ngôn ngữ"
  ],
  "버전 체험": [
    "Try the versions",
    "バージョン体験",
    "体验各版本",
    "Probar versiones",
    "Testar versões",
    "Essayer les versions",
    "Versionen ausprobieren",
    "Coba versi",
    "Thử các phiên bản"
  ],
  "버전 체험 · 겨울 열차 창문": [
    "Try the versions · Winter Train Window",
    "バージョン体験 · 冬の列車の窓",
    "体验各版本 · 冬日列车车窗",
    "Probar versiones · Ventana de tren en invierno",
    "Testar versões · Janela do trem no inverno",
    "Essayer les versions · Fenêtre de train en hiver",
    "Versionen ausprobieren · Zugfenster im Winter",
    "Coba versi · Jendela Kereta di Musim Dingin",
    "Thử các phiên bản · Cửa sổ tàu mùa đông"
  ],
  "← 겨울 열차 창문": [
    "← Main window",
    "← メインの窓",
    "← 返回主页面",
    "← Ventana principal",
    "← Janela principal",
    "← Fenêtre principale",
    "← Hauptfenster",
    "← Jendela utama",
    "← Cửa sổ chính"
  ],
  "버전 목록 ↓": [
    "Versions ↓",
    "バージョン一覧 ↓",
    "版本列表 ↓",
    "Versiones ↓",
    "Versões ↓",
    "Versions ↓",
    "Versionen ↓",
    "Versi ↓",
    "Phiên bản ↓"
  ],
  "체험 버전 전환": [
    "Switch version",
    "バージョン切り替え",
    "切换体验版本",
    "Cambiar de versión",
    "Trocar de versão",
    "Changer de version",
    "Version wechseln",
    "Ganti versi",
    "Đổi phiên bản"
  ],
  "이전 버전": [
    "Previous version",
    "前のバージョン",
    "上一版本",
    "Versión anterior",
    "Versão anterior",
    "Version précédente",
    "Vorige Version",
    "Versi sebelumnya",
    "Phiên bản trước"
  ],
  "← 이전": [
    "← Previous",
    "← 前へ",
    "← 上一个",
    "← Anterior",
    "← Anterior",
    "← Précédente",
    "← Zurück",
    "← Sebelumnya",
    "← Trước"
  ],
  "다음 버전": [
    "Next version",
    "次のバージョン",
    "下一版本",
    "Versión siguiente",
    "Próxima versão",
    "Version suivante",
    "Nächste Version",
    "Versi berikutnya",
    "Phiên bản tiếp theo"
  ],
  "다음 →": [
    "Next →",
    "次へ →",
    "下一个 →",
    "Siguiente →",
    "Próxima →",
    "Suivante →",
    "Weiter →",
    "Berikutnya →",
    "Tiếp →"
  ],
  "채택본 v45로 돌아가기": [
    "Return to v45",
    "採用版 v45 に戻る",
    "返回正式版 v45",
    "Volver a v45",
    "Voltar à v45",
    "Revenir à la v45",
    "Zurück zu v45",
    "Kembali ke v45",
    "Quay lại v45"
  ],
  "채택본": [
    "Selected release",
    "採用版",
    "正式版",
    "Versión elegida",
    "Versão escolhida",
    "Version retenue",
    "Gewählte Version",
    "Versi terpilih",
    "Phiên bản được chọn"
  ],
  "겨울 열차 창문 v45 체험": [
    "Try Winter Train Window v45",
    "冬の列車の窓 v45 を体験",
    "体验冬日列车车窗 v45",
    "Probar la ventana v45",
    "Testar a janela v45",
    "Essayer la fenêtre v45",
    "Fenster v45 ausprobieren",
    "Coba jendela v45",
    "Thử cửa sổ v45"
  ],
  "창문을 불러오는 중": [
    "Loading the window",
    "窓を読み込み中",
    "正在加载车窗",
    "Cargando la ventana",
    "Carregando a janela",
    "Chargement de la fenêtre",
    "Fenster wird geladen",
    "Memuat jendela",
    "Đang tải cửa sổ"
  ],
  "v45 창문 열기": [
    "Open the v45 window",
    "v45 の窓を開く",
    "打开 v45 车窗",
    "Abrir la ventana v45",
    "Abrir a janela v45",
    "Ouvrir la fenêtre v45",
    "Fenster v45 öffnen",
    "Buka jendela v45",
    "Mở cửa sổ v45"
  ],
  "선택한 창문 새 탭에서 열기 ↗": [
    "Open original in a new tab ↗",
    "元の窓を新しいタブで開く ↗",
    "在新标签页打开原版 ↗",
    "Abrir el original en otra pestaña ↗",
    "Abrir o original em outra aba ↗",
    "Ouvrir l’original dans un nouvel onglet ↗",
    "Original in neuem Tab öffnen ↗",
    "Buka versi asli di tab baru ↗",
    "Mở bản gốc trong thẻ mới ↗"
  ],
  "이 버전의 개발 기록 ↗": [
    "Development notes (Korean) ↗",
    "開発記録（韓国語）↗",
    "开发记录（韩语）↗",
    "Notas de desarrollo (coreano) ↗",
    "Notas de desenvolvimento (coreano) ↗",
    "Notes de développement (coréen) ↗",
    "Entwicklungsnotizen (Koreanisch) ↗",
    "Catatan pengembangan (bahasa Korea) ↗",
    "Ghi chép phát triển (tiếng Hàn) ↗"
  ],
  "버전 목록": [
    "Versions",
    "バージョン一覧",
    "版本列表",
    "Versiones",
    "Versões",
    "Versions",
    "Versionen",
    "Versi",
    "Phiên bản"
  ],
  "버전 번호 또는 이름 검색": [
    "Search by number or title",
    "番号または名前で検索",
    "按编号或名称搜索",
    "Buscar por número o nombre",
    "Buscar por número ou nome",
    "Rechercher par numéro ou nom",
    "Nach Nummer oder Titel suchen",
    "Cari berdasarkan nomor atau nama",
    "Tìm theo số hoặc tên"
  ],
  "버전 검색 · 예: v14": [
    "Search versions · e.g. v14",
    "バージョン検索 · 例: v14",
    "搜索版本 · 例如 v14",
    "Buscar versiones · p. ej., v14",
    "Buscar versões · ex.: v14",
    "Chercher une version · ex. v14",
    "Versionen suchen · z. B. v14",
    "Cari versi · misalnya v14",
    "Tìm phiên bản · ví dụ v14"
  ],
  "찾은 버전이 없어요.": [
    "No matching versions.",
    "一致するバージョンがありません。",
    "没有匹配的版本。",
    "No hay versiones que coincidan.",
    "Nenhuma versão encontrada.",
    "Aucune version correspondante.",
    "Keine passende Version gefunden.",
    "Tidak ada versi yang cocok.",
    "Không tìm thấy phiên bản phù hợp."
  ],
  "1개": [
    "1 result",
    "1件",
    "1 个",
    "1 resultado",
    "1 resultado",
    "1 résultat",
    "1 Ergebnis",
    "1 hasil",
    "1 kết quả"
  ],
  "{count}개": [
    "{count} results",
    "{count}件",
    "{count} 个",
    "{count} resultados",
    "{count} resultados",
    "{count} résultats",
    "{count} Ergebnisse",
    "{count} hasil",
    "{count} kết quả"
  ]
};

const FrostLanguage = (() => {
  const languages = ['ko', 'en', 'ja', 'zh-Hans', 'es', 'pt-BR', 'fr', 'de', 'id', 'vi'];
  const preferenceKey = 'winter-train-frost.language';

  function knownLanguage(code) {
    if (typeof code !== 'string') return undefined;
    const normalized = code.trim().toLowerCase().replaceAll('_', '-');
    if (normalized === 'zh' || normalized === 'zh-cn') return 'zh-Hans';
    const exact = languages.find(language => language.toLowerCase() === normalized);
    if (exact) return exact;
    const base = normalized.split('-')[0];
    if (base === 'pt') return 'pt-BR';
    return languages.includes(base) ? base : undefined;
  }

  function current() {
    const linked = knownLanguage(new URLSearchParams(location.search).get('lang'));
    if (linked) return linked;
    try {
      return knownLanguage(localStorage.getItem(preferenceKey)) || 'ko';
    } catch {
      return 'ko';
    }
  }

  function text(korean, language) {
    const index = languages.indexOf(language) - 1;
    if (index < 0) return korean;
    const translated = uiTranslations[korean]?.[index];
    if (translated) return translated;
    const versioned = korean.match(/^(인터랙티브 유리창 서리 시뮬레이터|겨울 열차 창문 · 서리) (v\d+)$/);
    if (versioned) return text(versioned[1], language) + ' ' + versioned[2];
    const study = korean.match(/^(인터랙티브 유리창 서리 시뮬레이터) · (.+)$/);
    if (study) return text(study[1], language) + ' · ' + text(study[2], language);
    return korean;
  }

  function menu(select, render) {
    function apply() {
      const language = current();
      select.value = language;
      render(language);
    }
    select.addEventListener('change', () => {
      const language = knownLanguage(select.value) || 'ko';
      const url = new URL(location.href);
      url.searchParams.set('lang', language);
      try { localStorage.setItem(preferenceKey, language); } catch {}
      try { history.replaceState(history.state, '', url); } catch {}
      render(language);
    });
    window.addEventListener('popstate', apply);
    apply();
  }

  function localize(doc) {
    const originalTitle = doc.title;
    const badge = doc.getElementById('hudBadge');
    const sound = doc.getElementById('btnSound');
    const error = doc.getElementById('errorMsg');
    const targets = [badge, sound, error].filter(Boolean);
    const textNodes = new Map();
    const walker = doc.createTreeWalker(doc.body, NodeFilter.SHOW_TEXT);
    let node;
    while ((node = walker.nextNode())) {
      const parent = node.parentElement;
      if (!parent || parent.closest('script, style') || targets.some(target => target.contains(node))) continue;
      const label = node.nodeValue.trim();
      if (label && /[가-힣]/.test(label)) textNodes.set(node, node.nodeValue);
    }
    const attributes = [];
    for (const element of doc.querySelectorAll('[aria-label], [placeholder], [title]')) {
      for (const name of ['aria-label', 'placeholder', 'title']) {
        const value = element.getAttribute(name);
        if (value && /[가-힣]/.test(value)) attributes.push({element, name, value});
      }
    }

    let language = 'ko';
    let originalError = error?.textContent || '';
    let displayedError = originalError;
    const observer = new MutationObserver(refreshLiveLabels);

    function refreshLiveLabels() {
      observer.disconnect();
      if (badge) {
        const percent = badge.textContent.match(/\d+\s*%/)?.[0];
        if (percent) badge.textContent = text('결빙률', language) + ' ' + percent;
      }
      if (sound) {
        sound.textContent = text(sound.getAttribute('aria-pressed') === 'true' ? '켜짐' : '꺼짐', language);
      }
      if (error) {
        if (error.textContent !== displayedError) originalError = error.textContent;
        displayedError = text(originalError, language);
        error.textContent = displayedError;
      }
      for (const target of targets) {
        observer.observe(target, {childList: true, characterData: true, subtree: true, attributes: target === sound});
      }
    }

    return function apply(selected) {
      language = selected;
      doc.documentElement.lang = language;
      if (originalTitle) doc.title = text(originalTitle, language);
      for (const [element, original] of textNodes) {
        element.nodeValue = original.replace(original.trim(), text(original.trim(), language));
      }
      for (const {element, name, value} of attributes) {
        element.setAttribute(name, text(value, language));
      }
      refreshLiveLabels();
    };
  }

  return {current, text, menu, localize, languages};
})();
