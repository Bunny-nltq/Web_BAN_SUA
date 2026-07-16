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
  
      // Cart Functionality
      const cartTable = document.getElementById('cart-table');
      const totalPriceElement = document.getElementById('cart-total-price');
  
      function updateTotalPrice() {
        const items = document.querySelectorAll('.cart-item');
        let total = 0;
        items.forEach(item => {
          const priceText = item.querySelector('.cart-price').textContent;
          const price = parseFloat(priceText.replace(/[^0-9]/g, '')) / 100;
          const quantity = parseInt(item.querySelector('.quantity-input').value);
          total += price * quantity;
        });
        totalPriceElement.textContent = `${total.toLocaleString()} VND`;
      }
  
      cartTable.addEventListener('click', (e) => {
        if (e.target.closest('.quantity-increase')) {
          const input = e.target.closest('.cart-quantity').querySelector('.quantity-input');
          input.value = parseInt(input.value) + 1;
          updateTotalPrice();
        }
  
        if (e.target.closest('.quantity-decrease')) {
          const input = e.target.closest('.cart-quantity').querySelector('.quantity-input');
          if (parseInt(input.value) > 1) {
            input.value = parseInt(input.value) - 1;
            updateTotalPrice();
          }
        }
  
        if (e.target.closest('.cart-remove')) {
          const item = e.target.closest('.cart-item');
          item.remove();
          updateTotalPrice();
          if (!document.querySelector('.cart-item')) {
            cartTable.innerHTML = '<div class="cart-empty-message">Giỏ hàng của bạn đang trống.</div>';
          }
        }
      });
  
      cartTable.addEventListener('change', (e) => {
        if (e.target.classList.contains('quantity-input')) {
          if (e.target.value < 1) e.target.value = 1;
          updateTotalPrice();
        }
      });
  
      updateTotalPrice();