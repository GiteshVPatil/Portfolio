// -------------------- NAV TOGGLE --------------------
const menuBtn = document.getElementById("menuBtn");
const navLinks = document.getElementById("navLinks");
const navLinkItems = document.querySelectorAll(".nav-link");

menuBtn.addEventListener("click", () => {
  navLinks.classList.toggle("show");
});

// Close menu on link click
navLinkItems.forEach(link => {
  link.addEventListener("click", () => {
    navLinks.classList.remove("show");
  });
});

// -------------------- ACTIVE NAV ON SCROLL --------------------
const sections = document.querySelectorAll("section");
window.addEventListener("scroll", () => {
  let current = "";
  sections.forEach((section) => {
    const sectionTop = section.offsetTop - 120;
    if (scrollY >= sectionTop) current = section.getAttribute("id");
  });

  navLinkItems.forEach((a) => {
    a.classList.remove("active");
    if (a.getAttribute("href") === `#${current}`) {
      a.classList.add("active");
    }
  });
});

// -------------------- SIMPLE TYPING EFFECT --------------------
const typingText = document.getElementById("typingText");
const roles = [
  "MERN Stack Developer",
  "React.js Developer",
  "Node.js Backend Developer",
  "API + MongoDB Integrations"
];

let roleIndex = 0;
let charIndex = 0;
let deleting = false;

function typeEffect() {
  const currentRole = roles[roleIndex];

  if (!deleting) {
    typingText.textContent = currentRole.substring(0, charIndex++);
    if (charIndex > currentRole.length) {
      deleting = true;
      setTimeout(typeEffect, 900);
      return;
    }
  } else {
    typingText.textContent = currentRole.substring(0, charIndex--);
    if (charIndex < 0) {
      deleting = false;
      roleIndex = (roleIndex + 1) % roles.length;
    }
  }

  setTimeout(typeEffect, deleting ? 45 : 70);
}

typeEffect();

// -------------------- CONTACT FORM (FRONTEND ONLY) --------------------
const contactForm = document.getElementById("contactForm");
const formMsg = document.getElementById("formMsg");

contactForm.addEventListener("submit", (e) => {
  e.preventDefault();

  const name = document.getElementById("name").value.trim();
  const email = document.getElementById("email").value.trim();
  const message = document.getElementById("message").value.trim();

  if (!name || !email || !message) {
    formMsg.textContent = "Please fill all fields.";
    return;
  }

  formMsg.textContent = `Thanks ${name}! Your message is ready to send. (Add backend/email service for real submit)`;
  contactForm.reset();
});

// -------------------- FOOTER YEAR --------------------
document.getElementById("year").textContent = new Date().getFullYear();
