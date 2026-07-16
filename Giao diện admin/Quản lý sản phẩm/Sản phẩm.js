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

  // Mock Product Data
  let products = [
    {
      id: 1,
      name: 'MILO Ít Đường 110ml',
      category: 'ÍT ĐƯỜNG',
      price: 15000,
      stock: 500,
      image: '/img/Product/ID-110ml.png'
    },
    {
      id: 2,
      name: 'MILO Bột Gói 1kg',
      category: 'BỮA SÁNG ĐỦ CHẤT',
      price: 150000,
      stock: 200,
      image: '/img/Product/BSDC-Bột gói 1kg.png'
    }
  ];

  // Render Product Table
  function renderProducts() {
    const tableBody = document.getElementById('product-table');
    tableBody.innerHTML = '';
    products.forEach(product => {
      const row = document.createElement('tr');
      row.innerHTML = `
        <td>${product.id}</td>
        <td><img src="${product.image || '/img/placeholder.png'}" alt="${product.name}" class="product-image"></td>
        <td>${product.name}</td>
        <td>${product.category}</td>
        <td>${product.price.toLocaleString()} VND</td>
        <td>${product.stock}</td>
        <td class="table-actions">
          <button class="table-btn edit-btn" onclick="showEditForm(${product.id})">Sửa</button>
          <button class="table-btn delete-btn" onclick="deleteProduct(${product.id})">Xóa</button>
        </td>
      `;
      tableBody.appendChild(row);
    });
  }

  // Show Add Form
  function showAddForm() {
    document.getElementById('add-form').classList.add('active');
    document.getElementById('edit-form').classList.remove('active');
    document.getElementById('add-name').value = '';
    document.getElementById('add-category').value = 'BỔ SUNG NĂNG LƯỢNG';
    document.getElementById('add-price').value = '';
    document.getElementById('add-stock').value = '';
    document.getElementById('add-image').value = '';
  }

  // Show Edit Form
  function showEditForm(id) {
    const product = products.find(p => p.id === id);
    if (product) {
      document.getElementById('edit-form').classList.add('active');
      document.getElementById('add-form').classList.remove('active');
      document.getElementById('edit-id').value = product.id;
      document.getElementById('edit-name').value = product.name;
      document.getElementById('edit-category').value = product.category;
      document.getElementById('edit-price').value = product.price;
      document.getElementById('edit-stock').value = product.stock;
      document.getElementById('edit-image').value = product.image || '';
    }
  }

  // Hide Forms
  function hideForms() {
    document.getElementById('add-form').classList.remove('active');
    document.getElementById('edit-form').classList.remove('active');
  }

  // Add Product
  function addProduct() {
    const name = document.getElementById('add-name').value.trim();
    const category = document.getElementById('add-category').value;
    const price = parseFloat(document.getElementById('add-price').value);
    const stock = parseInt(document.getElementById('add-stock').value);
    const image = document.getElementById('add-image').value.trim();

    const requiredFields = [
      { id: 'add-name', value: name },
      { id: 'add-price', value: price },
      { id: 'add-stock', value: stock }
    ];

    let isValid = true;
    requiredFields.forEach(field => {
      if (!field.value || (typeof field.value === 'number' && field.value < 0)) {
        isValid = false;
        document.getElementById(field.id).style.borderColor = 'red';
      } else {
        document.getElementById(field.id).style.borderColor = '#e0e0e0';
      }
    });

    if (isValid) {
      const newProduct = {
        id: products.length ? Math.max(...products.map(p => p.id)) + 1 : 1,
        name,
        category,
        price,
        stock,
        image
      };
      products.push(newProduct);
      renderProducts();
      hideForms();
      alert('Sản phẩm đã được thêm thành công!');
      // Replace with API call in production
    } else {
      alert('Vui lòng điền đầy đủ và chính xác các trường bắt buộc.');
    }
  }

  // Update Product
  function updateProduct() {
    const id = parseInt(document.getElementById('edit-id').value);
    const name = document.getElementById('edit-name').value.trim();
    const category = document.getElementById('edit-category').value;
    const price = parseFloat(document.getElementById('edit-price').value);
    const stock = parseInt(document.getElementById('edit-stock').value);
    const image = document.getElementById('edit-image').value.trim();

    const requiredFields = [
      { id: 'edit-name', value: name },
      { id: 'edit-price', value: price },
      { id: 'edit-stock', value: stock }
    ];

    let isValid = true;
    requiredFields.forEach(field => {
      if (!field.value || (typeof field.value === 'number' && field.value < 0)) {
        isValid = false;
        document.getElementById(field.id).style.borderColor = 'red';
      } else {
        document.getElementById(field.id).style.borderColor = '#e0e0e0';
      }
    });

    if (isValid) {
      const index = products.findIndex(p => p.id === id);
      if (index !== -1) {
        products[index] = { id, name, category, price, stock, image };
        renderProducts();
        hideForms();
        alert('Sản phẩm đã được cập nhật thành công!');
        // Replace with API call in production
      }
    } else {
      alert('Vui lòng điền đầy đủ và chính xác các trường bắt buộc.');
    }
  }

  // Delete Product
  function deleteProduct(id) {
    if (confirm('Bạn có chắc muốn xóa sản phẩm này?')) {
      products = products.filter(p => p.id !== id);
      renderProducts();
      alert('Sản phẩm đã được xóa!');
      // Replace with API call in production
    }
  }

  // Filter Products
  function filterProducts() {
    const search = document.querySelector('.search-input').value.toLowerCase();
    const category = document.querySelector('.filter-select').value;
    const tableBody = document.getElementById('product-table');
    tableBody.innerHTML = '';

    const filteredProducts = products.filter(product => {
      const matchesSearch = product.name.toLowerCase().includes(search);
      const matchesCategory = category === 'all' || product.category === category;
      return matchesSearch && matchesCategory;
    });

    filteredProducts.forEach(product => {
      const row = document.createElement('tr');
      row.innerHTML = `
        <td>${product.id}</td>
        <td><img src="${product.image || '/img/placeholder.png'}" alt="${product.name}" class="product-image"></td>
        <td>${product.name}</td>
        <td>${product.category}</td>
        <td>${product.price.toLocaleString()} VND</td>
        <td>${product.stock}</td>
        <td class="table-actions">
          <button class="table-btn edit-btn" onclick="showEditForm(${product.id})">Sửa</button>
          <button class="table-btn delete-btn" onclick="deleteProduct(${product.id})">Xóa</button>
        </td>
      `;
      tableBody.appendChild(row);
    });
  }

  // Initial Render
  renderProducts();