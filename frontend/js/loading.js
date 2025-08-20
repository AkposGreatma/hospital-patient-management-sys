window.addEventListener("load", () => {
  const loader = document.getElementById("pageLoader");

  setTimeout(() => {
    loader.classList.add("fade-out");
    setTimeout(() => {
      loader.style.display = "none";
    }, 600);
  }, 500); // This is the controlled delay before fade
});

// Fallback: Force-hide after 5 seconds max
setTimeout(() => {
  const loader = document.getElementById("pageLoader");
  if (loader && loader.style.display !== "none") {
    loader.style.display = "none";
  }
}, 5000);
