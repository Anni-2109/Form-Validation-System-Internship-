document.getElementById("registrationForm").addEventListener("submit", function (e) {
  e.preventDefault();

  let name = document.getElementById("fullName").value.trim();
  let email = document.getElementById("email").value.trim();
  let phone = document.getElementById("phone").value.trim();
  let password = document.getElementById("password").value;
  let confirmPassword = document.getElementById("confirmPassword").value;

  let valid = true;

  // Clear previous errors
  document.getElementById("nameError").innerText = "";
  document.getElementById("emailError").innerText = "";
  document.getElementById("phoneError").innerText = "";
  document.getElementById("passwordError").innerText = "";
  document.getElementById("confirmPasswordError").innerText = "";

  // Name Validation
  if (name.length < 5) {
    document.getElementById("nameError").innerText = "Name must be at least 5 characters long";
    valid = false;
  }

  // Email Validation
  if (!email.includes("@")) {
    document.getElementById("emailError").innerText = "Enter a valid email address";
    valid = false;
  }

  // Phone Number Validation
  if (phone.length !== 10 || phone === "1234567890" || !/^\d{10}$/.test(phone)) {
    document.getElementById("phoneError").innerText = "Enter a valid 10-digit phone number";
    valid = false;
  }

  // Password Validation
  if (
    password.length < 8 ||
    password.toLowerCase() === "password" ||
    password.toLowerCase() === name.toLowerCase()
  ) {
    document.getElementById("passwordError").innerText = "Password is not strong";
    valid = false;
  }

  // Confirm Password
  if (password !== confirmPassword) {
    document.getElementById("confirmPasswordError").innerText = "Passwords do not match";
    valid = false;
  }

  if (valid) {
    alert("Form Submitted Successfully!");
    document.getElementById("registrationForm").reset();
  }
});
