// js/patientAuth.js
document.addEventListener("DOMContentLoaded", () => {
  const form = document.getElementById("signupForm");

  form.addEventListener("submit", async (e) => {
    e.preventDefault();

    const fullname = document.getElementById("fullname").value.trim();
    const matric = document.getElementById("matric").value.trim();
    const email = document.getElementById("email").value.trim();
    const phone = document.getElementById("phone").value.trim();
    const password = document.getElementById("password").value;
    const confirmPassword = document.getElementById("confirmPassword").value;
    const gender = document.getElementById("gender").value;
    const dob = document.getElementById("dob").value;

    if (password !== confirmPassword) {
      alert("Passwords do not match.");
      return;
    }

    const data = {
      fullname,
      matric,
      email,
      phone,
      password,
      gender,
      dob
    };

    try {
      const response = await fetch("/api/patients/signup", {
        method: "POST",
        headers: {
          "Content-Type": "application/json"
        },
        body: JSON.stringify(data)
      });

      const result = await response.json();

      if (response.ok) {
        alert("✅ Signup successful! Please login to continue.");
        window.location.href = "/patientLogin";
      } else {
        alert(result.message || "Signup failed.");
      }
    } catch (error) {
      console.error("Signup error:", error);
      alert("An error occurred. Please try again.");
    }
  });
});
