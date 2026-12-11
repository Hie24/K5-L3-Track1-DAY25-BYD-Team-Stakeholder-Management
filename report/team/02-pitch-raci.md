# Bài 2 · Pitch và RACI | K5 StudyMate

[Bản PDF](02-pitch-raci.pdf) · Phụ trách: Nguyễn Đức Hiếu.

## Stakeholder và mối lo

**Người nghe:** người quản lý chương trình có thẩm quyền cho phép pilot và dùng chính thức (vai trò dự kiến, cần xác nhận). **Mối lo:** chatbot hướng dẫn sai cách nộp hoặc hạn nộp khiến học viên mất điểm, TA phải xử lý thêm và chương trình chịu trách nhiệm về thông tin.

## Pitch của nhóm · tối đa nửa trang

**Đề xuất:** xin phép thử nghiệm K5 StudyMate trong 7 ngày với 3-5 học viên tự nguyện, chỉ tra cứu tài liệu Day 25 đã được chủ tài liệu cho phép. Trả lời kèm đường dẫn và mục nguồn; thiếu căn cứ thì chuyển câu hỏi cho TA. Phạm vi này giúp kiểm chứng nhu cầu tra cứu và độ đúng trước khi mở rộng.

**Bằng chứng và cách đo:** hiện chưa có số liệu sử dụng. Hiếu sẽ lập 30 câu hỏi có đáp án đối chiếu từ README, RULES, RUBRIC, SUBMISSION của repo đề bài tại commit `4f9bd90`; xin TA kiểm chứng đáp án trước pilot. Đo tỷ lệ câu đúng và dẫn nguồn đúng, số lỗi nghiêm trọng, cùng thời gian tìm đáp án bằng tài liệu so với chatbot trên cùng bộ câu hỏi, đổi thứ tự thực hiện để giảm hiệu ứng nhớ. Chỉ đề nghị mở rộng nếu ít nhất 27/30 câu đạt, 0 lỗi nghiêm trọng và thời gian trung vị giảm ít nhất 20%; đây là mục tiêu đề xuất, chưa phải kết quả.

**Quyết định cần xin:** trước D8, người quản lý xác nhận người duyệt nội dung, nguồn được dùng và phạm vi pilot; chỉ mở pilot sau khi qua kiểm thử. D30 xem báo cáo để duyệt hoặc từ chối dùng chính thức. AI không chấm điểm, sửa deadline hay nộp bài thay học viên.

**Phản biện:** “Chỉ một câu trả lời sai deadline cũng có thể khiến học viên nộp muộn, vậy ai xử lý?”

**Trả lời:** thông tin hạn nộp và quy cách phải có trích đoạn nguồn đúng phiên bản; mâu thuẫn nguồn thì không khẳng định và chuyển TA. Một lỗi nghiêm trọng như sai hạn, sai nơi nộp hoặc lộ dữ liệu là điều kiện dừng ngay. Hiếu khóa luồng trả lời, thông báo người dùng bị ảnh hưởng, sửa và chạy lại toàn bộ test; chỉ mở lại sau khi TA góp ý nội dung và Hiếu duyệt kỹ thuật.

## RACI · 6 dòng

R: thực hiện; A: chịu trách nhiệm cuối; C: hỏi trước; I: báo sau. Hiếu kiêm R/A ở việc kỹ thuật vì nhóm chỉ có hai người; mỗi dòng vẫn có đúng một A là người. “Quản lý” là một người cụ thể có thẩm quyền, phải xác nhận trước pilot.

| Công việc / quyết định | R | A | C | I |
| --- | --- | --- | --- | --- |
| Chốt yêu cầu và stakeholder | Minh | Hiếu | TA, học viên pilot | Quản lý |
| Xin phép nguồn, lập bộ test và đáp án | Hiếu | Hiếu | Minh (yêu cầu), chủ tài liệu, TA | Quản lý |
| Xây hỏi đáp, giao diện và kiểm thử | Hiếu | Hiếu | TA, IT/bảo mật | Minh |
| Chạy pilot và tổng hợp phép đo | Hiếu | Hiếu | TA, học viên pilot | Minh, quản lý |
| Tạm dừng hệ thống khi có lỗi nghiêm trọng | Hiếu | Hiếu | TA hoặc IT tùy lỗi; xử lý khẩn không chờ tham vấn | Minh, quản lý, người dùng bị ảnh hưởng |
| Xin quyết định dùng chính thức | Hiếu | Quản lý chương trình | Minh (stakeholder), TA, chủ tài liệu, IT | Học viên pilot |

**Trạng thái:** phân công nội bộ theo chỉ đạo nhóm trưởng; các vai trò bên ngoài và quyền phê duyệt chưa được xác nhận. Không triển khai chính thức khi chưa có quyết định. [Pitch cá nhân ba câu](../working/02-pitch-ca-nhan.md).
