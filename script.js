const form = document.getElementById("ageForm");

const dayInput = document.getElementById("day");
const monthInput = document.getElementById("month");
const yearInput = document.getElementById("year");

const yearsOutput = document.getElementById("years");
const monthsOutput = document.getElementById("months");
const daysOutput = document.getElementById("days");

form.addEventListener("submit", function (event) {
  event.preventDefault();

  clearErrors();

  const day = Number(dayInput.value);
  const month = Number(monthInput.value);
  const year = Number(yearInput.value);

  let valid = true;

  // Empty field validation
  if (!dayInput.value) {
    showError(dayInput, "This field is required");
    valid = false;
  }

  if (!monthInput.value) {
    showError(monthInput, "This field is required");
    valid = false;
  }

  if (!yearInput.value) {
    showError(yearInput, "This field is required");
    valid = false;
  }

  if (!valid) {
    resetResults();
    return;
  }

  // Basic range validation
  if (day < 1 || day > 31) {
    showError(dayInput, "Must be a valid day");
    valid = false;
  }

  if (month < 1 || month > 12) {
    showError(monthInput, "Must be a valid month");
    valid = false;
  }

  const currentYear = new Date().getFullYear();

  if (year > currentYear) {
    showError(yearInput, "Must be in the past");
    valid = false;
  }

  if (!valid) {
    resetResults();
    return;
  }

  // Create the birth date
  const birthDate = new Date(year, month - 1, day);

  // Check whether the date actually exists
  if (
    birthDate.getFullYear() !== year ||
    birthDate.getMonth() !== month - 1 ||
    birthDate.getDate() !== day
  ) {
    showError(dayInput, "Must be a valid date");
    resetResults();
    return;
  }

  const today = new Date();

  if (birthDate > today) {
    showError(dayInput, "Date must be in the past");
    resetResults();
    return;
  }

  calculateAge(birthDate, today);
});


function calculateAge(birthDate, today) {

  let years = today.getFullYear() - birthDate.getFullYear();

  let months = today.getMonth() - birthDate.getMonth();

  let days = today.getDate() - birthDate.getDate();

  // Borrow days from the previous month
  if (days < 0) {
    months--;

    const previousMonth = new Date(
      today.getFullYear(),
      today.getMonth(),
      0
    );

    days += previousMonth.getDate();
  }

  // Borrow months from the previous year
  if (months < 0) {
    years--;
    months += 12;
  }

  yearsOutput.textContent = years;
  monthsOutput.textContent = months;
  daysOutput.textContent = days;
}


function showError(input, message) {

  const group = input.closest(".input-group");

  group.classList.add("error-state");

  const errorMessage = group.querySelector(".error");

  errorMessage.textContent = message;
}


function clearErrors() {

  const groups = document.querySelectorAll(".input-group");

  groups.forEach(function (group) {
    group.classList.remove("error-state");

    group.querySelector(".error").textContent = "";
  });
}


function resetResults() {

  yearsOutput.textContent = "--";
  monthsOutput.textContent = "--";
  daysOutput.textContent = "--";
}