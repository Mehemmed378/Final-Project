const bookNowBtn = document.getElementById("bookNowBtn");
const modal = document.getElementById("paymentModal");
const closeModal = document.getElementById("closeModal");
const form = document.getElementById("paymentForm");
const successMessage = document.getElementById("successMessage");

bookNowBtn.addEventListener("click", () => {
  modal.style.display = "flex";
});

closeModal.addEventListener("click", () => {
  modal.style.display = "none";
});

form.addEventListener("submit", (e) => {
  e.preventDefault();
  successMessage.style.display = "block";
  form.reset();
});
