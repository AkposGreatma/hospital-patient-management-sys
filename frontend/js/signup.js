document.addEventListener("DOMContentLoaded", function () {
  const form = document.getElementById("signupForm");

  const fullname = document.getElementById("fullname");
  const matric = document.getElementById("matric");
  const email = document.getElementById("email");
  const phone = document.getElementById("phone");
  const password = document.getElementById("password");
  const confirmPassword = document.getElementById("confirmPassword");
  const gender = document.getElementById("gender");
  const dob = document.getElementById("dob");

  const showError = (input, message) => {
    const parent = input.parentElement;
    const error = parent.querySelector(".error-message");

    if (error) {
      error.textContent = message;
    } else {
      const div = document.createElement("div");
      div.className = "error-message";
      div.style.color = "red";
      div.style.fontSize = "0.85rem";
      div.style.marginTop = "4px";
      div.textContent = message;
      parent.appendChild(div);
    }

    input.style.borderColor = "red";
  };

  const clearError = (input) => {
    const parent = input.parentElement;
    const error = parent.querySelector(".error-message");
    if (error) {
        error.textContent = ""; // Clear the error message text, but keep the element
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

    // Matric Number
    if (matric.value.trim() === "") {
      showError(matric, "Matric number is required");
      isValid = false;
    } else {
      clearError(matric);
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

    // Gender
    if (gender.value === "") {
      showError(gender, "Please select your gender");
      isValid = false;
    } else {
      clearError(gender);
    }

    // Date of Birth
    if (dob.value === "") {
      showError(dob, "Date of birth is required");
      isValid = false;
    } else {
      const selectedDate = new Date(dob.value);
      const today = new Date();
      if (selectedDate >= today) {
        showError(dob, "Please enter a valid date of birth");
        isValid = false;
      } else {
        clearError(dob);
      }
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
      e.preventDefault(); // Prevent form submission
    }
  });
});

document.querySelectorAll(".toggle-password").forEach(button => {
  button.addEventListener("click", () => {
    const wrapper = button.closest(".password-wrapper");
    const input = wrapper.querySelector("input");
    const eyeOpen = button.querySelector(".eye-open");
    const eyeSlash = button.querySelector(".eye-slash");

    if (input.type === "password") {
      input.type = "text";
      eyeOpen.style.display = "none";
      eyeSlash.style.display = "block";
    } else {
      input.type = "password";
      eyeOpen.style.display = "block";
      eyeSlash.style.display = "none";
    }
  });
});
