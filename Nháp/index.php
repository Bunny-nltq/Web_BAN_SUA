<!DOCTYPE html>
<html lang="en">
<head>
  <meta charset="UTF-8">
  <meta name="viewport" content="width=device-width, initial-scale=1.0">
  <title>Danh sách | MILO Việt Nam</title>
  <link rel="stylesheet" href="https://cdnjs.cloudflare.com/ajax/libs/font-awesome/6.5.0/css/all.min.css">
  <link rel="stylesheet" href="https://fonts.googleapis.com/css2?family=Quicksand:wght@400;600&display=swap">
  <style>
    * {
      margin: 0;
      padding: 0;
      box-sizing: border-box;
    }
    body {
      font-family: 'Quicksand', sans-serif;
      background-color: #f4f4f4;
    }

    /* Header */
    .header {
      background: #00823b;
      padding: 10px 0;
      position: fixed;
      width: 100%;
      top: 0;
      z-index: 1000;
    }
    .container {
      width: 90%;
      margin: 0 auto;
      display: flex;
      align-items: center;
      justify-content: space-between;
    }
    .logo-container {
      display: block;
    }
    .logo {
      height: 50px;
    }
    .main-menu {
      display: flex;
      align-items: center;
      gap: 20px;
    }
    .main-menu ul {
      display: flex;
      list-style: none;
      gap: 20px;
    }
    .main-menu ul li a.nav {
      color: white;
      text-decoration: none;
      font-size: 16px;
      font-weight: 600;
      padding: 10px;
    }
    .main-menu ul li a.nav:hover {
      background: rgba(255, 255, 255, 0.2);
      border-radius: 5px;
    }
    .header-shopping {
      display: flex;
      gap: 15px;
      position: relative;
    }
    .shopping img,
    .account-icon img {
      width: 30px;
      height: 30px;
    }
    .shopping {
      position: relative;
    }
    .cart-dropdown {
      display: none;
      position: absolute;
      background: white;
      box-shadow: 0 2px 5px rgba(0, 0, 0, 0.2);
      width: 200px;
      right: 0;
      top: 40px;
      border-radius: 5px;
      z-index: 1000;
    }
    .shopping:hover .cart-dropdown {
      display: block;
    }
    .view-shopping {
      padding: 10px;
      font-weight: 600;
      border-bottom: 1px solid #ddd;
      cursor: pointer;
    }
    .cart {
      padding: 10px;
      color: #555;
    }
    .cart-checkout {
      display: block;
      padding: 10px;
      background: #00823b;
      color: white;
      text-align: center;
      text-decoration: none;
      border-radius: 0 0 5px 5px;
    }
    .account-icon {
      position: relative;
    }
    .account-dropdown {
      display: none;
      position: absolute;
      background: white;
      box-shadow: 0 2px 5px rgba(0, 0, 0, 0.2);
      width: 150px;
      right: 0;
      top: 40px;
      border-radius: 5px;
      z-index: 1000;
    }
    .account-icon:hover .account-dropdown {
      display: block;
    }
    .account-dropdown .option {
      display: block;
      padding: 10px;
      color: #333;
      text-decoration: none;
    }
    .account-dropdown .option:hover {
      background: #f0f0f0;
    }

    /* Banner */
    .banner {
      margin-top: 70px;
      text-align: center;
      position: relative;
    }
    .banner-background img {
      width: 100%;
      height: 300px;
      object-fit: cover;
    }
    .banner h1 {
      position: absolute;
      top: 50%;
      left: 50%;
      transform: translate(-50%, -50%);
      color: white;
      font-size: 28px;
      text-shadow: 2px 2px 4px rgba(0, 0, 0, 0.5);
      width: 80%;
    }
    .filters {
      /* Có thể thêm bộ lọc nếu cần */
    }

    /* Products List */
    .listProduct {
      padding: 20px 0;
    }
    .milo-products-list {
      width: 90%;
      margin: 0 auto;
      display: flex;
      flex-wrap: wrap;
      gap: 20px;
      justify-content: center;
    }
    .product-card {
      width: 30%;
      background: white;
      border: 1px solid #ddd;
      border-radius: 12px;
      padding: 15px;
      text-align: center;
      box-shadow: 0 4px 10px rgba(0, 0, 0, 0.2);
      transition: transform 0.3s, box-shadow 0.3s;
      cursor: pointer;
    }
    .product-card:hover {
      transform: translateY(-5px);
      box-shadow: 0 6px 15px rgba(0, 0, 0, 0.3);
    }
    .product-card img {
      width: 150px;
      height: auto;
      margin-bottom: 10px;
    }
    .product-card p {
      margin: 10px 0;
      font-size: 16px;
      color: #333;
    }
    .product-card input[type="number"] {
      width: 60px;
      padding: 5px;
      margin: 10px 0;
    }
    .product-card button {
      padding: 10px;
      width: 80%;
      border: none;
      background: #00823b;
      color: white;
      border-radius: 5px;
      cursor: pointer;
      font-size: 14px;
    }

    /* Ingredients Section */
    .thanhPhan {
      padding: 40px 0;
      background: #f9f9f9;
      text-align: center;
    }
    .thanhPhan-background video {
      width: 100%;
      height: 200px;
      object-fit: cover;
    }
    .thanhPhan h2 {
      font-size: 28px;
      margin: 20px 0;
    }
    .thanhPhanChinh {
      display: flex;
      justify-content: center;
      gap: 20px;
      flex-wrap: wrap;
      width: 90%;
      margin: 0 auto;
    }
    .TP {
      width: 30%;
      text-align: left;
    }
    .TP img {
      width: 50px;
      height: 50px;
      margin-bottom: 10px;
    }
    .noiDung h3 {
      font-size: 20px;
      margin-bottom: 10px;
    }
    .noiDung p {
      font-size: 14px;
      color: #555;
    }
    .button {
      display: inline-block;
      margin-top: 20px;
      padding: 10px 20px;
      background: #00823b;
      color: white;
      text-decoration: none;
      border-radius: 5px;
    }

    /* Footer */
    .footer {
      background: #333;
      color: white;
      padding: 40px 0;
    }
    .footer-container {
      width: 90%;
      margin: 0 auto;
      display: flex;
      gap: 20px;
      flex-wrap: wrap;
    }
    .footer-logo {
      height: 60px;
    }
    .footer-1, .footer-2, .footer-3 {
      flex: 1;
      min-width: 200px;
    }
    .footer-1 ul, .footer-2 ul {
      list-style: none;
    }
    .footer-1 ul li, .footer-2 ul li {
      margin-bottom: 10px;
    }
    .footer-1 ul li a, .footer-2 ul li a, .footer-3 .link a {
      color: white;
      text-decoration: none;
      font-size: 14px;
    }
    .footer-3 h3 {
      font-size: 18px;
      margin-bottom: 10px;
    }
    .media a {
      color: white;
      font-size: 20px;
      margin-right: 10px;
    }
    .link a {
      display: block;
      margin-bottom: 10px;
    }
    .thongTin {
      text-align: center;
      padding: 20px 0;
      font-size: 12px;
      border-top: 1px solid #555;
      margin-top: 20px;
    }
  </style>
</head>
<body>
  <!-- Header -->
  <header class="header">
    <div class="container">
      <a href="#" class="logo-container">
        <img src="/img/logo.png" alt="Milo Logo" class="logo" />
      </a>
      <div class="main-menu">
        <ul>
          <li><a href="/Trang chủ/Trang chủ.html" class="nav">TRANG CHỦ</a></li>
          <li><a href="/Danh sách sản phẩm/Danh sách.html" class="nav">GIA ĐÌNH MILO</a></li>
          <li><a href="/Liên hệ/Liên hệ.html" class="nav">LIÊN HỆ</a></li>
        </ul>
        <div class="header-shopping">
          <div class="shopping">
            <a href="#" title="Giỏ hàng"><img src="/img/Giỏ hàng.png" alt="Giỏ hàng"></a>
            <div class="cart-dropdown">
              <div onclick="window.location.href='giohang.php'" class="view-shopping">Giỏ hàng của bạn</div>
              <div class="cart">Chưa có sản phẩm trong giỏ hàng</div>
              <a href="/Giỏ hàng/Giỏ hàng.html" class="cart-checkout">Xem giỏ hàng</a>
            </div>
          </div>
          <div class="account-icon">
            <a href="#" title="Tài khoản"><img src="/img/user.png" alt="User"></a>
            <div class="account-dropdown">
              <a href="#" class="option">Thông tin cá nhân</a>
              <a href="#" class="option">Đăng xuất</a>
            </div>
          </div>
        </div>
      </div>
    </div>
  </header>

  <!-- Banner -->
  <div class="banner">
    <div class="banner-background">
      <img src="/img/Product/banner.png" alt="MILO Banner"/>
    </div>
    <h1>
      CUNG CẤP NĂNG LƯỢNG BỀN BỈ CHO GIA ĐÌNH CẢ NGÀY NĂNG ĐỘNG CÙNG MILO
    </h1>
    <div class="filters">
      <!-- Có thể thêm bộ lọc sản phẩm nếu cần -->
    </div>
  </div>

  <!-- Main Content -->
  <main>
    <div class="listProduct">
      <div class="milo-products-list" id="products-list">
        <?php 
        // Chèn tệp ketnoi.php để thiết lập kết nối với cơ sở dữ liệu
        require_once("ketnoi.php");
        // Truy vấn lấy tất cả sản phẩm từ bảng muasanpham
        $result = $conn->query("SELECT * FROM muasanpham");
        // Duyệt qua từng hàng dữ liệu
        while($row = $result->fetch_assoc()){ 
            
          // Tạo card sản phẩm, nhấp vào chuyển hướng đến trang chi tiết
          echo "<div class='product-card' onclick=\"window.location.href='chitietsanpham.php?id=".$row['id']."'\" style='cursor: pointer;'>";
          // Hiển thị hình ảnh sản phẩm
          echo "<img src='".$row['hinhanh']."' alt='".$row['tensp']."'>";
          // Hiển thị tên sản phẩm
          echo "<p>".$row['tensp']."</p>";
          // Hiển thị giá sản phẩm
          echo "<p><strong>".number_format($row['gia'],0,',','.')." Đ</strong></p>";
         
          
          // Trường nhập số lượng, ngăn sự kiện nhấp lan truyền
          echo "<input type='number' id='soluong_".$row['id']."' value='1' min='1' onClick='event.stopPropagation();'><br>";
          // Nút thêm vào giỏ, ngăn sự kiện nhấp lan truyền
          echo "<button onclick='themVaoGio(".$row['id']."); event.stopPropagation();'>Thêm vào giỏ</button>";
          // Đóng card sản phẩm
          echo "</div>";
        }
        ?>
      </div>
    </div>
  </main>

  <!-- Ingredients Section -->
  <div class="thanhPhan">
    <div class="thanhPhan-background">
      <video autoplay muted loop>
        <source src="/img/Home-3 thành phần.mp4" type="video/mp4" />
      </video>
    </div>
    <h2>
      <div class="text">
        3 thành phần tự nhiên chính
        <br>
        của MILO
      </div>
    </h2>
    <div class="thanhPhanChinh">
      <div class="TP">
        <img src="/img/Home-3-1.png" alt="Leaf Icon" />
        <div class="noiDung">
          <h3>Mầm lúa mạch nguyên cám</h3>
          <p>Cung cấp nguồn năng lượng bền bỉ cho việc học tập, chơi thể thao và các hoạt động thể chất của con.</p>
        </div>
      </div>
      <div class="TP">
        <img src="/img/Home-3-2.png" alt="Milk Glass Icon" />
        <div class="noiDung">
          <h3>Bột sữa</h3>
          <p>Bổ sung protein, vitamin và khoáng chất cần thiết cho con. Phần canh đỏ, bột sữa có gộp phấn tạo nên vị kem độc trưng của MILO.</p>
        </div>
      </div>
      <div class="TP">
        <img src="/img/Home-3-3.png" alt="Cocoa Icon" />
        <div class="noiDung">
          <h3>Bột cacao</h3>
          <p>Quy trình lên men, rang, tách vỏ và xay thành bột cacao được đảm bảo mùi vị thuần chất cho con.</p>
        </div>
      </div>
    </div>
    <a href="#" class="button">Tìm Hiểu Thêm</a>
  </div>

  <!-- Footer -->
  <footer class="footer">
    <div class="footer-container">
      <ul>
        <img src="/img/logo.png" alt="Milo Logo" class="footer-logo" />
      </ul>
      <div class="footer-1">
        <ul>
          <li><a href="/Danh sách sản phẩm/Danh sách.html">THÀNH VIÊN GIA ĐÌNH MILO</a></li>
          <li><a href="#">DINH DƯỠNG TRONG MILO</a></li>
          <li><a href="#">CÔNG THỨC PHA MILO NGON NHƯ Ý</a></li>
          <li><a href="#">NĂNG ĐỘNG VIỆT NAM</a></li>
          <li><a href="#">MILO SPORTIFY</a></li>
        </ul>
      </div>
      <div class="footer-2">
        <ul>
          <li><a href="#">CÂU CHUYỆN MILO</a></li>
          <li><a href="#">TIN TỨC MỚI</a></li>
          <li><a href="#">CÂU HỎI THƯỜNG GẶP</a></li>
        </ul>
      </div>
      <div class="footer-3">
        <h3>KẾT NỐI VỚI CHÚNG TÔI</h3>
        <div class="media">
          <a href="https://www.facebook.com/milovietnam/"><i class="fab fa-facebook-f"></i></a>
          <a href="https://www.youtube.com/channel/UCJ7zNfSPWv4GY8THKbxc36Q"><i class="fab fa-youtube"></i></a>
          <a href="https://www.instagram.com/milo_vietnam/"><i class="fab fa-instagram"></i></a>
        </div>
        <div class="link">
          <a href="/Liên hệ/Liên hệ.html">LIÊN HỆ</a>
          <a href="#">ĐIỀU KHOẢN SỬ DỤNG</a>
          <a href="#">THÔNG BÁO VỀ COOKIES</a>
          <a href="#">THÔNG BÁO VỀ QUYỀN RIÊNG TƯ</a>
        </div>
      </div>
    </div>
    <div class="thongTin">
      <p>Copyright 2021 © Nestlé. All rights reserved</p>
      <p>
        Thực phẩm bổ sung Thức uống lúa mạch NESTLÉ MILO<br>
        Thực phẩm bổ sung Thức uống lúa mạch Nestlé MILO sữa 3 trong 1<br>
        Thực phẩm bổ sung Sữa lúa mạch Nestlé MILO<br>
        Thực phẩm bổ sung Sữa lúa mạch Nestlé MILO ít đường<br>
        Thực phẩm bổ sung Thức uống lúa mạch NESTLÉ MILO (gói 1 kg)<br>
        Thực phẩm bổ sung Sữa lúa mạch NESTLÉ MILO (210 ml)<br>
        Thực phẩm bổ sung Sữa lúa mạch NESTLÉ MILO (lon 240 ml)<br>
        Công ty TNHH Nestlé Việt Nam, Số 7, đường 17A, Khu công nghiệp Biên Hòa 2,<br>
        Phường An Bình, TP. Biên Hòa, Tỉnh Đồng Nai
      </p>
    </div>
  </footer>

  <script>
    function themVaoGio(id) {
      let soluong = document.getElementById('soluong_' + id).value;
      fetch('themgio.php', {
        method: 'POST',
        headers: {'Content-Type': 'application/x-www-form-urlencoded'},
        body: 'id=' + id + '&soluong=' + soluong
      })
      .then(response => response.text())
      .then(data => {
        alert("Đã thêm vào giỏ!");
      })
      .catch(error => {
        alert("Lỗi khi thêm giỏ hàng!");
        console.error(error);
      });
    }
  </script>
</body>
</html>