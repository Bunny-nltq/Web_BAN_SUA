// Mock User Data
let users = [
    {
      id: 1,
      name: 'Nguyễn Văn A',
      email: 'nguyenvana@example.com',
      role: 'Khách hàng',
      phone: '0123456789',
      address: '123 Đường Láng, Hà Nội'
    },
    {
      id: 2,
      name: 'Admin Milo',
      email: 'admin@milo.com',
      role: 'Quản trị viên',
      phone: '0987654321',
      address: '456 Đường Giải Phóng, Hà Nội'
    }
  ];

  // Render User Table
  function renderUsers() {
    const tableBody = document.getElementById('user-table');
    tableBody.innerHTML = '';
    users.forEach(user => {
      const row = document.createElement('tr');
      row.innerHTML = `
        <td>${user.id}</td>
        <td>${user.name}</td>
        <td>${user.email}</td>
        <td>${user.role}</td>
        <td class="table-actions">
          <button class="table-btn edit-btn" onclick="showEditForm(${user.id})">Sửa</button>
          <button class="table-btn delete-btn" onclick="deleteUser(${user.id})">Xóa</button>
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
    document.getElementById('add-email').value = '';
    document.getElementById('add-password').value = '';
    document.getElementById('add-role').value = 'Khách hàng';
    document.getElementById('add-phone').value = '';
    document.getElementById('add-address').value = '';
  }

  // Show Edit Form
  function showEditForm(id) {
    const user = users.find(u => u.id === id);
    if (user) {
      document.getElementById('edit-form').classList.add('active');
      document.getElementById('add-form').classList.remove('active');
      document.getElementById('edit-id').value = user.id;
      document.getElementById('edit-name').value = user.name;
      document.getElementById('edit-email').value = user.email;
      document.getElementById('edit-role').value = user.role;
      document.getElementById('edit-phone').value = user.phone || '';
      document.getElementById('edit-address').value = user.address || '';
      document.getElementById('edit-reset-password').value = '';
    }
  }

  // Hide Forms
  function hideForms() {
    document.getElementById('add-form').classList.remove('active');
    document.getElementById('edit-form').classList.remove('active');
  }

  // Validate Email
  function isValidEmail(email) {
    return /^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email);
  }

  // Add User
  function addUser() {
    const name = document.getElementById('add-name').value.trim();
    const email = document.getElementById('add-email').value.trim();
    const password = document.getElementById('add-password').value;
    const role = document.getElementById('add-role').value;
    const phone = document.getElementById('add-phone').value.trim();
    const address = document.getElementById('add-address').value.trim();

    const requiredFields = [
      { id: 'add-name', value: name },
      { id: 'add-email', value: email },
      { id: 'add-password', value: password }
    ];

    let isValid = true;
    requiredFields.forEach(field => {
      if (!field.value) {
        isValid = false;
        document.getElementById(field.id).style.borderColor = 'red';
      } else {
        document.getElementById(field.id).style.borderColor = '#e0e0e0';
      }
    });

    if (!isValidEmail(email)) {
      isValid = false;
      document.getElementById('add-email').style.borderColor = 'red';
    }

    if (password.length < 6) {
      isValid = false;
      document.getElementById('add-password').style.borderColor = 'red';
    }

    if (isValid) {
      const newUser = {
        id: users.length ? Math.max(...users.map(u => u.id)) + 1 : 1,
        name,
        email,
        role,
        phone,
        address
      };
      users.push(newUser);
      renderUsers();
      hideForms();
      alert('Người dùng đã được thêm thành công!');
      // Replace with API call to create user with hashed password
    } else {
      alert('Vui lòng điền đầy đủ và chính xác các trường bắt buộc. Email phải hợp lệ và mật khẩu phải có ít nhất 6 ký tự.');
    }
  }

  // Update User
  function updateUser() {
    const id = parseInt(document.getElementById('edit-id').value);
    const name = document.getElementById('edit-name').value.trim();
    const email = document.getElementById('edit-email').value.trim();
    const role = document.getElementById('edit-role').value;
    const phone = document.getElementById('edit-phone').value.trim();
    const address = document.getElementById('edit-address').value.trim();
    const resetPassword = document.getElementById('edit-reset-password').value;

    const requiredFields = [
      { id: 'edit-name', value: name },
      { id: 'edit-email', value: email }
    ];

    let isValid = true;
    requiredFields.forEach(field => {
      if (!field.value) {
        isValid = false;
        document.getElementById(field.id).style.borderColor = 'red';
      } else {
        document.getElementById(field.id).style.borderColor = '#e0e0e0';
      }
    });

    if (!isValidEmail(email)) {
      isValid = false;
      document.getElementById('edit-email').style.borderColor = 'red';
    }

    if (resetPassword && resetPassword.length < 6) {
      isValid = false;
      document.getElementById('edit-reset-password').style.borderColor = 'red';
    } else {
      document.getElementById('edit-reset-password').style.borderColor = '#e0e0e0';
    }

    if (isValid) {
      const index = users.findIndex(u => u.id === id);
      if (index !== -1) {
        users[index] = { id, name, email, role, phone, address };
        renderUsers();
        hideForms();
        alert('Người dùng đã được cập nhật thành công!' + (resetPassword ? ' Mật khẩu đã được đặt lại.' : ''));
        // Replace with API call to update user and reset password if provided
      }
    } else {
      alert('Vui lòng điền đầy đủ và chính xác các trường bắt buộc. Email phải hợp lệ và mật khẩu mới (nếu có) phải có ít nhất 6 ký tự.');
    }
  }

  // Delete User
  function deleteUser(id) {
    if (confirm('Bạn có chắc muốn xóa người dùng này?')) {
      users = users.filter(u => u.id !== id);
      renderUsers();
      alert('Người dùng đã được xóa!');
      // Replace with API call to delete user
    }
  }

  // Filter Users
  function filterUsers() {
    const search = document.querySelector('.search-input').value.toLowerCase();
    const role = document.querySelector('.filter-select').value;
    const tableBody = document.getElementById('user-table');
    tableBody.innerHTML = '';

    const filteredUsers = users.filter(user => {
      const matchesSearch = user.name.toLowerCase().includes(search) || user.email.toLowerCase().includes(search);
      const matchesRole = role === 'all' || user.role === role;
      return matchesSearch && matchesRole;
    });

    filteredUsers.forEach(user => {
      const row = document.createElement('tr');
      row.innerHTML = `
        <td>${user.id}</td>
        <td>${user.name}</td>
        <td>${user.email}</td>
        <td>${user.role}</td>
        <td class="table-actions">
          <button class="table-btn edit-btn" onclick="showEditForm(${user.id})">Sửa</button>
          <button class="table-btn delete-btn" onclick="deleteUser(${user.id})">Xóa</button>
        </td>
      `;
      tableBody.appendChild(row);
    });
  }

  // Initial Render
  renderUsers();