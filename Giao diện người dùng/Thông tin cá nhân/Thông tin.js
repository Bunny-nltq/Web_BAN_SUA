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

  // User Info Form Functionality
  const userInfoForm = document.querySelector('.user-info-form');
  const editBtn = document.querySelector('.edit-btn');
  const saveBtn = document.querySelector('.save-btn:not(.password-fields .save-btn)');
  const cancelBtn = document.querySelector('.cancel-btn:not(.password-fields .cancel-btn)');
  const inputs = userInfoForm.querySelectorAll('input:not(.password-fields input)');
  const changePasswordBtn = document.querySelector('.change-password-btn');
  const passwordFields = document.querySelector('.password-fields');
  const passwordSaveBtn = document.querySelector('.password-fields .save-btn');
  const passwordCancelBtn = document.querySelector('.password-fields .cancel-btn');

  // Store initial values for cancel functionality
  const initialValues = {};
  inputs.forEach(input => {
    initialValues[input.id] = input.value;
  });

  // Toggle edit mode
  editBtn.addEventListener('click', () => {
    inputs.forEach(input => {
      input.disabled = false;
      input.style.backgroundColor = '#ffffff';
    });
    editBtn.style.display = 'none';
    saveBtn.style.display = 'inline-block';
    cancelBtn.style.display = 'inline-block';
  });

  // Cancel edit mode
  cancelBtn.addEventListener('click', () => {
    inputs.forEach(input => {
      input.value = initialValues[input.id];
      input.disabled = true;
      input.style.backgroundColor = '#f8f8f8';
    });
    editBtn.style.display = 'inline-block';
    saveBtn.style.display = 'none';
    cancelBtn.style.display = 'none';
  });

  // Save profile changes
  saveBtn.addEventListener('click', () => {
    const requiredFields = userInfoForm.querySelectorAll('input[required]:not(.password-fields input)');
    let isValid = true;
    requiredFields.forEach(field => {
      if (!field.value.trim()) {
        isValid = false;
        field.style.borderColor = 'red';
      } else {
        field.style.borderColor = '#e0e0e0';
      }
    });
    if (isValid) {
      inputs.forEach(input => {
        initialValues[input.id] = input.value;
        input.disabled = true;
        input.style.backgroundColor = '#f8f8f8';
      });
      editBtn.style.display = 'inline-block';
      saveBtn.style.display = 'none';
      cancelBtn.style.display = 'none';
      alert('Thông tin cá nhân đã được cập nhật thành công!');
      // Simulate saving to backend (replace with actual API call)
    } else {
      alert('Vui lòng điền đầy đủ các trường bắt buộc.');
    }
  });

  // Toggle password change fields
  changePasswordBtn.addEventListener('click', () => {
    passwordFields.classList.add('active');
    changePasswordBtn.style.display = 'none';
  });

  // Cancel password change
  passwordCancelBtn.addEventListener('click', () => {
    passwordFields.classList.remove('active');
    changePasswordBtn.style.display = 'inline-block';
    passwordFields.querySelectorAll('input').forEach(input => {
      input.value = '';
      input.style.borderColor = '#e0e0e0';
    });
  });

  // Save password change
  passwordSaveBtn.addEventListener('click', () => {
    const currentPassword = document.getElementById('current-password');
    const newPassword = document.getElementById('new-password');
    const confirmPassword = document.getElementById('confirm-password');
    let isValid = true;

    if (!currentPassword.value.trim() || !newPassword.value.trim() || !confirmPassword.value.trim()) {
      isValid = false;
      [currentPassword, newPassword, confirmPassword].forEach(input => {
        if (!input.value.trim()) input.style.borderColor = 'red';
      });
    } else {
      [currentPassword, newPassword, confirmPassword].forEach(input => {
        input.style.borderColor = '#e0e0e0';
      });
    }

    if (newPassword.value !== confirmPassword.value) {
      isValid = false;
      confirmPassword.style.borderColor = 'red';
      alert('Mật khẩu mới và xác nhận mật khẩu không khớp.');
    }

    if (isValid) {
      passwordFields.classList.remove('active');
      changePasswordBtn.style.display = 'inline-block';
      passwordFields.querySelectorAll('input').forEach(input => {
        input.value = '';
        input.style.borderColor = '#e0e0e0';
      });
      alert('Mật khẩu đã được thay đổi thành công!');
      // Simulate password change (replace with actual backend API call)
    } else if (newPassword.value === confirmPassword.value) {
      alert('Vui lòng điền đầy đủ các trường mật khẩu.');
    }
  });