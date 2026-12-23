# Rubix – học rubik mỗi ngày (bản Vercel + Firebase)

## 1. Tạo Firebase
1. Vào console.firebase.google.com → Add project (ví dụ tên `rubix`).
2. Build → Firestore Database → Create database → chọn vị trí gần (asia-southeast1) → Start in production mode.
3. Tab **Rules**: xóa hết, dán nội dung file `firestore.rules`, bấm Publish.
4. Project settings (bánh răng) → Your apps → biểu tượng `</>` (Web) → đặt tên → Register app.
5. Copy đoạn `firebaseConfig` và dán các giá trị vào file `js/firebase-config.js`.

## 2. Đăng lên Vercel
Đưa cả thư mục lên GitHub (thay file cũ), Vercel sẽ tự cập nhật. Framework Preset: Other, không cần build.

## Lưu ý
- Tài khoản tạo trên bản cũ (lưu trong trình duyệt) không tự chuyển sang Firebase: hãy đăng ký lại.
- Mã PIN chỉ là khóa đơn giản, đừng dùng mật khẩu thật.
