let btn = document.querySelectorAll(".rating-btn");
let submitBtn = document.getElementById("submit-btn");
btn.forEach(function(button) {
    button.addEventListener("click", function() {
        button.style.background = "#d37120";
        selectedRating = button.getAttribute("data-rating");
    });
});

submitBtn.addEventListener("click", function() {
  document.getElementById("rating-card").classList.add("hidden");
  document.getElementById("thankyou-card").classList.remove("hidden");
});