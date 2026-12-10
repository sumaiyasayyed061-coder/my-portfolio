
// Theme Toggle
const themeBtn = document.getElementById("themeBtn");

themeBtn.addEventListener("click", function () {
    document.body.classList.toggle("light-mode");

    const isLight = document.body.classList.contains("light-mode");

    themeBtn.textContent = isLight ? "🌙" : "☀️";
});

// Mobile Menu
const menuBtn = document.getElementById("menuBtn");
const navbar = document.getElementById("navbar");

menuBtn.addEventListener("click", function () {
    navbar.classList.toggle("active");

    menuBtn.textContent =
        navbar.classList.contains("active") ? "✕" : "☰";
});

// Close menu after clicking a link
document.querySelectorAll("#navbar a").forEach(function (link) {
    link.addEventListener("click", function () {
        navbar.classList.remove("active");
        menuBtn.textContent = "☰";
    });
});

// Project Popup
const modal = document.getElementById("projectModal");
const modalTitle = document.getElementById("modalTitle");
const modalDescription = document.getElementById("modalDescription");
const closeModal = document.getElementById("closeModal");

document.querySelectorAll(".project-btn").forEach(function (button) {
    button.addEventListener("click", function () {
        modalTitle.textContent = button.dataset.title;
        modalDescription.textContent = button.dataset.description;
        modal.hidden = false;
        closeModal.focus();
    });
});

// Close popup
closeModal.addEventListener("click", function () {
    modal.hidden = true;
});

modal.addEventListener("click", function (event) {
    if (event.target === modal) {
        modal.hidden = true;
    }
});

document.addEventListener("keydown", function (event) {
    if (event.key === "Escape") {
        modal.hidden = true;
    }
});

console.log("Sumaiya's Portfolio is running!");
