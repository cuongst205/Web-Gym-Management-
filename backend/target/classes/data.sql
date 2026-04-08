-- Sample data for GymShop
-- Passwords are BCrypt encoded: "password" = $2a$10$... , "admin" = $2a$10$...

-- Users: use REPLACE to update password hash on restart
-- Password for all users: admin123
REPLACE INTO users (user_id, username, password, email, phone, address, role) VALUES
(1, 'admin', '$2a$10$WGq8Ev2HlWyl6GpXdaB0GunXBbStaAhQL8YOKqiM4YBWQPnDiqMgG', 'admin@gmail.com', '0900000000', 'Admin Office', 'ADMIN'),
(2, 'cuongst205', '$2a$10$WGq8Ev2HlWyl6GpXdaB0GunXBbStaAhQL8YOKqiM4YBWQPnDiqMgG', 'cuongst205@gmail.com', '0901234567', 'Triều Khúc, Thanh Liệt, Hà Nội', 'CUSTOMER'),
(3, 'nguyenvana', '$2a$10$WGq8Ev2HlWyl6GpXdaB0GunXBbStaAhQL8YOKqiM4YBWQPnDiqMgG', 'nguyenvana@gmail.com', '0987654321', '123 Đường ABC, Quận 1, TP.HCM', 'CUSTOMER'),
(4, 'lethib', '$2a$10$WGq8Ev2HlWyl6GpXdaB0GunXBbStaAhQL8YOKqiM4YBWQPnDiqMgG', 'lethib@gmail.com', '0987654322', '45 Xã Đàn, Đống Đa, Hà Nội', 'CUSTOMER'),
(5, 'tranc', '$2a$10$WGq8Ev2HlWyl6GpXdaB0GunXBbStaAhQL8YOKqiM4YBWQPnDiqMgG', 'tranc@gmail.com', '0987654323', '78 Hai Bà Trưng, Quận 3, TP.HCM', 'CUSTOMER'),
(6, 'phamvan_d', '$2a$10$WGq8Ev2HlWyl6GpXdaB0GunXBbStaAhQL8YOKqiM4YBWQPnDiqMgG', 'phamvand@gmail.com', '0987654324', '11 Nguyễn Trãi, Thanh Xuân, Hà Nội', 'CUSTOMER'),
(7, 'hoangthi.e', '$2a$10$WGq8Ev2HlWyl6GpXdaB0GunXBbStaAhQL8YOKqiM4YBWQPnDiqMgG', 'hoangthie@gmail.com', '0987654325', '22 Lê Lợi, Hải Châu, Đà Nẵng', 'CUSTOMER'),
(8, 'vu.minh_f', '$2a$10$WGq8Ev2HlWyl6GpXdaB0GunXBbStaAhQL8YOKqiM4YBWQPnDiqMgG', 'vuminhf@gmail.com', '0987654326', '33 Quang Trung, Gò Vấp, TP.HCM', 'CUSTOMER'),
(9, 'doan.ngocg', '$2a$10$WGq8Ev2HlWyl6GpXdaB0GunXBbStaAhQL8YOKqiM4YBWQPnDiqMgG', 'doanngocg@gmail.com', '0987654327', '44 Cầu Giấy, Hà Nội', 'CUSTOMER'),
(10, 'truong.h', '$2a$10$WGq8Ev2HlWyl6GpXdaB0GunXBbStaAhQL8YOKqiM4YBWQPnDiqMgG', 'truongh@gmail.com', '0987654328', '55 Ngô Quyền, Hoàn Kiếm, Hà Nội', 'CUSTOMER'),
(11, 'ngo.van_i', '$2a$10$WGq8Ev2HlWyl6GpXdaB0GunXBbStaAhQL8YOKqiM4YBWQPnDiqMgG', 'ngovani@gmail.com', '0987654329', '66 Trần Hưng Đạo, Ninh Kiều, Cần Thơ', 'CUSTOMER'),
(12, 'ly.thij', '$2a$10$WGq8Ev2HlWyl6GpXdaB0GunXBbStaAhQL8YOKqiM4YBWQPnDiqMgG', 'lythij@gmail.com', '0987654330', '77 Láng Hạ, Đống Đa, Hà Nội', 'CUSTOMER'),
(13, 'bui_vant', '$2a$10$WGq8Ev2HlWyl6GpXdaB0GunXBbStaAhQL8YOKqiM4YBWQPnDiqMgG', 'buivant@gmail.com', '0987654331', '88 Phạm Văn Đồng, Thủ Đức, TP.HCM', 'CUSTOMER'),
(14, 'duong.uyenu', '$2a$10$WGq8Ev2HlWyl6GpXdaB0GunXBbStaAhQL8YOKqiM4YBWQPnDiqMgG', 'duonguyenu@gmail.com', '0987654332', '99 Nguyễn Văn Linh, Quận 7, TP.HCM', 'CUSTOMER');

-- Categories (Using REPLACE to prevent duplicates but update data smoothly)
REPLACE INTO categories (category_id, category_name, description) VALUES
(1, 'Tạ', 'Các loại tạ tay, tạ đơn cho tập gym'),
(2, 'Yoga', 'Dụng cụ tập Yoga: thảm, bóng, dây'),
(3, 'Máy tập', 'Máy chạy bộ, xe đạp thể lực'),
(4, 'Phụ kiện', 'Dây kháng lực, găng tay, đai lưng');

-- Products
REPLACE INTO products (product_id, product_name, sku, price, stock_quantity, thumbnail, description, category_id) VALUES
(1, 'Tạ tay 5kg', 'SP001', 250000, 120, 'https://loremflickr.com/400/400/dumbbell?lock=1', 'Tạ tay cao su 5kg chống trơn trượt', 1),
(2, 'Thảm Yoga cao cấp', 'SP002', 300000, 95, 'https://loremflickr.com/400/400/yoga,mat?lock=2', 'Thảm Yoga cao cấp chống trượt 6mm', 2),
(3, 'Máy chạy bộ đa năng', 'SP003', 12000000, 70, 'https://loremflickr.com/400/400/treadmill?lock=3', 'Máy chạy bộ đa năng gập được', 3),
(4, 'Dây kháng lực tập gym', 'SP004', 150000, 150, 'https://loremflickr.com/400/400/resistance,band?lock=4', 'Bộ dây kháng lực 5 cấp độ', 4),
(5, 'Bóng tập Yoga', 'SP005', 200000, 80, 'https://loremflickr.com/400/400/gym,ball?lock=5', 'Bóng tập Yoga chống nổ đường kính 65cm', 2),
(6, 'Tạ đĩa bọc cao su 10kg', 'SP006', 450000, 50, 'https://loremflickr.com/400/400/weight,plates?lock=6', 'Tạ đĩa 10kg chất lượng cao', 1),
(7, 'Tạ đòn chữ Z 1m2', 'SP007', 350000, 30, 'https://loremflickr.com/400/400/barbell?lock=7', 'Tạ đòn chữ Z chuyên tập bắp tay', 1),
(8, 'Tạ bình vôi Kettlebell 8kg', 'SP008', 550000, 40, 'https://loremflickr.com/400/400/kettlebell?lock=8', 'Tạ bình vôi thiết kế chuẩn Olympic', 1),
(9, 'Block gạch tập Yoga EVA', 'SP009', 80000, 200, 'https://loremflickr.com/400/400/yoga,block?lock=9', 'Gạch tập Yoga hỗ trợ tư thế khó', 2),
(10, 'Vòng tập Yoga Pilates', 'SP010', 120000, 80, 'https://loremflickr.com/400/400/pilates,ring?lock=10', 'Vòng Yoga chất liệu TPE siêu bền', 2),
(11, 'Võng tập Yoga bay', 'SP011', 450000, 25, 'https://loremflickr.com/400/400/aerial,yoga?lock=11', 'Võng tập Yoga trên không chuẩn phòng tập', 2),
(12, 'Con lăn giãn cơ Foam Roller', 'SP012', 150000, 110, 'https://loremflickr.com/400/400/foam,roller?lock=12', 'Ống lăn massage giãn cơ lưng, đùi', 2),
(13, 'Xe đạp tập thể dục cố định', 'SP013', 3500000, 15, 'https://loremflickr.com/400/400/exercise,bike?lock=13', 'Xe đạp tập gym trong nhà nhỏ gọn', 3),
(14, 'Máy chèo thuyền Rowing', 'SP014', 8500000, 10, 'https://loremflickr.com/400/400/rowing,machine?lock=14', 'Máy chèo thuyền giúp tập toàn thân', 3),
(15, 'Ghế tập tạ đa năng', 'SP015', 1800000, 20, 'https://loremflickr.com/400/400/weight,bench?lock=15', 'Ghế tập tạ có thể điều chỉnh góc độ', 3),
(16, 'Khung gánh tạ Squat Rack', 'SP016', 4500000, 5, 'https://loremflickr.com/400/400/squat,rack?lock=16', 'Khung gánh tạ squat an toàn chắc chắn', 3),
(17, 'Găng tay tập gym nam', 'SP017', 95000, 250, 'https://loremflickr.com/400/400/gym,gloves?lock=17', 'Găng tay chống chai bọc đệm', 4),
(18, 'Đai lưng tập tạ bằng da', 'SP018', 350000, 60, 'https://loremflickr.com/400/400/weightlifting,belt?lock=18', 'Đai lưng da thật bảo vệ cột sống', 4),
(19, 'Dây kéo xô (Tricep)', 'SP019', 120000, 75, 'https://loremflickr.com/400/400/gym,rope?lock=19', 'Dây thừng kéo xô đai chắn kim loại', 4),
(20, 'Dây nhảy thể lực mào gà', 'SP020', 65000, 300, 'https://loremflickr.com/400/400/jump,rope?lock=20', 'Dây nhảy thể lực có vòng bi', 4),
(21, 'Túi tập gym thể thao', 'SP021', 250000, 80, 'https://loremflickr.com/400/400/gym,bag?lock=21', 'Túi để đồ tập gym chống nước nhẹ', 4),
(22, 'Tạ tay lục giác 15kg', 'SP022', 750000, 45, 'https://loremflickr.com/400/400/dumbbell?lock=22', 'Tạ lục giác bọc cao su 15kg cao cấp', 1),
(23, 'Súng massage cơ bắp', 'SP023', 850000, 60, 'https://loremflickr.com/400/400/massage,gun?lock=23', 'Súng massage thư giãn cơ bắp có 4 đầu', 4),
(24, 'Dây thun Mini Band', 'SP024', 45000, 400, 'https://loremflickr.com/400/400/fitness,band?lock=24', 'Dây thun tập mông chân mini band', 4),
(25, 'Khăn lạnh tập thể thao', 'SP025', 35000, 500, 'https://loremflickr.com/400/400/fitness,towel?lock=25', 'Khăn lạnh thấm hút mồ hôi siêu tốc', 4);

-- Orders
REPLACE INTO orders (order_id, user_id, order_date, total_amount, order_status) VALUES
(1, 2, '2023-10-26 10:00:00', 2100000, 'Đã hoàn thành'),
(2, 3, '2023-10-25 14:30:00', 1200000, 'Đã hoàn thành'),
(3, 4, '2023-10-24 09:15:00', 750000, 'Đã hoàn thành'),
(4, 5, '2023-10-23 16:45:00', 600000, 'Đang giao'),
(5, 6, '2023-10-22 11:20:00', 900000, 'Chờ xử lý'),
(6, 7, '2023-10-21 08:30:00', 12000000, 'Đã hoàn thành'),
(7, 8, '2023-10-21 15:45:00', 450000, 'Đã hủy'),
(8, 9, '2023-10-20 18:00:00', 300000, 'Đã hoàn thành'),
(9, 10, '2023-10-19 19:30:00', 1050000, 'Chờ xử lý'),
(10, 11, '2023-10-18 14:20:00', 250000, 'Đang giao'),
(11, 12, '2023-10-17 10:10:00', 400000, 'Đã hoàn thành'),
(12, 13, '2023-10-16 09:40:00', 300000, 'Đã hủy'),
(13, 14, '2023-10-15 11:11:00', 2700000, 'Đã hoàn thành'),
(14, 2, '2023-10-14 13:20:00', 150000, 'Đã hoàn thành'),
(15, 3, '2023-10-13 17:50:00', 200000, 'Chờ xử lý'),
(16, 4, '2023-10-12 12:00:00', 450000, 'Đã hoàn thành'),
(17, 5, '2024-01-01 08:00:00', 250000, 'Đã hoàn thành'),
(18, 6, '2024-01-02 10:15:00', 12000000, 'Đã hoàn thành'),
(19, 7, '2024-02-14 14:30:00', 500000, 'Đang giao'),
(20, 8, '2024-03-08 09:00:00', 950000, 'Chờ xử lý');

-- Order Details
REPLACE INTO order_details (order_detail_id, order_id, product_id, quantity, unit_price) VALUES
(1, 1, 1, 2, 250000), (2, 1, 3, 1, 12000000),
(3, 2, 2, 2, 300000), (4, 2, 5, 3, 200000),
(5, 3, 1, 3, 250000),
(6, 4, 4, 2, 150000), (7, 4, 2, 1, 300000),
(8, 5, 2, 3, 300000),
(9, 6, 3, 1, 12000000),
(10, 7, 4, 3, 150000),
(11, 8, 2, 1, 300000),
(12, 9, 1, 2, 250000), (13, 9, 4, 2, 150000), (14, 9, 5, 1, 200000),
(15, 10, 1, 1, 250000),
(16, 11, 5, 2, 200000),
(17, 12, 4, 2, 150000),
(18, 13, 3, 1, 12000000), (19, 13, 2, 2, 300000),
(20, 14, 4, 1, 150000),
(21, 15, 5, 1, 200000),
(22, 16, 4, 3, 150000),
(23, 17, 1, 1, 250000),
(24, 18, 3, 1, 12000000),
(25, 19, 2, 1, 300000), (26, 19, 5, 1, 200000),
(27, 20, 1, 2, 250000), (28, 20, 4, 3, 150000);
