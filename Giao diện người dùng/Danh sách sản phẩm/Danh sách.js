const FILTERS = [
  { key: "energy", label: "BỔ SUNG NĂNG LƯỢNG", color: "#0aad51" },
  { key: "breakfast", label: "BỮA SÁNG", color: "#aaa740" },
  { key: "low_sugar", label: "ÍT ĐƯỜNG", color: "#19b775" }
];

const PRODUCTS = [
  {
    name: "MILO ÍT ĐƯỜNG 110ML",
    image: "/img/Product/ID-110ml.png",
    tags: ["low_sugar"],
    type: "Uống liền",
    desc: "MILO Ít Đường cho phép trẻ nhỏ giảm 25% đường so với MILO thường nhưng vẫn giữ nguyên hương vị thơm ngon đặc trưng được yêu thích.",
    price: 7000
  },
  {
    name: "MILO BỘT GÓI 1KG",
    image: "/img/Product/BSDC-Bột gói 1kg.png",
    tags: ["breakfast"],
    type: "Bột",
    desc: "MILO Bột gói tiết kiệm là lựa chọn hoàn hảo dành cho các nhà hàng, khách sạn, phục vụ nhiều cho khách hàng gia đình, quán ăn, trường học, câu lạc bộ. Thích hợp sử dụng trong bữa sáng của trẻ cùng MILO.",
    price: 220000
  },
  {
    name: "MILO HỘP ÍT ĐƯỜNG",
    image: "/img/Product/ID- hộp.png",
    tags: ["low_sugar"],
    type: "Uống liền",
    desc: "MILO hộp ít đường 180ml cung cấp đầy đủ dưỡng chất, cho con năng động xuyên suốt!",
    price: 9000
  },
  {
    name: "MILO BỘT HŨ NHỰA",
    image: "/img/Product/BSDC-Bột hũ nhựa.png",
    tags: ["breakfast"],
    type: "Bột",
    desc: "Sữa bột MILO nguyên chất hộp 400g tiện dụng. Mẹ dễ dàng pha đúng ý bé thích!",
    price: 95000
  },
  {
    name: "MILO BỘT HỘP GIẤY",
    image: "/img/Product/BSDC-Bột Hộp Giấy.png",
    tags: ["breakfast"],
    type: "Bột",
    desc: "Sữa bột MILO nguyên chất hộp 285g tiện dụng. Mẹ dễ dàng pha đúng ý bé thích!",
    price: 70000
  },
  {
    name: "MILO HỘP UỐNG LIỀN",
    image: "/img/Product/BSDC-Hộp uống liền.png",
    tags: ["breakfast"],
    type: "Uống liền",
    desc: "MILO hộp uống liền, 180ml cung cấp đầy đủ dưỡng chất, cho con năng động xuyên suốt!",
    price: 9000
  },
  {
    name: "MILO TEEN X2 PROTEIN CANXI (LON)",
    image: "/img/Product/BSNL-teen x2 protein canxi(lon).png",
    tags: ["energy"],
    type: "Uống liền",
    desc: "MILO Teen Protein & Canxi plus dạng lon 240ml, bổ sung dưỡng chất vượt trội.",
    price: 12000
  },
  {
    name: "MILO UỐNG LIỀN 110ML",
    image: "/img/Product/BSNL- uống liền 110ml.png",
    tags: ["energy"],
    type: "Uống liền",
    desc: "MILO hộp uống liền 110ml cung cấp đầy đủ dưỡng chất, cho con năng động xuyên suốt!",
    price: 7000
  },
];

let selectedTag = null;
let cart = [];

function renderFilters() {
  const filterContainer = document.querySelector('.milo-filters');
  filterContainer.innerHTML = '';
  FILTERS.forEach(filter => {
    const button = document.createElement('button');
    button.className = `milo-filter-btn${selectedTag === filter.key ? ' selected' : ''}`;
    button.textContent = filter.label;
    if (selectedTag === filter.key) {
      button.style.background = filter.color;
      button.style.color = '#fff';
    }
    button.addEventListener('click', () => {
      selectedTag = selectedTag === filter.key ? null : filter.key;
      renderFilters();
      renderProducts();
    });
    filterContainer.appendChild(button);
  });
}

function renderProducts() {
  const productList = document.getElementById('products-list');
  const productCount = document.getElementById('product-count');
  const filteredProducts = selectedTag
    ? PRODUCTS.filter(p => p.tags.includes(selectedTag))
    : PRODUCTS;

  productCount.textContent = `${filteredProducts.length} sản phẩm được tìm thấy:`;
  productList.innerHTML = '';

  filteredProducts.forEach(prod => {
    const card = document.createElement('div');
    card.className = 'milo-product-card';
    const badgeLabel = FILTERS.find(f => f.key === prod.tags[0])?.label || 'MILO';
    card.innerHTML = `
      <img src="${prod.image}" alt="${prod.name}">
      <span class="milo-product-badge milo-badge-${prod.tags[0] || 'default'}">${badgeLabel}</span>
      <h3>${prod.name}</h3>
      <div class="milo-prod-type">${prod.type}</div>
      <p>${prod.desc}</p>
      <p class="milo-product-price"><strong>Giá: ${prod.price.toLocaleString('vi-VN')} VND</strong></p>
      <button class="add-to-cart-btn" onclick="addToCart('${prod.name}', ${prod.price})">
        <i class="fas fa-cart-plus"></i> Thêm vào giỏ
      </button>
    `;
    productList.appendChild(card);
  });
}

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
renderFilters();
renderProducts();
renderCart();