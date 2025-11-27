document.addEventListener("DOMContentLoaded", () => {
  const profilePhoto = document.getElementById("profilePhoto");
  const modal = document.getElementById("modal");
  const closeModal = document.getElementById("closeModal");
  const form = document.getElementById("contactForm");

  if (profilePhoto && modal) {
    profilePhoto.addEventListener("click", () => (modal.style.display = "block"));
  }

  if (closeModal && modal) {
    closeModal.addEventListener("click", () => (modal.style.display = "none"));
  }

  window.addEventListener("click", (event) => {
    if (modal && event.target === modal) modal.style.display = "none";
  });

  // optional escape key close
  window.addEventListener("keydown", (e) => {
    if (e.key === "Escape" && modal && modal.style.display === "block") {
      modal.style.display = "none";
    }
  });

  if (form) {
    form.addEventListener("submit", (event) => {
      event.preventDefault();
      if (confirm("Are you sure you want to submit this form?")) {
        form.submit(); // or replace with fetch() if you want AJAX
      }
    });
  }
});