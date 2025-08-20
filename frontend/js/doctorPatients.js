document.addEventListener("DOMContentLoaded", () => {
  const sidebar = document.getElementById("sidebar");
  const mainContent = document.getElementById("mainContent");
  const toggleBtn = document.getElementById("menuToggle");
  const patientsList = document.getElementById("patientsList");
  const panel = document.getElementById("patientDetailsPanel");
  const panelOverlay = document.getElementById("panelOverlay");
  const closePanelBtn = document.getElementById("closePanelBtn");
  const panelContent = document.getElementById("panelContent");
  const panelName = document.getElementById("panelPatientName");
  const searchInput = document.getElementById("searchInput");
  const searchBtn = document.getElementById("searchBtn");

  const modalOverlay = document.getElementById("modalOverlay");
  const addPatientBtn = document.getElementById("addPatientBtn");
  const closeModalBtn = document.getElementById("closeModalBtn");
  const addPatientForm = document.getElementById("addPatientForm");
  const cancelBtn = document.getElementById("cancelAdd");

  let patients = JSON.parse(localStorage.getItem("doctorPatients")) || [];

  function savePatients() {
    localStorage.setItem("doctorPatients", JSON.stringify(patients));
  }

  function renderPatients(patientsArray) {
    patientsList.innerHTML = "";
    if (patientsArray.length === 0) {
      patientsList.innerHTML = `<p>No patients found.</p>`;
      return;
    }

    patientsArray.forEach((patient, index) => {
      const card = document.createElement("div");
      card.className = "patient-card";
      card.innerHTML = `
        <h3>${patient.name}</h3>
        <p><strong>Age:</strong> ${patient.age}</p>
        <p><strong>Gender:</strong> ${patient.gender}</p>
        <p><strong>Contact:</strong> ${patient.contact}</p>
        <button data-index="${index}" class="view-btn">View Details</button>
        <button data-index="${index}" class="delete-btn" style="background:#e74c3c;margin-left:10px;">Delete</button>
      `;
      patientsList.appendChild(card);
    });
  }

  function openPanel(patient) {
    panelName.textContent = patient.name;

    panelContent.innerHTML = `
      <p><strong>Age:</strong> ${patient.age}</p>
      <p><strong>Gender:</strong> ${patient.gender}</p>
      <p><strong>Contact:</strong> ${patient.contact}</p>
      <hr />

      <div class="panel-section">
        <p><strong>Medical Records:</strong> ${patient.history?.records?.length ? patient.history.records.join(", ") : "None"}</p>
      </div>

      <div class="panel-section">
        <p><strong>Appointments:</strong> ${patient.history?.appointments?.length ? patient.history.appointments.join(", ") : "None"}</p>
      </div>

      <div class="panel-section">
        <p><strong>Prescriptions:</strong> ${patient.history?.prescriptions?.length ? patient.history.prescriptions.join(", ") : "None"}</p>
      </div>

      <div class="panel-section">
        <p><strong>Messages:</strong> ${patient.history?.messages?.length ? patient.history.messages.join(" | ") : "None"}</p>
      </div>
    `;

    panel.classList.add("visible");
    panelOverlay.classList.add("visible");
    document.body.classList.add("panel-open");
  }

  // Sidebar toggle for mobile
  toggleBtn.addEventListener("click", (e) => {
    e.stopPropagation();
    sidebar.classList.toggle("active");
    mainContent.classList.toggle("shifted");
  });

  document.addEventListener("click", (e) => {
    if (
      window.innerWidth <= 768 &&
      !sidebar.contains(e.target) &&
      !toggleBtn.contains(e.target)
    ) {
      sidebar.classList.remove("active");
      mainContent.classList.remove("shifted");
    }
  });

  function filterPatients() {
    const text = searchInput.value.toLowerCase();
    const filtered = patients.filter(
      (p) =>
        p.name.toLowerCase().includes(text) ||
        p.contact.toLowerCase().includes(text)
    );
    renderPatients(filtered);
  }

  searchBtn.addEventListener("click", filterPatients);
  searchInput.addEventListener("keydown", (e) => {
    if (e.key === "Enter") filterPatients();
  });

  // Add Patient Modal
  addPatientBtn?.addEventListener("click", () => {
    modalOverlay.classList.add("show");
  });

  closeModalBtn?.addEventListener("click", () => {
    modalOverlay.classList.remove("show");
  });

  cancelBtn?.addEventListener("click", () => {
    modalOverlay.classList.remove("show");
  });

  modalOverlay?.addEventListener("click", (e) => {
    if (e.target === modalOverlay) {
      modalOverlay.classList.remove("show");
    }
  });

  addPatientForm?.addEventListener("submit", (e) => {
    e.preventDefault();
    const name = document.getElementById("newName").value.trim();
    const age = parseInt(document.getElementById("newAge").value);
    const gender = document.getElementById("newGender").value;
    const contact = document.getElementById("newContact").value.trim();

    if (!name || !age || !gender || !contact) return;

    const newPatient = {
      name,
      age,
      gender,
      contact,
      id: Date.now(),
      history: {
        records: [],
        messages: [],
        appointments: [],
        prescriptions: []
      }
    };

    patients.unshift(newPatient);
    savePatients();
    renderPatients(patients);
    modalOverlay.classList.remove("show");
    addPatientForm.reset();
  });

  // View & Delete patient
  patientsList.addEventListener("click", (e) => {
    const index = e.target.dataset.index;
    if (e.target.classList.contains("view-btn")) {
      openPanel(patients[index]);
    }
    if (e.target.classList.contains("delete-btn")) {
      if (confirm("Are you sure you want to delete this patient?")) {
        patients.splice(index, 1);
        savePatients();
        renderPatients(patients);
        panel.classList.remove("visible");
        panelOverlay.classList.remove("visible");
        document.body.classList.remove("panel-open");
      }
    }
  });

  // Panel close
  closePanelBtn.addEventListener("click", () => {
    panel.classList.remove("visible");
    panelOverlay.classList.remove("visible");
    document.body.classList.remove("panel-open");
  });

  panelOverlay.addEventListener("click", (e) => {
    if (e.target === panelOverlay) {
      panel.classList.remove("visible");
      panelOverlay.classList.remove("visible");
      document.body.classList.remove("panel-open");
    }
  });

  renderPatients(patients);
});
