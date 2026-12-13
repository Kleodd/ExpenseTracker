document.addEventListener("DOMContentLoaded", function () {

  const menuToggle = document.getElementById("menuToggle");
  const mainNav = document.getElementById("mainNav");

  menuToggle.addEventListener("click", function () {
    if (mainNav.className === "main-nav") {
      mainNav.className = "main-nav open";
    } else {
      mainNav.className = "main-nav";
    }
  });
});


function setupPasswordToggle(buttonId, inputId) {
  const button = document.getElementById(buttonId);
  const input = document.getElementById(inputId);

  button.addEventListener("click", function () {
    if (input.type === "password") {
      input.type = "text";
      button.innerHTML = "Fshih";
    } else {
      input.type = "password";
      button.innerHTML = "Shfaq";
    }
  });
}

function showMessage(element, text, isSuccess) {
  element.innerHTML = text;
  if (isSuccess) {
    element.className = "form-message success";
  } else {
    element.className = "form-message";
  }
}