 const toggle = document.getElementById("menuToggle");
    const sidebar = document.getElementById("adminSidebar");
    const main = document.getElementById("adminMain");

    toggle.addEventListener("click", () => {
      sidebar.classList.toggle("active");
      main.classList.toggle("shifted");
    });