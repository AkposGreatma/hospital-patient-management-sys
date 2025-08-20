document.addEventListener("DOMContentLoaded", () => {
  const toggleBtn = document.querySelector(".menu-toggle");
  const sidebar = document.querySelector(".sidebar");
  const mainContent = document.querySelector(".main-content");

  toggleBtn.addEventListener("click", () => {
    sidebar.classList.toggle("active");
    mainContent.classList.toggle("shifted");
  });


  const tbody = document.getElementById("appointmentsBody");
  const upcomingCount = document.getElementById("upcomingCount");
  const pastCount = document.getElementById("pastCount");

  const today = new Date();
  let upcoming = 0, past = 0;

  appointments.forEach(appt => {
    const apptDate = new Date(appt.date);
    const isPast = apptDate < today;

    if (isPast) past++;
    else upcoming++;

    const row = document.createElement("tr");
    row.innerHTML = `
      <td>${appt.date}</td>
      <td>${appt.time}</td>
      <td>${appt.doctor}</td>
      <td><span class="status ${appt.status.toLowerCase()}">${appt.status}</span></td>
      <td><button class="action-btn">Details</button></td>
    `;
    tbody.appendChild(row);
  });

  upcomingCount.textContent = upcoming;
  pastCount.textContent = past;
});

// DOM elements
const form = document.getElementById('appointmentForm');
const tableBody = document.getElementById('appointmentsBody');
const upcomingCount = document.getElementById('upcomingCount');
const pastCount = document.getElementById('pastCount');

// Fetch existing appointments from localStorage
let appointments = JSON.parse(localStorage.getItem('appointments')) || [];

// Utility: Save to localStorage
function saveAppointments() {
  localStorage.setItem('appointments', JSON.stringify(appointments));
}

// Utility: Format Date
function formatDate(dateStr) {
  const options = { year: 'numeric', month: 'short', day: 'numeric' };
  return new Date(dateStr).toLocaleDateString(undefined, options);
}

// Utility: Compare Date
function isPast(dateStr, timeStr) {
  const now = new Date();
  const apptDate = new Date(`${dateStr}T${timeStr}`);
  return apptDate < now;
}

// Render Appointments
function renderAppointments() {
  tableBody.innerHTML = '';
  let upcoming = 0, past = 0;

  appointments.forEach((appt, index) => {
    const isOld = isPast(appt.date, appt.time);
    const statusClass = `status ${appt.status.toLowerCase()}`;

    const row = document.createElement('tr');
    row.innerHTML = `
      <td>${formatDate(appt.date)}</td>
      <td>${appt.time}</td>
      <td>${appt.doctor}</td>
      <td><span class="${statusClass}">${appt.status}</span></td>
      <td><button class="action-btn" onclick="cancelAppointment(${index})">Cancel</button></td>
    `;

    tableBody.appendChild(row);

    isOld ? past++ : upcoming++;
  });

  upcomingCount.textContent = upcoming;
  pastCount.textContent = past;
}

// Cancel Appointment
function cancelAppointment(index) {
  if (confirm("Are you sure you want to cancel this appointment?")) {
    appointments.splice(index, 1);
    saveAppointments();
    renderAppointments();
  }
}

// Handle Form Submission
form.addEventListener('submit', function (e) {
  e.preventDefault();

  const doctor = document.getElementById('doctor').value.trim();
  const reason = document.getElementById('reason').value.trim();
  const date = document.getElementById('date').value;
  const time = document.getElementById('time').value;

  if (!doctor || !reason || !date || !time) {
    alert('Please fill all fields.');
    return;
  }

  // NEW: Add patientName from localStorage or fallback
  const patientName = localStorage.getItem('patientName') || 'Anonymous';

  const newAppointment = {
    id: Date.now(), // needed for identifying on doctor side
    doctor,
    patientName,
    reason,
    date,
    time,
    status: 'Pending'
  };

  appointments.push(newAppointment);
  saveAppointments();
  renderAppointments();
  form.reset();
});


// Initial load
renderAppointments();
