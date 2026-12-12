const bar = document.getElementById("bar");
const burger = document.getElementById("burger");
const links = document.getElementById("links");

function closeMenu() {
  links.classList.remove("open");
  burger.classList.remove("open");
  burger.setAttribute("aria-expanded", "false");
  document.body.classList.remove("lock");
}

function toggleMenu() {
  const isOpen = links.classList.toggle("open");
  burger.classList.toggle("open", isOpen);
  burger.setAttribute("aria-expanded", String(isOpen));
  document.body.classList.toggle("lock", isOpen);
}

burger.addEventListener("click", toggleMenu);

document.addEventListener("keydown", function (event) {
  if (event.key === "Escape") closeMenu();
});

window.addEventListener("scroll", function () {
  bar.classList.toggle("scrolled", window.scrollY > 8);
}, { passive: true });

const observer = new IntersectionObserver(function (entries) {
  entries.forEach(function (entry) {
    if (entry.isIntersecting) {
      entry.target.classList.add("in");
      observer.unobserve(entry.target);
    }
  });
}, { threshold: 0.15, rootMargin: "0px 0px -40px 0px" });

document.querySelectorAll(".fade").forEach(function (element) {
  observer.observe(element);
});

window.addEventListener("resize", function () {
  if (window.innerWidth > 760) closeMenu();
});