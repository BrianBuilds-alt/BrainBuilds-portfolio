function toggleMenu() {
  document.querySelector("body").classList.toggle("active");
}

function validateForm(event) {
  const fullName = document.forms["contact-form"]["FullName"].value;
  const email = document.forms["contact-form"]["email"].value;
  const message = document.forms["contact-form"]["message"].value;
  const errors = document.querySelectorAll(".errorMessage");
  let isValid = true;

  event.preventDefault();

  errors.forEach(function (error) {
    error.textContent = "";
  });

  if (fullName == null || fullName == "") {
    errors[0].textContent = "Name filed can't be empty!";
    isValid = false;
  }

  if (email == null || email == "") {
    errors[1].textContent = "Email filed can't be empty!";
    isValid = false;
  }

  if (message == null || message == "") {
    errors[4].textContent = "Message filed can't be empty!";
    isValid = false;
  }

  if (!disscussion()) {
    isValid = false;
  }

  if (!estimatedBuget()) {
    isValid = false;
  }

  if (!isValid) {
    return;
  }

  document.forms["contact-form"].reset();
  return isValid;
}

function disscussion() {
  const disscussion = document.getElementById("disscussion");
  const errors = document.querySelectorAll(".errorMessage");

  if (disscussion.value == "") {
    errors[2].textContent = "Disscussion filed can't be empty!";
    return false;
  }

  return true;
}

function estimatedBuget() {
  const estimatedBuget = document.getElementById("estimatedBuget");
  const errors = document.querySelectorAll(".errorMessage");

  if (estimatedBuget.value == "") {
    errors[3].textContent = "Estimated buget filed can't be empty!";
    return false;
  }

  return true;
}

const message = document.getElementById("message");
const counter = document.getElementById("counter");

message.addEventListener("input", function () {
  counter.textContent = message.value.length + "/ 500";
});
