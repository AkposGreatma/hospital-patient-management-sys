const socket = io();

// Handle sending message
const chatForm = document.getElementById('chatForm');
const chatInput = document.getElementById('chatInput');
const chatMessages = document.getElementById('chatMessages');

chatForm?.addEventListener('submit', (e) => {
  e.preventDefault();
  const message = chatInput.value.trim();
  if (message) {
    socket.emit('chat message', message);
    chatInput.value = '';
  }
});

// Display incoming messages
socket.on('chat message', (msg) => {
  const messageElement = document.createElement('div');
  messageElement.className = 'chat-message';
  messageElement.textContent = msg;
  chatMessages?.appendChild(messageElement);
  chatMessages.scrollTop = chatMessages.scrollHeight;
});

// Doctor chat toggle
const openMessagesBtn = document.getElementById('openDoctorMessages');
const doctorChatBox = document.getElementById('doctorChatBox');
const closeDoctorBtn = document.getElementById('chatCloseBtnDoctor');
const chatFormDoctor = document.getElementById('chatFormDoctor');
const chatInputDoctor = document.getElementById('chatInputDoctor');

if (openMessagesBtn && doctorChatBox) {
  openMessagesBtn.addEventListener('click', () => {
    doctorChatBox.classList.remove('hidden');
  });

  closeDoctorBtn.addEventListener('click', () => {
    doctorChatBox.classList.add('hidden');
  });

  chatFormDoctor?.addEventListener('submit', (e) => {
    e.preventDefault();
    const msg = chatInputDoctor.value.trim();
    if (msg) {
      socket.emit('chat message', 'Doctor: ' + msg);
      chatInputDoctor.value = '';
    }
  });
}