let i = 0;

const imgArray = [
  "images/slide1.svg",
  "images/slide2.svg",
  "images/slide3.svg"
];

const captionArray = [
  "Shto shpenzimet me përshkrim, shumë, datë dhe kategori.",
  "Shiko sa ke shpenzuar për ushqim, transport, argëtim e të tjera.",
  "Krahaso shpenzimet me buxhetin që ke vendosur për muajin."
];

function showSlide() {
  document.getElementById("slideshow").src = imgArray[i];
  document.getElementById("slideCaption").innerHTML = captionArray[i];
  document.getElementById("slideNumber").innerHTML = (i + 1) + " / " + imgArray.length;
}

function nextSlide() {
  if (i < imgArray.length - 1) {
    i++;
  } else {
    i = 0;
  }
  showSlide();
}

function prevSlide() {
  if (i > 0) {
    i--;
  } else {
    i = imgArray.length - 1;
  }
  showSlide();
}

function autoPlay() {
  nextSlide();
  setTimeout(autoPlay, 5000);
}

document.addEventListener("DOMContentLoaded", function () {
  document.getElementById("prevSlide").addEventListener("click", prevSlide);
  document.getElementById("nextSlide").addEventListener("click", nextSlide);
  showSlide();
  setTimeout(autoPlay, 5000);
});