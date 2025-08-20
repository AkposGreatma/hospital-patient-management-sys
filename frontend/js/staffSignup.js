document.addEventListener("DOMContentLoaded", function () {
  const form = document.getElementById("staffSignupForm");

  const fullname = document.getElementById("fullname");
  const staffid = document.getElementById("staffid");
  const email = document.getElementById("email");
  const phone = document.getElementById("phone");
  const role = document.getElementById("role");
  const password = document.getElementById("password");
  const confirmPassword = document.getElementById("confirmPassword");

  const showError = (input, message) => {
    const parent = input.parentElement;
    const error = parent.querySelector(".error-message");
    if (error) {
      error.textContent = message;
    }
    input.style.borderColor = "red";
  };

  const clearError = (input) => {
    const parent = input.parentElement;
    const error = parent.querySelector(".error-message");
    if (error) {
      error.textContent = "";
    }
    input.style.borderColor = "#ccc";
  };

  form.addEventListener("submit", function (e) {
    let isValid = true;

    // Full Name
    if (fullname.value.trim() === "") {
      showError(fullname, "Full name is required");
      isValid = false;
    } else {
      clearError(fullname);
    }

    // Staff ID
    if (staffid.value.trim() === "") {
      showError(staffid, "Staff ID is required");
      isValid = false;
    } else {
      clearError(staffid);
    }

    // Email
    const emailPattern = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
    if (email.value.trim() === "") {
      showError(email, "Email is required");
      isValid = false;
    } else if (!emailPattern.test(email.value.trim())) {
      showError(email, "Enter a valid email");
      isValid = false;
    } else {
      clearError(email);
    }

    // Phone
    const phonePattern = /^[0-9]{10,15}$/;
    if (phone.value.trim() === "") {
      showError(phone, "Phone number is required");
      isValid = false;
    } else if (!phonePattern.test(phone.value.trim())) {
      showError(phone, "Enter a valid phone number");
      isValid = false;
    } else {
      clearError(phone);
    }

    // Role
    if (role.value === "") {
      showError(role, "Please select your role");
      isValid = false;
    } else {
      clearError(role);
    }

    // Password
    if (password.value.length < 6) {
      showError(password, "Password must be at least 6 characters");
      isValid = false;
    } else {
      clearError(password);
    }

    // Confirm Password
    if (confirmPassword.value !== password.value) {
      showError(confirmPassword, "Passwords do not match");
      isValid = false;
    } else {
      clearError(confirmPassword);
    }

    if (!isValid) {
      e.preventDefault();
    }
  });
});

document.querySelectorAll(".toggle-password").forEach((btn) => {
  btn.addEventListener("click", () => {
    const passwordInput = btn.parentElement.querySelector("input");
    const eyeOpen = btn.querySelector(".eye-open");
    const eyeSlash = btn.querySelector(".eye-slash");

    if (passwordInput.type === "password") {
      passwordInput.type = "text";
      eyeOpen.style.display = "none";
      eyeSlash.style.display = "inline";
    } else {
      passwordInput.type = "password";
      eyeOpen.style.display = "inline";
      eyeSlash.style.display = "none";
    }
  });
});
