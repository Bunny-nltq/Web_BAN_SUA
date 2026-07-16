-- phpMyAdmin SQL Dump
-- version 5.2.1
-- https://www.phpmyadmin.net/
--
-- Máy chủ: 127.0.0.1
-- Thời gian đã tạo: Th5 07, 2025 lúc 03:16 PM
-- Phiên bản máy phục vụ: 10.4.32-MariaDB
-- Phiên bản PHP: 8.0.30

SET SQL_MODE = "NO_AUTO_VALUE_ON_ZERO";
START TRANSACTION;
SET time_zone = "+00:00";


/*!40101 SET @OLD_CHARACTER_SET_CLIENT=@@CHARACTER_SET_CLIENT */;
/*!40101 SET @OLD_CHARACTER_SET_RESULTS=@@CHARACTER_SET_RESULTS */;
/*!40101 SET @OLD_COLLATION_CONNECTION=@@COLLATION_CONNECTION */;
/*!40101 SET NAMES utf8mb4 */;

--
-- Cơ sở dữ liệu: `baitaplon_web`
--

-- --------------------------------------------------------

--
-- Cấu trúc bảng cho bảng `danhsachsanpham`
--

CREATE TABLE `danhsachsanpham` (
  `id` int(11) NOT NULL,
  `hinhanh` varchar(255) NOT NULL,
  `tensanpham` varchar(255) NOT NULL,
  `gia` decimal(10,0) NOT NULL,
  `mota` text NOT NULL
) ENGINE=InnoDB DEFAULT CHARSET=utf8mb4 COLLATE=utf8mb4_general_ci;

--
-- Đang đổ dữ liệu cho bảng `danhsachsanpham`
--

INSERT INTO `danhsachsanpham` (`id`, `hinhanh`, `tensanpham`, `gia`, `mota`) VALUES
(1, '/img/Product/BSDC-Hộp uống liền.png', 'MILO Hộp 180ml', 7000, 'MILO hộp giấy uống liền 180ml nay đã được chứng minh khoa học bởi Viện Dinh Dưỡng, giúp trẻ bền bỉ hơn cả ngày dài. Vị ngon MILO đặc trưng trẻ yêu thích ở dạng hộp giấy tiện lợi, thích hợp để dùng ở nhà, đi học hoặc vui chơi.'),
(2, '/img/Product/BSDC-Bột gói 1kg.png', 'MILO Bột gói 1kg', 15000, 'Với hương vị MILO nguyên bản, thêm 15% cacao đậm đà thuần chất, MILO Bột gói 1KG* tiết kiệm là lựa chọn hoàn hảo dành cho pha chế chuyên nghiệp, phù hợp các chuỗi cửa hàng (làm bánh, quán ăn, thức uống, nhà hàng...) để thỏa sức sáng tạo vô vàn công thức mới lạ và thơm ngon cùng MILO.'),
(3, '/img/Product/BSDC-Bột hũ nhựa.png', 'MILO Bột hũ nhựa', 45000, 'Với hương vị MILO nguyên bản, đậm đà vị cacao thuần chất, MILO Bột* là lựa chọn tuyệt vời cho cả gia đình, cung cấp đầy đủ dinh dưỡng để khuấy bừng năng lượng, chiến trọn ngày dài năng động. Với dạng hũ nhựa 400g tiện lợi, dễ bảo quản, cùng dạng bột dễ hòa tan, cả gia đình đã có thể nhanh chóng thỏa sức sáng tạo & thưởng thức vô vàn công thức pha MILO ngon như ý theo liều lượng tùy ý'),
(6, 'uploads/1746622480_ID- hộp.png', 'Hộp uống liền ít đường MILO', 8000, 'MILO ÍT ĐƯỜNG* :THƠM NGON ĐẬM VỊ - 95% BÉ THÍCH TỪ LẦN THỬ ĐẦU TIÊN*\r\nMILO Ít Đường công thức mới giảm 2️⃣5️⃣% đường so với MILO thường nhưng vẫn giữ trọn vị cacao đặc trưng được yêu thích.\r\nCông thức Activ-GO độc quyền bổ sung thêm 7 loại vitamin và khoáng chất cần thiết cho bé'),
(7, 'uploads/1746622598_BSNL-teen x2 protein canxi(lon).png', 'MILO teen x2 protein canxi (lon)', 14000, 'TIẾP NĂNG LƯỢNG BỀN BÌ CHO GIỚI TRẺ Được làm từ sữa, lúa mạch, bổ sung protein & canxi cho giới trẻ nguồn năng lượng bền bỉ cả ngày năng động. Sản phẩm với 2 loại bao bì trẻ trung, tiện lợi: lon & hộp nắp vặn cho giới trẻ lựa chọn.');

-- --------------------------------------------------------

--
-- Cấu trúc bảng cho bảng `donhang`
--

CREATE TABLE `donhang` (
  `id` int(11) NOT NULL,
  `tennguoinhan` varchar(255) NOT NULL,
  `sodienthoai` varchar(20) NOT NULL,
  `diachi` text NOT NULL,
  `phuongthucthanhtoan` varchar(50) NOT NULL,
  `tongtien` decimal(10,0) NOT NULL,
  `ngaydathang` timestamp NOT NULL DEFAULT current_timestamp() ON UPDATE current_timestamp(),
  `trangthai` varchar(100) NOT NULL
) ENGINE=InnoDB DEFAULT CHARSET=utf8mb4 COLLATE=utf8mb4_general_ci;

--
-- Đang đổ dữ liệu cho bảng `donhang`
--

INSERT INTO `donhang` (`id`, `tennguoinhan`, `sodienthoai`, `diachi`, `phuongthucthanhtoan`, `tongtien`, `ngaydathang`, `trangthai`) VALUES
(4, 'Phạm Quốc Việt', '0867179515', 'Huỳnh Ngọc Huệ, Hòa Khê,Thanh Khê', 'COD', 15000, '2025-05-07 13:09:07', ''),
(5, 'Kiều Hưng', '0905100995', 'Núi Thành', 'COD', 66000, '2025-05-07 10:14:09', 'Đã giao'),
(6, 'Kiều Hưng', '0905100995', 'Núi Thành', 'COD', 66000, '2025-05-07 10:07:41', 'Chờ xử lý'),
(7, 'Bảo Vân', '0867179515', 'Hoàng Hoa Thám, Đà Nẵng', 'Online', 15000, '2025-05-07 13:10:58', '');

-- --------------------------------------------------------

--
-- Cấu trúc bảng cho bảng `lienhe`
--

CREATE TABLE `lienhe` (
  `id` int(11) NOT NULL,
  `hoten` varchar(100) NOT NULL,
  `email` varchar(100) NOT NULL,
  `noidung` text NOT NULL,
  `time` timestamp NOT NULL DEFAULT current_timestamp() ON UPDATE current_timestamp()
) ENGINE=InnoDB DEFAULT CHARSET=utf8mb4 COLLATE=utf8mb4_general_ci;

--
-- Đang đổ dữ liệu cho bảng `lienhe`
--

INSERT INTO `lienhe` (`id`, `hoten`, `email`, `noidung`, `time`) VALUES
(1, 'Phạm Quốc Việt', 'quocguyenhay@gmail.com', 'tôi muốn xin việc', '2025-05-06 06:45:48'),
(2, 'Đoàn Bảo Vân', 'vanbao@gmail.com', 'Tôi muốn trao đổi công việc', '2025-05-06 06:46:28');

-- --------------------------------------------------------

--
-- Cấu trúc bảng cho bảng `user`
--

CREATE TABLE `user` (
  `id` int(11) NOT NULL,
  `username` varchar(50) NOT NULL,
  `password` varchar(255) NOT NULL,
  `email` varchar(100) NOT NULL
) ENGINE=InnoDB DEFAULT CHARSET=utf8mb4 COLLATE=utf8mb4_general_ci;

--
-- Đang đổ dữ liệu cho bảng `user`
--

INSERT INTO `user` (`id`, `username`, `password`, `email`) VALUES
(18, 'test', '$2y$10$K4R2/lyMYRQH7u7C7InOVO8YUOmEQw0l6IphnUio4A5cB7j3KL.iW', 'testuser@gmail.com'),
(19, 'admin', '$2y$10$cT7jZOwVVQQHeGMFwBl9H.iFCHOY55m0Xu2KRK4pQpzlNnop/hzqu', 'admin@gmail.com'),
(22, 'admin', '$2y$10$lwMTp2eFt4MTYs2VJo7ePeC77pIDq1JYfaOEqMUa1qlHw7JG/D3BO', 'admin@gmail.com'),
(23, 'abc', '$2y$10$1lndAKdO.2nn4ybYuAFnJ..HXjhXMq/kpykFgsa3xL2pzXQ/FmkGq', 'abc@gmail.com');

--
-- Chỉ mục cho các bảng đã đổ
--

--
-- Chỉ mục cho bảng `danhsachsanpham`
--
ALTER TABLE `danhsachsanpham`
  ADD PRIMARY KEY (`id`);

--
-- Chỉ mục cho bảng `donhang`
--
ALTER TABLE `donhang`
  ADD PRIMARY KEY (`id`);

--
-- Chỉ mục cho bảng `lienhe`
--
ALTER TABLE `lienhe`
  ADD PRIMARY KEY (`id`);

--
-- Chỉ mục cho bảng `user`
--
ALTER TABLE `user`
  ADD PRIMARY KEY (`id`);

--
-- AUTO_INCREMENT cho các bảng đã đổ
--

--
-- AUTO_INCREMENT cho bảng `danhsachsanpham`
--
ALTER TABLE `danhsachsanpham`
  MODIFY `id` int(11) NOT NULL AUTO_INCREMENT, AUTO_INCREMENT=8;

--
-- AUTO_INCREMENT cho bảng `donhang`
--
ALTER TABLE `donhang`
  MODIFY `id` int(11) NOT NULL AUTO_INCREMENT, AUTO_INCREMENT=13;

--
-- AUTO_INCREMENT cho bảng `lienhe`
--
ALTER TABLE `lienhe`
  MODIFY `id` int(11) NOT NULL AUTO_INCREMENT, AUTO_INCREMENT=3;

--
-- AUTO_INCREMENT cho bảng `user`
--
ALTER TABLE `user`
  MODIFY `id` int(11) NOT NULL AUTO_INCREMENT, AUTO_INCREMENT=24;
COMMIT;

/*!40101 SET CHARACTER_SET_CLIENT=@OLD_CHARACTER_SET_CLIENT */;
/*!40101 SET CHARACTER_SET_RESULTS=@OLD_CHARACTER_SET_RESULTS */;
/*!40101 SET COLLATION_CONNECTION=@OLD_COLLATION_CONNECTION */;
