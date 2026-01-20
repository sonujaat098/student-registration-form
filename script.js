document.getElementById("registrationForm").addEventListener("submit", function (e) {
  e.preventDefault();

  const name = document.getElementById("name").value.trim();
  const email = document.getElementById("email").value.trim();
  const age = parseInt(document.getElementById("age").value);

  let valid = true;

  // Name validation (9–50 letters)
  if (name.length < 9 || name.length > 50) {
    document.getElementById("nameError").style.display = "block";
    valid = false;
  } else {
    document.getElementById("nameError").style.display = "none";
  }

  // Email validation
  const emailPattern = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
  if (!emailPattern.test(email)) {
    document.getElementById("emailError").style.display = "block";
    valid = false;
  } else {
    document.getElementById("emailError").style.display = "none";
  }

  // Age validation (16–30)
  if (age < 16 || age > 30 || isNaN(age)) {
    document.getElementById("ageError").style.display = "block";
    valid = false;
  } else {
    document.getElementById("ageError").style.display = "none";
  }

  if (valid) {
    alert("Registration successful. Congratulations on meeting basic requirements.");
  }
});
