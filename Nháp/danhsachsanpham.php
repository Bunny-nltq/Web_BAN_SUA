<!DOCTYPE html>
<html lang="en">
<head>
  <meta charset="UTF-8">
  <meta name="viewport" content="width=device-width, initial-scale=1.0">
  <title>Danh sách| MILO Việt Nam</title>
</head>
<body>
 <!-- Header -->
 <header class="header">
  <div class="container">
    <a href="#" class="logo-container">
      <img src="/img/logo.png" alt="Milo Logo" class="logo" />
    </a>

    <!-- MENU NGANG CHÍNH -->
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
  </header>
  <div class="banner">
    <div class="banner-background">
      <img src="/img/Product/banner.png"/>
    </div>
    <h1>
      CUNG CẤP NĂNG LƯỢNG BỀN BỈ CHO GIA ĐÌNH CẢ NGÀY NĂNG ĐỘNG CÙNG MILO
    </h1>
    <div class="filters">
    </div>
  </div>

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
          // Hiển thị giá sản phẩm
          echo "<p><strong>".number_format($row['gia'],0,',','.')." Đ</strong></p>";
          // Hiển thị hình ảnh sản phẩm
          echo "<img src='".$row['hinhanh']."' alt='".$row['tensp']."'>";
          // Hiển thị tên sản phẩm
          echo "<p>".$row['tensp']."</p>";
          // Trường nhập số lượng, ngăn sự kiện nhấp lan truyền
          echo "<input type='number' id='soluong_".$row['id']."' value='1' min='1' onClick='event.stopPropagation();'><br>";
          // Nút thêm vào giỏ, ngăn sự kiện nhấp lan truyền
          echo "<button onclick='themVaoGio(".$row['id']."); event.stopPropagation();'>Thêm vào giỏ</button>";
          // Đóng card sản phẩm
          echo "</div>";
        }
        ?>
    </div>
  </main>

  <!-- Ingredients Section -->
  <div class="thanhPhan">
    <div class="thanhPhan-background">
      <video src="/img/Home-3 thành phần.mp4">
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
  </section>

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