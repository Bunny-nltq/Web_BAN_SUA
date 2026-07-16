document.addEventListener("DOMContentLoaded", () => {
    // Simulated login status (replace with actual authentication logic)
    const isLoggedIn = false; // Set to true to test logged-in state
  
    // Update header actions based on login status
    const authButtons = document.querySelector(".header-buttons");
    const accountIcon = document.querySelector(".account-icon");
    if (isLoggedIn) {
      authButtons.style.display = "none";
      accountIcon.style.display = "block";
    } else {
      authButtons.style.display = "block";
      accountIcon.style.display = "none";
    }
  
    // Handle cart dropdown hover
    const cartWrapper = document.querySelector(".cart-wrapper");
    const cartDropdown = document.querySelector(".cart-dropdown");
  
    cartWrapper.addEventListener("mouseenter", () => {
      cartDropdown.style.display = "block";
    });
  
    cartWrapper.addEventListener("mouseleave", () => {
      cartDropdown.style.display = "none";
    });
  
    // Prevent cart dropdown from showing when hovering over header-buttons
    const headerButtons = document.querySelector(".header-buttons");
    headerButtons.addEventListener("mouseenter", () => {
      cartDropdown.style.display = "none";
    });
  
    // Handle mega menu image hover
    const submenuItems = document.querySelectorAll(".submenu-2 a");
    const imageContainer = document.querySelector(".image-container");
  
    submenuItems.forEach((item) => {
      item.addEventListener("mouseenter", () => {
        const imageSrc = item.getAttribute("data-image");
        if (imageSrc && imageContainer) {
          const productImage = imageContainer.querySelector("img");
          productImage.src = imageSrc;
          imageContainer.classList.add("active");
        }
      });
      item.addEventListener("mouseleave", () => {
        if (imageContainer) {
          imageContainer.classList.remove("active");
        }
      });
    });
  
    // Handle form submission
    const submitButton = document.querySelector(".submit-button");
    submitButton.addEventListener("click", (e) => {
      e.preventDefault();
      alert("Form submitted!");
    });
  
    // Handle form cancellation
    const cancelButton = document.querySelector(".cancel-button");
    cancelButton.addEventListener("click", () => {
      document.querySelectorAll("input, textarea, select").forEach((el) => {
        if (el.type !== "button" && el.type !== "submit") {
          el.value = "";
          if (el.type === "checkbox") el.checked = false;
        }
      });
    });
  });