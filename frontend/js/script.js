// Toggle nav links on small screens
const hamburger = document.getElementById('hamburger');
const navLinks = document.getElementById('navLinks');
hamburger.addEventListener('click', () => {
  navLinks.classList.toggle('show');
});

// Toggle account dropdown on click
const accountToggle = document.getElementById('accountToggle');
const dropdownMenu = document.querySelector('.dropdown-menu');

// Click to show/hide dropdown
accountToggle.addEventListener('click', (e) => {
  e.preventDefault();
  dropdownMenu.classList.toggle('show');
});

// Close dropdown if clicked outside
document.addEventListener('click', (e) => {
  const isClickInside = accountToggle.contains(e.target) || dropdownMenu.contains(e.target);
  if (!isClickInside) {
    dropdownMenu.classList.remove('show');
  }
});
