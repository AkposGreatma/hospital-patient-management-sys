document.addEventListener("DOMContentLoaded", () => {
  const loginForm = document.getElementById("staffLoginForm");
  const staffIdInput = document.getElementById("staff-id");
  const passwordInput = document.getElementById("password");
  const errorMessage = document.getElementById("error-message");
  const togglePasswordBtn = document.querySelector(".toggle-password");

  // Password toggle
  let eyeOpen, eyeSlash;
  if (togglePasswordBtn) {
    eyeOpen = togglePasswordBtn.querySelector(".eye-open");
    eyeSlash = togglePasswordBtn.querySelector(".eye-slash");

    togglePasswordBtn.addEventListener("click", () => {
      const isPassword = passwordInput.type === "password";
      passwordInput.type = isPassword ? "text" : "password";
      eyeOpen.style.display = isPassword ? "none" : "block";
      eyeSlash.style.display = isPassword ? "block" : "none";
    });
  }

  // Handle form submission
  loginForm.addEventListener("submit", async (e) => {
    e.preventDefault();

    const identifier = staffIdInput.value.trim();
    const password = passwordInput.value.trim();
    let isValid = true;

    // Reset styles and messages
    errorMessage.style.display = "none";
    errorMessage.textContent = "";
    staffIdInput.style.borderColor = "#ccc";
    passwordInput.style.borderColor = "#ccc";

    // Validation
    if (identifier === "") {
      staffIdInput.style.borderColor = "red";
      errorMessage.textContent = "Staff ID or Email is required";
      errorMessage.style.display = "block";
      isValid = false;
    }

    if (password.length < 6) {
      passwordInput.style.borderColor = "red";
      errorMessage.textContent = "Password must be at least 6 characters";
      errorMessage.style.display = "block";
      isValid = false;
    }

    if (!isValid) return;

    // Submit login
    try {
      const res = await fetch("/api/staff/login", {
        method: "POST",
        headers: {
          "Content-Type": "application/json"
        },
        credentials: "include",
        body: JSON.stringify({ identifier, password })
      });

      const data = await res.json();

      if (res.ok && data.staff) {
        sessionStorage.setItem("staffName", data.staff.fullname);
        alert("✅ Login successful!");

        // Use server-provided redirect path
        window.location.href = data.redirectPath;
      } else {
        errorMessage.textContent = data.message || "Invalid email or password";
        errorMessage.style.display = "block";
      }
    } catch (err) {
      console.error("Login error:", err);
      errorMessage.textContent = "An error occurred. Please try again.";
      errorMessage.style.display = "block";
    }
  });
});
