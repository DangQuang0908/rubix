# Rubix – bản Vercel + Firebase (có VIP & Admin)

## Thiết lập 1 lần trong Firebase (console.firebase.google.com, project rubix-27d81)
1. **Firestore Database** → Create database (asia-southeast1, Production mode) nếu chưa có.
2. **Authentication** → Get started → Sign-in method → bật **Google**.
3. **Authentication → Settings → Authorized domains** → Add domain → thêm tên miền Vercel của bạn (ví dụ `rubix.vercel.app`).
4. Mở `firestore.rules`, đổi `EMAIL_ADMIN@gmail.com` thành Gmail của bạn → dán vào **Firestore → Rules** → Publish.
5. Mở `js/firebase-config.js`, đổi `EMAIL_ADMIN@gmail.com` thành cùng Gmail đó, và `users` thành tên đăng nhập Rubix của bạn.

## Cập nhật Vercel
Đưa toàn bộ thư mục (cả `assets/qr.jpg`) lên GitHub, Vercel tự cập nhật.

## Cách duyệt VIP
1. Học sinh chọn gói trong Cửa hàng → quét QR → chuyển tiền với nội dung `RUBIX <tên đăng nhập> <W/M/Y>` → bấm "Tôi đã chuyển khoản".
2. Bạn vào Hồ sơ → Trang quản trị (hoặc thêm `#admin` vào cuối link) → đăng nhập Google.
3. Mở app ngân hàng, thấy đúng tiền và nội dung thì bấm **Duyệt** → VIP bật ngay.

Giá: Tuần 2.000đ · Tháng 5.000đ · Năm 39.000đ (sửa trong `js/app.js`, mục PLANS).
