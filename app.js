function toggleMenu() {
  document.querySelector("body").classList.toggle("active");
}


const form = document.getElementById("contact-form");
const message = document.getElementById("message");
const counter = document.getElementById("counter");
const submitBtn = document.getElementById("submit-btn");
const formStatus = document.getElementById("form-status");

const errors = form.querySelectorAll(".errorMessage");


// Form validation

function validateForm() {
  const fullName = form.elements["FullName"].value;
  const email = form.elements["email"].value;
  const messageValue = message.value;

  let isValid = true;

  errors.forEach(function (error) {
    error.textContent = "";
  });

  if (fullName.trim() == "") {
    errors[0].textContent = "Name field can't be empty!";
    isValid = false;
  }

  if (email.trim() == "") {
    errors[1].textContent = "Email field can't be empty!";
    isValid = false;
  } else if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email.trim())) {
    errors[1].textContent = "Please enter a valid email address!";
    isValid = false;
  }

  if (!disscussion()) {
    isValid = false;
  }

  if (!estimatedBuget()) {
    isValid = false;
  }

  if (messageValue.trim() == "") {
    errors[4].textContent = "Message field can't be empty!";
    isValid = false;
  }

  return isValid;
}


// Discussion validation

function disscussion() {
  const discussion = document.getElementById("disscussion");

  if (discussion.value == "") {
    errors[2].textContent = "Discussion field can't be empty!";
    return false;
  }

  errors[2].textContent = "";
  return true;
}


// Estimated budget validation

function estimatedBuget() {
  const budget = document.getElementById("estimatedBuget");

  if (budget.value == "") {
    errors[3].textContent = "Estimated budget field can't be empty!";
    return false;
  }

  errors[3].textContent = "";
  return true;
}


// Clear errors when correcting fields

form.elements["FullName"].addEventListener("input", function () {
  errors[0].textContent = "";
});

form.elements["email"].addEventListener("input", function () {
  errors[1].textContent = "";
});

message.addEventListener("input", function () {
  errors[4].textContent = "";
});

document.getElementById("disscussion").addEventListener("change", disscussion);

document.getElementById("estimatedBuget").addEventListener("change", estimatedBuget);


// Character counter

message.addEventListener("input", function () {
  counter.textContent = message.value.length + " / 500";
});


// Web3Forms submission

form.addEventListener("submit", async function (event) {
  event.preventDefault();

  formStatus.textContent = "";
  formStatus.style.color = "";

  if (!validateForm()) {
    return;
  }

  submitBtn.disabled = true;
  submitBtn.textContent = "Sending...";

  try {
    const formData = new FormData(form);

    const response = await fetch(form.action, {
      method: "POST",
      body: formData
    });

    const result = await response.json();

    if (response.ok && result.success) {

      form.reset();

      errors.forEach(function (error) {
        error.textContent = "";
      });

      counter.textContent = "0 / 500";

      formStatus.textContent =
        "Thank you! Your message has been sent successfully.";

      formStatus.style.color = "#00a86b";

    } else {

      formStatus.textContent =
        result.message || "Something went wrong. Please try again.";

      formStatus.style.color = "#e32645";
    }

  } catch (error) {

    formStatus.textContent =
      "Unable to send your message. Please check your internet connection and try again.";

    formStatus.style.color = "#e32645";

  } finally {

    submitBtn.disabled = false;
    submitBtn.textContent = "Submit";

  }
});
