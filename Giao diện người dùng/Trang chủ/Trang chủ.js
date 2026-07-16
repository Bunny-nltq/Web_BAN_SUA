// Mega Menu JavaScript
document.querySelectorAll('.submenu-1 ul li').forEach((item) => {
  item.addEventListener('click', (e) => {
    const submenu2 = item.querySelector('.submenu-2');
    if (submenu2) {
      submenu2.style.display = submenu2.style.display === 'block' ? 'none' : 'block';
    }
  });
});

document.querySelectorAll('.submenu-2 a[data-image]').forEach(link => {
  link.addEventListener('mouseenter', function() {
    const megaMenu = this.closest('.mega-menu');
    const imageContainer = megaMenu.querySelector('.image-container');
    const img = imageContainer.querySelector('img');
    img.src = this.dataset.image;
    imageContainer.classList.add('active');
  });

  link.addEventListener('mouseleave', function() {
    const megaMenu = this.closest('.mega-menu');
    const imageContainer = megaMenu.querySelector('.image-container');
    if (!megaMenu.querySelector('.submenu-2:hover')) {
      imageContainer.classList.remove('active');
    }
  });
});

document.querySelectorAll('.submenu-2').forEach(submenu => {
  submenu.addEventListener('mouseenter', function() {
    const imageContainer = this.closest('.mega-menu').querySelector('.image-container');
    if (imageContainer.querySelector('img').src) {
      imageContainer.classList.add('active');
    }
  });

  submenu.addEventListener('mouseleave', function() {
    const imageContainer = this.closest('.mega-menu').querySelector('.image-container');
    imageContainer.classList.remove('active');
  });
});

// Carousel JavaScript
document.addEventListener('DOMContentLoaded', () => {
  const carouselSlides = document.querySelector('.carousel-slides');
  const slides = document.querySelectorAll('.carousel-slide');
  const prevBtn = document.querySelector('.carousel-arrow.prev');
  const nextBtn = document.querySelector('.carousel-arrow.next');
  const pagination = document.querySelector('.carousel-pagination');
  let currentIndex = 0;
  const totalSlides = slides.length;

  const updateCarousel = () => {
    // On desktop, show 3 slides at a time
    const slidesToShow = window.innerWidth >= 768 ? 3 : 1;
    const slideWidth = 100 / slidesToShow;
    carouselSlides.style.transform = `translateX(-${(currentIndex * slideWidth)}%)`;
    pagination.textContent = `${currentIndex + 1}/${totalSlides}`;
  };

  const moveToNextSlide = () => {
    const slidesToShow = window.innerWidth >= 768 ? 3 : 1;
    if (currentIndex < totalSlides - slidesToShow) {
      currentIndex++;
    } else {
      currentIndex = 0;
    }
    updateCarousel();
  };

  const moveToPrevSlide = () => {
    const slidesToShow = window.innerWidth >= 768 ? 3 : 1;
    if (currentIndex > 0) {
      currentIndex--;
    } else {
      currentIndex = totalSlides - slidesToShow;
    }
    updateCarousel();
  };

  nextBtn.addEventListener('click', moveToNextSlide);
  prevBtn.addEventListener('click', moveToPrevSlide);

  // Update carousel on window resize
  window.addEventListener('resize', updateCarousel);

  // Initial update
  updateCarousel();

  // Scroll Animation with Sports Section Enhancements
  const fadeEls = document.querySelectorAll('.animate-fadeUp');
  const sportsSection = document.querySelector('.sports');
  const sportIcons = document.querySelectorAll('.sports .icons img');
  const sportContents = document.querySelectorAll('.sports .sport-content');
  const sportBanners = document.querySelectorAll('.sports .banner');

  // Initialize first sport (Aerobics) as active
  sportIcons[0].classList.add('active');
  sportContents[0].classList.add('active');
  sportBanners[0].classList.add('active');

  // Sport switching
  sportIcons.forEach(icon => {
    icon.addEventListener('click', () => {
      const sport = icon.dataset.sport;

      // Remove active class from all
      sportIcons.forEach(i => i.classList.remove('active'));
      sportContents.forEach(c => c.classList.remove('active'));
      sportBanners.forEach(b => b.classList.remove('active'));

      // Add active class to selected
      icon.classList.add('active');
      document.getElementById(`sport-${sport}`).classList.add('active');
      document.getElementById(`sport-banner-${sport}`).classList.add('active');
    });
  });

  // Scroll animation
  const onScroll = () => {
    for (const el of fadeEls) {
      const rect = el.getBoundingClientRect();
      if (rect.top < window.innerHeight - 100) {
        el.style.opacity = '1';
        el.style.animationPlayState = 'running';
        if (el === sportsSection) {
          sportsSection.classList.add('in-view');
        }
      } else {
        el.style.opacity = '0';
        el.style.animationPlayState = 'paused';
        if (el === sportsSection) {
          sportsSection.classList.remove('in-view');
        }
      }
    }
  };

  window.addEventListener('scroll', onScroll, { passive: true });
  onScroll();
});