---
name: ai-interior-design
description: "Gợi ý thiết kế và bố trí nội thất từ ảnh chụp căn phòng thực tế, tối ưu luồng giao thông, phong cách phổ biến tại Việt Nam và phân tầng ngân sách."
metadata:
  code: "AI-37"
  title: "AI Interior Design"
  group: "Dễ lan truyền"
  priority: null
  score: null
  target_users: "Chủ nhà"
  menu_categories:
    - "Design"
    - "Lifestyle"
  version: "1.0.0"
---

# AI Interior Design

> **Language Rule / Quy tắc ngôn ngữ:** Respond in the user's language (English or Vietnamese) or bilingually when requested.

Kỹ năng phân tích ảnh chụp hiện trạng căn phòng để đề xuất phương án cải tạo, phối màu, chọn vật liệu và bố trí nội thất hợp lý theo diện tích nhà ở Việt Nam (chung cư, nhà phố), kèm bản vẽ mô tả/prompt render và dự toán theo 3 mức ngân sách.

## Khi nào kích hoạt (When to Use)

- Chủ nhà gửi ảnh phòng trống, phòng thô hoặc phòng cũ muốn xem phương án "lột xác" theo phong cách mới.
- Người dùng cần tư vấn phối màu tường-sàn-nội thất, sắp xếp lại đồ đạc cho thoáng hơn hoặc tối ưu căn hộ nhỏ (studio, 1-2PN).
- Người dùng cần ý tưởng render nội thất AI (ControlNet/Image-to-Image/Midjourney) mà vẫn giữ nguyên kết cấu cửa sổ, dầm trần, cột nhà hiện có.
- **Không dùng khi:** Người dùng cần bản vẽ kết cấu chịu lực, điện nước MEP thi công chi tiết (cần kiến trúc sư/kỹ sư chuyên môn ký duyệt).

## Thông tin đầu vào & Khai thác ngữ cảnh (Inputs & Smart Defaults)

| Tham số | Bắt buộc | Mặc định thông minh (Smart Default) | Ghi chú |
| :--- | :---: | :--- | :--- |
| Ảnh hiện trạng / Kích thước phòng | Có | Ước lượng theo tỷ lệ gạch lát (60x60cm) hoặc cửa đi (0.9x2.2m) | Xác định vị trí cửa sổ, cửa chính, dầm cột cố định |
| Loại phòng | Không | **Phòng khách liền bếp** hoặc **Phòng ngủ master** | Phòng khách, phòng ngủ, bếp, phòng làm việc, ban công |
| Phong cách (Style) | Không | **Japandi** (ấm áp, dễ thi công tại VN) | Lựa chọn phổ biến tại VN: Indochine, Japandi, Minimalist, Modern Luxury |
| Mức ngân sách | Không | **Trung cấp** (cân bằng thẩm mỹ & độ bền) | 3 tầng: Tiết kiệm / Trung cấp / Cao cấp |
| Nhu cầu đặc biệt | Không | Tối ưu lưu trữ, dễ lau chùi | Nhà có trẻ nhỏ, thú cưng, người lớn tuổi, hướng nắng Tây |

**Nguyên tắc hỏi ngắn:** Nếu chủ nhà chỉ gửi ảnh phòng và nói *"gợi ý thiết kế giúp mình"*, tự động ước lượng diện tích từ vật chuẩn trong ảnh và xuất ngay phương án **Japandi + Trung cấp**, kèm 1 gợi ý phong cách thay thế.

## Quy trình thực hiện chuẩn (Step-by-Step Workflow)

### Bước 1: Đọc hiện trạng & Luồng giao thông (Room Dimension & Traffic Flow)
- Xác định các **yếu tố bất biến**: cửa sổ/ban công (nguồn sáng tự nhiên), cửa ra vào, hộp kỹ thuật, dầm trần, vị trí ổ cắm/điều hòa.
- Ước lượng kích thước phòng dựa trên vật chuẩn trong ảnh (viên gạch 60x60cm, chiều cao trần ~2.7-3.0m, cánh cửa ~0.9m).
- Vạch **luồng di chuyển chính (traffic flow)**:
  - Lối đi chính tối thiểu **75-90 cm**.
  - Khoảng cách từ mép sofa đến bàn trà **40-45 cm**; từ sofa đến TV **2.0-3.0 m**.
  - Khoảng mở cánh cửa phòng/tủ áo không bị vướng bàn ghế, không đặt tủ cao chắn luồng sáng tự nhiên từ cửa sổ.

### Bước 2: Định vị phong cách phù hợp khí hậu & nhà ở Việt Nam
- **Indochine (Đông Dương):** Gạch bông, gỗ tối màu, mây tre đan, phào chỉ nhẹ, quạt trần cánh gỗ, tông vàng kem - xanh rêu.
- **Japandi:** Gỗ sồi sáng/tần bì, vải linen, đường nét bo tròn, màu be-trắng ấm, cây xanh ít chăm sóc, tối đa lưu trữ âm tường.
- **Minimalist (Tối giản):** Khối phẳng không tay nắm, bảng màu đơn sắc (trắng-xám-gỗ nhạt), ánh sáng gián tiếp khe trần.
- **Modern Luxury:** Đá marble vân mây, nẹp kim loại vàng champagne/đen mờ, kính trà, đèn thả tạo điểm nhấn.

### Bước 3: Lập Moodboard Màu sắc & Vật liệu
- Áp dụng quy tắc **60-30-10**:
  - **60% màu chủ đạo:** Tường, trần, sàn (trắng kem, be, xám nhạt, gỗ sồi sáng).
  - **30% màu thứ cấp:** Sofa, tủ quần áo, rèm cửa, thảm.
  - **10% màu nhấn:** Gối tựa, tranh treo tường, đèn trang trí, cây xanh.
- Chỉ định vật liệu thực tế sẵn có tại thị trường Việt Nam: gỗ công nghiệp MDF lõi xanh chống ẩm (An Cường/tương đương), sàn gỗ/SPC hèm khóa chống nước, sơn nước lau chùi được, vải bố/nhung nỉ chống bám bẩn.

### Bước 4: Bố trí nội thất & Phân tầng ngân sách
- Đưa ra vị trí cụ thể từng món đồ lớn (sofa, kệ TV, giường, tủ áo) kèm kích thước gợi ý để vừa vặn không gian.
- Phân tách lựa chọn vật liệu/đồ rời theo **3 mức ngân sách**:
  - *Tiết kiệm:* Ưu tiên đồ rời lắp ráp, sơn lại tường, giữ sàn cũ hoặc dùng sàn nhựa hèm khóa.
  - *Trung cấp:* Đóng tủ MDF lõi xanh kịch trần, đèn LED âm trần/hắt khe, rèm 2 lớp.
  - *Cao cấp:* Đá tự nhiên, gỗ tự nhiên/veneer, cánh kính khung nhôm, hệ đèn ray nam châm và smart home.
- Tạo **AI Render Prompt** (kèm hướng dẫn giữ nguyên góc chụp/cấu trúc tường khi dùng Image-to-Image).

### Xử lý lỗi thường gặp (Troubleshooting)
| Lỗi thường gặp | Nguyên nhân | Cách khắc phục nhanh |
| :--- | :--- | :--- |
| **AI tự ý xóa cửa sổ/ban công** | Thiếu ràng buộc kết cấu gốc | Dùng ControlNet Depth/Canny và ghi rõ `preserving existing windows` |
| **Phòng bị bí, thiếu lối đi** | Đặt sofa/bàn quá khổ so với diện tích | Giữ lối đi chính tối thiểu `75-90 cm`, ưu tiên đồ chân cao thanh thoát |
| **Màu sắc bị tối, nặng nề** | Lạm dụng gỗ tối hoặc đèn vàng quá đậm | Áp dụng quy tắc `60-30-10` với 60% nền tường/trần sáng |
| **Vật liệu không phù hợp khí hậu VN** | Chọn thảm dày toàn sàn hoặc gỗ kém ẩm | Ưu tiên sàn SPC/gỗ công nghiệp AC4, MDF lõi xanh chống ẩm |

## Cấu trúc đầu ra (Output Deliverable Blueprint)

1. **Chẩn đoán hiện trạng & Luồng di chuyển:** Điểm mạnh/yếu của căn phòng và nguyên tắc sắp xếp lối đi.
2. **Bảng Moodboard (Màu sắc 60-30-10 & Vật liệu):** Danh sách mã màu gợi ý và vật liệu thi công phù hợp.
3. **Phương án bố trí nội thất chi tiết:** Vị trí từng món đồ + kích thước khuyến nghị.
4. **Phân tầng ngân sách (Tiết kiệm / Trung cấp / Cao cấp):** Bảng so sánh giải pháp vật liệu để chủ nhà dễ quyết định.
5. **Prompt Render AI (Image-to-Image):** Prompt tiếng Anh chuẩn kiến trúc nội thất để tạo ảnh phối cảnh tham khảo.

## Tiêu chuẩn chất lượng & Kiểm chứng (Validation Checklist)

- [ ] **Tôn trọng kết cấu gốc:** Không tự ý đập bỏ cửa sổ, di dời hộp kỹ thuật hay bịa thêm diện tích không có trong ảnh.
- [ ] **Đảm bảo công năng & lối đi:** Lối đi chính đạt tối thiểu 75 cm; khoảng cách từ sofa đến TV hợp lý (2.0-3.0m).
- [ ] **Vật liệu thực tế tại Việt Nam:** Đề xuất vật liệu dễ tìm, chống ẩm tốt cho khí hậu nóng ẩm.
- [ ] **Đủ 3 tầng ngân sách & Prompt:** Có bảng phân tầng rõ ràng và prompt render đúng mẫu tại [references/templates.md](./references/templates.md).

### Tham số công cụ Render (Image-to-Image Specs)
- **ControlNet (Stable Diffusion / Flux):** Bật `Depth` hoặc `Canny` (`weight 0.6-0.8`) để khóa vị trí tường, trần và khung cửa sổ.
- **Tỷ lệ khung hình:** Dùng `16:9` cho góc toàn cảnh phòng khách/ngủ lớn, `4:3` cho phòng nhỏ hoặc góc chụp dọc hành lang.
- **Lưu ý thực tế:** Ảnh AI chỉ mang tính chất định hướng thẩm mỹ (concept); cần đo đạc kích thước thực tế bằng thước laser trước khi đặt đóng đồ gỗ.
- **Ánh sáng & Nhiệt độ màu:** Tại VN, ưu tiên đèn phòng khách/ngủ nhiệt độ màu `3000K-4000K` (vàng ấm-trung tính) để tạo cảm giác thư giãn, tránh đèn trắng lạnh `6500K` gây chói mắt.
- **Dự phòng ổ cắm:** Nhắc chủ nhà đánh dấu vị trí ổ cắm cho sofa (sạc điện thoại), robot hút bụi và đèn bàn trước khi chốt vị trí đồ nội thất.
- **Thông gió & Chống ẩm:** Với nhà phố hoặc căn hộ tầng thấp, tránh kê tủ gỗ sát tường nhà vệ sinh nếu chưa xử lý chống thấm mặt sau.
- **Rèm cửa & Chống nắng:** Cửa hướng Tây nên dùng rèm 2 lớp (voan + vải cản sáng 85-100%) để giảm nhiệt và bảo vệ bề mặt gỗ.
- **Tỷ lệ thảm trải sàn:** Thảm phòng khách nên đủ rộng để đặt ít nhất 2 chân trước của sofa lên thảm, tránh thảm quá nhỏ gây cảm giác rời rạc.
