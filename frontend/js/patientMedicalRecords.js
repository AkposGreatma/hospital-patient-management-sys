document.addEventListener("DOMContentLoaded", () => {
  const sidebar = document.getElementById("sidebar");
  const mainContent = document.getElementById("mainContent");
  const toggleBtn = document.getElementById("sidebarToggle"); // This matches your button in HTML
  const recordsContainer = document.getElementById("recordsContainer");

  // Sidebar toggle for mobile
  toggleBtn.addEventListener("click", (e) => {
    e.stopPropagation(); // Prevent closing immediately
    sidebar.classList.toggle("active");
    mainContent.classList.toggle("shifted");
  });

  // Auto-close sidebar on outside click (mobile only)
  document.addEventListener("click", function (e) {
    const isClickInside = sidebar.contains(e.target);
    const isClickToggle = toggleBtn.contains(e.target);
    const isMobile = window.innerWidth <= 768;

    if (!isClickInside && !isClickToggle && isMobile) {
      sidebar.classList.remove("active");
      mainContent.classList.remove("shifted");
    }
  });

  // Load medical records from localStorage
  const medicalRecords = JSON.parse(localStorage.getItem("medicalRecords")) || [
    {
      title: "Malaria Treatment",
      description: "Treated with artemisinin-based therapy. Full recovery.",
      date: "2025-04-12"
    },
    {
      title: "Allergy Test",
      description: "Tested positive to dust allergy. Antihistamines prescribed.",
      date: "2025-05-03"
    }
  ];

  if (medicalRecords.length === 0) {
    recordsContainer.innerHTML = "<p>No medical records found.</p>";
    return;
  }

  medicalRecords.forEach(record => {
    const card = document.createElement("div");
    card.className = "record-card";
    card.innerHTML = `
      <h3>${record.title}</h3>
      <p>${record.description}</p>
      <p class="date">Date: ${record.date}</p>
    `;
    recordsContainer.appendChild(card);
  });
});
