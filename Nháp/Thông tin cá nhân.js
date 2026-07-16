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

  // Mock Admin Profile Data
  let adminProfile = {
    image: '', // Base64 or URL, empty for placeholder
    name: 'Nguyễn Văn Admin',
    jobTitle: 'Quản trị viên hệ thống',
    citizenId: '123456789012',
    email: 'admin@milo.vn',
    phone: '0901234567',
    address: '123 Đường Milo, TP. Biên Hòa, Đồng Nai',
    dob: '1985-01-01',
    department: 'Kinh doanh'
  };

  // Render Profile Info
  function renderProfile() {
    document.getElementById('display-image').src = adminProfile.image || '/Nháp/i.jpg';
    document.getElementById('display-name').textContent = adminProfile.name;
    document.getElementById('display-job-title').textContent = adminProfile.jobTitle || 'Chưa cung cấp';
    document.getElementById('display-citizen-id').textContent = adminProfile.citizenId;
    document.getElementById('display-email').textContent = adminProfile.email;
    document.getElementById('display-phone').textContent = adminProfile.phone || 'Chưa cung cấp';
    document.getElementById('display-address').textContent = adminProfile.address || 'Chưa cung cấp';
    document.getElementById('display-dob').textContent = adminProfile.dob || 'Chưa cung cấp';
    document.getElementById('display-department').textContent = adminProfile.department || 'Chưa cung cấp';
  }

  // Show Edit Form
  function showEditForm() {
    document.getElementById('profile-info').style.display = 'none';
    document.getElementById('profile-form').classList.add('active');
    document.getElementById('profile-name').value = adminProfile.name;
    document.getElementById('profile-job-title').value = adminProfile.jobTitle || '';
    document.getElementById('profile-citizen-id').value = adminProfile.citizenId;
    document.getElementById('profile-email').value = adminProfile.email;
    document.getElementById('profile-phone').value = adminProfile.phone || '';
    document.getElementById('profile-address').value = adminProfile.address || '';
    document.getElementById('profile-dob').value = adminProfile.dob || '';
    document.getElementById('profile-department').value = adminProfile.department || '';
    document.getElementById('profile-image').value = ''; // Reset file input
  }

  // Handle Image Upload
  function handleImageUpload(event) {
    const file = event.target.files[0];
    if (file) {
      const reader = new FileReader();
      reader.onload = function(e) {
        adminProfile.image = e.target.result; // Store base64
        renderProfile();
      };
      reader.readAsDataURL(file);
    }
  }

  // Save Profile
  function saveProfile() {
    const name = document.getElementById('profile-name').value.trim();
    const jobTitle = document.getElementById('profile-job-title').value.trim();
    const citizenId = document.getElementById('profile-citizen-id').value.trim();
    const email = document.getElementById('profile-email').value.trim();
    const phone = document.getElementById('profile-phone').value.trim();
    const address = document.getElementById('profile-address').value.trim();
    const dob = document.getElementById('profile-dob').value;
    const department = document.getElementById('profile-department').value.trim();

    const requiredFields = [
      { id: 'profile-name', value: name, label: 'Họ và Tên' },
      { id: 'profile-citizen-id', value: citizenId, label: 'Căn cước công dân' },
      { id: 'profile-email', value: email, label: 'Email' }
    ];

    let isValid = true;
    requiredFields.forEach(field => {
      if (!field.value) {
        isValid = false;
        document.getElementById(field.id).style.borderColor = 'red';
        alert(`Vui lòng điền ${field.label}.`);
      } else {
        document.getElementById(field.id).style.borderColor = '#e0e0e0';
      }
    });

    // Email validation
    const emailRegex = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
    if (isValid && !emailRegex.test(email)) {
      isValid = false;
      document.getElementById('profile-email').style.borderColor = 'red';
      alert('Vui lòng nhập email hợp lệ.');
    }

    // Citizen ID validation (12 digits)
    const citizenIdRegex = /^\d{12}$/;
    if (isValid && !citizenIdRegex.test(citizenId)) {
      isValid = false;
      document.getElementById('profile-citizen-id').style.borderColor = 'red';
      alert('Căn cước công dân phải có đúng 12 chữ số.');
    }

    if (isValid) {
      adminProfile = { image: adminProfile.image, name, jobTitle, citizenId, email, phone, address, dob, department };
      renderProfile();
      document.getElementById('profile-info').style.display = 'block';
      document.getElementById('profile-form').classList.remove('active');
      alert('Thông tin cá nhân đã được cập nhật!');
      // Replace with API call in production, e.g.:
      /*
      fetch('/api/admin/profile', {
        method: 'PUT',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({ image: adminProfile.image, name, jobTitle, citizenId, email, phone, address, dob, department })
      })
      .then(response => response.json())
      .then(data => {
        adminProfile = { image: adminProfile.image, name, jobTitle, citizenId, email, phone, address, dob, department };
        renderProfile();
        document.getElementById('profile-info').style.display = 'block';
        document.getElementById('profile-form').classList.remove('active');
        alert('Thông tin cá nhân đã được cập nhật!');
      })
      .catch(error => alert('Lỗi khi cập nhật thông tin: ' + error));
      */
    }
  }

  // Cancel Edit
  function cancelEdit() {
    document.getElementById('profile-info').style.display = 'block';
    document.getElementById('profile-form').classList.remove('active');
    document.getElementById('profile-name').style.borderColor = '#e0e0e0';
    document.getElementById('profile-citizen-id').style.borderColor = '#e0e0e0';
    document.getElementById('profile-email').style.borderColor = '#e0e0e0';
  }

  // Initial Setup
  document.getElementById('profile-image').addEventListener('change', handleImageUpload);
  renderProfile();