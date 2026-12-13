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