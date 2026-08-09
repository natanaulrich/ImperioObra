document.addEventListener("DOMContentLoaded", () => {
  // ==========================================
  // 1. Efeito do Logo Sumir ao Rolar a Página
  // ==========================================
  const mainLogo = document.getElementById("mainLogo");
  
  if (mainLogo) {
    window.addEventListener("scroll", () => {
      const scrollPosition = window.scrollY;
      
      let opacityVal = 1 - scrollPosition / 300;
      let scaleVal = 1 - scrollPosition / 800;
      
      if (opacityVal < 0) opacityVal = 0;
      if (scaleVal < 0.5) scaleVal = 0.5;

      mainLogo.style.opacity = opacityVal;
      mainLogo.style.transform = `scale(${scaleVal})`;
    });
  }

  // ==========================================
  // 2. Animação Bi-direcional de Entrada/Saída de Seções
  // ==========================================
  const animatedSections = document.querySelectorAll(".section-block");

  const observerOptions = {
    root: null,
    rootMargin: "0px",
    threshold: 0.15
  };

  const sectionObserver = new IntersectionObserver((entries) => {
    entries.forEach((entry) => {
      if (entry.isIntersecting) {
        entry.target.classList.add("visible");
      } else {
        entry.target.classList.remove("visible");
      }
    });
  }, observerOptions);

  animatedSections.forEach((section) => {
    sectionObserver.observe(section);
  });

  // ==========================================
  // 3. Carrossel de Imagens Automático e Manual
  // ==========================================
  const images = document.querySelectorAll(".carousel-img");
  const prevBtn = document.getElementById("prevBtn");
  const nextBtn = document.getElementById("nextBtn");
  const carouselContainer = document.querySelector(".carousel-container");
  
  if (images.length > 0) {
    let currentIndex = 0;
    let timer = null;

    function showImage(index) {
      images.forEach((img, i) => {
        img.classList.toggle("active", i === index);
      });
    }

    function nextImage() {
      currentIndex = (currentIndex + 1) % images.length;
      showImage(currentIndex);
    }

    function prevImage() {
      currentIndex = (currentIndex - 1 + images.length) % images.length;
      showImage(currentIndex);
    }

    function startAutoSlide() {
      if (!timer) {
        timer = setInterval(nextImage, 5000);
      }
    }

    function stopAutoSlide() {
      clearInterval(timer);
      timer = null;
    }

    function resetAutoSlide() {
      stopAutoSlide();
      startAutoSlide();
    }

    if (nextBtn) {
      nextBtn.addEventListener("click", () => {
        nextImage();
        resetAutoSlide();
      });
    }

    if (prevBtn) {
      prevBtn.addEventListener("click", () => {
        prevImage();
        resetAutoSlide();
      });
    }

    if (carouselContainer) {
      carouselContainer.addEventListener("mouseenter", stopAutoSlide);
      carouselContainer.addEventListener("mouseleave", startAutoSlide);
    }

    startAutoSlide();
  }
});