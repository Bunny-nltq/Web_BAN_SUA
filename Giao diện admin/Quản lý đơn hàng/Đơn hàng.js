let orders = [
    {
      id: 1,
      orderNumber: '#001',
      customer: 'Nguyễn Văn A',
      email: 'nguyenvana@example.com',
      phone: '0123456789',
      address: '123 Đường Láng, Hà Nội',
      total: 165000,
      status: 'Chờ xử lý',
      date: '2025-05-01',
      items: [
        { name: 'MILO Ít Đường 110ml', quantity: 10, price: 15000, total: 150000 },
        { name: 'Phí vận chuyển', quantity: 1, price: 15000, total: 15000 }
      ]
    },
    {
      id: 2,
      orderNumber: '#002',
      customer: 'Trần Thị B',
      email: 'tranthib@example.com',
      phone: '0987654321',
      address: '456 Nguyễn Trãi, TP.HCM',
      total: 30000,
      status: 'Hoàn thành',
      date: '2025-04-30',
      items: [
        { name: 'MILO Ít Đường 110ml', quantity: 2, price: 15000, total: 30000 }
      ]
    }
  ];

  // Render Order Table
  function renderOrders() {
    const tableBody = document.getElementById('order-table');
    tableBody.innerHTML = '';
    orders.forEach(order => {
      const row = document.createElement('tr');
      row.innerHTML = `
        <td>${order.orderNumber}</td>
        <td>${order.customer}</td>
        <td>${order.email}</td>
        <td>${order.phone}</td>
        <td>${order.address}</td>
        <td>${order.total.toLocaleString()}</td>
        <td>${order.status}</td>
        <td>${order.date}</td>
        <td class="table-actions">
          <button class="table-btn edit-btn" onclick="showOrderForm(${order.id})">Xem/Sửa</button>
          <button class="table-btn delete-btn" onclick="deleteOrder(${order.id})">Xóa</button>
        </td>
      `;
      tableBody.appendChild(row);
    });
  }

  // Show Order Form
  function showOrderForm(id) {
    const order = orders.find(o => o.id === id);
    if (order) {
      document.getElementById('order-form').classList.add('active');
      document.getElementById('order-id').value = order.id;
      document.getElementById('order-number').value = order.orderNumber;
      document.getElementById('order-customer').value = order.customer;
      document.getElementById('order-email').value = order.email;
      document.getElementById('order-phone').value = order.phone;
      document.getElementById('order-address').value = order.address;
      document.getElementById('order-date').value = order.date;
      document.getElementById('order-total').value = order.total.toLocaleString() + ' VND';
      document.getElementById('order-status').value = order.status;

      const itemsBody = document.getElementById('order-items');
      itemsBody.innerHTML = '';
      order.items.forEach(item => {
        const row = document.createElement('tr');
        row.innerHTML = `
          <td>${item.name}</td>
          <td>${item.quantity}</td>
          <td>${item.price.toLocaleString()} VND</td>
          <td>${item.total.toLocaleString()} VND</td>
        `;
        itemsBody.appendChild(row);
      });
    }
  }

  // Hide Form
  function hideForm() {
    document.getElementById('order-form').classList.remove('active');
  }

  // Update Order
  function updateOrder() {
    const id = parseInt(document.getElementById('order-id').value);
    const status = document.getElementById('order-status').value;

    if (!status) {
      alert('Vui lòng chọn trạng thái đơn hàng.');
      document.getElementById('order-status').style.borderColor = 'red';
      return;
    }

    const index = orders.findIndex(o => o.id === id);
    if (index !== -1) {
      orders[index].status = status;
      renderOrders();
      hideForm();
      alert('Đơn hàng đã được cập nhật thành công!');
      // Replace with API call to update order status
    }
  }

  // Delete Order
  function deleteOrder(id) {
    if (confirm('Bạn có chắc muốn xóa đơn hàng này?')) {
      orders = orders.filter(o => o.id !== id);
      renderOrders();
      alert('Đơn hàng đã được xóa!');
      // Replace with API call to delete order
    }
  }

  // Filter Orders
  function filterOrders() {
    const search = document.querySelector('.search-input').value.toLowerCase();
    const status = document.querySelector('.filter-select').value;
    const tableBody = document.getElementById('order-table');
    tableBody.innerHTML = '';

    const filteredOrders = orders.filter(order => {
      const matchesSearch = 
        order.orderNumber.toLowerCase().includes(search) ||
        order.customer.toLowerCase().includes(search) ||
        order.email.toLowerCase().includes(search) ||
        order.phone.toLowerCase().includes(search) ||
        order.address.toLowerCase().includes(search);
      const matchesStatus = status === 'all' || order.status === status;
      return matchesSearch && matchesStatus;
    });

    filteredOrders.forEach(order => {
      const row = document.createElement('tr');
      row.innerHTML = `
        <td>${order.orderNumber}</td>
        <td>${order.customer}</td>
        <td>${order.email}</td>
        <td>${order.phone}</td>
        <td>${order.address}</td>
        <td>${order.total.toLocaleString()} VND</td>
        <td>${order.status}</td>
        <td>${order.date}</td>
        <td class="table-actions">
          <button class="table-btn edit-btn" onclick="showOrderForm(${order.id})">Xem/Sửa</button>
          <button class="table-btn delete-btn" onclick="deleteOrder(${order.id})">Xóa</button>
        </td>
      `;
      tableBody.appendChild(row);
    });
  }

  // Initial Render
  renderOrders();