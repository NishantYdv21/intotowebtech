// Toggle Dark Mode
const toggleButton = document.getElementById("theme-toggle");
toggleButton.addEventListener("click", () => {
  document.body.classList.toggle("dark-mode");
});

document.body.classList.add("light-mode");

// Contact Form Alert
const form = document.getElementById("contact-form");
form.addEventListener("submit", (e) => {
  e.preventDefault();
  alert("Thank you, your message has been sent!");
  form.reset();
});

// Dark Mode Styles
const darkMode = document.createElement("style");
darkMode.innerHTML = `
.dark-mode {
  background-color: #121212;
  color: #f9f9f9;
}
.dark-mode header, .dark-mode footer {
  background-color: #000;
}
.dark-mode .project-card {
  background: #1e1e1e;
  border-color: #333;
}
.dark-mode .skills-list li {
  background: #333;
}
.dark-mode a {
  color: #80bfff;
}
`;
document.head.appendChild(darkMode);
