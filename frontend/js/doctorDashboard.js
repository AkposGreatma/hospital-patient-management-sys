document.addEventListener("DOMContentLoaded", () => {
  // Get elements
  const sidebar = document.getElementById('sidebar');
  const toggleBtn = document.getElementById('menuToggle');
  const mainContent = document.getElementById('mainContent') || document.querySelector('.main-content');
  const welcomeText = document.getElementById("welcomeText") || document.querySelector(".dashboard-heading");
  const msgBadge = document.getElementById("msgBadge");
  const messagesList = document.getElementById("messagesList") || document.getElementById("doctorMessageList");
  const doctorMessagesPanel = document.getElementById("doctorMessagesPanel");
  const doctorMessageList = document.getElementById("doctorMessageList");
  const clearMessagesBtn = document.getElementById("clearMessagesBtn");
  const doctorReplyForm = document.getElementById("doctorReplyForm");
  const doctorReplyInput = document.getElementById("doctorReplyInput");
  const messagesLink = document.getElementById("messagesLink");

  const appointmentsList = document.getElementById("doctorAppointmentsList");

  // Check staff login
  const doctorName = sessionStorage.getItem("staffName");
  if (!doctorName) {
    window.location.href = "/staffLogin";
    return;
  }

  // Greet doctor
  const displayName = `Dr. ${doctorName.trim().split(" ").slice(0, 2).join(" ")}`;
  if (welcomeText) welcomeText.textContent = `Welcome, ${displayName}`;

  // Sidebar toggle
  toggleBtn.addEventListener("click", () => {
    sidebar.classList.toggle("active"); // important: match old CSS toggle logic
    mainContent.classList.toggle("shifted");
  });
  // ========== MESSAGES PANEL ==========
    const patientMessages = JSON.parse(localStorage.getItem("patientMessages")) || [];

    // Render all messages
    const renderMessages = () => {
      doctorMessageList.innerHTML = "";

      if (patientMessages.length === 0) {
        doctorMessageList.innerHTML = `<p class="no-messages">No messages yet</p>`;
        return;
      }

      patientMessages.forEach((msg) => {
        const msgDiv = document.createElement("div");
        msgDiv.classList.add("chat-bubble", msg.sender === "doctor" ? "doctor-bubble" : "patient-bubble");
        msgDiv.innerHTML = `
          <div class="sender">${msg.sender === "doctor" ? "You" : msg.name || "Patient"}</div>
          <div class="text">${msg.text}</div>
          <div class="time">${msg.time}</div>
        `;
        doctorMessageList.appendChild(msgDiv);
      });

      doctorMessageList.scrollTop = doctorMessageList.scrollHeight;
    };

    renderMessages();

    // Reply to patient
    doctorReplyForm.addEventListener("submit", (e) => {
      e.preventDefault();
      const messageText = doctorReplyInput.value.trim();
      if (messageText === "") return;

      const newMessage = {
        sender: "doctor",
        text: messageText,
        time: new Date().toLocaleTimeString([], { hour: "2-digit", minute: "2-digit" }),
      };

      patientMessages.push(newMessage);
      localStorage.setItem("patientMessages", JSON.stringify(patientMessages));
      doctorReplyInput.value = "";
      renderMessages();
    });

    // Clear messages
    clearMessagesBtn.addEventListener("click", () => {
      if (confirm("Are you sure you want to clear all messages?")) {
        localStorage.removeItem("patientMessages");
        location.reload();
      }
    });

    // Toggle messages panel when clicking "Messages" in sidebar
    if (messagesLink) {
      messagesLink.addEventListener("click", (e) => {
        e.preventDefault();
        doctorMessagesPanel.classList.toggle("hidden");
      });
    }

  // --- Badge for unread messages (simplified logic)
  function updateMessageBadge() {
    const patientKeys = Object.keys(localStorage).filter(key => key.startsWith("messages_"));
    let unreadCount = 0;

    patientKeys.forEach(key => {
      const msgs = JSON.parse(localStorage.getItem(key)) || [];
      if (msgs.some(msg => msg.sender !== "doctor")) unreadCount++;
    });

    if (unreadCount > 0) {
      msgBadge.textContent = unreadCount;
      msgBadge.style.display = 'flex';
    } else {
      msgBadge.style.display = 'none';
    }
  }

  // --- Render Appointments
  function renderAppointmentsOverview() {
    const appointments = JSON.parse(localStorage.getItem("appointments")) || [];

    const today = new Date().toISOString().split("T")[0];
    const todayList = document.querySelector(".section.appointments ul");
    const upcomingList = document.querySelector(".section.patients ul");

    if (todayList) {
      const todayAppointments = appointments.filter(
        (appt) => appt.status === "Confirmed" && appt.date === today
      );
      todayList.innerHTML = todayAppointments.length
        ? todayAppointments.map((a) => `<li><strong>${a.patientName}</strong> - ${a.time}</li>`).join("")
        : "<li>No appointments today</li>";
    }

    if (upcomingList) {
      const upcoming = appointments.filter(
        (appt) => appt.status === "Confirmed" && appt.date > today
      );
      upcomingList.innerHTML = upcoming.length
        ? upcoming.map((a) => `<li><strong>${a.patientName}</strong> - ${a.date} ${a.time}</li>`).join("")
        : "<li>No upcoming appointments</li>";
    }
  }

  // --- Admin: Confirm or Decline Pending Appointments
  function renderDoctorAppointments() {
    if (!appointmentsList) return;
    const appointments = JSON.parse(localStorage.getItem("appointments")) || [];
    const pending = appointments.filter(app => app.status === "Pending");

    if (pending.length === 0) {
      appointmentsList.innerHTML = "<p class='empty-msg'>No pending appointments</p>";
      return;
    }

    appointmentsList.innerHTML = "";
    pending.forEach((appt) => {
      const card = document.createElement("div");
      card.className = "appointment-card";
      card.innerHTML = `
        <div class="appointment-info">
          <p><strong>Patient:</strong> ${appt.patientName}</p>
          <p><strong>Reason:</strong> ${appt.reason}</p>
          <p><strong>Date:</strong> ${appt.date}</p>
          <p><strong>Time:</strong> ${appt.time}</p>
          <p><strong>Status:</strong> ${appt.status}</p>
        </div>
        <div class="appointment-actions">
          <button class="confirm-btn" data-id="${appt.id}">Confirm</button>
          <button class="decline-btn" data-id="${appt.id}">Decline</button>
        </div>
      `;
      appointmentsList.appendChild(card);
    });

    appointmentsList.addEventListener("click", function (e) {
      if (e.target.classList.contains("confirm-btn") || e.target.classList.contains("decline-btn")) {
        const id = parseInt(e.target.dataset.id);
        const allAppointments = JSON.parse(localStorage.getItem("appointments")) || [];
        const index = allAppointments.findIndex(app => app.id === id);

        if (index !== -1) {
          allAppointments[index].status = e.target.classList.contains("confirm-btn") ? "Confirmed" : "Declined";
          localStorage.setItem("appointments", JSON.stringify(allAppointments));
          renderDoctorAppointments();
          renderAppointmentsOverview();
        }
      }
    });
  }

  // --- Initialize everything
  updateMessageBadge();
  renderMessages();
  renderDoctorAppointments();
  renderAppointmentsOverview();

});
