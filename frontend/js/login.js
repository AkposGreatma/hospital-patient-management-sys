document.addEventListener("DOMContentLoaded", () => {
  const loginForm = document.getElementById("loginForm");
  const matricInput = document.getElementById("matric");
  const passwordInput = document.getElementById("password");
  const togglePasswordBtn = document.querySelector(".toggle-password");
  const eyeOpen = togglePasswordBtn.querySelector(".eye-open");
  const eyeSlash = togglePasswordBtn.querySelector(".eye-slash");

  // 🔐 Toggle password visibility
  togglePasswordBtn.addEventListener("click", () => {
    if (passwordInput.type === "password") {
      passwordInput.type = "text";
      eyeOpen.style.display = "none";
      eyeSlash.style.display = "block";
    } else {
      passwordInput.type = "password";
      eyeOpen.style.display = "block";
      eyeSlash.style.display = "none";
    }
  });

  // 🚀 Handle login
  loginForm.addEventListener("submit", async (e) => {
    e.preventDefault();

    const matric = matricInput.value.trim();
    const password = passwordInput.value;
    let isValid = true;

    // Clear previous errors
    loginForm.querySelectorAll(".error-message").forEach(err => err.textContent = "");

    // Input validation
    if (!matric) {
      matricInput.style.borderColor = "red";
      matricInput.nextElementSibling.textContent = "Matric number is required";
      isValid = false;
    } else {
      matricInput.style.borderColor = "#ccc";
    }

    if (password.length < 6) {
      passwordInput.style.borderColor = "red";
      passwordInput.parentElement.nextElementSibling.textContent = "Password must be at least 6 characters";
      isValid = false;
    } else {
      passwordInput.style.borderColor = "#ccc";
    }

    if (!isValid) return;

    try {
      const response = await fetch("/api/patients/login", {
        method: "POST",
        headers: {
          "Content-Type": "application/json"
        },
        body: JSON.stringify({ matric, password })
      });

      const result = await response.json();

      if (response.ok && result.success !== false) {
        // ✅ Save token and patient info locally
        if (result.token) {
          localStorage.setItem("patientToken", result.token);
          localStorage.setItem("patientName", result.name);
          localStorage.setItem("patientId", result.patientid);
        }

        alert("✅ Login successful!");
        window.location.href = "/patientDashboard";
      } else {
        alert("❌ " + (result.message || result.error || "Login failed"));
      }
    } catch (err) {
      console.error("Login error:", err);
      alert("An error occurred. Please try again.");
    }
  });
});
