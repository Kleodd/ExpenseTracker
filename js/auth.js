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