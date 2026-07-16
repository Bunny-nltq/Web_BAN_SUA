const FILTERS = [
  { key: "energy", label: "BỔ SUNG NĂNG LƯỢNG", color: "#0aad51" },
  { key: "breakfast", label: "BỮA SÁNG", color: "#aaa740" },
  { key: "low_sugar", label: "ÍT ĐƯỜNG", color: "#19b775" },
  { key: "sport", label: "THỂ THAO", color: "#314038" },
];

const PRODUCTS = [
  {
    name: "MILO ÍT ĐƯỜNG 110ML",
    image: "https://www.nestlemilo.com.vn/sites/default/files/styles/product_thumbnail/public/milo-product-110ml_3.png",
    tags: ["low_sugar"],
    type: "Uống liền",
    desc: "MILO Ít Đường cho phép trẻ nhỏ giảm 25% đường so với MILO thường nhưng vẫn giữ nguyên hương vị thơm ngon đặc trưng được yêu thích.",
  },
  {
    name: "MILO BỘT GÓI 1KG",
    image: "https://www.nestlemilo.com.vn/sites/default/files/styles/product_thumbnail/public/2023-08/milo-product-pouch-1kg-450x450.png",
    tags: ["breakfast"],
    type: "Bột",
    desc: "MILO Bột gói tiết kiệm là lựa chọn hoàn hảo dành cho các nhà hàng, khách sạn, phục vụ nhiều cho khách hàng gia đình, quán ăn, trường học, câu lạc bộ. Thích hợp sử dụng trong bữa sáng của trẻ cùng MILO.",
  },
  {
    name: "MILO HỘP ÍT ĐƯỜNG",
    image: "https://www.nestlemilo.com.vn/sites/default/files/styles/product_thumbnail/public/2023-08/milo-product-box-180ml-450x450.png",
    tags: ["low_sugar"],
    type: "Uống liền",
    desc: "MILO hộp ít đường 180ml cung cấp đầy đủ dưỡng chất, cho con năng động xuyên suốt!",
  },
  {
    name: "MILO BỘT HŨ NHỰA",
    image: "https://www.nestlemilo.com.vn/sites/default/files/styles/product_thumbnail/public/2023-08/milo-product-jar-400g.png",
    tags: ["breakfast"],
    type: "Bột",
    desc: "Sữa bột MILO nguyên chất hộp 400g tiện dụng. Mẹ dễ dàng pha đúng ý bé thích!",
  },
  {
    name: "MILO BỘT HỘP GIẤY",
    image: "https://www.nestlemilo.com.vn/sites/default/files/styles/product_thumbnail/public/2023-08/milo-product-box-285g-450x450.png",
    tags: ["breakfast"],
    type: "Bột",
    desc: "Sữa bột MILO nguyên chất hộp 285g tiện dụng. Mẹ dễ dàng pha đúng ý bé thích!",
  },
  {
    name: "MILO HỘP UỐNG LIỀN",
    image: "https://www.nestlemilo.com.vn/sites/default/files/styles/product_thumbnail/public/2023-08/milo-product-box-180ml-450x450.png",
    tags: ["breakfast"],
    type: "Uống liền",
    desc: "MILO hộp uống liền, 180ml cung cấp đầy đủ dưỡng chất, cho con năng động xuyên suốt!",
  },
  {
    name: "MILO TEEN X2 PROTEIN CANXI (LON)",
    image: "https://www.nestlemilo.com.vn/sites/default/files/styles/product_thumbnail/public/2023-08/milo-product-teens-240ml-450x450.png",
    tags: ["energy"],
    type: "Uống liền",
    desc: "MILO Teen Protein & Canxi plus dạng lon 240ml, bổ sung dưỡng chất vượt trội.",
  },
  {
    name: "MILO UỐNG LIỀN 110ML",
    image: "https://www.nestlemilo.com.vn/sites/default/files/styles/product_thumbnail/public/milo-product-110ml_3.png",
    tags: ["energy"],
    type: "Uống liền",
    desc: "MILO hộp uống liền 110ml cung cấp đầy đủ dưỡng chất, cho con năng động xuyên suốt!",
  },
];

let selectedTag = null;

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
      <span class="milo-product-badge milo-badge-${prod.tags[0] || 'default'}">${badgeLabel}</span>
      <img src="${prod.image}" alt="${prod.name}">
      <h3>${prod.name}</h3>
      <div class="milo-prod-type">${prod.type}</div>
      <p>${prod.desc}</p>
    `;
    productList.appendChild(card);
  });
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