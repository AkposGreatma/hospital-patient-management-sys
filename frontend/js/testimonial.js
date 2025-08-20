const carousel = document.getElementById("testimonial-carousel");
  let scrollAmount = 0;
  const scrollStep = 320;

  function autoSlide() {
    scrollAmount += scrollStep;
    if (scrollAmount >= carousel.scrollWidth - carousel.clientWidth) {
      scrollAmount = 0;
    }
    carousel.scrollTo({ left: scrollAmount, behavior: 'smooth' });
  }

  setInterval(autoSlide, 5000); // Auto slide every 5 seconds