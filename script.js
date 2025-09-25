// ---------------------------
// 1️⃣ Theme Toggle
// ---------------------------
const toggleBtn = document.getElementById('theme-toggle');

if (toggleBtn) {
  toggleBtn.addEventListener('click', () => {
    document.body.classList.toggle('dark');
    toggleBtn.textContent = document.body.classList.contains('dark') ? '☀️' : '🌙';
  });
}

// ---------------------------
// 2️⃣ Typing Effect
// ---------------------------
const typingText = document.querySelector('.typing');
const roles = ["Frontend Developer", "Web Designer", "Creative Thinker"];
let roleIndex = 0;
let charIndex = 0;
let isDeleting = false;

function typeEffect() {
  if (!typingText) return;

  const currentRole = roles[roleIndex];

  if (isDeleting) {
    typingText.textContent = currentRole.substring(0, charIndex--);
  } else {
    typingText.textContent = currentRole.substring(0, charIndex++);
  }

  if (!isDeleting && charIndex === currentRole.length) {
    isDeleting = true;
    setTimeout(typeEffect, 1000);
  } else if (isDeleting && charIndex === 0) {
    isDeleting = false;
    roleIndex = (roleIndex + 1) % roles.length;
    setTimeout(typeEffect, 500);
  } else {
    setTimeout(typeEffect, isDeleting ? 100 : 150);
  }
}
typeEffect();

// ---------------------------
// 3️⃣ Word & Character Counter (Useful Tool)
// ---------------------------
// Word & Character Counter
const textInput = document.getElementById("textInput");
const wordCount = document.getElementById("wordCount");
const charCount = document.getElementById("charCount");

if (textInput) {
  textInput.addEventListener("input", () => {
    const text = textInput.value;

    // Character count (including spaces)
    charCount.textContent = text.length;

    // Word count (split by spaces, ignore empty strings)
    const words = text.trim() === "" ? 0 : text.trim().split(/\s+/).length;
    wordCount.textContent = words;
  });
}

// ---------------------------
// 4️⃣ Contact Form Handling
// ---------------------------
const form = document.getElementById('contactForm');

if (form) {
  form.addEventListener('submit', (e) => {
    e.preventDefault();
    alert("Thank you for your message! I'll get back to you soon.");
    form.reset();
  });
}

// ---------------------------
// 5️⃣ Optional: Add any future tools here
// Example: Password Generator, Table Generator, Digital Clock
// ---------------------------
