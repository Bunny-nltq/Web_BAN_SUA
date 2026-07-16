<!DOCTYPE html>
<html lang="en">
<head>
    <meta charset="UTF-8">
    <meta name="viewport" content="width=device-width, initial-scale=1.0">
    <title>Document</title>
    <style>
    * {
      margin: 0;
      padding: 0;
      box-sizing: border-box;
    }
    
    body {
      font-family: 'Roboto', sans-serif;
      font-size: 16px;
      line-height: 1.5;
      color: #333333;
      background-color: #f8f8f8;
    }
  
  /* Header Styles */
  .header {
      background-color: #13793a;
      color: #ffffff;
      padding: 10px 20px;
      Border-bottom: 5px solid #e3b41e;
      box-shadow: 0 2px 5px rgba(0, 0, 0, 0.1);
  }
  
  .container {
    display: flex;
      justify-content: space-between;
      align-items: center;
      padding: 0 50px;
  }
  
  .logo{
    border-radius: 50%;
    width: 100px;
      display: flex;
      align-items: center;
      justify-content: center;
      margin-left: 30px;
  }
  
  .nav {
      color: #ecf0f1;
      margin: 0 15px;
      padding: 12px 15px;
      border-radius: 6px;
      font-weight: 600;
      text-decoration: none;
  }
  
  .nav:hover {
    background-color: #4b9b44;
    color: #ffd700;
    transform: scale(1.05);
  }
  
  .account-icon img {
    width: 30px;
    height: 30px;
    margin: 10px;
    border-radius: 50%;
    object-fit: cover;
  }
  
  .account-dropdown {
     display: none;
    position: absolute;
    right: 0;
    top: 100%;
    background-color: #fff;
    min-width: 160px;
    box-shadow: 0 8px 16px #3e3e3e;
    border-radius: 4px;
   }
  
  .account:hover .account-dropdown {
    display: block;
  }
  
  .option {
    display: block;
    padding: 10px;
    margin-bottom: 5px;
    color: #000000;
    text-decoration: none;
  }
  
  .option:hover {
    background-color: #13793a;
    color: #ffffff;
    border-radius: 6px;
   }

   .container-product {
            width: 100%;
            max-width: 1200px;
            margin: 20px auto;
            border-collapse: collapse;
            background-color: #fff;
            box-shadow: 0 2px 5px rgba(0, 0, 0, 0.1);
        }

        .container-product th,
        .container-product td {
            padding: 12px;
            text-align: left;
            border-bottom: 1px solid #ddd;
        }

        .container-product th {
            background-color: #13793a;
            color: #fff;
            font-weight: 600;
        }

        .container-product tr:hover {
            background-color: #f5f5f5; /* Hiệu ứng hover cho hàng */
        }
        /* Footer Styles */
        .footer {
            background-color: #13793a;
            padding: 50px 0;
            border-top: 7px solid #e3b41e;
            color: #fff;
            text-align: center;
        }

        .footer p {
            margin: 0;
            font-size: 14px;
        }
</style>
</head>
<body>
  <!-- Header -->
  <header class="header">
    <div class="container">
        <img src="/img/logo.png" alt="Logo" class="logo">
        <a href="#" class="nav">QUẢN LÝ SẢN PHẨM</a>
        <a href="#" class="nav">QUẢN LÝ ĐƠN HÀNG</a>
        <a href="#" class="nav">QUẢN LÝ LIÊN HỆ</a>
        <a href="#" class="nav">QUẢN LÝ TÀI KHOẢN</a>
        <div class="account">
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
  <main>
    <?php
        session_start();
        if(!isset($_SESSION['user'])){
			header("location:login.php");
		}
		echo "Xin Chào " .$_SESSION['user'];
		echo "<a href='logout.php'> Đăng xuất </a>";
	    require_once("ketnoi.php");

	    $sql="select * from theloai";

	    $kq=mysqli_query($conn, $sql);
    ?>
    <table>
        <tr>
          <th>ID</th>
          <th>Danh mục</th>
          <th>Cập nhật</th>
          <th>Xóa</th>
        </tr>
      <a href="themmoi.php">Thêm sản phẩm</a>
      <?php 
			while($row = mysqli_fetch_assoc($kq))
			{
		 ?>
		<tr>
			<td>
				<?php 
				echo $row["id"]
			 ?>
			</td>
			<td>
				<?php 
				echo $row["danhMuc"]
			 ?>
			</td>
			<td><a href="capnhat.php?id=<?php echo $row['id'] ?>">Cập nhật</a> </td>
			<td><a href="xoa.php?id=<?php echo $row['id'] ?>">Xoá</a> </td>
		</tr>
		<?php
		}
		mysqli_close($conn);
	    ?>
    </table>
    <a href="themmoi.php" class="add">Thêm mới danh mục</a>
  </main>
      <!-- Footer -->
     <footer class="footer">
     <p>© 2025 Quản lý cửa hàng. All rights reserved.</p>
    </footer>
</body>
</html>