function upDate(previewPic) {
  const imageDiv = document.getElementById("image");
  imageDiv.textContent = previewPic.alt;
  imageDiv.style.backgroundImage = "url('" + previewPic.src + "')";
}

function unDo() {
  const imageDiv = document.getElementById("image");
  imageDiv.style.backgroundImage = "url('')";
  imageDiv.textContent =
    "Survolez une image ou selectionnez-la au clavier pour afficher sa description.";
}

function tabfocus() {
  console.log("Evenement onload declenche : initialisation de tabindex");
  const images = document.querySelectorAll(".preview");

  for (let i = 0; i < images.length; i++) {
    images[i].setAttribute("tabindex", "0");
  }
}

window.addEventListener("DOMContentLoaded", tabfocus);