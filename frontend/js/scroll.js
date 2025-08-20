document.addEventListener('DOMContentLoaded', () => {
  const container = document.getElementById("serviceScroll");
  const leftArrow = document.querySelector(".scroll-arrow.left");
  const rightArrow = document.querySelector(".scroll-arrow.right");

  let scrollInterval;

  function updateArrows() {
    const scrollLeft = container.scrollLeft;
    const maxScrollLeft = container.scrollWidth - container.clientWidth;

    if (scrollLeft > 10) {
      leftArrow.style.display = "block";
    } else {
      leftArrow.style.display = "none";
    }

    if (scrollLeft < maxScrollLeft - 10) {
      rightArrow.style.display = "block";
    } else {
      rightArrow.style.display = "none";
    }
  }

  function scrollLeftFunc() {
    container.scrollBy({ left: -10, behavior: 'smooth' });
  }

  function scrollRightFunc() {
    container.scrollBy({ left: 10, behavior: 'smooth' });
  }

  function startAutoScroll(direction) {
    stopAutoScroll();

    scrollInterval = setInterval(() => {
      if(direction === 'left') {
        if (container.scrollLeft <= 0) return stopAutoScroll();
        scrollLeftFunc();
      } else {
        const maxScrollLeft = container.scrollWidth - container.clientWidth;
        if (container.scrollLeft >= maxScrollLeft) return stopAutoScroll();
        scrollRightFunc();
      }
    }, 20);
  }

  function stopAutoScroll() {
    clearInterval(scrollInterval);
  }

  leftArrow.addEventListener('mouseenter', () => startAutoScroll('left'));
  leftArrow.addEventListener('mouseleave', stopAutoScroll);

  rightArrow.addEventListener('mouseenter', () => startAutoScroll('right'));
  rightArrow.addEventListener('mouseleave', stopAutoScroll);

  leftArrow.addEventListener('click', () => {
    container.scrollBy({ left: -300, behavior: 'smooth' });
  });

  rightArrow.addEventListener('click', () => {
    container.scrollBy({ left: 300, behavior: 'smooth' });
  });

  container.addEventListener('scroll', updateArrows);

  // Initialize arrow visibility
  updateArrows();
});

const scrollToTopBtn = document.getElementById('scrollToTopBtn');

  window.addEventListener('scroll', () => {
    if (window.scrollY > 300) {
      scrollToTopBtn.classList.add('visible');
    } else {
      scrollToTopBtn.classList.remove('visible');
    }
  });

  scrollToTopBtn.addEventListener('click', () => {
    window.scrollTo({
      top: 0,
      behavior: 'smooth'
    });
  });