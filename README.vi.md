# Cửa sổ tàu mùa đông

[한국어](README.md) · [English](README.en.md) · [日本語](README.ja.md)\
[简体中文](README.zh-CN.md) · [Español](README.es.md) · [Deutsch](README.de.md)\
[Português (Brasil)](README.pt-BR.md) · [Français](README.fr.md)\
[Bahasa Indonesia](README.id.md) · [Tiếng Việt](README.vi.md)

Chạm vào cửa sổ, một bông tuyết sẽ mọc ngay tại đó. Khi sương giá lan ra, ánh đèn nhà ga mờ đi và băng phát ra tiếng rạn.

**[Thử v45](https://wow2658.github.io/winter-train-frost/?lang=vi)**

- [Thử 45 phiên bản và 4 mẫu thử](https://wow2658.github.io/winter-train-frost/play/?lang=vi)
- [Nhật ký phát triển từ v2 đến v46](#nhật-ký-phát-triển)

![Cửa sổ tàu trên điện thoại, thiết bị gập, máy tính bảng và máy tính](previews/winter-train-v39-responsive.png)

Vuốt kính để sương giá lan rộng. Khi cửa sổ đang đóng băng, có thể chuyển giữa **băng mờ** và **băng trong**.

Khi sương giá lan chậm lại, tiếng rạn dịu xuống rồi chuyển thành tiếng các nhánh nhỏ mọc ở rìa.

Để thử trên máy, tải kho mã nguồn rồi mở [index.html](index.html) bằng trình duyệt. Các bản trước nằm trong [thư mục versions](versions/).

## Nhật ký phát triển

Chọn ảnh xem trước để mở phiên bản cửa sổ tương ứng.

### v2–v7 · Sương giá đầu tiên và ba lớp băng

#### v2

[![Xem trước v2](previews/readme/v2-before-and-after.webp)](https://wow2658.github.io/winter-train-frost/play/?lang=vi&v=v2)

Cửa sổ vòm và hiệu ứng sương giá đầu tiên, bắt đầu làm trên tàu điện ngầm.

**[Thử v2](https://wow2658.github.io/winter-train-frost/play/?lang=vi&v=v2)**

[Đọc ghi chép phát triển bằng tiếng Hàn](README.md#v2)

#### v3

[![Xem trước v3](previews/window-frost-v3-preview.png)](https://wow2658.github.io/winter-train-frost/play/?lang=vi&v=v3)

Sương giá không còn biến mất khi chạm trong lúc tan băng. Nhánh mọc từ điểm chạm.

**[Thử v3](https://wow2658.github.io/winter-train-frost/play/?lang=vi&v=v3)**

[Đọc ghi chép phát triển bằng tiếng Hàn](README.md#v3)

#### v4

[![Xem trước v4](previews/window-frost-v4-preview.png)](https://wow2658.github.io/winter-train-frost/play/?lang=vi&v=v4)

Băng lan từ khung vào trong và lấp vùng trong ở giữa.

**[Thử v4](https://wow2658.github.io/winter-train-frost/play/?lang=vi&v=v4)**

[Đọc ghi chép phát triển bằng tiếng Hàn](README.md#v4)

#### v5

[![Xem trước v5](previews/window-frost-v5-preview.png)](https://wow2658.github.io/winter-train-frost/play/?lang=vi&v=v5)

Vân băng cận cảnh vẫn cho thấy mặt trăng và ánh sáng ấm xuyên qua lớp băng dày.

**[Thử v5](https://wow2658.github.io/winter-train-frost/play/?lang=vi&v=v5)**

[Đọc ghi chép phát triển bằng tiếng Hàn](README.md#v5)

#### v6

[![Xem trước v6](previews/window-frost-v6-growth.gif)](https://wow2658.github.io/winter-train-frost/play/?lang=vi&v=v6)

Ba lớp tách riêng nhánh đang mọc, màng băng mỏng và băng dày.

**[Thử v6](https://wow2658.github.io/winter-train-frost/play/?lang=vi&v=v6)**

[Đọc ghi chép phát triển bằng tiếng Hàn](README.md#v6)

##### Các thử nghiệm giữa v6 và v7

###### Thử nghiệm các lớp

[![Xem trước Thử nghiệm các lớp](previews/window-frost-layer-study.gif)](https://wow2658.github.io/winter-train-frost/play/?lang=vi&v=layer-study)

Nhánh và lớp băng mỏng xuất hiện cùng lúc. Băng dày phủ lên những nhánh bên lớn.

**[Thử Thử nghiệm các lớp](https://wow2658.github.io/winter-train-frost/play/?lang=vi&v=layer-study)**

[Đọc ghi chép phát triển bằng tiếng Hàn](README.md#3층-시안)

###### Thử nghiệm tốc độ và chi tiết

[![Xem trước Thử nghiệm tốc độ và chi tiết](previews/window-frost-mid-study.png)](https://wow2658.github.io/winter-train-frost/play/?lang=vi&v=mid-study)

Sương giá lan nhanh hơn, đồng thời khôi phục một phần tinh thể chéo và chi tiết gần đèn.

**[Thử Thử nghiệm tốc độ và chi tiết](https://wow2658.github.io/winter-train-frost/play/?lang=vi&v=mid-study)**

[Đọc ghi chép phát triển bằng tiếng Hàn](README.md#속도디테일-중간-시안)

###### Thử nghiệm rìa đóng băng

[![Xem trước Thử nghiệm rìa đóng băng](previews/window-frost-front-study.gif)](https://wow2658.github.io/winter-train-frost/play/?lang=vi&v=front-study)

Tốc độ lan thay đổi theo hướng. Lớp băng mỏng xuất hiện ở gốc ngay khi nhánh bắt đầu mọc.

**[Thử Thử nghiệm rìa đóng băng](https://wow2658.github.io/winter-train-frost/play/?lang=vi&v=front-study)**

[Đọc ghi chép phát triển bằng tiếng Hàn](README.md#결빙-전선-시안)

###### Thử nghiệm mọc đồng thời

[![Xem trước Thử nghiệm mọc đồng thời](previews/window-frost-sync-first-frame.png)](https://wow2658.github.io/winter-train-frost/play/?lang=vi&v=sync-study)

Nhánh và lớp băng mỏng được vẽ trong cùng một khung hình.

**[Thử Thử nghiệm mọc đồng thời](https://wow2658.github.io/winter-train-frost/play/?lang=vi&v=sync-study)**

[Đọc ghi chép phát triển bằng tiếng Hàn](README.md#동시-시작-시안)

#### v7

[![Xem trước v7](previews/winter-train-window-v7-preview.png)](https://wow2658.github.io/winter-train-frost/play/?lang=vi&v=v7)

Màng băng lấp các khe. Mỗi lần chạm tạo hình khác nhau và khung cảnh ga miền núi xuất hiện.

**[Thử v7](https://wow2658.github.io/winter-train-frost/play/?lang=vi&v=v7)**

[Đọc ghi chép phát triển bằng tiếng Hàn](README.md#v7)

### v8–v16 · Cửa sổ tàu và rìa băng lan liền mạch

#### v8

[![Xem trước v8](previews/winter-train-v7-v8-tap.png)](https://wow2658.github.io/winter-train-frost/play/?lang=vi&v=v8)

Nhánh đầu mọc dài hơn và màng băng ban đầu phủ rộng hơn.

**[Thử v8](https://wow2658.github.io/winter-train-frost/play/?lang=vi&v=v8)**

[Đọc ghi chép phát triển bằng tiếng Hàn](README.md#v8)

#### v9

[![Xem trước v9](previews/winter-train-v8-v9-ice-film.png)](https://wow2658.github.io/winter-train-frost/play/?lang=vi&v=v9)

Màng băng vuông được thay bằng các đường cong khác nhau giữa những nhánh.

**[Thử v9](https://wow2658.github.io/winter-train-frost/play/?lang=vi&v=v9)**

[Đọc ghi chép phát triển bằng tiếng Hàn](README.md#v9)

#### v10

[![Xem trước v10](previews/winter-train-v10-film-sweep.gif)](https://wow2658.github.io/winter-train-frost/play/?lang=vi&v=v10)

Ánh sáng quét một lần giữa các nhánh và để lại lớp băng mỏng.

**[Thử v10](https://wow2658.github.io/winter-train-frost/play/?lang=vi&v=v10)**

[Đọc ghi chép phát triển bằng tiếng Hàn](README.md#v10)

#### v11

[![Xem trước v11](previews/winter-train-v11-brief-glow.gif)](https://wow2658.github.io/winter-train-frost/play/?lang=vi&v=v11)

Ánh sáng được tách khỏi màng băng để mờ đi trước.

**[Thử v11](https://wow2658.github.io/winter-train-frost/play/?lang=vi&v=v11)**

[Đọc ghi chép phát triển bằng tiếng Hàn](README.md#v11)

#### v12

[![Xem trước v12](previews/winter-train-v12-single-sweep.gif)](https://wow2658.github.io/winter-train-frost/play/?lang=vi&v=v12)

Ánh sáng được đồng bộ. Theo dõi hai giây cho thấy những ô lân cận vẫn mọc nhánh muộn.

**[Thử v12](https://wow2658.github.io/winter-train-frost/play/?lang=vi&v=v12)**

[Đọc ghi chép phát triển bằng tiếng Hàn](README.md#v12)

#### v13

[![Xem trước v13](previews/winter-train-v13-continuous-freeze.gif)](https://wow2658.github.io/winter-train-frost/play/?lang=vi&v=v13)

Bỏ các nhánh mọc theo lịch ở ô lân cận. Lần chạm đầu tiên quyết định hướng lan.

**[Thử v13](https://wow2658.github.io/winter-train-frost/play/?lang=vi&v=v13)**

[Đọc ghi chép phát triển bằng tiếng Hàn](README.md#v13)

#### v14

[![Xem trước v14](previews/winter-train-v14-one-start.gif)](https://wow2658.github.io/winter-train-frost/play/?lang=vi&v=v14)

Hai đợt khởi đầu tưởng như tách rời được gộp thành một rìa băng liên tục.

**[Thử v14](https://wow2658.github.io/winter-train-frost/play/?lang=vi&v=v14)**

[Đọc ghi chép phát triển bằng tiếng Hàn](README.md#v14)

#### v15

[![Xem trước v15](previews/winter-train-v15-frost-tips.png)](https://wow2658.github.io/winter-train-frost/play/?lang=vi&v=v15)

Vài đầu nhọn ngắn nhô ra khỏi rìa băng tròn.

**[Thử v15](https://wow2658.github.io/winter-train-frost/play/?lang=vi&v=v15)**

[Đọc ghi chép phát triển bằng tiếng Hàn](README.md#v15)

#### v16

[![Xem trước v16](previews/winter-train-v16-connected-tips.gif)](https://wow2658.github.io/winter-train-frost/play/?lang=vi&v=v16)

Thử đầu nhánh dài và sáng hơn, giảm nhánh mọc xa. Sau khi so sánh, quay lại v15.

**[Thử v16](https://wow2658.github.io/winter-train-frost/play/?lang=vi&v=v16)**

[Đọc ghi chép phát triển bằng tiếng Hàn](README.md#v16)

### v17–v25 · Bề mặt băng, tan băng và các nhánh nối nhau

#### v17

[![Xem trước v17](previews/winter-train-v15-v17-rough-ice.png)](https://wow2658.github.io/winter-train-frost/play/?lang=vi&v=v17)

Trở lại hình dạng v15, thêm vân khô và nhám cho phần băng đã đóng lâu.

**[Thử v17](https://wow2658.github.io/winter-train-frost/play/?lang=vi&v=v17)**

[Đọc ghi chép phát triển bằng tiếng Hàn](README.md#v17)

#### v18

[![Xem trước v18](previews/winter-train-v18-balanced-ice.png)](https://wow2658.github.io/winter-train-frost/play/?lang=vi&v=v18)

Rìa vẫn trong, bên trong nhám hơn và ánh đèn nhà ga vẫn xuyên qua.

**[Thử v18](https://wow2658.github.io/winter-train-frost/play/?lang=vi&v=v18)**

[Đọc ghi chép phát triển bằng tiếng Hàn](README.md#v18)

#### v19

[![Xem trước v19](previews/winter-train-v19-thaw-comparison.png)](https://wow2658.github.io/winter-train-frost/play/?lang=vi&v=v19)

Tan băng bớt giống tua ngược, nhưng lớp băng vẫn có vẻ mờ đi cùng lúc.

**[Thử v19](https://wow2658.github.io/winter-train-frost/play/?lang=vi&v=v19)**

[Đọc ghi chép phát triển bằng tiếng Hàn](README.md#v19)

#### v20

[![Xem trước v20](previews/winter-train-v20-patch-thaw.png)](https://wow2658.github.io/winter-train-frost/play/?lang=vi&v=v20)

Băng bắt đầu tan ở nhiều điểm và lớp mỏng thứ hai hiện lâu hơn.

**[Thử v20](https://wow2658.github.io/winter-train-frost/play/?lang=vi&v=v20)**

[Đọc ghi chép phát triển bằng tiếng Hàn](README.md#v20)

#### v21

[![Xem trước v21](previews/winter-train-v21-pattern-comparison.png)](https://wow2658.github.io/winter-train-frost/play/?lang=vi&v=v21)

Thay đổi vùng tan và đường viền để giảm họa tiết chéo lặp lại.

**[Thử v21](https://wow2658.github.io/winter-train-frost/play/?lang=vi&v=v21)**

[Đọc ghi chép phát triển bằng tiếng Hàn](README.md#v21)

#### v22

[![Xem trước v22](previews/winter-train-v22-crystal-surface.png)](https://wow2658.github.io/winter-train-frost/play/?lang=vi&v=v22)

Vân RGB kết hợp các mảng băng góc cạnh và mật độ sương giá để bề mặt đa dạng hơn.

**[Thử v22](https://wow2658.github.io/winter-train-frost/play/?lang=vi&v=v22)**

[Đọc ghi chép phát triển bằng tiếng Hàn](README.md#v22)

#### v23

[![Xem trước v23](previews/winter-train-v23-growing-crystals.gif)](https://wow2658.github.io/winter-train-frost/play/?lang=vi&v=v23)

Tinh thể mọc riêng lẻ và cuối cùng trông như những hạt nhỏ.

**[Thử v23](https://wow2658.github.io/winter-train-frost/play/?lang=vi&v=v23)**

[Đọc ghi chép phát triển bằng tiếng Hàn](README.md#v23)

#### v24

[![Xem trước v24](previews/winter-train-v24-connected-rime.gif)](https://wow2658.github.io/winter-train-frost/play/?lang=vi&v=v24)

Sương giá mọc từ đầu và mắt của những nhánh đã có.

**[Thử v24](https://wow2658.github.io/winter-train-frost/play/?lang=vi&v=v24)**

[Đọc ghi chép phát triển bằng tiếng Hàn](README.md#v24)

#### v25

[![Xem trước v25](previews/winter-train-v25-edge-and-branches.png)](https://wow2658.github.io/winter-train-frost/play/?lang=vi&v=v25)

Thời điểm màng băng chạm tới giữ đầu nhánh gần rìa băng.

**[Thử v25](https://wow2658.github.io/winter-train-frost/play/?lang=vi&v=v25)**

[Đọc ghi chép phát triển bằng tiếng Hàn](README.md#v25)

### v26–v33 · Phản ứng khi chạm và bề mặt băng

#### v26

[![Xem trước v26](previews/winter-train-v26-play-comparison.png)](https://wow2658.github.io/winter-train-frost/play/?lang=vi&v=v26)

Công tắc cho phép so sánh đóng băng một phần với lan liên tục.

**[Thử v26](https://wow2658.github.io/winter-train-frost/play/?lang=vi&v=v26)**

[Đọc ghi chép phát triển bằng tiếng Hàn](README.md#v26)

#### v27

[![Xem trước v27](previews/winter-train-v27-translucent-frost.png)](https://wow2658.github.io/winter-train-frost/play/?lang=vi&v=v27)

Sửa các mảng băng xuất hiện đột ngột khi chạm gần nhau. Băng lan rộng rồi chậm lại.

**[Thử v27](https://wow2658.github.io/winter-train-frost/play/?lang=vi&v=v27)**

[Đọc ghi chép phát triển bằng tiếng Hàn](README.md#v27)

#### v28

[![Xem trước v28](previews/winter-train-v28-clear-ice.png)](https://wow2658.github.io/winter-train-frost/play/?lang=vi&v=v28)

Nhà ga và cây cối rõ hơn. Nhánh mới có màu trắng rồi nhạt dần.

**[Thử v28](https://wow2658.github.io/winter-train-frost/play/?lang=vi&v=v28)**

[Đọc ghi chép phát triển bằng tiếng Hàn](README.md#v28)

#### v29

[![Xem trước v29](previews/readme/winter-train-v29-growing-rim.webp)](https://wow2658.github.io/winter-train-frost/play/?lang=vi&v=v29)

Các đốm sáng rời hợp thành một rìa gồ ghề. Thêm vân sương bên trong gần đèn.

**[Thử v29](https://wow2658.github.io/winter-train-frost/play/?lang=vi&v=v29)**

[Đọc ghi chép phát triển bằng tiếng Hàn](README.md#v29)

#### v30

[![Xem trước v30](previews/readme/winter-train-v30-frosted-transmission.webp)](https://wow2658.github.io/winter-train-frost/play/?lang=vi&v=v30)

Băng dày tán xạ ánh sáng rộng hơn, làm đổi cảnh nhìn qua kính.

**[Thử v30](https://wow2658.github.io/winter-train-frost/play/?lang=vi&v=v30)**

[Đọc ghi chép phát triển bằng tiếng Hàn](README.md#v30)

#### v31

[![Xem trước v31](previews/winter-train-v31-lit-ice-comparison.png)](https://wow2658.github.io/winter-train-frost/play/?lang=vi&v=v31)

Ánh sáng vẫn dịu, các đốm sáng được thay bằng gờ băng mảnh liền nét.

**[Thử v31](https://wow2658.github.io/winter-train-frost/play/?lang=vi&v=v31)**

[Đọc ghi chép phát triển bằng tiếng Hàn](README.md#v31)

#### v32

[![Xem trước v32](previews/readme/winter-train-v32-growing-and-setting.webp)](https://wow2658.github.io/winter-train-frost/play/?lang=vi&v=v32)

Rìa lan phát sáng xanh. Vân v22 kết lại một lúc sau khi rìa đi qua.

**[Thử v32](https://wow2658.github.io/winter-train-frost/play/?lang=vi&v=v32)**

[Đọc ghi chép phát triển bằng tiếng Hàn](README.md#v32)

#### v33

[![Xem trước v33](previews/readme/winter-train-v33-branch-frost.webp)](https://wow2658.github.io/winter-train-frost/play/?lang=vi&v=v33)

Tinh thể kết dọc theo nhánh, để lại kim mảnh và vết khía ở rìa.

**[Thử v33](https://wow2658.github.io/winter-train-frost/play/?lang=vi&v=v33)**

[Đọc ghi chép phát triển bằng tiếng Hàn](README.md#v33)

### v34–v40 · Bông tuyết và bố cục thích ứng

#### v34

[![Xem trước v34](previews/winter-train-v34-first-snowflake-comparison.png)](https://wow2658.github.io/winter-train-frost/play/?lang=vi&v=v34)

Tinh thể dễ thấy hơn khi kết lại và bông tuyết đầu tiên có thêm nhánh.

**[Thử v34](https://wow2658.github.io/winter-train-frost/play/?lang=vi&v=v34)**

[Đọc ghi chép phát triển bằng tiếng Hàn](README.md#v34)

#### v35

[![Xem trước v35](previews/readme/winter-train-v35-snowflake-hold.webp)](https://wow2658.github.io/winter-train-frost/play/?lang=vi&v=v35)

Bông tuyết đầu tiên sáng lâu hơn rồi nhạt dần.

**[Thử v35](https://wow2658.github.io/winter-train-frost/play/?lang=vi&v=v35)**

[Đọc ghi chép phát triển bằng tiếng Hàn](README.md#v35)

#### v36

[![Xem trước v36](previews/readme/winter-train-v36-snowflake-imprint.webp)](https://wow2658.github.io/winter-train-frost/play/?lang=vi&v=v36)

Bông tuyết đầu tiên mọc qua từng mắt nhánh và để lại dấu mờ khi ánh sáng tắt.

**[Thử v36](https://wow2658.github.io/winter-train-frost/play/?lang=vi&v=v36)**

[Đọc ghi chép phát triển bằng tiếng Hàn](README.md#v36)

#### v37

[![Xem trước v37](previews/readme/winter-train-v37-original-ice-growth.webp)](https://wow2658.github.io/winter-train-frost/play/?lang=vi&v=v37)

Dùng vân gốc ở kích thước đầy đủ để thấy rõ các mảng băng và mép của chúng.

**[Thử v37](https://wow2658.github.io/winter-train-frost/play/?lang=vi&v=v37)**

[Đọc ghi chép phát triển bằng tiếng Hàn](README.md#v37)

#### v38

[![Xem trước v38](previews/winter-train-v38-mist-vs-clear.png)](https://wow2658.github.io/winter-train-frost/play/?lang=vi&v=v38)

Có thể đổi giữa băng mờ và băng trong trên cùng cửa sổ đã đóng băng.

**[Thử v38](https://wow2658.github.io/winter-train-frost/play/?lang=vi&v=v38)**

[Đọc ghi chép phát triển bằng tiếng Hàn](README.md#v38)

#### v39

[![Xem trước v39](previews/winter-train-v39-responsive.png)](https://wow2658.github.io/winter-train-frost/play/?lang=vi&v=v39)

Điều khiển thích ứng với điện thoại, máy gập, máy tính bảng và máy tính. Xoay màn hình vẫn giữ băng.

**[Thử v39](https://wow2658.github.io/winter-train-frost/play/?lang=vi&v=v39)**

[Đọc ghi chép phát triển bằng tiếng Hàn](README.md#v39)

#### v40

[![Xem trước v40](previews/readme/winter-train-v40-late-edge-growth.webp)](https://wow2658.github.io/winter-train-frost/play/?lang=vi&v=v40)

Khi băng lan chậm lại, những nhánh sương ngắn mọc ở rìa.

**[Thử v40](https://wow2658.github.io/winter-train-frost/play/?lang=vi&v=v40)**

[Đọc ghi chép phát triển bằng tiếng Hàn](README.md#v40)

### v41–v46 · Tiếng băng rạn

#### v41

[![Xem trước v41](previews/readme/v41-growth.webp)](https://wow2658.github.io/winter-train-frost/play/?lang=vi&v=v41)

Rìa có thêm nhánh nhỏ. Thêm âm thanh khi chạm, mọc nhánh, đóng băng và tan băng.

**[Thử v41](https://wow2658.github.io/winter-train-frost/play/?lang=vi&v=v41)**\
[Rìa băng phát triển kèm âm thanh](previews/winter-train-v41-edge-with-sound.mp4)

[Đọc ghi chép phát triển bằng tiếng Hàn](README.md#v41)

#### v42

[![Xem trước v42](previews/readme/v42-growth.webp)](https://wow2658.github.io/winter-train-frost/play/?lang=vi&v=v42)

Khi rìa phát triển, dùng tiếng băng rạn từ bản âm thanh số 09.

**[Thử v42](https://wow2658.github.io/winter-train-frost/play/?lang=vi&v=v42)**\
[Đoạn âm thanh gốc](previews/winter-train-v42-ice-track09-preview.wav)

[Đọc ghi chép phát triển bằng tiếng Hàn](README.md#v42)

#### v43

[![Xem trước v43](previews/readme/v43-growth.webp)](https://wow2658.github.io/winter-train-frost/play/?lang=vi&v=v43)

Bông tuyết đầu tiên và rìa mọc muộn mỗi bên dùng sáu đoạn khác nhau từ cùng một bản ghi.

**[Thử v43](https://wow2658.github.io/winter-train-frost/play/?lang=vi&v=v43)**\
[Tiếng rạn lúc đầu và ở rìa](previews/winter-train-v43-ice-variations.wav)

[Đọc ghi chép phát triển bằng tiếng Hàn](README.md#v43)

#### v44

[![Xem trước v44](previews/readme/v44-growth.webp)](https://wow2658.github.io/winter-train-frost/play/?lang=vi&v=v44)

Âm các lần chạm liên tiếp bớt chồng lên nhau. Khoảng lặng khi băng lan khiến tiếng chạm nghe như bước chân.

**[Thử v44](https://wow2658.github.io/winter-train-frost/play/?lang=vi&v=v44)**\
[Chạm một lần và chạm liên tiếp](previews/winter-train-v44-ice-rapid-clicks.wav)

[Đọc ghi chép phát triển bằng tiếng Hàn](README.md#v44)

#### v45

[![Xem trước v45](previews/readme/v45-growth.webp)](https://wow2658.github.io/winter-train-frost/play/?lang=vi&v=v45)

**Phiên bản được chọn.** Tiếng rạn kéo dài khi sương giá lan, rồi chuyển thành âm nhẹ hơn ở rìa.

**[Thử v45](https://wow2658.github.io/winter-train-frost/play/?lang=vi&v=v45)**\
[Toàn bộ âm thanh sau một lần chạm](previews/winter-train-v45-freezing-growth.wav)

[Đọc ghi chép phát triển bằng tiếng Hàn](README.md#v45)

#### v46

[![Xem trước v46](previews/readme/v46-growth.webp)](https://wow2658.github.io/winter-train-frost/play/?lang=vi&v=v46)

Thử tiếng rạn không đều, thưa dần khi băng lan chậm. Sau khi so sánh, giữ v45.

**[Thử v46](https://wow2658.github.io/winter-train-frost/play/?lang=vi&v=v46)**\
[So sánh âm thanh · v46 bắt đầu ở giây 8,6](previews/winter-train-v45-v46-audio-comparison.wav)

[Đọc ghi chép phát triển bằng tiếng Hàn](README.md#v46)

## Giấy phép

Mã dự án được phát hành theo [Giấy phép MIT](LICENSE). [Ghi công và phạm vi sử dụng](NOTICE.md) nêu nguồn và điều kiện sử dụng hình ảnh, âm thanh trong các tệp HTML.

## Ghi công

- Tiếng băng rạn dùng các đoạn đã chỉnh sửa từ bản âm thanh số 09 của ALL SOUND EFFECT. [Video của tác giả](https://www.youtube.com/watch?v=OcaoD_MsE1Q&t=81s) · [Thư mục tải xuống gốc](https://drive.google.com/drive/folders/1OP3KdueMz8FIaTTN5EKkRZbm5mrVpxXQ)
- Hình nền nhà ga và vân băng được tạo trong quá trình phát triển. [Hình nền và vân băng](assets/)
