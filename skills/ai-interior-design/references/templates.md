# AI Interior Design - Templates & Worked Example

Tài liệu cung cấp mẫu bố cục tư vấn cải tạo nội thất, prompt render giữ nguyên kết cấu phòng và ví dụ thực tế cho căn hộ tại Việt Nam.

---

## Template 1: Image-to-Image Render Prompt (Giữ nguyên kết cấu tường/cửa)

```text
[Positive Prompt]
Interior design photograph of the exact same room layout, preserving existing window placement, ceiling height, and wall structure, redesigned in [PHONG CÁCH: e.g., Japandi / Indochine / Modern Luxury] style. [VẬT LIỆU SÀN & TƯỜNG: e.g., Warm oak herringbone wood flooring, matte off-white painted walls with subtle wood slat accent]. Furnished with [NỘI THẤT CHÍNH: e.g., a low-profile beige linen L-shaped sofa, round travertine coffee table, floating walnut TV console]. [ÁNH SÁNG: e.g., Soft natural daylight streaming through sheer linen curtains, warm 3000K recessed LED cove lighting]. Clean traffic flow, photorealistic architectural digest photography, 8k --ar 16:9

[Negative Prompt]
changed window position, blocked doorway, impossible furniture scale, floating objects, distorted perspective, cluttered mess, neon colors, low-res CGI, watermark
```

---

## Template 2: Bảng phân tầng ngân sách thi công (Budget Tiering Blueprint)

| Hạng mục | Tiết kiệm (Low) | Trung cấp (Mid - Khuyên dùng) | Cao cấp (High) |
| :--- | :--- | :--- | :--- |
| **Sàn & Tường** | Sơn nước mới, giữ gạch cũ hoặc dán sàn nhựa hèm khóa | Sơn lau chùi + Sàn gỗ công nghiệp/SPC chống ẩm 8-12mm | Sơn hiệu ứng / Giấy dán tường Nhật + Gỗ kỹ thuật (Engineered wood) |
| **Hệ tủ & Gỗ** | Đồ rời lắp ráp (IKEA/nội địa) | Tủ MDF lõi xanh chống ẩm (An Cường) phủ Melamine kịch trần | Gỗ tự nhiên (Óc chó/Sồi) hoặc Veneer kết hợp cánh kính khung nhôm |
| **Đèn & Rèm** | Đèn tuýp/downlight sẵn có, rèm vải 1 lớp | Đèn LED 3000K-4000K âm trần + đèn thả bàn ăn, rèm 2 lớp | Hệ đèn ray nam châm + Smart lighting, rèm tự động |

---

## Template 3: Indochine / Modern Luxury Prompt (Nhà phố & Chung cư cao cấp)

```text
[Positive Prompt]
Interior architectural photo of the exact same living space preserving walls and windows, styled in contemporary Vietnamese Indochine fusion. Dark walnut wood trim, subtle patterned encaustic cement tile accent, cream plaster walls, woven rattan armchair paired with a sleek emerald-velvet sofa, brass pendant light, tropical indoor palm, warm natural daylight, photorealistic --ar 16:9

[Negative Prompt]
altered structural walls, cluttered antiques, overly dark shadows, distorted rattan texture, CGI look, watermark
```

---

## Ví dụ hoàn chỉnh (Worked Vietnamese Example)

**Yêu cầu người dùng:** *"Phòng khách chung cư 2PN tại TP.HCM, rộng khoảng 18m² (3.6m x 5m), có ban công kính ở cuối phòng. Nhà có con nhỏ, muốn làm phong cách Japandi ấm áp, dễ dọn dẹp, ngân sách trung cấp."*

### 1. Chẩn đoán hiện trạng & Luồng di chuyển
- **Cấu trúc cố định:** Cửa ban công cuối phòng (nguồn sáng chính), lối đi dọc từ cửa chính/bếp ra ban công.
- **Tối ưu giao thông:** Đặt sofa áp sát tường bên trái, kệ TV treo tường đối diện. Chừa lối đi thông thoáng rộng **90-100 cm** ở giữa nối thẳng ra ban công; chọn bàn trà tròn bo góc (an toàn cho trẻ nhỏ).

### 2. Moodboard 60-30-10 & Vật liệu
- **60% Chủ đạo:** Tường trắng kem ấm (`Warm Off-White`), sàn gỗ công nghiệp tông sồi sáng chống trầy AC4.
- **30% Thứ cấp:** Sofa vải bố chống thấm nhẹ màu xám be, tủ giày/kệ trang trí MDF lõi xanh phủ Melamine vân gỗ sồi kịch trần (giảm bám bụi).
- **10% Điểm nhấn:** Gối tựa xanh olive, đèn thả mây/vải linen, chậu cây bàng Singapore ở góc ban công.

### 3. Prompt Render tham khảo

```text
Interior photograph of the exact same 18sqm Vietnamese apartment living room layout, keeping the rear glass balcony door intact, redesigned in warm Japandi style. Light oak wood flooring, matte warm cream walls. Left wall features a kid-friendly beige textured fabric 3-seater sofa with rounded armrests and a round solid oak coffee table. Opposite wall has a minimalist floating oak TV console with hidden cable storage. Clear 95cm walkway to the balcony. Soft diffused daylight through sheer white curtains, warm 3000K indirect LED strip, indoor fiddle-leaf fig plant near window, photorealistic architectural photography --ar 16:9
```

### 4. Lưu ý khi chạy Render AI
- Sử dụng chế độ **ControlNet Depth / Canny** (hoặc `Image Reference` trọng số trung bình) để AI không tự ý xóa cửa ban công hay thu hẹp chiều ngang phòng.
