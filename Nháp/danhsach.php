<!DOCTYPE html>
<html>
<head>
	<meta charset="utf-8">
	<meta name="viewport" content="width=device-width, initial-scale=1">
	<title>Danh sách thể loại</title>
</head>
<body>
<?php
	$server = "localhost";
	$username = "root";
    $password = "";
    $db = "example";
    $conn = mysqli_connect($server, $username, $password, $db) or die("Kết nối CSDL thất bại");

    mysqli_set_charset($conn, "utf8");
    $sql = "select * from theloai";
	$kq=mysqli_query($conn, $sql);
	$row = mysqli_fetch_assoc($kq);
?>

	<table border="1">
		<tr>
			<td>Tên thể loại</td>
			<td>Thứ tự</td>
			<td>Ẩn hiện</td>
			<td colspan="2"><a href="#">Thêm</a></td>
		</tr>
		<tr>
			<td>a</td>
			<td>1</td>
			<td>Ẩn</td>
			<td><a href="#">Cập nhật</a> </td>
			<td><a href="#">Xóa</a> </td>
		</tr>
		<tr>
			<td>b</td>
			<td>2</td>
			<td>Ẩn</td>
			<td><a href="#">Cập nhật</a> </td>
			<td><a href="#">Xóa</a> </td>
		</tr>
		<tr>
			<td>c</td>
			<td>3</td>
			<td>Hiện</td>
			<td><a href="#">Cập nhật</a> </td>
			<td><a href="#">Xóa</a> </td>
		</tr>
	</table>
</body>
</html>