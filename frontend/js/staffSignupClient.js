document.addEventListener("DOMContentLoaded", function () {
  const form = document.getElementById("staffSignupForm");

  form.addEventListener("submit", async function (e) {
    e.preventDefault(); // Stop normal form submit

    const formData = {
      fullname: document.getElementById("fullname").value.trim(),
      staffid: document.getElementById("staffid").value.trim(),
      email: document.getElementById("email").value.trim(),
      phone: document.getElementById("phone").value.trim(),
      role: document.getElementById("role").value,
      password: document.getElementById("password").value,
    };

    try {
      const response = await fetch("/api/staff/register", {
        method: "POST",
        headers: {
          "Content-Type": "application/json",
        },
        body: JSON.stringify(formData),
      });

      const data = await response.json();

      if (response.ok) {
        alert("Staff registered successfully!");
        window.location.href = "/staffLogin"; // Redirect to login page
      } else {
        alert(data.message || "Signup failed. Try again.");
      }
    } catch (error) {
      console.error("Signup error:", error);
      alert("Server error. Please try again later.");
    }
  });
});
