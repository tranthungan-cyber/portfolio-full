# Kế hoạch Tích hợp Portfolio Cá nhân

Dự án hiện tại là một Landing Page độc lập. Để đáp ứng yêu cầu biến nó thành một phần trong Portfolio của bạn (Trần Thu Ngân), chúng ta cần tái cấu trúc lại hệ thống Next.js để có thể chạy song song 2 giao diện hoàn toàn khác nhau (Hiện đại cho Portfolio và Vintage cho bài báo).

## Open Questions

> [!IMPORTANT]
> 1. **Đường dẫn (URL):** Tôi dự định đặt trang báo Vintage tại đường dẫn `/lam-giau`. Như vậy khi người khác truy cập trang chủ (`/`), họ sẽ thấy Portfolio của bạn. Khi click vào Card dự án, họ sẽ được chuyển đến `/lam-giau`. Bạn có đồng ý với đường dẫn này không?
> 2. **Giao diện Portfolio:** Tôi đã thu thập được thông tin từ link bạn gửi (Bao gồm các mục: Giới thiệu, Kinh nghiệm, Liên hệ...). Tôi sẽ tái tạo lại giao diện hiện đại, tối giản cho trang chủ dựa trên những thông tin đó. Nền màu trắng, chữ đen thanh lịch. Bạn có muốn đổi màu chủ đạo nào cho trang cá nhân của mình không?

## Proposed Changes

### 1. Tái cấu trúc Routing (Next.js Route Groups)
Do 2 trang có giao diện và CSS hoàn toàn trái ngược nhau, tôi sẽ sử dụng tính năng Route Groups của Next.js:
- Di chuyển toàn bộ cấu hình Vintage (layout, globals.css, page.tsx) vào thư mục `src/app/(vintage)/lam-giau`.
- Tạo một môi trường giao diện mới hoàn toàn cho Portfolio tại `src/app/(portfolio)`.

#### [NEW] `src/app/(portfolio)/layout.tsx` & `globals.css`
- Khởi tạo CSS và font chữ hiện đại (Inter) cho trang cá nhân.

#### [NEW] `src/app/(portfolio)/page.tsx`
- Xây dựng lại trang chủ Portfolio gồm các phần:
  - Header: Thu Ngan. & Navigation.
  - Hero: "Xin chào, tôi là Trần Thu Ngân - Phân tích dữ liệu & Chính sách".
  - About: Thông tin sinh viên UEB, thực tập sinh SSI...
  - Projects: Hiển thị 3 dự án cũ + **Card dự án mới "Series Làm giàu kiểu cụ Hồ"**.
  - Contact: Email, SĐT, Footer.

### 2. Cập nhật nội dung trang Vintage
#### [MODIFY] `src/components/EpisodesSection.tsx` & `src/components/IntroSection.tsx`
- Sửa "Tuyển tập 8 bài xã luận cốt lõi" thành: "Gồm 5 tập chính (cùng các tập giao lưu và ngoại truyện)".
- Sửa tiêu đề tập 8 thành "Việt Nam chẳng có gì, chỉ có hành trang duy nhất là lịch sử".

### 3. Điều hướng (Navigation)
#### [MODIFY] `src/components/HeroSection.tsx`
- Thêm một nút nổi (Floating Button) hoặc Text Link ở góc trên bên trái: "← Quay lại Portfolio" để người dùng dễ dàng trở về trang chủ.

## Verification Plan
- Kiểm tra tính độc lập của CSS: Đảm bảo giao diện giấy cũ không lây nhiễm sang trang Portfolio và ngược lại.
- Kiểm tra luồng Click: Trang Chủ -> Card Dự Án -> Trang Báo Cũ -> Nút Quay Lại -> Trang Chủ.
