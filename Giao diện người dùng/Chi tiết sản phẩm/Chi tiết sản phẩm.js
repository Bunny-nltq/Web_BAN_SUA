let cart = [];

function addToCart(productName, productPrice) {
  cart.push({ name: productName, price: productPrice });
  renderCart();
}

function renderCart() {
  const cartItemsContainer = document.getElementById('cart-items');
  cartItemsContainer.innerHTML = '';

  if (cart.length === 0) {
    cartItemsContainer.innerHTML = '<div class="cart-empty">Chưa có sản phẩm trong giỏ hàng</div>';
  } else {
    cart.forEach(item => {
      const cartItem = document.createElement('div');
      cartItem.className = 'cart-item';
      cartItem.innerHTML = `
        <span class="cart-item-name">${item.name}</span>
        <span class="cart-item-price">${item.price.toLocaleString('vi-VN')} VND</span>
      `;
      cartItemsContainer.appendChild(cartItem);
    });
  }
}

// Mega Menu Image Hover
document.querySelectorAll('.submenu-2 ul li a').forEach(item => {
  item.addEventListener('mouseenter', () => {
    const imageContainer = document.querySelector('.image-container');
    const image = document.getElementById('mega-menu-image');
    const imageSrc = item.getAttribute('data-image');
    image.src = imageSrc;
    imageContainer.classList.add('active');
  });
  item.addEventListener('mouseleave', () => {
    const imageContainer = document.querySelector('.image-container');
    if (!document.querySelector('.submenu-2:hover')) {
      imageContainer.classList.remove('active');
    }
  });
});

// Initial render
renderCart();