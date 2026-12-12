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

window.addEventListener("resize", function () {
  if (window.innerWidth > 760) closeMenu();
});