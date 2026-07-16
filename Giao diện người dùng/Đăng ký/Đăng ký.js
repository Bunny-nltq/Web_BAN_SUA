// ====================== HIỂN THỊ SUBMENU-2 KHI HOVER ======================
document.querySelectorAll('.submenu-1 ul li').forEach((item) => {
  const submenu2 = item.querySelector('.submenu-2');
  if (submenu2) {
    item.addEventListener('mouseenter', () => {
      submenu2.style.display = 'block';
      submenu2.style.opacity = '1';
    });
    item.addEventListener('mouseleave', () => {
      submenu2.style.display = 'none';
      submenu2.style.opacity = '0';
    });
  }
});

// ====================== HIỂN THỊ HÌNH ẢNH KHI HOVER MENU CON ======================
document.querySelectorAll('.submenu-2 a[data-image]').forEach(link => {
  link.addEventListener('mouseenter', function () {
    const megaMenu = this.closest('.mega-menu');
    const imageContainer = megaMenu.querySelector('.image-container');
    const img = imageContainer.querySelector('img');
    const imagePath = this.dataset.image;

    if (imagePath) {
      img.onerror = () => {
        img.src = "img/logo.png"; // fallback nếu ảnh lỗi
      };
      img.src = imagePath;
      imageContainer.classList.add('active');
    }
  });

  link.addEventListener('mouseleave', function () {
    const megaMenu = this.closest('.mega-menu');
    const imageContainer = megaMenu.querySelector('.image-container');
    if (!megaMenu.querySelector('.submenu-2:hover')) {
      imageContainer.classList.remove('active');
    }
  });
});

// ====================== GIỮ ẢNH HIỂN THỊ KHI HOVER SUBMENU-2 ======================
document.querySelectorAll('.submenu-2').forEach(submenu => {
  submenu.addEventListener('mouseenter', function () {
    const imageContainer = this.closest('.mega-menu').querySelector('.image-container');
    const img = imageContainer.querySelector('img');
    if (img.src && !imageContainer.classList.contains('active')) {
      imageContainer.classList.add('active');
    }
  });

  submenu.addEventListener('mouseleave', function () {
    const imageContainer = this.closest('.mega-menu').querySelector('.image-container');
    imageContainer.classList.remove('active');
  });
});

// ====================== XỬ LÝ FORM ĐĂNG KÝ ======================
document.getElementById('register-form').addEventListener('submit', function(e) {
  e.preventDefault();
  
  const fullName = document.getElementById('fullName').value.trim();
  const email = document.getElementById('email').value.trim();
  const password = document.getElementById('password').value;
  const confirmPassword = document.getElementById('confirmPassword').value;
  const agreeTerms = document.getElementById('agreeTerms').checked;
  const errorContainer = document.getElementById('error-container');
  
  errorContainer.style.display = 'none';
  errorContainer.textContent = '';
  
  // Kiểm tra các trường
  if (!fullName) {
    showError('Vui lòng nhập họ và tên');
    return;
  }
  
  if (!email) {
    showError('Vui lòng nhập email hoặc số điện thoại');
    return;
  }
  
  const emailRegex = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
  const phoneRegex = /^[0-9]{10,11}$/;
  if (!emailRegex.test(email) && !phoneRegex.test(email)) {
    showError('Email hoặc số điện thoại không hợp lệ');
    return;
  }
  
  if (!password) {
    showError('Vui lòng nhập mật khẩu');
    return;
  }
  
  if (password.length < 6) {
    showError('Mật khẩu phải có ít nhất 6 ký tự');
    return;
  }
  
  if (password !== confirmPassword) {
    showError('Mật khẩu xác nhận không khớp');
    return;
  }
  
  if (!agreeTerms) {
    showError('Vui lòng đồng ý với điều khoản sử dụng');
    return;
  }
  
  console.log('Đăng ký thành công:', { fullName, email, password });
  alert('Đăng ký thành công!');
  this.reset();
  
  function showError(message) {
    errorContainer.textContent = message;
    errorContainer.style.display = 'block';
  }
});
