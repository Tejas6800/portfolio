// Mobile nav
const navToggle = document.getElementById("navToggle");
const mobileNav = document.getElementById("mobileNav");

navToggle?.addEventListener("click", () => {
	const isHidden = mobileNav.hasAttribute("hidden");
	if (isHidden) mobileNav.removeAttribute("hidden");
	else mobileNav.setAttribute("hidden", "");
});

mobileNav?.addEventListener("click", (e) => {
	const target = e.target;
	if (target?.tagName === "A") mobileNav.setAttribute("hidden", "");
});

// Theme toggle (saved in localStorage)
const themeToggle = document.getElementById("themeToggle");
const root = document.documentElement;

const savedTheme = localStorage.getItem("theme");
if (savedTheme && savedTheme === "light") root.setAttribute("data-theme", "light");

themeToggle?.addEventListener("click", () => {
	const current = root.getAttribute("data-theme");
	const next = current === "light" ? "dark" : "light";
	if (next === "dark") root.removeAttribute("data-theme");
	else root.setAttribute("data-theme", "light");
	localStorage.setItem("theme", next);
});

// Reveal on scroll
const observer = new IntersectionObserver(
	(entries) => {
		entries.forEach((entry) => {
			if (entry.isIntersecting) entry.target.classList.add("is-visible");
		});
	},
	{ threshold: 0.12 }
);

document.querySelectorAll(".reveal").forEach((el) => observer.observe(el));

// Footer year
document.getElementById("year").textContent = new Date().getFullYear();

// Contact form (front-end only demo)
const contactForm = document.getElementById("contactForm");
const formStatus = document.getElementById("formStatus");

contactForm?.addEventListener("submit", (e) => {
	e.preventDefault();
	formStatus.textContent = "Thanks! This form is UI-only right now. Connect it to EmailJS / Formspree to receive messages.";
	contactForm.reset();
});