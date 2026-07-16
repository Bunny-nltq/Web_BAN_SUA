// JavaScript để xử lý hiển thị submenu-2 khi click vào submenu-1
document.querySelectorAll('.submenu-1 ul li').forEach((item) => {
  item.addEventListener('click', (e) => {
    const submenu2 = item.querySelector('.submenu-2');
    if (submenu2) {
      submenu2.style.display = submenu2.style.display === 'block' ? 'none' : 'block';
    }
  });
});

// JavaScript để xử lý hiển thị hình ảnh khi hover vào submenu-2
document.querySelectorAll('.submenu-2 a[data-image]').forEach(link => {
  link.addEventListener('mouseenter', function() {
    const megaMenu = this.closest('.mega-menu');
    const imageContainer = megaMenu.querySelector('.image-container');
    const img = imageContainer.querySelector('img');
    img.src = this.dataset.image;
    imageContainer.classList.add('active');
  });

  link.addEventListener('mouseleave', function() {
    const megaMenu = this.closest('.mega-menu');
    const imageContainer = megaMenu.querySelector('.image-container');
    if (!megaMenu.querySelector('.submenu-2:hover')) {
      imageContainer.classList.remove('active');
    }
  });
});

// Giữ image-container hiển thị khi hover vào submenu-2
document.querySelectorAll('.submenu-2').forEach(submenu => {
  submenu.addEventListener('mouseenter', function() {
    const imageContainer = this.closest('.mega-menu').querySelector('.image-container');
    if (imageContainer.querySelector('img').src) {
      imageContainer.classList.add('active');
    }
  });

  submenu.addEventListener('mouseleave', function() {
    const imageContainer = this.closest('.mega-menu').querySelector('.image-container');
    imageContainer.classList.remove('active');
  });
});