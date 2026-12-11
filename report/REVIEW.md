# Rà soát bài nộp · BYD / K5 StudyMate

## Sản phẩm

| Tiêu chí | Bằng chứng trong bài | Trạng thái |
| --- | --- | --- |
| CP1.1-1.3 | Bài 1: 8 người/nhóm, đủ bên quyết định, người dùng, nguồn và kỹ thuật; ma trận bốn ô; thái độ, được/mất | Đã soạn; nhận định bên ngoài là giả định |
| CP1.4-1.5 | Hai Champion nội bộ, hai bên thận trọng; hành động có người và mốc | Đã soạn; chưa phỏng vấn xác nhận |
| CP2.1-2.3 | Người nghe, mối lo, đề xuất trước, kế hoạch đo, quyết định, phản biện và trả lời | Đã soạn; các ngưỡng là mục tiêu |
| CP2.4-2.5 | RACI 6 dòng; có dừng hệ thống và dùng chính thức; mỗi dòng một A, có R, AI không là A | Đã rà; người duyệt bên ngoài chưa xác nhận |
| CP3.1-3.3 | Tập trung, stream-aligned, sơ đồ, hiện tại và sáu tháng, phạm vi sở hữu | Đã soạn; vai trò được phân công chưa chứng minh năng lực |
| CP3.4 | Ba vị trí theo thứ tự, phương án bổ sung và lý do | Kế hoạch đề xuất, chưa có ngân sách/cam kết |
| CP4.1-4.2 | Hai người cùng 4-5-5-4; TB 4/5/5/4; khoảng 4-4/5-5/5-5/4-4; chênh lệch 0 | Điểm do nhóm trưởng xác nhận; chưa có biên bản thảo luận |
| CP4.3-4.4 | Ba ưu tiên D1-D30; người, mục tiêu kiểm tra; năng lực Technical và hỗ trợ TA | Đã soạn; kết quả tương lai chưa thực hiện |
| Phần cá nhân | Danh sách ≥6 stakeholder/người, hai pitch ba câu, bảng điểm, phân công TEAM.md | AI soạn nháp; không chứng minh tham gia thực tế |

Không tự nhận mức điểm hoặc điểm tham gia: TA chấm theo bằng chứng thực tế. Những phần cần xác nhận phải được nhóm tự kiểm tra trước khi nộp.

## Việc trước khi nộp

- [x] Có đủ bốn báo cáo và thông tin hai thành viên, đúng phân công nhóm trưởng.
- [x] Khai báo AI; phân biệt dữ kiện, giả định, mục tiêu và kết quả chưa đo.
- [x] Có phiếu điểm từ dữ liệu nhóm trưởng xác nhận.
- [ ] Hai thành viên đọc lại nội dung, ghi phản hồi học tập và đóng góp thực tế nếu có.
- [ ] Xác nhận tài khoản GitHub nhóm trưởng và repo fork dùng để nộp; không suy đoán `Hie24` là tài khoản của Hiếu.
- [ ] Nhóm trưởng commit/push toàn bộ file vào repo nộp và kiểm tra TA truy cập được.
- [ ] Mỗi thành viên tự nộp cùng link repo trong Lab Submission Day 25 trên LMS.

Hạn theo đề là 23:59 ngày làm lab, giờ Việt Nam; chưa có xác nhận ngày tổ chức lab hoặc gia hạn cụ thể. Không lấy ngày soạn hồ sơ làm ngày học mặc định.

## Phạm vi hoàn thành

Hồ sơ quản lý đã được soạn tại máy. Chưa xây ứng dụng, chạy pilot, phỏng vấn, gửi tin cho stakeholder hay nộp bài trên dịch vụ bên ngoài. Các việc này không được trình bày như đã xảy ra.

## Kiểm tra kỹ thuật hồ sơ

- Bốn PDF khổ A4 ngang, mỗi bài một trang; pitch chính bài 2 nằm trong nửa trang.
- Đã kiểm tra bản hiển thị để rà tiếng Việt, bảng và sơ đồ; không có nội dung tràn trang.
- Đối chiếu sáu dòng RACI với phân công; mỗi dòng một A và có R, hai quyết định bắt buộc đều có mặt.
- Điểm trung bình, khoảng thấp-cao và chênh lệch được tính từ đúng hai dòng điểm.
- Các file Markdown có thể sửa trực tiếp; `node tools/export-reports.cjs --html-only` tạo HTML kiểm tra trong `tmp/pdfs/`, không truy cập mạng. Chạy không có cờ này để xuất bằng Chrome cài trên máy; đường dẫn Chrome tùy chỉnh qua biến `STUDYMATE_CHROME`.
- Chưa chấm điểm thay TA và chưa kiểm chứng kết quả triển khai sản phẩm.
