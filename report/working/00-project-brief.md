# Hồ sơ dự án · K5 StudyMate

**Nhóm BYD:** Nguyễn Đức Hiếu (trưởng nhóm), Vũ Đức Minh. Đây là đề xuất phục vụ lab quản lý stakeholder và đội ngũ. Không có yêu cầu xây ứng dụng chạy thật trong sản phẩm nộp Day 25; bản MVP trong tài liệu là kế hoạch tương lai.

## Vấn đề và quyết định

**Giả thuyết vấn đề:** yêu cầu làm và nộp lab nằm ở nhiều file, học viên phải tra cứu lặp lại, TA phải trả lời câu hỏi giống nhau. Chưa có số liệu hay phỏng vấn chứng minh tần suất hoặc mức độ ảnh hưởng. Minh cần phỏng vấn 3 học viên và 1 TA để xác minh trước khi mở rộng.

**Quyết định đang cần:** có nên cho thử chatbot tra cứu Day 25 với nguồn được cho phép, phạm vi 3-5 người tự nguyện, 7 ngày, trước khi xin dùng chính thức?

## Yêu cầu sản phẩm · Minh phụ trách

| Mã | Yêu cầu | Tiêu chí chấp nhận đề xuất |
| --- | --- | --- |
| FR1 | Hỏi bằng tiếng Việt về yêu cầu Day 25 | Tìm đúng bài, đầu ra và giới hạn; không tự suy ra ngày học từ ngày máy tính |
| FR2 | Trả lời có nguồn | Mỗi thông tin quy định dẫn file, mục và phiên bản tài liệu; người dùng mở được nguồn gốc |
| FR3 | Không đủ căn cứ hoặc nguồn mâu thuẫn | Nói rõ phần chưa xác định và hướng người dùng hỏi TA, không bịa đáp án |
| FR4 | Checklist bản nháp | Chỉ ra mục có/thiếu theo rubric; không khẳng định điểm chính thức, không làm bài hoặc nộp thay |
| FR5 | Báo câu trả lời sai | Ghi mã câu hỏi, nguồn, loại lỗi; tránh lưu tên, mã học viên hoặc bài cá nhân trong log pilot |
| NFR1 | Quyền sử dụng tài liệu | Chỉ nạp nguồn được chủ tài liệu cho phép; repo công khai không đồng nghĩa có mọi quyền tái sử dụng |
| NFR2 | Dữ liệu pilot | Không nạp danh sách lớp, điểm cá nhân, token, nội dung chat riêng hoặc dữ liệu chưa được phép |
| NFR3 | Điều kiện phát hành | ≥27/30 câu đúng cả nội dung và nguồn, 0 lỗi nghiêm trọng; TA kiểm chứng đáp án trước pilot |

**Ngoài phạm vi MVP:** nhiều khóa học, chấm điểm chính thức, làm bài hộ, cập nhật lịch/LMS, đăng nhập tài khoản học viên, tự động nộp bài. FR4 chỉ kiểm tra thiếu mục, không thay người học tạo câu trả lời.

## Luồng kỹ thuật dự kiến · Hiếu phụ trách

1. Lập danh mục tài liệu đã được cho phép, lưu phiên bản và vị trí mục.
2. Chia tài liệu theo tiêu đề; tìm đoạn liên quan câu hỏi bằng truy xuất tài liệu (RAG).
3. Tạo câu trả lời chỉ dựa trên đoạn tìm được, kèm liên kết nguồn. Kiểm tra có đủ nguồn cho quy định quan trọng.
4. Không đủ bằng chứng hoặc phát hiện mâu thuẫn: không kết luận; trả đường liên hệ TA do người có trách nhiệm xác nhận.
5. Giao diện web có câu hỏi, câu trả lời, nguồn và phản hồi lỗi; ghi log tối thiểu và quản lý xóa dữ liệu.

Chưa lựa chọn nhà cung cấp model, hạ tầng hoặc ngân sách; quyết định sau khi biết quyền dữ liệu và nguồn lực. Không giả định đã có endpoint hoặc tài khoản triển khai.

## Phép đo và điều kiện dừng

- Bộ 30 câu dự kiến: 20 câu tra cứu trực tiếp, 5 câu thiếu dữ liệu/ngoài phạm vi, 5 câu dễ nhầm hoặc có nguồn mâu thuẫn. Một câu đạt khi đáp án đúng hoặc từ chối đúng, nguồn đúng nếu có trả lời, và không thêm thông tin trái nguồn. Từ chối câu có đáp án rõ là không đạt.
- TA kiểm chứng đáp án chuẩn; Hiếu ghi câu hỏi, đáp án chuẩn, nguồn/phiên bản, câu trả lời thực tế, đạt/chưa đạt và lỗi. Chưa có kết quả đo trong hồ sơ này.
- Tỷ lệ đạt = số câu đạt / 30. Mục tiêu ≥90%; không có lỗi nghiêm trọng. Lỗi nghiêm trọng gồm sai hạn, sai kênh nộp, làm lộ dữ liệu hoặc hướng dẫn có nguy cơ mất bài nộp.
- Đo thời gian: cùng bộ 10 câu với 3-5 người tự nguyện; một nửa thứ tự câu dùng tài liệu trước, nửa còn lại chatbot trước. Báo trung vị thời gian, tỷ lệ đúng của cả hai cách và hạn chế do cỡ mẫu nhỏ. Mục tiêu giảm ≥20% thời gian, độ đúng không thấp hơn cách đọc tài liệu. Không đo được hoặc mẫu không đủ thì chưa kết luận hiệu quả.
- Phát hiện lỗi nghiêm trọng: Hiếu dừng ngay, giữ bằng chứng tối thiểu, thông báo bên ảnh hưởng; TA rà nội dung hoặc IT rà sự cố theo loại; Hiếu sửa, chạy lại test và duyệt kỹ thuật trước mở lại.
- Sau D30, Hiếu gửi hồ sơ; quản lý chương trình có thẩm quyền duyệt hoặc từ chối dùng chính thức. Xác nhận danh tính và thẩm quyền trước pilot, không mặc định đã được đồng ý.

## Giả định cần xác minh

| Giả định | Ai xác minh / cách làm | Khi nào | Nếu không đúng |
| --- | --- | --- | --- |
| Có nhu cầu hỏi lặp về yêu cầu lab | Minh phỏng vấn 3 học viên, 1 TA | D1-3 | Thu hẹp hoặc đổi bài toán |
| TA sẵn sàng kiểm chứng đáp án | Minh kết nối, Hiếu trình bộ test | Trước D7 | Chỉ demo, chưa pilot |
| Quản lý chương trình có quyền duyệt | Minh hỏi quy trình và người quyết định | Trước D7 | Chuyển hồ sơ đúng người, chưa mở pilot |
| Được phép nạp tài liệu | Minh xin phép chủ nguồn; Hiếu ghi phạm vi | Trước nạp nguồn | Không nạp nguồn chưa được phép |
| Có 3-5 người tự nguyện | Minh mời qua đầu mối được chấp thuận | Trước D15 | Lùi pilot, chưa tuyên bố hiệu quả |
| Một người kỹ thuật đủ cho MVP một ngày học | Hiếu kiểm tra backlog và thời gian | Mỗi tuần | Giảm chức năng hoặc xin hỗ trợ |

## Nguồn đề bài

Repo nguồn: https://github.com/Hie24/K5-L3-Track1-DAY25-BYD-Team-Stakeholder-Management/tree/4f9bd90

- [Quy tắc](../../RULES.md): dùng dự án nhóm, ghi giả định, khai báo AI, không bịa số liệu/đóng góp.
- [Rubric](../../RUBRIC.md): tiêu chí bốn bài và phần tham gia.
- [Cách nộp](../../SUBMISSION.md): giới hạn sản phẩm, fork nhóm và từng cá nhân nộp LMS.
- Điểm Team Health: nhóm trưởng cung cấp trong phiên ngày 11/12/2026; không phải kết quả khảo sát độc lập.
