const emailValid = (email) => {
  const emailRegex = /^[a-zA-Z0-9._-]+@[a-zA-Z0-9.-]+\.[a-zA-Z]{2,4}$/;
  return emailRegex.test(email.toLowerCase());
};

const validateRegister = (ngjarja) => {
  ngjarja.preventDefault();

  const message = document.getElementById("registerMessage");
  const fullName = document.getElementById("fullName");
  const email = document.getElementById("regEmail");
  const password = document.getElementById("regPassword");
  const confirmPassword = document.getElementById("confirmPassword");
  const currency = document.getElementById("currency");
  const gender = document.querySelector('input[name="gender"]:checked');
  const terms = document.getElementById("terms");

  if (fullName.value.trim() === "") {
    showMessage(message, "Ju lutem shkruani emrin dhe mbiemrin.");
    fullName.focus();
    return false;
  }

  if (!emailValid(email.value)) {
    showMessage(message, "Ju lutem shkruani një email valid.");
    email.focus();
    return false;
  }

  if (password.value.length < 8) {
    showMessage(message, "Fjalëkalimi duhet të ketë të paktën 8 karaktere.");
    password.focus();
    return false;
  }

  if (password.value !== confirmPassword.value) {
    showMessage(message, "Fjalëkalimet nuk përputhen.");
    confirmPassword.focus();
    return false;
  }

  if (currency.value === "") {
    showMessage(message, "Ju lutem zgjidhni valutën.");
    currency.focus();
    return false;
  }

  if (gender === null) {
    showMessage(message, "Ju lutem zgjidhni gjininë.");
    return false;
  }

  if (!terms.checked) {
    showMessage(message, "Duhet të pajtoheni me kushtet e përdorimit.");
    return false;
  }

  showMessage(message, "Regjistrimi u krye me sukses, " + fullName.value.trim() + "!", true);
  return true; 
};

const validateLogin = (ngjarja) => {
  ngjarja.preventDefault();

  const message = document.getElementById("loginMessage");
  const email = document.getElementById("loginEmail");
  const password = document.getElementById("loginPassword");

  if (!emailValid(email.value)) {
    showMessage(message, "Ju lutem shkruani një email valid.");
    email.focus();
    return false;
  }

  if (password.value === "") {
    showMessage(message, "Ju lutem shkruani fjalëkalimin.");
    password.focus();
    return false;
  }

  showMessage(message, "Të dhënat janë në rregull. Mirë se erdhe!", true);
  return true; // në Fazën 2 kontrolli i llogarisë bëhet në server
};

document.addEventListener("DOMContentLoaded", function () {
  const registerBtn = document.getElementById("registerSubmit");
  const loginBtn = document.getElementById("loginSubmit");

  if (registerBtn !== null) {
    registerBtn.addEventListener("click", validateRegister);
    setupPasswordToggle("showRegPassword", "regPassword");
    setupPasswordToggle("showConfirmPassword", "confirmPassword");
  }

  if (loginBtn !== null) {
    loginBtn.addEventListener("click", validateLogin);
    setupPasswordToggle("showLoginPassword", "loginPassword");
  }
});