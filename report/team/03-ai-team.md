# Bài 3 · Thiết kế AI team | K5 StudyMate

[Bản PDF một trang](03-ai-team.pdf) · Phụ trách: Nguyễn Đức Hiếu.

**Giai đoạn:** ý tưởng, chuẩn bị MVP Day 25; chưa có hệ thống chạy thật. **Kiến trúc tập trung:** hai người dùng một backlog, một bộ nguồn và một chuẩn đánh giá; Minh xác định yêu cầu, Hiếu triển khai phần còn lại. Cách này giảm bàn giao và thống nhất kiểm soát chất lượng. Hạn chế là Hiếu thành điểm nghẽn; giới hạn một ngày học, tài liệu hóa vận hành và tìm hỗ trợ theo thứ tự dưới đây.

**Team Topologies: stream-aligned.** Team sở hữu dòng giá trị “câu hỏi học viên → câu trả lời có nguồn hoặc chuyển TA”, từ yêu cầu, xây dựng đến kiểm thử và vận hành. Đầu ra là MVP Day 25 cùng báo cáo pilot có thể kiểm tra. Team không sở hữu nội dung khóa học, quyền sửa quy định hoặc quyết định triển khai toàn chương trình. Mô hình tập trung mô tả bố trí nhân sự; stream-aligned mô tả phạm vi sở hữu.

## Sơ đồ và vai trò

```mermaid
flowchart LR
    M["Minh · có: yêu cầu, stakeholder"] --> H["Hiếu · có: trưởng nhóm, kỹ thuật, kiểm thử, vận hành"]
    H --> P["MVP: hỏi đáp có nguồn / chuyển TA"]
    E["Thiếu: cố vấn nội dung / TA"] -.-> H
    Q["Thiếu: QA hỗ trợ độc lập"] -.-> H
    O["Thiếu: DevOps / bảo mật"] -.-> H
```

| Vai trò | Hiện tại | Nhu cầu trong 6 tháng | Trách nhiệm |
| --- | --- | --- | --- |
| Sản phẩm, stakeholder | Minh đã được phân công | Tiếp tục; mở rộng nguồn theo nhu cầu được xác minh | Phạm vi, tiêu chí chấp nhận, kết nối bên liên quan |
| Trưởng nhóm, AI/full-stack, kiểm thử, vận hành | Hiếu đã được phân công; năng lực chưa kiểm chứng bằng MVP | Tiếp tục; cần người dự phòng kỹ thuật | Nguồn, truy xuất, giao diện, test, log, xử lý sự cố |
| Cố vấn nội dung / TA | Thiếu người cam kết | Cần trước pilot; còn thiếu đến khi có người nhận | Kiểm chứng đáp án và quyền dùng tài liệu |
| QA hỗ trợ độc lập | Thiếu | Cần khi mở rộng nhiều bài học | Kiểm tra hồi quy, trường hợp ngoài phạm vi |
| DevOps / bảo mật | Thiếu | Cần trước triển khai dùng chung; chưa có cam kết | Quyền truy cập, bảo vệ dữ liệu, phục hồi |

## Thứ tự bổ sung ba vị trí

| Ưu tiên | Vị trí và thời điểm | Cách bổ sung | Lý do xếp thứ tự |
| --- | --- | --- | --- |
| 1 | Cố vấn nội dung / TA - trước pilot | Hợp tác bán thời gian, xin xác nhận | Cần đáp án chuẩn và quyền sử dụng nguồn trước khi kiểm thử có ý nghĩa |
| 2 | QA hỗ trợ - sau MVP, trước mở rộng | Hợp tác với người kiểm thử ngoài nhóm | Giảm việc Hiếu vừa xây vừa tự kiểm; phát hiện lỗi hướng dẫn và dẫn nguồn |
| 3 | DevOps / bảo mật - trước dùng chung, trong 6 tháng | Thuê ngoài theo đợt, có bàn giao | Chỉ cần tăng năng lực vận hành sau khi chứng minh giá trị; vẫn xin IT rà dữ liệu trước pilot |

**Nguồn lực:** đây là kế hoạch hỗ trợ, chưa có ngân sách hay cam kết tuyển. Nếu chưa có cố vấn hoặc kiểm soát truy cập phù hợp, chỉ demo bằng tài liệu công khai; chưa mở pilot có dữ liệu nội bộ.
