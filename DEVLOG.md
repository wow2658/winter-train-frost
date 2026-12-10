# 겨울 열차 창문 개발 기록

2026년 12월 9일부터 11일까지 만든 v2~v46을 정리했다. 바탕화면 HTML의 인접 버전을 대조하고, 당시 피드백과 브라우저 확인 기록을 함께 읽었다. 숫자로 남은 비교 결과는 당시의 클릭 위치와 화면 크기, 시간 설정에서 관찰한 값이다. **현재 채택본은 [v45](versions/interactive_window_frost_v45.html).**

## v2~v7 · 열차 창문을 만들기까지

### v2

지하철에서 이동하며 Gemini로 만들던 시작점. 눈발과 달, 주황빛 도시가 보이는 아치형 유리 뒤로 서리가 자랐다. 이미 WebGL에서 얼음막·결정·두께를 따로 기록해서 빛의 굴절, 번짐과 반사를 만들었다. 첫 문제는 이전 해동의 예약 초기화가 남으면 새로 만든 서리도 함께 지워진다는 점과, 긴 바늘 끝에서 다음 결정이 튀어나와 미사일처럼 보인다는 점이었다. [원본 HTML](versions/interactive_window_frost_v2.html)

![첫 서리 전의 아치형 창문](previews/v2-clear.png)

![결정이 퍼지기 시작한 v2](previews/v2-growth.png)

### v3

녹는 중 다시 눌렀을 때 서리가 지워지는 문제를 해동 진행 상태를 직접 제어하는 방식으로 바꿨다. 손끝에 붙은 줄기와 잔가지가 먼저 자라게 하고, 뒤따라 얼음막이 역광을 흐트러뜨리도록 반짝임과 흐림의 순서를 조정했다. 빠른 드래그는 입력 지점 사이를 채웠다. 브라우저에서 해동 중 다시 누르기와 해동 후 0%를 확인했다. [HTML](versions/interactive_window_frost_v3.html)

![같은 불빛의 세 단계](previews/window-frost-v3-preview.png)

### v4

참고 영상에서 맑은 부분이 넓어지는 흐름을 보고, 전체 얼리기에 반대 방향으로 적용했다. 창틀 여러 곳에서 시작한 얼음이 중앙으로 들어오며 맑은 구멍을 좁히고, 직접 누르면 같은 막이 손끝에서 번지게 했다. 방향이 다른 결정 면을 합성했지만 비슷한 면과 두꺼운 회색 막이 반복됐고, 원본보다 화면이 못생겨졌다는 피드백을 받았다. [HTML](versions/interactive_window_frost_v4.html)

![창틀에서 가운데로](previews/window-frost-v4-preview.png)

### v5

v4에서 묻힌 맑은 유리와 주황빛을 되살리는 데 초점을 맞췄다. 방향과 크기가 다른 서리 결정의 접사 이미지를 생성해 내장하고, 결정 능선과 울퉁불퉁한 경계를 이용해 막의 표면을 만들었다. 질감은 나아졌다는 반응을 받았지만, 고정된 얼음 사진이 마스크 뒤에서 그냥 드러난다는 문제가 남았다. [HTML](versions/interactive_window_frost_v5.html) · [연출에 쓰인 접사 JPG](assets/v5-frost-detail.jpg)

![표면과 투과광](previews/window-frost-v5-preview.png)

### v6

v5의 질감을 살리면서 실제 성장으로 읽히게 하려고 세 단계를 분리했다. 가는 줄기와 곁가지가 먼저 뻗고, 뒤에서 얇은 막이 가지 사이를 채우고, 오래 언 안쪽에는 두께와 기존 결정 결이 붙었다. 가지가 제각각 굵게 자라 나뭇가지 같고, 2층은 늦게 시작하면서 큰 날개처럼 보인다는 피드백이 나왔다. [HTML](versions/interactive_window_frost_v6.html)

![세 단계 성장](previews/window-frost-v6-growth.gif)

#### v6와 v7 사이의 네 시안

1. **3층 시안**에서 가지를 가늘고 촘촘하게 만들고, 얼음막은 같은 뿌리에서 옅게 출발하도록 했다. 3층이 큰 날개 결을 가렸다. 결과가 느리고 디테일이 낮다는 반응이 나왔다. [3층 시안](drafts/interactive_window_frost_layer_study.html)
2. **중간 시안**에서 직전 시안 대비 속도를 1.4배로 올리고 v6의 긴 사선 결정과 불빛 주변 반짝임을 일부 돌렸다. 2층의 체감 시작은 여전히 늦었고, 전선은 빠른 등속 원형처럼 읽혔다. [중간 시안](drafts/interactive_window_frost_mid_study.html)
3. **전선 시안**에서 2층이 뿌리에서 먼저 깔리게 하고, 방향마다 저항을 달리해 비대칭 윤곽과 가속·감속을 시도했다. 약 30ms 캡처에서 막의 값은 확인했지만 실제 화면에서는 여전히 함께 시작하는 느낌이 나지 않았다. [전선 시안](drafts/interactive_window_frost_front_study.html)
4. **동시 시작 시안**에서 가지의 새 구간과 얇은 막을 같은 프레임에 그렸다. 약 16ms 비교에서 두 요소가 함께 보였다. 함께 시작하는 건 보였지만, 이번에는 막이 가지 둘레에 후광처럼 남았다. [동시 시작 시안](drafts/interactive_window_frost_sync_study.html)

   ![첫 프레임 비교](previews/window-frost-sync-first-frame.png)

### v7

후광처럼 가지마다 둘러지던 막을, 인접한 가지의 사이가 벌어질 때 이어지는 반투명 막으로 바꿨다. 매 클릭의 주가지 수·방향·길이와 확산 윤곽도 바꿨다. 장면은 도시가 보이는 아치에서 금속 테두리와 고무 패킹을 갖춘 열차 창문으로 바꾸고, 주황빛 산간역과 선로를 새 배경으로 넣었다. [HTML](versions/interactive_window_frost_v7.html) · [배경에 사용한 산간역 JPG](assets/v7-snowy-station.jpg)

![새 열차 창문](previews/winter-train-window-v7-preview.png)

![같은 위치 두 클릭](previews/v7-growth-detail.png)

## v8~v16 · 큰 첫 클릭과 두 번째 출발 문제

### v8

한 번 누를 때 찍히는 면적과 2층의 존재감을 키우려고 주가지를 약 1.5배 늘리고 시작부터 얼음막을 넓게 보이게 했다. 역 창문이 일찍 흐려졌지만, 넓게 채워진 막의 초기 모서리가 사각형처럼 보였고 모서리를 다듬은 뒤에도 뾰족한 부분이 남았다. [HTML](versions/interactive_window_frost_v8.html)

![v7과 초반 크기 비교](previews/winter-train-v7-v8-tap.png)

### v9

각진 막의 외곽을 한 줄로 이어지는 극좌표 곡선으로 바꿨다. 가지마다 불룩하거나 패인 정도를 달리하고 끝을 얇게 처리했다. 뾰족함은 줄었지만, 여러 가지가 같은 곡선 안에서 자라다 보니 이번에는 처음부터 둥근 덩어리처럼 보였다. [HTML](versions/interactive_window_frost_v9.html)

![v8과 막 마스크 비교](previews/winter-train-v8-v9-ice-film.png)

### v10

둥근 막이 먼저 눈에 들어오던 문제를 가지 사이에서 빛이 좁게 시작해 바깥으로 훑는 방식으로 바꿨다. 틈의 길이와 폭을 달리하고 빛이 지나간 자리에는 얇은 막을 남겼다. 퍼지는 방향은 좋았지만, 글로우가 지나간 뒤에도 뿌연 빛이 오래 남았다. [HTML](versions/interactive_window_frost_v10.html)

![가지 사이로 퍼지는 빛](previews/winter-train-v10-film-sweep.gif)

### v11

발광을 실제 막과 분리한 임시 레이어에 옮겼다. 짧게 번지는 빛이 꺼져도 막은 남았고, 135ms 캡처에서 빛이 꺼진 것을 확인했다. 장면 전체에서는 후발주자가 또 시작하는 것처럼 보이는 문제가 남았다. [HTML](versions/interactive_window_frost_v11.html)

![빛과 막의 시간차](previews/winter-train-v11-brief-glow.gif)

### v12

가지 사이의 글로우를 한 박자로 묶고, 뒤늦게 큰 결정 면이 밝아지는 효과를 줄였다. 처음에는 135ms에 빛이 꺼진 것을 보고 한 번에 끝난다고 판단했는데, 왜 두 번 재생되는지 첫 2초를 기준으로 다시 설명해 달라는 요청이 나왔다. 다시 추적하니 약 0.27초에 주변 칸이 얼고 0.31초에 먼 위치에서 새 가지가 시작했다. 이번 관측에서는 1.5~2초 사이에도 15곳에서 새 가지가 생겼다. [HTML](versions/interactive_window_frost_v12.html)

![당시 글로우 미리보기](previews/winter-train-v12-single-sweep.gif)

### v13

주변 칸의 새 결정 예약을 없애고, 처음 누른 지점에서 자란 가지와 그곳의 얼음막만 이어지게 했다. 클릭마다 얼음이 닿을 시간을 계산하는 도착 시간 필드로 얇은 막과 안쪽 두께를 차례로 쌓았다. 2초 추적에서 주변 새 가지는 사라졌지만, 첫 막과 바깥 확산막이 따로 보이면서 여전히 두 번 시작하는 인상이 남았다. [HTML](versions/interactive_window_frost_v13.html)

![한 뿌리의 확산](previews/winter-train-v13-continuous-freeze.gif)

### v14

클릭 즉시 가지 주변을 채우던 막과 이후 넓어지던 확산막을 같은 도착 시간 필드로 계산했다. 첫 빛이 스친 뒤 보이는 얇은 막이 그대로 커지고, 오래 언 안쪽부터 두께가 쌓였다. 이 버전에서 드디어 한 번에 시작한다고 확인했다. v12~v14의 두 원인은 주변 새 가지와 두 종류의 막이 차례로 보이는 전환이었다. [HTML](versions/interactive_window_frost_v14.html)

![단일 시작](previews/winter-train-v14-one-start.gif)

### v15

v14의 단일 성장과 둥근 윤곽을 바탕으로, 방향마다 도착 시간에 작은 변화를 줘 둥근 면 일부에서 짧고 가는 서리 끝이 먼저 나가게 했다. v16과 나란히 보니 이 버전의 둥근 윤곽과 짧은 잔가지가 더 좋다는 의견이 나왔고, 다음 재질 작업의 기준이 됐다. [HTML](versions/interactive_window_frost_v15.html)

![서리 끝 확대](previews/winter-train-v15-frost-tips.png)

### v16

v15의 끝이 너무 약하다는 요청에 맞춰 일부 가시를 더 길고 밝게 뻗게 했다. 원거리에서 갑자기 생기던 서리를 줄이려고, 한 방향에서 누른 지점에 가까운 곳부터 도착하도록 제약했다. 떨어진 조각은 줄었지만 기다란 끝이 먼저 눈에 들어오고 사이 윤곽은 매끈해졌다. 비교 후 v15를 다시 골랐다. [HTML](versions/interactive_window_frost_v16.html)

![연결된 끝 비교](previews/winter-train-v16-connected-tips.gif)

## v17~v25 · 물막, 반복 무늬, 가지와 전선 사이

### v17

v16에서 계속 가지 않고 v15로 돌아갔다. 다시 보니 짧은 잔가지와 원거리에서 가끔 피는 서리가 좋다는 의견이었다. 물에 젖은 듯한 굴절을 줄이고, 두꺼운 안쪽은 거친 결정이 붙은 것처럼 보이도록 마른 결과 산란을 더했다. 거친 느낌은 나아졌지만 전체가 흐려졌다. [HTML](versions/interactive_window_frost_v17.html)

![v15와 고체 얼음 느낌 비교](previews/winter-train-v15-v17-rough-ice.png)

### v18

v15의 투명함과 v17의 거친 결을 두께에 따라 합쳤다. 얇은 가장자리는 비쳐 보이고, 먼저 언 안쪽에만 거친 결정이 모이며 따뜻한 역 불빛이 더 잘 통과했다. 결빙 마스크는 한 비교 조건에서 v17과 일치했다. 해동에서는 얼음이 거꾸로 자라는 단계와 방향이 눈에 띈다는 새 문제가 드러났다. [HTML](versions/interactive_window_frost_v18.html)

![두 버전의 중간 결과](previews/winter-train-v18-balanced-ice.png)

### v19

해동 중 얼음의 모양과 두께 자체를 줄이면 두꺼운 곳이 다시 얇은 단계처럼 보였다. v19에서는 녹이기를 누른 순간의 윤곽을 바탕으로 반짝임과 배경 흐림을 함께 낮췄다. 역재생처럼 보이는 단계는 줄었지만, 화면에서는 얼음이 통째로 페이드아웃되는 것처럼 보였다. [HTML](versions/interactive_window_frost_v19.html)

![v18과 해동 비교](previews/winter-train-v19-thaw-comparison.png)

### v20

유리 곳곳에서 해동이 달리 시작하는 얼룩을 넣고, 2층 얇은 막이 충분히 보인 뒤에 3층의 두께가 차오르게 했다. 멀리 떨어진 곳도 먼저 맑아질 수 있었지만, 해동 얼룩과 확산 표면에서 방향이 비슷한 사선이 반복됐다. 눈으로는 여전히 규칙이 쉽게 읽혔다. [HTML](versions/interactive_window_frost_v20.html)

![부분 해동](previews/winter-train-v20-patch-thaw.png)

### v21

처음에는 위치에 따른 속도만 보고 캡처에 표시된 반복 사선을 놓쳤다. 결빙 윤곽은 여러 크기의 위치 노이즈로 흔들고, 해동은 매번 다른 크기와 위치의 영역이 겹치게 바꿨다. 다음 캡처에서는 해동 순서와 별개로, 이미 언 면 안에도 비슷한 크기의 사선과 알갱이가 반복되는 게 드러났다. [HTML](versions/interactive_window_frost_v21.html)

![규칙 패턴 비교](previews/winter-train-v21-pattern-comparison.png)

### v22

이미 언 면의 반복 무늬를 바꾸려고 각진 얼음판과 불규칙한 서리 결정을 생성했다. 기존 결정 결, 파편의 능선, 뭉친 얼음의 밀도를 RGB 채널에 합성하고 셰이더에서 읽어 굳은 안쪽 재질을 조정했다. 결빙률 17%의 같은 구간에서 v21과 성장 마스크는 픽셀 단위로 일치했다. 다만 화면에서는 여전히 젖은 종이 위에서 고정 이미지의 꺼풀을 벗기는 것처럼 보였다. 이때 만든 접사 이미지는 나중에 v37에서 원본 크기로 다시 썼다. [HTML](versions/interactive_window_frost_v22.html) · [RGB 얼음 텍스처](assets/v22-frost-rgb.png)

![결정 표면 비교](previews/winter-train-v22-crystal-surface.png)

### v23

고정 이미지가 드러나는 인상을 바꾸려고 텍스처를 빼고, 결빙 도착 시간을 기준으로 결정의 길이·폭·높이가 실제로 커지게 했다. 얼음 뒤의 빛도 결정 면에 따라 다르게 흩어졌다. 자라는 느낌은 좋아졌지만 각각의 결정이 따로 커져, 유리에 좁쌀을 뿌린 것처럼 보인다는 피드백을 받았다. [HTML](versions/interactive_window_frost_v23.html)

![각자 자라는 결정](previews/winter-train-v23-growing-crystals.gif)

### v24

좁쌀처럼 독립적으로 시작하는 결정 대신 먼저 생긴 줄기의 끝과 마디에서 새 결이 이어지게 했다. 먼저 자란 가지의 뿌리와 도착 시간을 이어받는 서리 끝을 만들고, 가장자리에서 가끔 짧게 갈라지게 했다. 연결감은 생겼지만 잔가지가 퍼지는 얼음막보다 너무 멀리 앞서 나갔다. [HTML](versions/interactive_window_frost_v24.html)

![연결된 가지 성장](previews/winter-train-v24-connected-rime.gif)

### v25

가지를 그리기 전에 그 선을 따라 얼음막이 언제 도착하는지 보간했다. 막이 먼 곳에서는 가지 끝이 기다리고 가까워지면 이어서 뻗었다. 잔가지 길이도 줄였다. 같은 클릭의 6.6초 마스크 비교에서 막 밖으로 가장 멀리 나간 끝의 간격이 v24의 25px에서 3px로 줄었다. [HTML](versions/interactive_window_frost_v25.html)

![가지와 막 사이 간격](previews/winter-train-v25-edge-and-branches.png)

## v26~v33 · 클릭 여러 번의 재미와 언 유리의 재질

### v26

한 번의 클릭이 창을 끝까지 얼리는 방식과, 일정 거리에서 힘이 빠져 여러 번 누르게 하는 방식을 토글로 비교했다. 부분 결빙은 한 번 눌렀을 때 21%에서 멈췄고 두 곳을 더 누르면 49%까지 갔다. 계속 확산은 같은 자리에서 약 10초 뒤 88%였다. 하지만 가까운 곳을 다시 누르면 새 세기가 예전 도착 시각에 합쳐져 얼음이 바로 찍히는 버그가 있었고, 부분 결빙의 초기 범위도 작았다. [HTML](versions/interactive_window_frost_v26.html)

![두 조작 방식 비교](previews/winter-train-v26-play-comparison.png)

### v27

클릭마다 따로 계산한 도착 시각을 합쳐, 옆을 눌러도 앞 클릭 시각으로 새 막이 순간 짙어지지 않게 했다. 첫 클릭의 범위를 넓히고 바깥쪽은 아주 느리게 계속 번지도록 저항을 높였다. 같은 위치의 4.2초 비교에서는 19%에서 28%로 넓어졌고, 별도 단일 클릭은 10초 48%에서 42초 63%로 느리게 증가했다. 거미줄처럼 남던 선을 줄이고 배경의 주황빛을 더 비치게 했다. [HTML](versions/interactive_window_frost_v27.html)

![연타와 투명 얼음 비교](previews/winter-train-v27-translucent-frost.png)

### v28

성장 속도에 대한 긍정적인 피드백을 받은 뒤, 화면 전체의 잔결을 줄이고 역 창살·나무가 비쳐 보이게 했다. 새 가지는 처음 하얗고 이후 v27 정도로 옅어졌다. 바깥의 맑은 막과 안쪽의 빛을 받는 서리층에 다른 산란을 줬다. 다 얼어도 거의 안 언 것처럼 보이고 새 가지가 한꺼번에 빛나서 불꽃놀이처럼 보인다는 반응이 이어졌다. [HTML](versions/interactive_window_frost_v28.html)

![투명도 비교](previews/winter-train-v28-clear-ice.png)

![가지의 밝기 변화](previews/winter-train-v28-branch-fade.png)

### v29

도착 시간의 기울기와 경과 시간을 사용해, 군데군데 터지던 신생 가지의 빛을 울퉁불퉁한 한 겹의 전선으로 읽히게 했다. 안쪽의 역 창문과 가로등 주변에는 서리결을 더 남겼다. 4.4초의 결빙 범위와 가지 마스크는 v28과 일치했다. 전선은 좋아졌지만 여전히 뒤 풍경이 얼음을 통과한 것처럼 충분히 달라지지 않았다. [HTML](versions/interactive_window_frost_v29.html)

![성장하는 서리 띠](previews/winter-train-v29-growing-rim.gif)

![전체 결빙 비교](previews/winter-train-v29-full-comparison.png)

### v30

얼음이 통과시키는 빛을 더 크게 바꿨다. 두꺼운 곳에서 역과 가로등의 빛을 넓게 퍼뜨리고, 얇게 언 지붕과 나무에는 윤곽을 남겼다. 화면의 작은 점이 반짝이는 것보다 넓은 얼음 두께 차이가 보이도록 조절했다. 창밖이 달라지는 건 잘 보였지만, 얼음보다 김이 서린 것처럼 뿌옇다는 피드백이 나왔다. [HTML](versions/interactive_window_frost_v30.html)

![배경의 투과 변화](previews/winter-train-v30-frosted-transmission.gif)

### v31

v30의 배경 번짐은 살리면서, 불빛을 받는 얇은 얼음 면의 모서리를 길게 이어 보이도록 했다. 잔점처럼 반짝이는 하이라이트를 줄여 역 불빛 주변에 한 장의 얼음결이 접혀 있는 느낌을 냈다. 다음 요청은 전선 끝에 이미션을 살짝 주고, 안쪽 결정은 시간이 지나면서 붙는 느낌을 내는 것이었다. [HTML](versions/interactive_window_frost_v31.html)

![조명 아래의 얼음 면](previews/winter-train-v31-lit-ice-comparison.png)

### v32

퍼지는 맨 앞의 좁은 띠에 옅은 푸른 발광을 추가했다. 안쪽은 v22의 결정면에서 밝기와 밀도 성분을 가공해 섞고, 얇은 막이 지나간 약 1초 뒤에 밝아졌다가 가라앉게 했다. 도착 후 일정 시간이 지나면 결이 나타나는 방식이어서, 실제 가지의 성장 순서와는 덜 이어져 보였다. [HTML](versions/interactive_window_frost_v32.html) · [축소·가공한 결정 텍스처](assets/v32-frost-reduced.png)

![발광 전선과 늦게 굳는 결정](previews/winter-train-v32-growing-and-setting.gif)

### v33

서리 띠가 지나간 뒤 일부 가지가 자란 순서대로 안쪽 결정이 붙도록 했다. 결빙 끝의 도착 시간에는 작은 홈과 짧은 바늘 변화를 더해, 다 굳은 윤곽이 매끈하게 닫히지 않게 했다. 끝선은 좋아졌고, 다음엔 안쪽 결정이 쯔즈즉 붙는 순간을 더 선명하게 보여주는 게 목표였다. [HTML](versions/interactive_window_frost_v33.html)

![가지 뒤를 따라 굳는 결정](previews/winter-train-v33-branch-frost.gif)

![굳은 경계 비교](previews/winter-train-v33-frost-edge-comparison.png)

## v34~v40 · 첫 눈꽃, 원본 얼음결, 공유용 창문

### v34

안쪽의 결이 붙는 순간 밝은 부분이 가지를 타고 끝으로 짧게 이동하고, 지나간 뒤에는 옅은 결정만 남도록 했다. 앙상하던 첫 눈꽃은 중심 가까운 마디부터 양쪽에 곁가지와 작은 갈래를 더했다. 퍼지는 모습은 좋아졌지만 눈꽃을 볼 시간이 짧았다. [HTML](versions/interactive_window_frost_v34.html)

![첫 눈꽃 가지 비교](previews/winter-train-v34-first-snowflake-comparison.png)

![굳는 순간 비교](previews/winter-train-v34-frost-moment-comparison.gif)

### v35

초기 눈꽃의 밝은 가지가 약 1초 뒤에도 읽히고, 2초쯤에 옅은 서리로 내려가게 시간을 늘렸다. 길어진 지속 시간은 좋았다. 다음 목표는 가지가 조금씩 자라는 모습을 보여주고, 완전히 굳은 뒤에도 첫 눈꽃의 형태를 남기는 것이었다. [HTML](versions/interactive_window_frost_v35.html)

![눈꽃 유지 시간 비교](previews/winter-train-v35-snowflake-hold.gif)

### v36

첫 눈꽃의 발광과 가지 형상을 따로 저장했다. 흰빛이 빠진 뒤에도 처음 자란 가지를 얼음 속에 남기고, 주가지가 마디에 닿아야 곁가지가 뻗도록 했다. 다만 재질에서 v22의 접사 이미지를 작게 섞은 증거는 희미한 밝기 차이뿐이었고, 결국 원본 텍스처를 직접 써 달라는 요청이 다시 나왔다. [HTML](versions/interactive_window_frost_v36.html)

![성장과 남은 눈꽃 자국](previews/winter-train-v36-snowflake-imprint.gif)

### v37

v22 때 만든 접사 이미지의 1254×1254 PNG를 원본 그대로 HTML에 넣었다. 굳은 영역에서 원본의 각진 얼음판과 모서리를 셰이더가 직접 읽게 했다. 당시 확인에서 내장 PNG는 첨부 원본과 바이트 단위로 일치했다. 원본이 선명하게 드러난 결과는 호평을 받았다. 이어서 뿌연 재질과 더 깨끗하고 하얀 투명 재질을 비교하기로 했다. [HTML](versions/interactive_window_frost_v37.html) · [1254×1254 얼음결 PNG](assets/v37-ice-crystals-original.png)

![v36과 원본 텍스처 비교](previews/winter-train-v37-original-ice-comparison.png)

### v38

조작 비교용 `계속 확산` 토글을 빼고 `뿌연 얼음 / 투명 얼음` 재질 전환으로 바꿨다. 뿌연 쪽은 v37의 부드러운 산란을 사용하고, 투명 쪽은 창살과 나무 윤곽, 따뜻한 빛, 결정의 흰 모서리를 살렸다. 얼어 있는 상태에서 재질만 바뀌므로 같은 결과를 비교할 수 있었다. 비교 후 두 재질을 다 쓰기로 했다. [HTML](versions/interactive_window_frost_v38.html)

![동일 결빙의 두 재질](previews/winter-train-v38-mist-vs-clear.png)

### v39

친구에게 전달할 수 있는 반응형 버전으로 정리했다. 세로 화면은 창을 키우고 조작을 아래로, 넓거나 가로인 화면은 조작을 옆으로 옮겼다. 노멀맵과 마스크 보기는 설정 안에 뒀고 화면 회전에도 얼음과 선택 재질이 이어지게 했다. 일반 모바일, 플립 세로·가로·커버 크기, 태블릿과 PC는 Chromium 화면 에뮬레이션으로 확인했다. [HTML](versions/interactive_window_frost_v39.html)

![화면 크기별 비교](previews/winter-train-v39-responsive.png)

### v40

감속해서 힘이 빠질 때 끝이 너무 매끈하다는 요청에 맞춰, 전선이 도착한 실제 위치와 방향에서 짧은 줄기와 곁가지가 올라오도록 했다. 약 6초의 비교에서는 막의 범위와 두께가 v39와 일치하면서 일부 끝선에서 가지가 늘었다. 늦게 자라는 가지가 아직 약해서, 한 단계 더 촘촘하게 갈라질 필요가 있었다. [HTML](versions/interactive_window_frost_v40.html)

![감속 때 자라는 가지](previews/winter-train-v40-late-edge-growth.gif)

## v41~v46 · 효과음과 v45 선택

### v41

감속 시점의 줄기에 곁가지 두세 개를 붙이고 일부 끝을 한 번 더 갈라지게 했다. Web Audio로 클릭, 끝가지, 전체 얼리기와 해동 효과음을 붙였고 설정에서 끌 수 있게 했다. 첫 클릭음과 경계음은 각각 짧은 합성음으로 시작했다. [HTML](versions/interactive_window_frost_v41.html) · [끝가지와 효과음](previews/winter-train-v41-edge-with-sound.mp4)

### v42

공유된 참고 영상의 1분 21초 직후, ALL SOUND EFFECT의 얼음 소리 Track 09에서 앞 0.76초를 사용했다. 감속 구간의 갈라짐을 이 원본으로 바꾼 뒤, 첫 눈꽃에도 같은 소리를 쓰자는 피드백을 받았다. 다만 끝가지에서만 이 소리가 나고 같은 조각이 반복되는 것이 티가 났다. [HTML](versions/interactive_window_frost_v42.html) · [적용한 원본 조각](previews/winter-train-v42-ice-track09-preview.wav) · [제작자 제공 WAV](https://drive.google.com/file/d/1T5DAlr6r_mwO_NFm9W-6RzSiFAlqsbsD/view)

### v43

첫 눈꽃 약 0.2초와 늦은 끝가지 0.76초에 같은 녹음의 서로 다른 조각을 각각 여섯 개씩 골랐다. 한 묶음 안에서는 중복 없이 섞고, 다음 묶음으로 넘어가도 방금 들은 조각이 바로 다시 나오지 않게 했다. 조각이 달라지는 건 좋았지만 연타 때 먼저 난 짧은 소리의 꼬리와 뒤 클릭이 겹쳐 지저분해졌다. [HTML](versions/interactive_window_frost_v43.html) · [초기와 끝가지 조각 듣기](previews/winter-train-v43-ice-variations.wav)

### v44

연타하면 앞의 첫 눈꽃 소리를 최대 12ms 안에 감쇠하고 다음 소리를 시작했다. 약 0.2초 안에 작은 균열이 여러 번 이어지는 원본 구간을 다시 골랐다. 브라우저 연타에서는 겹침을 해소했다. 그래도 얼음이 퍼지는 동안이 비어 있어서 발자국 한 번처럼 들린다는 피드백이 나왔다. [HTML](versions/interactive_window_frost_v44.html) · [따로 누르기와 연타](previews/winter-train-v44-ice-rapid-clicks.wav)

### v45

짧은 클릭 클립을 이어지는 성장음으로 바꿨다. 녹음의 낮고 둔탁한 성분과 큰 피크를 누르고, 결빙 시계에 맞춰 기본 속도 기준 약 5초 동안 갈라짐이 이어지다 약해지게 했다. 연타는 같은 성장음의 위치와 감쇠를 새로 어는 지점으로 옮기고, 해동을 시작하면 성장음을 가라앉혔다. 감속 잔가지 소리는 별도 타이밍에서 들린다. 이어지는 소리는 만족스럽다는 피드백을 받았고, v46과 비교한 뒤 이 버전을 다시 선택했다. [HTML](versions/interactive_window_frost_v45.html) · [한 번 누른 뒤의 전체 소리](previews/winter-train-v45-freezing-growth.wav)

### v46

v45가 오래 이어지는 점은 좋았지만 일정한 사각거림이 느껴진다는 피드백에서 출발했다. 같은 녹음의 바닥 음량을 줄이고, 실제 가지가 그려지거나 결빙 전선에 새로 얼어붙는 곳이 생길 때 짧게 앰프를 올려 균열을 강조했다. 시뮬레이션 시간이 흐를수록 강조 사이를 벌렸다. 한 브라우저 비교에서 초반의 여러 강조는 약 0.4~0.6초 간격이었고 마지막 간격은 약 0.97초였다. 끝가지의 음원과 트리거는 v45와 같았다. 두 버전을 들어본 뒤 더 고르게 이어지는 v45를 골랐다. [HTML](versions/interactive_window_frost_v46.html) · [비교 음원 · 8.6초부터 v46](previews/winter-train-v45-v46-audio-comparison.wav)

## 이번 작업에서 반복된 판단 착오

- **셰이더 값이 생긴 시각과 사람 눈에 보인 시각이 달랐다.** v6 시안의 막은 이미 계산됐지만 너무 옅었고, v12에서 135ms에 글로우가 끝났다는 사실은 0.31초의 두 번째 가지를 설명하지 못했다. 실제 화면에서 요소가 읽히는 순간과 충분한 재생 길이를 같이 확인해야 했다.
- **퍼지기, 굳은 표면, 녹기를 따로 봐야 했다.** v20~v22의 캡처에 표시된 사선은 해동 속도만 바꿔서는 해결되지 않았다. 성장 마스크가 같은 컷, 완전 결빙 컷, 해동 컷을 각각 비교해야 어느 레이어가 문제인지 보였다.
- **텍스처와 성장은 서로 다른 문제였다.** v22의 이미지가 좋아도 v23의 독립 결정은 좁쌀처럼 읽혔다. v24~v25가 먼저 가지와 얼음막의 관계를 고쳤고, 이후 v37에서 접사 원본을 되살리니 재질도 읽혔다.
- **더 선명하거나 규칙성이 약하다고 항상 더 좋은 것은 아니었다.** v16의 긴 끝과 v46의 펄스에는 구체적인 개선 의도가 있었으나, 나란히 비교한 뒤 각각 v15와 v45를 선택했다. 두 번의 선택 모두 실제로 다음 작업의 기준을 바꿨다.

