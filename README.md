# 겨울 열차 창문

[한국어](README.md) · [English](README.en.md) · [日本語](README.ja.md)\
[简体中文](README.zh-CN.md) · [Español](README.es.md) · [Deutsch](README.de.md)\
[Português (Brasil)](README.pt-BR.md) · [Français](README.fr.md)\
[Bahasa Indonesia](README.id.md) · [Tiếng Việt](README.vi.md)

**[v45 바로 체험하기](https://wow2658.github.io/winter-train-frost/)**

- [버전·시안 49개 체험하기](https://wow2658.github.io/winter-train-frost/play/)
- [v2~v46 개발 기록](#개발-기록)

![모바일, 플립, 태블릿, PC에 맞춰 바뀌는 창문](previews/winter-train-v39-responsive.png)

창문을 문지르면 서리가 자랍니다.\
얼린 채로 얼음 재질을 바꿀 수 있습니다.\
**뿌연 얼음**과 **투명 얼음** 두 가지입니다.

서리가 느려지면 균열음이 잦아듭니다.\
가장자리의 잔가지 소리가 이어집니다.

저장소를 내려받습니다.\
[index.html](index.html)을 브라우저에서 엽니다.\
이전 버전은 [versions 폴더](versions/)에 있습니다.

## 만든 계기

2025년 9월 2일에 유리창 서리 효과를 어떻게 만들면 좋을지 묻는 카톡이 왔습니다. 김 서린 이미지를 깔고 마스크에 노이즈를 주면 될 것 같다고 답했습니다. 그땐 바빠서 자료 몇 개 찾아보고 그냥 지나갔습니다.

이번에 심심해서 직접 만들어 봤습니다.

<details>
<summary>그때 얘기한 방식과 실제 구현</summary>

**서리가 퍼질 때.** v2부터 누른 자리에 서리막과 결정 가지를 그렸고, 얼음이 두꺼운 곳일수록 창밖을 더 흐리게 했습니다. 그때 영상은 패턴 세 가지를 좌우로 뒤집어 돌려 쓴 거라고 짐작했습니다. v45에서는 누르는 위치마다 유리의 각 지점에 서리가 닿는 시간을 새로 계산했습니다. 노이즈로 경계를 흔들고, 얼음결 이미지는 굳은 얼음의 표면에 썼습니다. [v2 배경 합성](versions/interactive_window_frost_v2.html#L1287) · [v45 서리 확산](versions/interactive_window_frost_v45.html#L642)

**서리가 녹을 때.** 그때 얘기한 대로 가운데부터 걷히게 하려면 중심에서 떨어진 거리에 노이즈를 섞어서 진행률에 맞춰 지우면 됩니다. v4에서는 창틀부터 얼려 가운데 맑은 부분을 좁혔습니다. v45에서는 유리 곳곳이 조금씩 다른 시각에 녹습니다. [v4 전체 얼리기](versions/interactive_window_frost_v4.html#L613) · [v45 해동](versions/interactive_window_frost_v45.html#L812)

</details>

## 개발 기록

미리보기를 누르면 해당 버전의 창문이 열립니다.

### v2~v7 · 열차 창문을 만들기까지

#### v2

[![v2 미리보기](previews/readme/v2-before-and-after.webp)](https://wow2658.github.io/winter-train-frost/play/?v=v2)

지하철에서 아치형 유리창과 첫 서리 효과를 만들었습니다.

**[v2 체험하기](https://wow2658.github.io/winter-train-frost/play/?v=v2)**

<details>
<summary>개발 과정과 비교 자료</summary>

지하철에서 이동하며 Gemini로 첫 버전을 만들었습니다. 눈발과 달, 주황빛 도시가 보이는 아치형 유리 뒤로 서리가 자랐습니다. 이미 WebGL에서 얼음막·결정·두께를 따로 기록해서 빛의 굴절, 번짐과 반사를 만들었습니다. 첫 문제는 이전 해동의 예약 초기화가 남으면 새로 만든 서리도 함께 지워진다는 점과, 긴 바늘 끝에서 다음 결정이 튀어나와 미사일처럼 보인다는 점이었습니다. [원본 HTML](versions/interactive_window_frost_v2.html)

![첫 서리 전의 아치형 창문](previews/v2-clear.png)

![결정이 퍼지기 시작한 v2](previews/v2-growth.png)

</details>

#### v3

[![v3 미리보기](previews/window-frost-v3-preview.png)](https://wow2658.github.io/winter-train-frost/play/?v=v3)

녹이는 도중에 다시 누르면 서리가 지워지는 문제를 고쳤습니다. 누른 자리에서 가지가 자라도록 바꿨습니다.

**[v3 체험하기](https://wow2658.github.io/winter-train-frost/play/?v=v3)**

<details>
<summary>개발 과정과 비교 자료</summary>

녹는 중 다시 눌렀을 때 서리가 지워지는 문제를 해동 진행 상태를 직접 제어하는 방식으로 바꿨습니다. 손끝에 붙은 줄기와 잔가지가 먼저 자라게 하고, 뒤따라 얼음막이 역광을 흐트러뜨리도록 반짝임과 흐림의 순서를 조정했습니다. 빠른 드래그는 입력 지점 사이를 채웠습니다. 브라우저에서 해동 중 다시 누르기와 해동 후 0%를 확인했습니다. [HTML](versions/interactive_window_frost_v3.html)

</details>

#### v4

[![v4 미리보기](previews/window-frost-v4-preview.png)](https://wow2658.github.io/winter-train-frost/play/?v=v4)

창틀부터 얼어 가운데 맑은 영역이 좁아지도록 바꿨습니다.

**[v4 체험하기](https://wow2658.github.io/winter-train-frost/play/?v=v4)**

<details>
<summary>개발 과정과 비교 자료</summary>

참고 영상에서 맑은 부분이 넓어지는 흐름을 보고, 전체 얼리기에 반대 방향으로 적용했습니다. 창틀 여러 곳에서 시작한 얼음이 중앙으로 들어오며 맑은 구멍을 좁히고, 직접 누르면 같은 막이 손끝에서 번지게 했습니다. 방향이 다른 결정 면을 합성했지만 비슷한 면과 두꺼운 회색 막이 반복됐고, 원본보다 화면이 못생겨졌다는 피드백을 받았습니다. [HTML](versions/interactive_window_frost_v4.html)

</details>

#### v5

[![v5 미리보기](previews/window-frost-v5-preview.png)](https://wow2658.github.io/winter-train-frost/play/?v=v5)

얼음 접사 질감을 넣었습니다. 얼음이 두꺼운 곳에서도 달과 주황빛이 비치게 했습니다.

**[v5 체험하기](https://wow2658.github.io/winter-train-frost/play/?v=v5)**

<details>
<summary>개발 과정과 비교 자료</summary>

v4에서 묻힌 맑은 유리와 주황빛을 되살리는 데 초점을 맞췄습니다. 방향과 크기가 다른 서리 결정의 접사 이미지를 생성해 내장하고, 결정 능선과 울퉁불퉁한 경계를 이용해 막의 표면을 만들었습니다. 질감은 나아졌다는 반응을 받았지만, 고정된 얼음 사진이 마스크 뒤에서 그냥 드러난다는 문제가 남았습니다. [HTML](versions/interactive_window_frost_v5.html) · [연출에 쓰인 접사 JPG](assets/v5-frost-detail.jpg)

</details>

#### v6

[![v6 미리보기](previews/window-frost-v6-growth.gif)](https://wow2658.github.io/winter-train-frost/play/?v=v6)

자라는 가지, 얇은 얼음막, 두꺼운 얼음을 세 단계로 나눴습니다.

**[v6 체험하기](https://wow2658.github.io/winter-train-frost/play/?v=v6)**

<details>
<summary>개발 과정과 비교 자료</summary>

v5의 질감을 살리면서 실제 성장으로 읽히게 하려고 세 단계를 분리했습니다. 가는 줄기와 곁가지가 먼저 뻗고, 뒤에서 얇은 막이 가지 사이를 채우고, 오래 언 안쪽에는 두께와 기존 결정 결이 붙었습니다. 가지가 제각각 굵게 자라 나뭇가지 같고, 2층은 늦게 시작하면서 큰 날개처럼 보인다는 피드백이 나왔습니다. [HTML](versions/interactive_window_frost_v6.html)

</details>

##### v6와 v7 사이의 네 시안

###### 3층 시안

[![3층 시안 미리보기](previews/window-frost-layer-study.gif)](https://wow2658.github.io/winter-train-frost/play/?v=layer-study)

가지와 얇은 막이 같이 자라기 시작합니다. 두꺼운 얼음이 큰 곁가지를 덮도록 했습니다.

**[3층 시안 체험하기](https://wow2658.github.io/winter-train-frost/play/?v=layer-study)**

<details>
<summary>개발 과정과 비교 자료</summary>

**3층 시안**에서 가지를 가늘고 촘촘하게 만들고, 얼음막은 같은 뿌리에서 옅게 출발하도록 했습니다. 3층이 큰 날개 결을 가렸습니다. 결과가 느리고 디테일이 낮다는 반응이 나왔습니다. [3층 시안](drafts/interactive_window_frost_layer_study.html)

</details>

###### 속도·디테일 중간 시안

[![속도·디테일 중간 시안 미리보기](previews/window-frost-mid-study.png)](https://wow2658.github.io/winter-train-frost/play/?v=mid-study)

확산 속도를 높이고 사선 결정과 불빛 주변의 결을 일부 되살렸습니다.

**[속도·디테일 중간 시안 체험하기](https://wow2658.github.io/winter-train-frost/play/?v=mid-study)**

<details>
<summary>개발 과정과 비교 자료</summary>

**중간 시안**에서 직전 시안 대비 속도를 1.4배로 올리고 v6의 긴 사선 결정과 불빛 주변 반짝임을 일부 돌렸습니다. 2층의 체감 시작은 여전히 늦었고, 전선은 빠른 등속 원형처럼 읽혔습니다. [중간 시안](drafts/interactive_window_frost_mid_study.html)

</details>

###### 결빙 전선 시안

[![결빙 전선 시안 미리보기](previews/window-frost-front-study.gif)](https://wow2658.github.io/winter-train-frost/play/?v=front-study)

방향마다 확산 속도를 달리했습니다. 가지가 뻗기 시작할 때 뿌리에서 막이 깔리도록 했습니다.

**[결빙 전선 시안 체험하기](https://wow2658.github.io/winter-train-frost/play/?v=front-study)**

<details>
<summary>개발 과정과 비교 자료</summary>

**전선 시안**에서 2층이 뿌리에서 먼저 깔리게 하고, 방향마다 저항을 달리해 비대칭 윤곽과 가속·감속을 시도했습니다. 약 30ms 캡처에서 막의 값은 확인했지만 실제 화면에서는 여전히 함께 시작하는 느낌이 나지 않았습니다. [전선 시안](drafts/interactive_window_frost_front_study.html)

</details>

###### 동시 시작 시안

[![동시 시작 시안 미리보기](previews/window-frost-sync-first-frame.png)](https://wow2658.github.io/winter-train-frost/play/?v=sync-study)

가지와 얇은 막을 같은 프레임에 그려 시작 시점을 맞췄습니다.

**[동시 시작 시안 체험하기](https://wow2658.github.io/winter-train-frost/play/?v=sync-study)**

<details>
<summary>개발 과정과 비교 자료</summary>

**동시 시작 시안**에서 가지의 새 구간과 얇은 막을 같은 프레임에 그렸습니다. 약 16ms 비교에서 두 요소가 함께 보였습니다. 함께 시작하는 건 보였지만, 이번에는 막이 가지 둘레에 후광처럼 남았습니다. [동시 시작 시안](drafts/interactive_window_frost_sync_study.html)

</details>

#### v7

[![v7 미리보기](previews/winter-train-window-v7-preview.png)](https://wow2658.github.io/winter-train-frost/play/?v=v7)

가지 사이를 얇은 막으로 메우고 클릭마다 모양이 달라지게 했습니다. 산간역과 열차 창문을 추가했습니다.

**[v7 체험하기](https://wow2658.github.io/winter-train-frost/play/?v=v7)**

<details>
<summary>개발 과정과 비교 자료</summary>

후광처럼 가지마다 둘러지던 막을, 인접한 가지의 사이가 벌어질 때 이어지는 반투명 막으로 바꿨습니다. 매 클릭의 주가지 수·방향·길이와 확산 윤곽도 바꿨습니다. 장면은 도시가 보이는 아치에서 금속 테두리와 고무 패킹을 갖춘 열차 창문으로 바꾸고, 주황빛 산간역과 선로를 새 배경으로 넣었습니다. [HTML](versions/interactive_window_frost_v7.html) · [배경에 사용한 산간역 JPG](assets/v7-snowy-station.jpg)



![같은 위치 두 클릭](previews/v7-growth-detail.png)

</details>

### v8~v16 · 큰 첫 클릭과 두 번째 출발 문제

#### v8

[![v8 미리보기](previews/winter-train-v7-v8-tap.png)](https://wow2658.github.io/winter-train-frost/play/?v=v8)

한 번 눌렀을 때 첫 가지가 더 길게 뻗고 얇은 막도 넓게 시작하도록 바꿨습니다.

**[v8 체험하기](https://wow2658.github.io/winter-train-frost/play/?v=v8)**

<details>
<summary>개발 과정과 비교 자료</summary>

한 번 누를 때 찍히는 면적과 2층의 존재감을 키우려고 주가지를 약 1.5배 늘리고 시작부터 얼음막을 넓게 보이게 했습니다. 역 창문이 일찍 흐려졌지만, 넓게 채워진 막의 초기 모서리가 사각형처럼 보였고 모서리를 다듬은 뒤에도 뾰족한 부분이 남았습니다. [HTML](versions/interactive_window_frost_v8.html)

</details>

#### v9

[![v9 미리보기](previews/winter-train-v8-v9-ice-film.png)](https://wow2658.github.io/winter-train-frost/play/?v=v9)

사각형처럼 찍히던 얇은 막을 가지 사이마다 굴곡이 다른 곡선으로 바꿨습니다.

**[v9 체험하기](https://wow2658.github.io/winter-train-frost/play/?v=v9)**

<details>
<summary>개발 과정과 비교 자료</summary>

각진 막의 외곽을 한 줄로 이어지는 극좌표 곡선으로 바꿨습니다. 가지마다 불룩하거나 패인 정도를 달리하고 끝을 얇게 처리했습니다. 뾰족함은 줄었지만, 여러 가지가 같은 곡선 안에서 자라다 보니 이번에는 처음부터 둥근 덩어리처럼 보였습니다. [HTML](versions/interactive_window_frost_v9.html)

</details>

#### v10

[![v10 미리보기](previews/winter-train-v10-film-sweep.gif)](https://wow2658.github.io/winter-train-frost/play/?v=v10)

가지 사이에서 빛이 한 번 퍼지고, 지나간 자리에는 얇은 막이 남도록 했습니다.

**[v10 체험하기](https://wow2658.github.io/winter-train-frost/play/?v=v10)**

<details>
<summary>개발 과정과 비교 자료</summary>

둥근 막이 먼저 눈에 들어오던 문제를 가지 사이에서 빛이 좁게 시작해 바깥으로 훑는 방식으로 바꿨습니다. 틈의 길이와 폭을 달리하고 빛이 지나간 자리에는 얇은 막을 남겼습니다. 퍼지는 방향은 좋았지만, 글로우가 지나간 뒤에도 뿌연 빛이 오래 남았습니다. [HTML](versions/interactive_window_frost_v10.html)

</details>

#### v11

[![v11 미리보기](previews/winter-train-v11-brief-glow.gif)](https://wow2658.github.io/winter-train-frost/play/?v=v11)

글로우와 얼음막을 분리해 빛이 먼저 꺼지도록 했습니다.

**[v11 체험하기](https://wow2658.github.io/winter-train-frost/play/?v=v11)**

<details>
<summary>개발 과정과 비교 자료</summary>

발광을 실제 막과 분리한 임시 레이어에 옮겼습니다. 짧게 번지는 빛이 꺼져도 막은 남았고, 135ms 캡처에서 빛이 꺼진 것을 확인했습니다. 장면 전체에서는 후발주자가 또 시작하는 것처럼 보이는 문제가 남았습니다. [HTML](versions/interactive_window_frost_v11.html)

</details>

#### v12

[![v12 미리보기](previews/winter-train-v12-single-sweep.gif)](https://wow2658.github.io/winter-train-frost/play/?v=v12)

글로우를 한 박자에 맞췄습니다. 첫 2초를 추적해 주변 칸의 새 가지가 늦게 자라기 시작하는 문제를 찾았습니다.

**[v12 체험하기](https://wow2658.github.io/winter-train-frost/play/?v=v12)**

<details>
<summary>개발 과정과 비교 자료</summary>

가지 사이의 글로우를 한 박자로 묶고, 뒤늦게 큰 결정 면이 밝아지는 효과를 줄였습니다. 처음에는 135ms에 빛이 꺼진 것을 보고 한 번에 끝난다고 판단했는데, 왜 두 번 재생되는지 첫 2초를 기준으로 다시 설명해 달라는 요청이 나왔습니다. 다시 추적하니 약 0.27초에 주변 칸이 얼고 0.31초에 먼 위치에서 새 가지가 시작했습니다. 이번 관측에서는 1.5~2초 사이에도 15곳에서 새 가지가 생겼습니다. [HTML](versions/interactive_window_frost_v12.html)

</details>

#### v13

[![v13 미리보기](previews/winter-train-v13-continuous-freeze.gif)](https://wow2658.github.io/winter-train-frost/play/?v=v13)

주변 칸에서 새 가지가 예약돼 자라지 않도록 했습니다. 첫 클릭에서 나온 막의 도착 시간으로 확산을 연결했습니다.

**[v13 체험하기](https://wow2658.github.io/winter-train-frost/play/?v=v13)**

<details>
<summary>개발 과정과 비교 자료</summary>

주변 칸의 새 결정 예약을 없애고, 처음 누른 지점에서 자란 가지와 그곳의 얼음막만 이어지게 했습니다. 클릭마다 얼음이 닿을 시간을 계산하는 도착 시간 필드로 얇은 막과 안쪽 두께를 차례로 쌓았습니다. 2초 추적에서 주변 새 가지는 사라졌지만, 첫 막과 바깥 확산막이 따로 보이면서 여전히 두 번 시작하는 인상이 남았습니다. [HTML](versions/interactive_window_frost_v13.html)

</details>

#### v14

[![v14 미리보기](previews/winter-train-v14-one-start.gif)](https://wow2658.github.io/winter-train-frost/play/?v=v14)

두 번 시작하는 것처럼 보이던 얼음막이 한 번에 이어지도록 바꿨습니다.

**[v14 체험하기](https://wow2658.github.io/winter-train-frost/play/?v=v14)**

<details>
<summary>개발 과정과 비교 자료</summary>

클릭 즉시 가지 주변을 채우던 막과 이후 넓어지던 확산막을 같은 도착 시간 필드로 계산했습니다. 첫 빛이 스친 뒤 보이는 얇은 막이 그대로 커지고, 오래 언 안쪽부터 두께가 쌓였습니다. 이 버전에서 드디어 한 번에 시작한다고 확인했습니다. v12~v14의 두 원인은 주변 새 가지와 두 종류의 막이 차례로 보이는 전환이었습니다. [HTML](versions/interactive_window_frost_v14.html)

</details>

#### v15

[![v15 미리보기](previews/winter-train-v15-frost-tips.png)](https://wow2658.github.io/winter-train-frost/play/?v=v15)

둥근 얼음막 몇 군데에서 짧고 뾰족한 서리가 뻗도록 했습니다.

**[v15 체험하기](https://wow2658.github.io/winter-train-frost/play/?v=v15)**

<details>
<summary>개발 과정과 비교 자료</summary>

v14의 단일 성장과 둥근 윤곽을 바탕으로, 방향마다 도착 시간에 작은 변화를 줘 둥근 면 일부에서 짧고 가는 서리 끝이 먼저 나가게 했습니다. v16과 나란히 보니 이 버전의 둥근 윤곽과 짧은 잔가지가 더 좋다는 의견이 나왔고, 다음 재질 작업의 기준이 됐습니다. [HTML](versions/interactive_window_frost_v15.html)

</details>

#### v16

[![v16 미리보기](previews/winter-train-v16-connected-tips.gif)](https://wow2658.github.io/winter-train-frost/play/?v=v16)

끝가지를 더 길고 밝게 만들고 멀리 튀는 서리를 줄였습니다. 비교한 뒤 v15를 다시 골랐습니다.

**[v16 체험하기](https://wow2658.github.io/winter-train-frost/play/?v=v16)**

<details>
<summary>개발 과정과 비교 자료</summary>

v15의 끝이 너무 약하다는 요청에 맞춰 일부 가시를 더 길고 밝게 뻗게 했습니다. 원거리에서 갑자기 생기던 서리를 줄이려고, 한 방향에서 누른 지점에 가까운 곳부터 도착하도록 제약했습니다. 떨어진 조각은 줄었지만 기다란 끝이 먼저 눈에 들어오고 사이 윤곽은 매끈해졌습니다. 비교 후 v15를 다시 골랐습니다. [HTML](versions/interactive_window_frost_v16.html)

</details>

### v17~v25 · 물막, 반복 무늬, 가지와 전선 사이

#### v17

[![v17 미리보기](previews/winter-train-v15-v17-rough-ice.png)](https://wow2658.github.io/winter-train-frost/play/?v=v17)

v15의 모양으로 돌아가 안쪽 얼음에 마르고 거친 결정 결을 넣었습니다.

**[v17 체험하기](https://wow2658.github.io/winter-train-frost/play/?v=v17)**

<details>
<summary>개발 과정과 비교 자료</summary>

v16에서 계속 가지 않고 v15로 돌아갔습니다. 다시 보니 짧은 잔가지와 원거리에서 가끔 피는 서리가 좋다는 의견이었습니다. 물에 젖은 듯한 굴절을 줄이고, 두꺼운 안쪽은 거친 결정이 붙은 것처럼 보이도록 마른 결과 산란을 더했습니다. 거친 느낌은 나아졌지만 전체가 흐려졌습니다. [HTML](versions/interactive_window_frost_v17.html)

</details>

#### v18

[![v18 미리보기](previews/winter-train-v18-balanced-ice.png)](https://wow2658.github.io/winter-train-frost/play/?v=v18)

가장자리는 투명하게, 먼저 언 안쪽은 거칠게 조정해 역 불빛을 살렸습니다.

**[v18 체험하기](https://wow2658.github.io/winter-train-frost/play/?v=v18)**

<details>
<summary>개발 과정과 비교 자료</summary>

v15의 투명함과 v17의 거친 결을 두께에 따라 합쳤습니다. 얇은 가장자리는 비쳐 보이고, 먼저 언 안쪽에만 거친 결정이 모이며 따뜻한 역 불빛이 더 잘 통과했습니다. 결빙 마스크는 한 비교 조건에서 v17과 일치했습니다. 해동에서는 얼음이 거꾸로 자라는 단계와 방향이 눈에 띈다는 새 문제가 드러났습니다. [HTML](versions/interactive_window_frost_v18.html)

</details>

#### v19

[![v19 미리보기](previews/winter-train-v19-thaw-comparison.png)](https://wow2658.github.io/winter-train-frost/play/?v=v19)

녹일 때 얼음이 역재생되는 듯한 느낌을 줄였습니다. 얼음이 통째로 옅어지는 문제는 남았습니다.

**[v19 체험하기](https://wow2658.github.io/winter-train-frost/play/?v=v19)**

<details>
<summary>개발 과정과 비교 자료</summary>

해동 중 얼음의 모양과 두께 자체를 줄이면 두꺼운 곳이 다시 얇은 단계처럼 보였습니다. v19에서는 녹이기를 누른 순간의 윤곽을 바탕으로 반짝임과 배경 흐림을 함께 낮췄습니다. 역재생처럼 보이는 단계는 줄었지만, 화면에서는 얼음이 통째로 페이드아웃되는 것처럼 보였습니다. [HTML](versions/interactive_window_frost_v19.html)

</details>

#### v20

[![v20 미리보기](previews/winter-train-v20-patch-thaw.png)](https://wow2658.github.io/winter-train-frost/play/?v=v20)

여러 지점에서 해동이 시작되도록 했습니다. 얇은 두 번째 층이 보이는 시간도 늘렸습니다.

**[v20 체험하기](https://wow2658.github.io/winter-train-frost/play/?v=v20)**

<details>
<summary>개발 과정과 비교 자료</summary>

유리 곳곳에서 해동이 달리 시작하는 얼룩을 넣고, 2층 얇은 막이 충분히 보인 뒤에 3층의 두께가 차오르게 했습니다. 멀리 떨어진 곳도 먼저 맑아질 수 있었지만, 해동 얼룩과 확산 표면에서 방향이 비슷한 사선이 반복됐습니다. 눈으로는 여전히 규칙이 쉽게 읽혔습니다. [HTML](versions/interactive_window_frost_v20.html)

</details>

#### v21

[![v21 미리보기](previews/winter-train-v21-pattern-comparison.png)](https://wow2658.github.io/winter-train-frost/play/?v=v21)

해동 반점과 결빙 윤곽에 변화를 줘 반복되는 사선을 줄였습니다.

**[v21 체험하기](https://wow2658.github.io/winter-train-frost/play/?v=v21)**

<details>
<summary>개발 과정과 비교 자료</summary>

처음에는 위치에 따른 속도만 보고 캡처에 표시된 반복 사선을 놓쳤습니다. 결빙 윤곽은 여러 크기의 위치 노이즈로 흔들고, 해동은 매번 다른 크기와 위치의 영역이 겹치게 바꿨습니다. 다음 캡처에서는 해동 순서와 별개로, 이미 언 면 안에도 비슷한 크기의 사선과 알갱이가 반복되는 게 드러났습니다. [HTML](versions/interactive_window_frost_v21.html)

</details>

#### v22

[![v22 미리보기](previews/winter-train-v22-crystal-surface.png)](https://wow2658.github.io/winter-train-frost/play/?v=v22)

언 표면의 반복 무늬를 줄이려고 각진 얼음판과 서리 밀도를 RGB 텍스처에 합쳤습니다.

**[v22 체험하기](https://wow2658.github.io/winter-train-frost/play/?v=v22)**

<details>
<summary>개발 과정과 비교 자료</summary>

이미 언 면의 반복 무늬를 바꾸려고 각진 얼음판과 불규칙한 서리 결정을 생성했습니다. 기존 결정 결, 파편의 능선, 뭉친 얼음의 밀도를 RGB 채널에 합성하고 셰이더에서 읽어 굳은 안쪽 재질을 조정했습니다. 결빙률 17%의 같은 구간에서 v21과 성장 마스크는 픽셀 단위로 일치했습니다. 다만 화면에서는 여전히 젖은 종이 위에서 고정 이미지의 꺼풀을 벗기는 것처럼 보였습니다. 이때 만든 접사 이미지는 나중에 v37에서 원본 크기로 다시 썼습니다. [HTML](versions/interactive_window_frost_v22.html) · [RGB 얼음 텍스처](assets/v22-frost-rgb.png)

</details>

#### v23

[![v23 미리보기](previews/winter-train-v23-growing-crystals.gif)](https://wow2658.github.io/winter-train-frost/play/?v=v23)

고정 텍스처를 빼고 결정마다 길이와 높이가 자라도록 했습니다. 결정이 좁쌀처럼 보였습니다.

**[v23 체험하기](https://wow2658.github.io/winter-train-frost/play/?v=v23)**

<details>
<summary>개발 과정과 비교 자료</summary>

고정 이미지가 드러나는 인상을 바꾸려고 텍스처를 빼고, 결빙 도착 시간을 기준으로 결정의 길이·폭·높이가 실제로 커지게 했습니다. 얼음 뒤의 빛도 결정 면에 따라 다르게 흩어졌습니다. 자라는 느낌은 좋아졌지만 각각의 결정이 따로 커져, 유리에 좁쌀을 뿌린 것처럼 보인다는 피드백을 받았습니다. [HTML](versions/interactive_window_frost_v23.html)

</details>

#### v24

[![v24 미리보기](previews/winter-train-v24-connected-rime.gif)](https://wow2658.github.io/winter-train-frost/play/?v=v24)

먼저 생긴 가지의 끝과 마디에서 서리가 이어지도록 했습니다.

**[v24 체험하기](https://wow2658.github.io/winter-train-frost/play/?v=v24)**

<details>
<summary>개발 과정과 비교 자료</summary>

좁쌀처럼 독립적으로 시작하는 결정 대신 먼저 생긴 줄기의 끝과 마디에서 새 결이 이어지게 했습니다. 먼저 자란 가지의 뿌리와 도착 시간을 이어받는 서리 끝을 만들고, 가장자리에서 가끔 짧게 갈라지게 했습니다. 연결감은 생겼지만 잔가지가 퍼지는 얼음막보다 너무 멀리 앞서 나갔습니다. [HTML](versions/interactive_window_frost_v24.html)

</details>

#### v25

[![v25 미리보기](previews/winter-train-v25-edge-and-branches.png)](https://wow2658.github.io/winter-train-frost/play/?v=v25)

막의 도착 시간에 맞춰 가지가 자라도록 조정했습니다.

**[v25 체험하기](https://wow2658.github.io/winter-train-frost/play/?v=v25)**

<details>
<summary>개발 과정과 비교 자료</summary>

가지를 그리기 전에 그 선을 따라 얼음막이 언제 도착하는지 보간했습니다. 막이 먼 곳에서는 가지 끝이 기다리고 가까워지면 이어서 뻗었습니다. 잔가지 길이도 줄였습니다. 같은 클릭의 6.6초 마스크 비교에서 막 밖으로 가장 멀리 나간 끝의 간격이 v24의 25px에서 3px로 줄었습니다. [HTML](versions/interactive_window_frost_v25.html)

</details>

### v26~v33 · 클릭 여러 번의 재미와 언 유리의 재질

#### v26

[![v26 미리보기](previews/winter-train-v26-play-comparison.png)](https://wow2658.github.io/winter-train-frost/play/?v=v26)

한 번 눌러 일부만 얼리는 방식과 계속 퍼지는 방식을 전환해 비교할 수 있게 했습니다.

**[v26 체험하기](https://wow2658.github.io/winter-train-frost/play/?v=v26)**

<details>
<summary>개발 과정과 비교 자료</summary>

한 번의 클릭이 창을 끝까지 얼리는 방식과, 일정 거리에서 힘이 빠져 여러 번 누르게 하는 방식을 토글로 비교했습니다. 부분 결빙은 한 번 눌렀을 때 21%에서 멈췄고 두 곳을 더 누르면 49%까지 갔습니다. 계속 확산은 같은 자리에서 약 10초 뒤 88%였습니다. 하지만 가까운 곳을 다시 누르면 새 세기가 예전 도착 시각에 합쳐져 얼음이 바로 찍히는 버그가 있었고, 부분 결빙의 초기 범위도 작았습니다. [HTML](versions/interactive_window_frost_v26.html)

</details>

#### v27

[![v27 미리보기](previews/winter-train-v27-translucent-frost.png)](https://wow2658.github.io/winter-train-frost/play/?v=v27)

연달아 누르면 인접한 얼음이 갑자기 찍히던 문제를 고쳤습니다. 서리는 넓게 퍼진 뒤 천천히 번지도록 했습니다.

**[v27 체험하기](https://wow2658.github.io/winter-train-frost/play/?v=v27)**

<details>
<summary>개발 과정과 비교 자료</summary>

클릭마다 따로 계산한 도착 시각을 합쳐, 옆을 눌러도 앞 클릭 시각으로 새 막이 순간 짙어지지 않게 했습니다. 첫 클릭의 범위를 넓히고 바깥쪽은 아주 느리게 계속 번지도록 저항을 높였습니다. 같은 위치의 4.2초 비교에서는 19%에서 28%로 넓어졌고, 별도 단일 클릭은 10초 48%에서 42초 63%로 느리게 증가했습니다. 거미줄처럼 남던 선을 줄이고 배경의 주황빛을 더 비치게 했습니다. [HTML](versions/interactive_window_frost_v27.html)

</details>

#### v28

[![v28 미리보기](previews/winter-train-v28-clear-ice.png)](https://wow2658.github.io/winter-train-frost/play/?v=v28)

역과 나무가 또렷하게 비치도록 했습니다. 새 가지는 처음에 하얗고 시간이 지나면 옅어집니다.

**[v28 체험하기](https://wow2658.github.io/winter-train-frost/play/?v=v28)**

<details>
<summary>개발 과정과 비교 자료</summary>

성장 속도에 대한 긍정적인 피드백을 받은 뒤, 화면 전체의 잔결을 줄이고 역 창살·나무가 비쳐 보이게 했습니다. 새 가지는 처음 하얗고 이후 v27 정도로 옅어졌습니다. 바깥의 맑은 막과 안쪽의 빛을 받는 서리층에 다른 산란을 줬습니다. 다 얼어도 거의 안 언 것처럼 보이고 새 가지가 한꺼번에 빛나서 불꽃놀이처럼 보인다는 반응이 이어졌습니다. [HTML](versions/interactive_window_frost_v28.html)



![가지의 밝기 변화](previews/winter-train-v28-branch-fade.png)

</details>

#### v29

[![v29 미리보기](previews/readme/winter-train-v29-growing-rim.webp)](https://wow2658.github.io/winter-train-frost/play/?v=v29)

따로 빛나던 가지를 울퉁불퉁한 하나의 결빙 경계로 이어 보이게 했습니다. 조명 주변 안쪽에 서리결을 더했습니다.

**[v29 체험하기](https://wow2658.github.io/winter-train-frost/play/?v=v29)**

<details>
<summary>개발 과정과 비교 자료</summary>

도착 시간의 기울기와 경과 시간을 사용해, 군데군데 터지던 신생 가지의 빛을 울퉁불퉁한 한 겹의 전선으로 읽히게 했습니다. 안쪽의 역 창문과 가로등 주변에는 서리결을 더 남겼습니다. 4.4초의 결빙 범위와 가지 마스크는 v28과 일치했습니다. 전선은 좋아졌지만 여전히 뒤 풍경이 얼음을 통과한 것처럼 충분히 달라지지 않았습니다. [HTML](versions/interactive_window_frost_v29.html)

[원본 GIF · 성장하는 서리 띠](previews/winter-train-v29-growing-rim.gif)

![전체 결빙 비교](previews/winter-train-v29-full-comparison.png)

</details>

#### v30

[![v30 미리보기](previews/readme/winter-train-v30-frosted-transmission.webp)](https://wow2658.github.io/winter-train-frost/play/?v=v30)

두꺼운 얼음에서 빛을 더 넓게 퍼뜨려, 창밖이 언 유리 너머로 보이는 효과를 키웠습니다.

**[v30 체험하기](https://wow2658.github.io/winter-train-frost/play/?v=v30)**

<details>
<summary>개발 과정과 비교 자료</summary>

얼음이 통과시키는 빛을 더 크게 바꿨습니다. 두꺼운 곳에서 역과 가로등의 빛을 넓게 퍼뜨리고, 얇게 언 지붕과 나무에는 윤곽을 남겼습니다. 화면의 작은 점이 반짝이는 것보다 넓은 얼음 두께 차이가 보이도록 조절했습니다. 창밖이 달라지는 건 잘 보였지만, 얼음보다 김이 서린 것처럼 뿌옇다는 피드백이 나왔습니다. [HTML](versions/interactive_window_frost_v30.html)

[원본 GIF · 배경의 투과 변화](previews/winter-train-v30-frosted-transmission.gif)

</details>

#### v31

[![v31 미리보기](previews/winter-train-v31-lit-ice-comparison.png)](https://wow2658.github.io/winter-train-frost/play/?v=v31)

배경 번짐을 살리고, 불빛을 받는 얼음 모서리는 얇고 긴 결로 이어지도록 했습니다.

**[v31 체험하기](https://wow2658.github.io/winter-train-frost/play/?v=v31)**

<details>
<summary>개발 과정과 비교 자료</summary>

v30의 배경 번짐은 살리면서, 불빛을 받는 얇은 얼음 면의 모서리를 길게 이어 보이도록 했습니다. 잔점처럼 반짝이는 하이라이트를 줄여 역 불빛 주변에 한 장의 얼음결이 접혀 있는 느낌을 냈습니다. 다음 요청은 전선 끝에 이미션을 살짝 주고, 안쪽 결정은 시간이 지나면서 붙는 느낌을 내는 것이었습니다. [HTML](versions/interactive_window_frost_v31.html)

</details>

#### v32

[![v32 미리보기](previews/readme/winter-train-v32-growing-and-setting.webp)](https://wow2658.github.io/winter-train-frost/play/?v=v32)

확산 끝에 푸른빛을 더했습니다. 그 자리를 지나고 조금 뒤에 v22의 얼음결이 굳도록 했습니다.

**[v32 체험하기](https://wow2658.github.io/winter-train-frost/play/?v=v32)**

<details>
<summary>개발 과정과 비교 자료</summary>

퍼지는 맨 앞의 좁은 띠에 옅은 푸른 발광을 추가했습니다. 안쪽은 v22의 결정면에서 밝기와 밀도 성분을 가공해 섞고, 얇은 막이 지나간 약 1초 뒤에 밝아졌다가 가라앉게 했습니다. 도착 후 일정 시간이 지나면 결이 나타나는 방식이어서, 실제 가지의 성장 순서와는 덜 이어져 보였습니다. [HTML](versions/interactive_window_frost_v32.html) · [축소·가공한 결정 텍스처](assets/v32-frost-reduced.png)

[원본 GIF · 발광 전선과 늦게 굳는 결정](previews/winter-train-v32-growing-and-setting.gif)

</details>

#### v33

[![v33 미리보기](previews/readme/winter-train-v33-branch-frost.webp)](https://wow2658.github.io/winter-train-frost/play/?v=v33)

가지 뒤를 따라 안쪽 결정이 굳도록 했습니다. 다 굳은 가장자리에는 작은 홈과 바늘 모양 결을 남겼습니다.

**[v33 체험하기](https://wow2658.github.io/winter-train-frost/play/?v=v33)**

<details>
<summary>개발 과정과 비교 자료</summary>

서리 띠가 지나간 뒤 일부 가지가 자란 순서대로 안쪽 결정이 붙도록 했습니다. 결빙 끝의 도착 시간에는 작은 홈과 짧은 바늘 변화를 더해, 다 굳은 윤곽이 매끈하게 닫히지 않게 했습니다. 끝선은 좋아졌고, 다음엔 안쪽 결정이 쯔즈즉 붙는 순간을 더 선명하게 보여주는 게 목표였습니다. [HTML](versions/interactive_window_frost_v33.html)

[원본 GIF · 가지 뒤를 따라 굳는 결정](previews/winter-train-v33-branch-frost.gif)

![굳은 경계 비교](previews/winter-train-v33-frost-edge-comparison.png)

</details>

### v34~v40 · 첫 눈꽃, 원본 얼음결, 공유용 창문

#### v34

[![v34 미리보기](previews/winter-train-v34-first-snowflake-comparison.png)](https://wow2658.github.io/winter-train-frost/play/?v=v34)

가지 위에 결정이 붙는 순간을 더 선명하게 했습니다. 첫 눈꽃에 곁가지와 잔갈래도 늘렸습니다.

**[v34 체험하기](https://wow2658.github.io/winter-train-frost/play/?v=v34)**

<details>
<summary>개발 과정과 비교 자료</summary>

안쪽의 결이 붙는 순간 밝은 부분이 가지를 타고 끝으로 짧게 이동하고, 지나간 뒤에는 옅은 결정만 남도록 했습니다. 앙상하던 첫 눈꽃은 중심 가까운 마디부터 양쪽에 곁가지와 작은 갈래를 더했습니다. 퍼지는 모습은 좋아졌지만 눈꽃을 볼 시간이 짧았습니다. [HTML](versions/interactive_window_frost_v34.html)



![굳는 순간 비교](previews/winter-train-v34-frost-moment-comparison.gif)

</details>

#### v35

[![v35 미리보기](previews/readme/winter-train-v35-snowflake-hold.webp)](https://wow2658.github.io/winter-train-frost/play/?v=v35)

첫 눈꽃의 밝은 가지가 더 오래 보이다가 천천히 옅어지도록 했습니다.

**[v35 체험하기](https://wow2658.github.io/winter-train-frost/play/?v=v35)**

<details>
<summary>개발 과정과 비교 자료</summary>

초기 눈꽃의 밝은 가지가 약 1초 뒤에도 읽히고, 2초쯤에 옅은 서리로 내려가게 시간을 늘렸습니다. 길어진 지속 시간은 좋았습니다. 다음 목표는 가지가 조금씩 자라는 모습을 보여주고, 완전히 굳은 뒤에도 첫 눈꽃의 형태를 남기는 것이었습니다. [HTML](versions/interactive_window_frost_v35.html)

[원본 GIF · 눈꽃 유지 시간 비교](previews/winter-train-v35-snowflake-hold.gif)

</details>

#### v36

[![v36 미리보기](previews/readme/winter-train-v36-snowflake-imprint.webp)](https://wow2658.github.io/winter-train-frost/play/?v=v36)

첫 눈꽃의 곁가지가 마디마다 차례로 자라게 했습니다. 빛이 빠진 뒤에도 모양이 희미하게 남습니다.

**[v36 체험하기](https://wow2658.github.io/winter-train-frost/play/?v=v36)**

<details>
<summary>개발 과정과 비교 자료</summary>

첫 눈꽃의 발광과 가지 형상을 따로 저장했습니다. 흰빛이 빠진 뒤에도 처음 자란 가지를 얼음 속에 남기고, 주가지가 마디에 닿아야 곁가지가 뻗도록 했습니다. 다만 재질에서 v22의 접사 이미지를 작게 섞은 증거는 희미한 밝기 차이뿐이었고, 결국 원본 텍스처를 직접 써 달라는 요청이 다시 나왔습니다. [HTML](versions/interactive_window_frost_v36.html)

[원본 GIF · 성장과 남은 눈꽃 자국](previews/winter-train-v36-snowflake-imprint.gif)

</details>

#### v37

[![v37 미리보기](previews/readme/winter-train-v37-original-ice-growth.webp)](https://wow2658.github.io/winter-train-frost/play/?v=v37)

얼음판과 모서리가 잘 보이도록 원본 텍스처를 적용했습니다.

**[v37 체험하기](https://wow2658.github.io/winter-train-frost/play/?v=v37)**

<details>
<summary>개발 과정과 비교 자료</summary>

v22 때 만든 접사 이미지의 1254×1254 PNG를 원본 그대로 HTML에 넣었습니다. 굳은 영역에서 원본의 각진 얼음판과 모서리를 셰이더가 직접 읽게 했습니다. 당시 확인에서 내장 PNG는 첨부 원본과 바이트 단위로 일치했습니다. 원본이 선명하게 드러난 결과는 호평을 받았습니다. 이어서 뿌연 재질과 더 깨끗하고 하얀 투명 재질을 비교하기로 했습니다. [HTML](versions/interactive_window_frost_v37.html) · [1254×1254 얼음결 PNG](assets/v37-ice-crystals-original.png)

![v36과 원본 텍스처 비교](previews/winter-train-v37-original-ice-comparison.png)

</details>

#### v38

[![v38 미리보기](previews/winter-train-v38-mist-vs-clear.png)](https://wow2658.github.io/winter-train-frost/play/?v=v38)

같은 결빙 상태에서 뿌연 얼음과 투명 얼음을 바로 바꿔 볼 수 있게 했습니다.

**[v38 체험하기](https://wow2658.github.io/winter-train-frost/play/?v=v38)**

<details>
<summary>개발 과정과 비교 자료</summary>

조작 비교용 `계속 확산` 토글을 빼고 `뿌연 얼음 / 투명 얼음` 재질 전환으로 바꿨습니다. 뿌연 쪽은 v37의 부드러운 산란을 사용하고, 투명 쪽은 창살과 나무 윤곽, 따뜻한 빛, 결정의 흰 모서리를 살렸습니다. 얼어 있는 상태에서 재질만 바뀌므로 같은 결과를 비교할 수 있었습니다. 비교 후 두 재질을 다 쓰기로 했습니다. [HTML](versions/interactive_window_frost_v38.html)

</details>

#### v39

[![v39 미리보기](previews/winter-train-v39-responsive.png)](https://wow2658.github.io/winter-train-frost/play/?v=v39)

모바일·플립·태블릿·PC 화면에 맞춰 조작부를 배치했습니다. 화면을 돌려도 얼음 상태가 이어집니다.

**[v39 체험하기](https://wow2658.github.io/winter-train-frost/play/?v=v39)**

<details>
<summary>개발 과정과 비교 자료</summary>

친구에게 전달할 수 있는 반응형 버전으로 정리했습니다. 세로 화면은 창을 키우고 조작을 아래로, 넓거나 가로인 화면은 조작을 옆으로 옮겼습니다. 노멀맵과 마스크 보기는 설정 안에 뒀고 화면 회전에도 얼음과 선택 재질이 이어지게 했습니다. 일반 모바일, 플립 세로·가로·커버 크기, 태블릿과 PC는 Chromium 화면 에뮬레이션으로 확인했습니다. [HTML](versions/interactive_window_frost_v39.html)

</details>

#### v40

[![v40 미리보기](previews/readme/winter-train-v40-late-edge-growth.webp)](https://wow2658.github.io/winter-train-frost/play/?v=v40)

확산이 느려질 때 경계에서 짧은 끝가지가 자라도록 했습니다.

**[v40 체험하기](https://wow2658.github.io/winter-train-frost/play/?v=v40)**

<details>
<summary>개발 과정과 비교 자료</summary>

감속해서 힘이 빠질 때 끝이 너무 매끈하다는 요청에 맞춰, 전선이 도착한 실제 위치와 방향에서 짧은 줄기와 곁가지가 올라오도록 했습니다. 약 6초의 비교에서는 막의 범위와 두께가 v39와 일치하면서 일부 끝선에서 가지가 늘었습니다. 늦게 자라는 가지가 아직 약해서, 한 단계 더 촘촘하게 갈라질 필요가 있었습니다. [HTML](versions/interactive_window_frost_v40.html)

[원본 GIF · 감속 때 자라는 가지](previews/winter-train-v40-late-edge-growth.gif)

</details>

### v41~v46 · 효과음과 v45 선택

#### v41

[![v41 미리보기](previews/readme/v41-growth.webp)](https://wow2658.github.io/winter-train-frost/play/?v=v41)

끝가지가 더 촘촘히 갈라지도록 했습니다. 클릭, 끝가지, 전체 얼리기, 녹이기에 효과음을 추가했습니다.

**[v41 체험하기](https://wow2658.github.io/winter-train-frost/play/?v=v41)**\
[끝가지와 효과음](previews/winter-train-v41-edge-with-sound.mp4)

<details>
<summary>개발 과정과 비교 자료</summary>

감속 시점의 줄기에 곁가지 두세 개를 붙이고 일부 끝을 한 번 더 갈라지게 했습니다. Web Audio로 클릭, 끝가지, 전체 얼리기와 해동 효과음을 붙였고 설정에서 끌 수 있게 했습니다. 첫 클릭음과 경계음은 각각 짧은 합성음으로 시작했습니다. [HTML](versions/interactive_window_frost_v41.html)

</details>

#### v42

[![v42 미리보기](previews/readme/v42-growth.webp)](https://wow2658.github.io/winter-train-frost/play/?v=v42)

끝가지가 자랄 때 나는 소리를 Track 09의 얼음 갈라지는 소리로 바꿨습니다.

**[v42 체험하기](https://wow2658.github.io/winter-train-frost/play/?v=v42)**\
[적용한 원본 조각](previews/winter-train-v42-ice-track09-preview.wav)

<details>
<summary>개발 과정과 비교 자료</summary>

공유된 참고 영상의 1분 21초 직후, ALL SOUND EFFECT의 얼음 소리 Track 09에서 앞 0.76초를 사용했습니다. 감속 구간의 갈라짐을 이 원본으로 바꾼 뒤, 첫 눈꽃에도 같은 소리를 쓰자는 피드백을 받았습니다. 다만 끝가지에서만 이 소리가 나고 같은 조각이 반복되는 것이 티가 났습니다. [HTML](versions/interactive_window_frost_v42.html) · [제작자 제공 WAV](https://drive.google.com/file/d/1T5DAlr6r_mwO_NFm9W-6RzSiFAlqsbsD/view)

</details>

#### v43

[![v43 미리보기](previews/readme/v43-growth.webp)](https://wow2658.github.io/winter-train-frost/play/?v=v43)

첫 눈꽃과 늦게 자라는 끝가지에 같은 녹음의 다른 구간을 여섯 개씩 써서 반복감을 줄였습니다.

**[v43 체험하기](https://wow2658.github.io/winter-train-frost/play/?v=v43)**\
[초기와 끝가지 조각 듣기](previews/winter-train-v43-ice-variations.wav)

<details>
<summary>개발 과정과 비교 자료</summary>

첫 눈꽃 약 0.2초와 늦은 끝가지 0.76초에 같은 녹음의 서로 다른 조각을 각각 여섯 개씩 골랐습니다. 한 묶음 안에서는 중복 없이 섞고, 다음 묶음으로 넘어가도 방금 들은 조각이 바로 다시 나오지 않게 했습니다. 조각이 달라지는 건 좋았지만 연타 때 먼저 난 짧은 소리의 꼬리와 뒤 클릭이 겹쳐 지저분해졌습니다. [HTML](versions/interactive_window_frost_v43.html)

</details>

#### v44

[![v44 미리보기](previews/readme/v44-growth.webp)](https://wow2658.github.io/winter-train-frost/play/?v=v44)

연달아 누를 때 앞 클릭음의 끝을 짧게 줄였습니다. 퍼지는 동안 소리가 비어 발자국처럼 들렸습니다.

**[v44 체험하기](https://wow2658.github.io/winter-train-frost/play/?v=v44)**\
[따로 누르기와 연타](previews/winter-train-v44-ice-rapid-clicks.wav)

<details>
<summary>개발 과정과 비교 자료</summary>

연타하면 앞의 첫 눈꽃 소리를 최대 12ms 안에 감쇠하고 다음 소리를 시작했습니다. 약 0.2초 안에 작은 균열이 여러 번 이어지는 원본 구간을 다시 골랐습니다. 브라우저 연타에서는 겹침을 해소했습니다. 그래도 얼음이 퍼지는 동안이 비어 있어서 발자국 한 번처럼 들린다는 피드백이 나왔습니다. [HTML](versions/interactive_window_frost_v44.html)

</details>

#### v45

[![v45 미리보기](previews/readme/v45-growth.webp)](https://wow2658.github.io/winter-train-frost/play/?v=v45)

**채택본** · 서리가 퍼지는 동안 균열음이 계속 들리고, 확산이 느려지면 끝가지 소리로 바뀌도록 했습니다.

**[v45 체험하기](https://wow2658.github.io/winter-train-frost/play/?v=v45)**\
[한 번 누른 뒤의 전체 소리](previews/winter-train-v45-freezing-growth.wav)

<details>
<summary>개발 과정과 비교 자료</summary>

짧은 클릭 클립을 이어지는 성장음으로 바꿨습니다. 녹음의 낮고 둔탁한 성분과 큰 피크를 누르고, 결빙 시계에 맞춰 기본 속도 기준 약 5초 동안 갈라짐이 이어지다 약해지게 했습니다. 연타는 같은 성장음의 위치와 감쇠를 새로 어는 지점으로 옮기고, 해동을 시작하면 성장음을 가라앉혔습니다. 감속 잔가지 소리는 별도 타이밍에서 들립니다. 이어지는 소리는 만족스럽다는 피드백을 받았고, v46과 비교한 뒤 이 버전을 다시 선택했습니다. [HTML](versions/interactive_window_frost_v45.html)

</details>

#### v46

[![v46 미리보기](previews/readme/v46-growth.webp)](https://wow2658.github.io/winter-train-frost/play/?v=v46)

가지가 뻗을 때 불규칙하게 균열음을 강조하고 뒤로 갈수록 간격을 늘렸습니다. 비교한 뒤 v45를 골랐습니다.

**[v46 체험하기](https://wow2658.github.io/winter-train-frost/play/?v=v46)**\
[비교 음원 · 8.6초부터 v46](previews/winter-train-v45-v46-audio-comparison.wav)

<details>
<summary>개발 과정과 비교 자료</summary>

v45가 오래 이어지는 점은 좋았지만 일정한 사각거림이 느껴진다는 피드백에서 출발했습니다. 같은 녹음의 바닥 음량을 줄이고, 실제 가지가 그려지거나 결빙 전선에 새로 얼어붙는 곳이 생길 때 짧게 앰프를 올려 균열을 강조했습니다. 시뮬레이션 시간이 흐를수록 강조 사이를 벌렸습니다. 한 브라우저 비교에서 초반의 여러 강조는 약 0.4~0.6초 간격이었고 마지막 간격은 약 0.97초였습니다. 끝가지의 음원과 트리거는 v45와 같았습니다. 두 버전을 들어본 뒤 더 고르게 이어지는 v45를 골랐습니다. [HTML](versions/interactive_window_frost_v46.html)

</details>

### 이번 작업에서 반복된 판단 착오

- **셰이더 값이 생긴 시각과 사람 눈에 보인 시각이 달랐습니다.** v6 시안의 막은 이미 계산됐지만 너무 옅었고, v12에서 135ms에 글로우가 끝났다는 사실은 0.31초의 두 번째 가지를 설명하지 못했습니다. 실제 화면에서 요소가 읽히는 순간과 충분한 재생 길이를 같이 확인해야 했습니다.
- **퍼지기, 굳은 표면, 녹기를 따로 봐야 했습니다.** v20~v22의 캡처에 표시된 사선은 해동 속도만 바꿔서는 해결되지 않았습니다. 성장 마스크가 같은 컷, 완전 결빙 컷, 해동 컷을 각각 비교해야 어느 레이어가 문제인지 보였습니다.
- **텍스처와 성장은 서로 다른 문제였습니다.** v22의 이미지가 좋아도 v23의 독립 결정은 좁쌀처럼 읽혔습니다. v24~v25가 먼저 가지와 얼음막의 관계를 고쳤고, 이후 v37에서 접사 원본을 되살리니 재질도 읽혔습니다.
- **더 선명하거나 규칙성이 약하다고 항상 더 좋은 것은 아니었습니다.** v16의 긴 끝과 v46의 펄스에는 구체적인 개선 의도가 있었으나, 나란히 비교한 뒤 각각 v15와 v45를 선택했습니다. 두 번의 선택 모두 실제로 다음 작업의 기준을 바꿨습니다.

<details>
<summary>기록을 정리한 기준</summary>

2026년 12월 9일부터 11일까지 만든 v2~v46을 정리했습니다. 바탕화면 HTML의 인접 버전을 대조하고, 당시 피드백과 브라우저 확인 기록을 함께 읽었습니다. 숫자로 남은 비교 결과는 당시의 클릭 위치와 화면 크기, 시간 설정에서 관찰한 값입니다. **현재 채택본은 [v45](versions/interactive_window_frost_v45.html)입니다.**

</details>

## 라이선스

프로젝트 코드는 [MIT License](LICENSE)로 공개합니다. 이미지와 음원 출처, HTML에 내장된 자료의 이용 범위는 [제작과 이용 범위](NOTICE.md)에 적었습니다.

## 출처

- 효과음은 ALL SOUND EFFECT / 모두 사운드 이펙트의 얼음 소리 Track 09를 편집해 사용했습니다. [제작자 영상](https://www.youtube.com/watch?v=OcaoD_MsE1Q&t=81s) · [원본 배포 폴더](https://drive.google.com/drive/folders/1OP3KdueMz8FIaTTN5EKkRZbm5mrVpxXQ)
- 열차 창밖 배경과 얼음결은 작업 중 생성하고 가공한 이미지입니다. [배경 및 얼음 텍스처](assets/)
