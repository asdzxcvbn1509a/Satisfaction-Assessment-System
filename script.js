const ratingContainer = document.querySelector(".rating-container");
const ratings = document.querySelectorAll(".rating");
const panel = document.getElementById("panel");
const sendBtn = document.getElementById("send");

let selected;
let selectedElement = null;

ratingContainer.addEventListener("click", (e) => {
  const ratingElement = e.target.closest(".rating");
  if (ratingElement) {
    selectRating(ratingElement);
  }
});

ratings.forEach((rating) => {
  rating.addEventListener("keydown", (e) => {
    if (e.key === "Enter" || e.key === " ") {
      e.preventDefault();
      selectRating(e.currentTarget);
    }
  });
});

function selectRating(ratingElement) {
  removeActive();
  ratingElement.classList.add("active");
  selectedElement = ratingElement;
  selected = ratingElement.querySelector("small").innerHTML.trim();
}

function removeActive() {
  ratings.forEach((rating) => {
    rating.classList.remove("active");
  });
}

sendBtn.addEventListener("click", submitRating);
sendBtn.addEventListener("keydown", (e) => {
  if (e.key === "Enter") {
    submitRating();
  }
});

function submitRating() {
  if (!selected) {
    alert("Please choose a rating option to continue.");
    return;
  }

  panel.innerHTML = `
    <img src="https://upload.wikimedia.org/wikipedia/commons/thumb/f/f1/Heart_coraz%C3%B3n.svg/1280px-Heart_coraz%C3%B3n.svg.png" class="img-complete" alt="Success"/>
    <strong>Thank you for using our service!</strong>
    <br/>
    <strong>Your feedback: ${selected}</strong>
  `;
  panel.setAttribute("role", "status");
  panel.setAttribute("aria-live", "polite");
}
