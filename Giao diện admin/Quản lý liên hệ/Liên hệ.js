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

  // Mock Contact Messages Data
  let messages = [
    {
      id: 1,
      name: 'Nguyễn Văn A',
      email: 'nguyenvana@example.com',
      subject: 'Hỏi về sản phẩm MILO',
      message: 'Tôi muốn biết thêm về thành phần dinh dưỡng của MILO Ít Đường.'
    },
    {
      id: 2,
      name: 'Trần Thị B',
      email: 'tranthib@example.com',
      subject: 'Phản hồi dịch vụ',
      message: 'Dịch vụ giao hàng rất nhanh, cảm ơn Milo!'
    }
  ];

  // Render Messages Table
  function renderMessages() {
    const tableBody = document.getElementById('message-table');
    tableBody.innerHTML = '';
    messages.forEach(message => {
      const row = document.createElement('tr');
      row.innerHTML = `
        <td>${message.id}</td>
        <td>${message.name}</td>
        <td>${message.email}</td>
        <td>${message.subject}</td>
        <td>${message.message}</td>
        <td class="table-actions">
          <button class="table-btn view-btn" onclick="showMessageDetails(${message.id})">Xem</button>
          <button class="table-btn delete-btn" onclick="deleteMessage(${message.id})">Xóa</button>
        </td>
      `;
      tableBody.appendChild(row);
    });
  }

  // Filter Messages
  function filterMessages() {
    const search = document.querySelector('.search-input').value.toLowerCase();
    const tableBody = document.getElementById('message-table');
    tableBody.innerHTML = '';

    const filteredMessages = messages.filter(message => {
      return (
        message.name.toLowerCase().includes(search) ||
        message.subject.toLowerCase().includes(search)
      );
    });

    filteredMessages.forEach(message => {
      const row = document.createElement('tr');
      row.innerHTML = `
        <td>${message.id}</td>
        <td>${message.name}</td>
        <td>${message.email}</td>
        <td>${message.subject}</td>
        <td>${message.message}</td>
        <td class="table-actions">
          <button class="table-btn view-btn" onclick="showMessageDetails(${message.id})">Xem</button>
          <button class="table-btn delete-btn" onclick="deleteMessage(${message.id})">Xóa</button>
        </td>
      `;
      tableBody.appendChild(row);
    });
  }

  // Show Message Details in Modal
  function showMessageDetails(id) {
    const message = messages.find(m => m.id === id);
    if (message) {
      const modalContent = document.getElementById('modal-content');
      modalContent.innerHTML = `
        <p><strong>Họ và Tên:</strong> ${message.name}</p>
        <p><strong>Email:</strong> ${message.email}</p>
        <p><strong>Chủ đề:</strong> ${message.subject}</p>
        <p><strong>Tin nhắn:</strong> ${message.message}</p>
      `;
      document.getElementById('message-modal').classList.add('active');
    }
  }

  // Close Modal
  function closeModal() {
    document.getElementById('message-modal').classList.remove('active');
  }

  // Delete Message
  function deleteMessage(id) {
    if (confirm('Bạn có chắc muốn xóa tin nhắn này?')) {
      messages = messages.filter(m => m.id !== id);
      renderMessages();
      alert('Tin nhắn đã được xóa!');
      // Replace with API call in production, e.g.:
      /*
      fetch(`/api/contact/${id}`, { method: 'DELETE' })
        .then(response => response.json())
        .then(data => {
          messages = messages.filter(m => m.id !== id);
          renderMessages();
          alert('Tin nhắn đã được xóa!');
        })
        .catch(error => alert('Lỗi khi xóa tin nhắn: ' + error));
      */
    }
  }

  // Initial Render
  renderMessages();