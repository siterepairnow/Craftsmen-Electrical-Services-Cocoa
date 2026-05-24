// script.js

const hamburger = document.getElementById("hamburger");
const nav = document.getElementById("nav");

hamburger.addEventListener("click", () => {
  nav.classList.toggle("active");
});

document.querySelectorAll(".nav a").forEach(link => {
  link.addEventListener("click", () => {
    nav.classList.remove("active");
  });
});

const contactForm = document.getElementById("contactForm");
const formMessage = document.getElementById("formMessage");

contactForm.addEventListener("submit", function (e) {
  e.preventDefault();

  formMessage.textContent =
    "Thank you! Your request has been received. We will contact you shortly.";

  contactForm.reset();

  setTimeout(() => {
    formMessage.textContent = "";
  }, 5000);
});

window.addEventListener("scroll", () => {
  const header = document.querySelector(".header");

  if (window.scrollY > 40) {
    header.style.boxShadow = "0 10px 25px rgba(0,0,0,0.08)";
  } else {
    header.style.boxShadow = "none";
  }
});