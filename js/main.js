const cardRating = document.querySelector(".card--rating");
const cardSuccess = document.querySelector(".card--success");
const ratingButtons = document.querySelectorAll(".rating-selection");
const submitButton = document.querySelector(".card__submit");
const badge = document.querySelector(".badge");

let selectedRating = null;

// Select Rating Buttons
function isActive(e) {
  ratingButtons.forEach((btn) => {
    btn.classList.remove("is-active");
  });
  e.target.classList.add("is-active");
  selectedRating = e.target.dataset.value;
  badge.textContent = selectedRating;
}

ratingButtons.forEach((btn) => {
  btn.addEventListener("click", isActive);
});

// Display Thank You Page
function displaySuccess(e) {
  e.preventDefault();
  if (!selectedRating) return;
  cardRating.classList.add("is-hidden");
  cardSuccess.classList.remove("is-hidden");
}

submitButton.addEventListener("click", displaySuccess);
