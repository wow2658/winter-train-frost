# 겨울 열차 창문

[한국어](README.md) · [English](README.en.md) · [日本語](README.ja.md) · [简体中文](README.zh-CN.md)

지하철 타고 가면서 만들던 창문 서리 효과. 가지가 뻗는 모양이랑 얼음 소리를 하나씩 고치다 보니 v46까지 갔다.

**[브라우저에서 바로 체험하기](https://wow2658.github.io/winter-train-frost/)** · [45개 버전과 중간 시안 4개 체험](https://wow2658.github.io/winter-train-frost/play/) · [v2~v46 개발 기록](DEVLOG.md)

![모바일, 플립, 태블릿, PC에 맞춰 바뀌는 창문](previews/winter-train-v39-responsive.png)

창을 누르거나 문지르면 서리가 자란다. 같은 결빙에서 **뿌연 얼음**과 **투명 얼음**을 바꿔볼 수 있다. 첫 클릭이 들어오면 균열음이 시작되고, 얼음이 느려지면 끝가지 소리로 이어진다.

## 만드는 과정

| 버전 | 달라진 점 | 체험 |
| --- | --- | --- |
| [v2](DEVLOG.md#v2) | 이동 중에 만들기 시작한 아치형 유리창과 첫 서리 효과 | [열기](https://wow2658.github.io/winter-train-frost/play/?v=v2) |
| [v3](DEVLOG.md#v3) | 해동 중 다시 얼리면 서리가 지워지던 버그를 고치고, 터치점에서 가지가 자라게 함 | [열기](https://wow2658.github.io/winter-train-frost/play/?v=v3) |
| [v4](DEVLOG.md#v4) | 창틀에서 안쪽으로 결빙 경계가 들어오며 가운데 맑은 영역을 좁힘 | [열기](https://wow2658.github.io/winter-train-frost/play/?v=v4) |
| [v5](DEVLOG.md#v5) | 얼음 접사 질감을 넣고, 두꺼운 얼음 너머로 달과 주황빛이 비치게 함 | [열기](https://wow2658.github.io/winter-train-frost/play/?v=v5) |
| [v6](DEVLOG.md#v6) | 자라는 가지, 얇은 얼음막, 두꺼운 얼음의 세 단계로 나눔 | [열기](https://wow2658.github.io/winter-train-frost/play/?v=v6) |
| [v7](DEVLOG.md#v7) | 가지 사이를 얇은 막으로 메우고 클릭마다 모양을 바꿈. 산간역과 열차 창문을 추가 | [열기](https://wow2658.github.io/winter-train-frost/play/?v=v7) |
| [v8](DEVLOG.md#v8) | 한 번 눌렀을 때 첫 가지가 더 길게 뻗고 얇은 막도 넓게 시작하도록 함 | [열기](https://wow2658.github.io/winter-train-frost/play/?v=v8) |
| [v9](DEVLOG.md#v9) | 사각형처럼 찍히던 얇은 막을 가지 사이마다 굴곡이 다른 곡선으로 바꿈 | [열기](https://wow2658.github.io/winter-train-frost/play/?v=v9) |
| [v10](DEVLOG.md#v10) | 가지 사이의 빛이 바깥으로 한 번 훑으며 얇은 막을 남기게 함 | [열기](https://wow2658.github.io/winter-train-frost/play/?v=v10) |
| [v11](DEVLOG.md#v11) | 글로우와 얼음막을 분리해 빛이 먼저 꺼지도록 함 | [열기](https://wow2658.github.io/winter-train-frost/play/?v=v11) |
| [v12](DEVLOG.md#v12) | 글로우를 한 박자로 맞춤. 2초 추적에서 주변 칸의 새 가지가 후발로 출발하는 문제를 발견 | [열기](https://wow2658.github.io/winter-train-frost/play/?v=v12) |
| [v13](DEVLOG.md#v13) | 주변 칸에서 새 가지가 생기는 예약을 빼고, 첫 클릭에서 나온 막의 도착 시간으로 확산을 연결 | [열기](https://wow2658.github.io/winter-train-frost/play/?v=v13) |
| [v14](DEVLOG.md#v14) | 두 번 시작하던 얼음막을 한 번에 이어지는 성장으로 합침 | [열기](https://wow2658.github.io/winter-train-frost/play/?v=v14) |
| [v15](DEVLOG.md#v15) | 둥근 얼음막 몇 군데에서 짧고 뾰족한 서리 끝이 살짝 뻗도록 함 | [열기](https://wow2658.github.io/winter-train-frost/play/?v=v15) |
| [v16](DEVLOG.md#v16) | 끝을 더 길고 밝게 만들고 멀리 튀는 서리를 줄임. 비교 후 v15를 다시 선택 | [열기](https://wow2658.github.io/winter-train-frost/play/?v=v16) |
| [v17](DEVLOG.md#v17) | v15의 모양으로 돌아가 안쪽 얼음에 마르고 거친 결정 결을 추가 | [열기](https://wow2658.github.io/winter-train-frost/play/?v=v17) |
| [v18](DEVLOG.md#v18) | 가장자리는 투명하게, 먼저 언 안쪽은 거칠게 조정해 역 불빛을 살림 | [열기](https://wow2658.github.io/winter-train-frost/play/?v=v18) |
| [v19](DEVLOG.md#v19) | 해동 중 모양이 역재생처럼 변하던 문제를 줄임. 얼음이 통째로 옅어지는 인상은 남음 | [열기](https://wow2658.github.io/winter-train-frost/play/?v=v19) |
| [v20](DEVLOG.md#v20) | 여러 지점에서 해동이 시작되도록 하고, 얇은 두 번째 층이 보이는 시간을 늘림 | [열기](https://wow2658.github.io/winter-train-frost/play/?v=v20) |
| [v21](DEVLOG.md#v21) | 해동 반점과 결빙 윤곽의 규칙을 흔들어 반복 사선을 줄임 | [열기](https://wow2658.github.io/winter-train-frost/play/?v=v21) |
| [v22](DEVLOG.md#v22) | 언 표면의 반복 무늬를 줄이려고 각진 얼음판과 서리 밀도를 RGB 텍스처로 합성 | [열기](https://wow2658.github.io/winter-train-frost/play/?v=v22) |
| [v23](DEVLOG.md#v23) | 고정 텍스처를 빼고 개별 결정이 길이와 높이를 키우게 함. 알갱이가 좁쌀처럼 보임 | [열기](https://wow2658.github.io/winter-train-frost/play/?v=v23) |
| [v24](DEVLOG.md#v24) | 따로 커지던 알갱이 대신 먼저 생긴 가지의 끝과 마디를 따라 서리가 이어지도록 함 | [열기](https://wow2658.github.io/winter-train-frost/play/?v=v24) |
| [v25](DEVLOG.md#v25) | 가지 끝이 얼음막보다 너무 앞서지 않도록 막의 도착 시간을 따라가게 함 | [열기](https://wow2658.github.io/winter-train-frost/play/?v=v25) |
| [v26](DEVLOG.md#v26) | 한 번 눌러 부분만 얼리는 방식과 계속 퍼지는 방식을 토글로 비교 | [열기](https://wow2658.github.io/winter-train-frost/play/?v=v26) |
| [v27](DEVLOG.md#v27) | 연타 때 인접한 얼음이 갑자기 찍히던 문제를 고치고, 넓게 퍼진 뒤 아주 천천히 번지게 함 | [열기](https://wow2658.github.io/winter-train-frost/play/?v=v27) |
| [v28](DEVLOG.md#v28) | 역과 나무를 또렷하게 비추고, 새 가지는 처음 하얗다가 옅어지도록 함 | [열기](https://wow2658.github.io/winter-train-frost/play/?v=v28) |
| [v29](DEVLOG.md#v29) | 따로 빛나던 가지들을 울퉁불퉁한 하나의 전선처럼 보이게 하고, 조명 주변에 안쪽 결을 더함 | [열기](https://wow2658.github.io/winter-train-frost/play/?v=v29) |
| [v30](DEVLOG.md#v30) | 얼음이 두꺼운 곳의 빛을 더 넓게 퍼뜨려 창밖이 언 유리 너머로 바뀌는 느낌을 키움 | [열기](https://wow2658.github.io/winter-train-frost/play/?v=v30) |
| [v31](DEVLOG.md#v31) | 배경 번짐은 살리고, 불빛을 받는 얼음 모서리를 작은 점 대신 얇고 긴 결로 이어지게 함 | [열기](https://wow2658.github.io/winter-train-frost/play/?v=v31) |
| [v32](DEVLOG.md#v32) | 확산 끝에 푸른빛을 얹고, 지나간 안쪽에는 v22 결이 조금 늦게 굳도록 함 | [열기](https://wow2658.github.io/winter-train-frost/play/?v=v32) |
| [v33](DEVLOG.md#v33) | 안쪽 결정이 가지를 따라 굳게 하고, 다 굳은 가장자리에 작은 홈과 바늘 결을 남김 | [열기](https://wow2658.github.io/winter-train-frost/play/?v=v33) |
| [v34](DEVLOG.md#v34) | 가지 위에 결이 붙는 순간을 선명하게 하고, 첫 눈꽃에 곁가지와 잔갈래를 늘림 | [열기](https://wow2658.github.io/winter-train-frost/play/?v=v34) |
| [v35](DEVLOG.md#v35) | 첫 눈꽃의 밝은 가지가 더 오래 보이다가 천천히 옅어지도록 함 | [열기](https://wow2658.github.io/winter-train-frost/play/?v=v35) |
| [v36](DEVLOG.md#v36) | 첫 눈꽃의 곁가지가 마디에서 차례로 자라고, 빛이 빠진 뒤에도 모양이 희미하게 남도록 함 | [열기](https://wow2658.github.io/winter-train-frost/play/?v=v36) |
| [v37](DEVLOG.md#v37) | 얼음판과 모서리가 제대로 보이도록 원본 텍스처를 적용 | [열기](https://wow2658.github.io/winter-train-frost/play/?v=v37) |
| [v38](DEVLOG.md#v38) | 같은 결빙에서 뿌연 얼음과 투명 얼음을 바로 바꿔볼 수 있게 함 | [열기](https://wow2658.github.io/winter-train-frost/play/?v=v38) |
| [v39](DEVLOG.md#v39) | 모바일·플립·태블릿·PC 화면에 맞춰 조작부 배치를 바꾸고, 회전해도 얼음 상태를 유지 | [열기](https://wow2658.github.io/winter-train-frost/play/?v=v39) |
| [v40](DEVLOG.md#v40) | 확산이 느려질 때 경계에서 짧은 끝가지가 자라게 함 | [열기](https://wow2658.github.io/winter-train-frost/play/?v=v40) |
| [v41](DEVLOG.md#v41) | 끝가지를 더 촘촘하게 갈라지게 하고, 클릭·끝가지·전체 얼리기·해동에 효과음을 추가 | [열기](https://wow2658.github.io/winter-train-frost/play/?v=v41) |
| [v42](DEVLOG.md#v42) | 끝가지 소리를 Track 09의 얼음 갈라짐으로 교체 | [열기](https://wow2658.github.io/winter-train-frost/play/?v=v42) |
| [v43](DEVLOG.md#v43) | 첫 눈꽃과 늦은 끝가지에 같은 녹음의 다른 구간을 각각 여섯 개씩 섞어 반복감을 줄임 | [열기](https://wow2658.github.io/winter-train-frost/play/?v=v43) |
| [v44](DEVLOG.md#v44) | 연타 시 앞 클릭음의 꼬리를 짧게 접어 겹침을 줄임. 퍼지는 동안 소리가 비어 발자국처럼 들림 | [열기](https://wow2658.github.io/winter-train-frost/play/?v=v44) |
| [v45](DEVLOG.md#v45) | **채택본.** 서리가 퍼지는 동안 균열음이 이어지고, 감속할 때 끝가지 소리로 넘어가게 함 | [열기](https://wow2658.github.io/winter-train-frost/play/?v=v45) |
| [v46](DEVLOG.md#v46) | 가지가 뻗을 때 균열음을 불규칙하게 강조하고 늦게 갈수록 간격을 벌림. 비교 후 v45를 채택 | [열기](https://wow2658.github.io/winter-train-frost/play/?v=v46) |

v6와 v7 사이에 만든 [3층 시안](https://wow2658.github.io/winter-train-frost/play/?v=layer-study), [속도·디테일 중간 시안](https://wow2658.github.io/winter-train-frost/play/?v=mid-study), [결빙 전선 시안](https://wow2658.github.io/winter-train-frost/play/?v=front-study), [동시 시작 시안](https://wow2658.github.io/winter-train-frost/play/?v=sync-study)도 체험할 수 있다.

[개발 기록](DEVLOG.md)에는 각 버전의 시도와 결과, 비교 화면과 음원이 들어 있다. 최종 데모는 [index.html](index.html), 이전 버전은 [versions](versions/)에 있다. 로컬에서는 HTML 파일을 브라우저에서 바로 열 수 있다.

## 라이선스

프로젝트 코드는 [MIT License](LICENSE)로 공개합니다. 이미지와 음원 출처, HTML에 내장된 자료의 이용 범위는 [제작과 이용 범위](NOTICE.md)에 적었습니다.

## 출처

- 효과음은 ALL SOUND EFFECT / 모두 사운드 이펙트의 얼음 소리 Track 09를 편집해 사용했다. [제작자 영상](https://www.youtube.com/watch?v=OcaoD_MsE1Q&t=81s) · [원본 배포 폴더](https://drive.google.com/drive/folders/1OP3KdueMz8FIaTTN5EKkRZbm5mrVpxXQ)
- 열차 창밖 배경과 얼음결은 작업 중 생성하고 가공한 이미지다. [배경 및 얼음 텍스처](assets/)
