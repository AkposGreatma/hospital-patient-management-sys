// ✅ JWT protection
const token = localStorage.getItem("patientToken");
const patientId = localStorage.getItem("patientId");
const patientName = localStorage.getItem("patientName");

if (!token || !patientName || !patientId) {
  window.location.href = "/login";
}

// DOM Elements
const toggleBtn = document.getElementById("sidebarToggleBtn");
const sidebar = document.getElementById("sidebar");
const mainContent = document.getElementById("mainContent");

const chatToggleBtn = document.getElementById("chatToggleBtn");
const chatBox = document.getElementById("chatBox");
const chatCloseBtn = document.getElementById("chatCloseBtn");

const chatMessages = document.getElementById('chatMessages');
const chatInput = document.getElementById('chatInput');
const chatForm = document.getElementById('chatForm');
const welcomeText = document.getElementById("welcomeText");

// Welcome Heading
if (welcomeText && patientName) {
  const firstTwoNames = patientName
    .split(" ")
    .slice(0, 2)
    .map(name => name.charAt(0).toUpperCase() + name.slice(1).toLowerCase())
    .join(" ");
  welcomeText.textContent = `Welcome, ${firstTwoNames}`;
}

// Sidebar toggle
toggleBtn.addEventListener('click', (e) => {
  e.stopPropagation();
  sidebar.classList.toggle('active');
  mainContent.classList.toggle('shifted');
});

document.addEventListener('click', (e) => {
  if (!sidebar.contains(e.target) && !toggleBtn.contains(e.target)) {
    sidebar.classList.remove('active');
    mainContent.classList.remove('shifted');
  }
});

// Chat toggle
chatToggleBtn.addEventListener('click', () => {
  chatBox.classList.toggle('hidden');
  loadChatMessages();
});

chatCloseBtn.addEventListener('click', () => {
  chatBox.classList.add('hidden');
});

// Load and render messages
function loadChatMessages() {
  const messageKey = `messages_${patientId}`;
  const messages = JSON.parse(localStorage.getItem(messageKey)) || [];
  chatMessages.innerHTML = '';

  if (messages.length === 0) {
    chatMessages.innerHTML = '<p class="empty-msg">No messages yet.</p>';
    return;
  }

  messages.forEach((msg) => {
    // Patient message
    if (msg.sender === "patient") {
      const patientMsg = document.createElement('div');
      patientMsg.classList.add('chat-message', 'you');
      patientMsg.innerHTML = `
        <img src="images/patient-avatar.png" alt="Patient" class="avatar" />
        <div>
          <div class="chat-bubble">${msg.text}</div>
          <small class="timestamp">${formatTime(msg.timestamp)}</small>
        </div>
      `;
      chatMessages.appendChild(patientMsg);
    }

    // Doctor reply
    if (msg.sender === "doctor") {
      const doctorReply = document.createElement('div');
      doctorReply.classList.add('chat-message', 'doctor');
      doctorReply.innerHTML = `
        <img src="images/doctor-avatar.png" alt="Doctor" class="avatar" />
        <div>
          <div class="chat-bubble">${msg.text}</div>
          <small class="timestamp">${formatTime(msg.timestamp)}</small>
        </div>
      `;
      chatMessages.appendChild(doctorReply);
    }
  });

  chatMessages.scrollTop = chatMessages.scrollHeight;
}

// Send message
chatForm.addEventListener('submit', (e) => {
  e.preventDefault();
  const text = chatInput.value.trim();
  if (!text) return;

  const messageKey = `messages_${patientId}`;
  const messages = JSON.parse(localStorage.getItem(messageKey)) || [];

  const msg = {
    text,
    sender: "patient",
    timestamp: Date.now()
  };

  messages.push(msg);
  localStorage.setItem(messageKey, JSON.stringify(messages));
  chatInput.value = '';
  loadChatMessages();

  // Notify doctor via shared flag (if needed)
  localStorage.setItem('doctorShouldSeeMessages', 'true');
});

// Format time
function formatTime(timestamp) {
  const date = new Date(timestamp);
  return date.toLocaleTimeString([], { hour: '2-digit', minute: '2-digit' });
}

// Logout
document.getElementById("logoutLink").addEventListener("click", function (e) {
  e.preventDefault();
  localStorage.removeItem("patientToken");
  localStorage.removeItem("patientName");
  localStorage.removeItem("patientId");
  // NOTE: Do NOT remove messages here — doctor still needs them
  window.location.href = "/login";
});
