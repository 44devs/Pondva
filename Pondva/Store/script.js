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

document.addEventListener("keydown", function (e) {
  if (e.key === "Escape") closeMenu();
});

window.addEventListener("scroll", function () {
  bar.classList.toggle("scrolled", window.scrollY > 8);
}, { passive: true });

window.addEventListener("resize", function () {
  if (window.innerWidth > 760) closeMenu();
});

const views = {
  electronics: { path: ["Electronics"] },
  phones: { path: ["Electronics", "Phones"] },
  iphone11: { path: ["Electronics", "Phones", "Iphone 11"] },
  addons: { path: ["Electronics", "Phones", "Iphone 11", "Add-ons"] },
  chargers: { path: ["Electronics", "Chargers"] }
};

const labelToKey = {
  "Electronics": "electronics",
  "Phones": "phones",
  "Iphone 11": "iphone11",
  "Add-ons": "addons",
  "Chargers": "chargers"
};

const breadcrumb = document.getElementById("breadcrumb");
let initialRoute = true;

function setView(name) {
  const view = document.querySelector('.cat-view[data-view="' + name + '"]');
  if (!view) return;
  const current = document.querySelector(".cat-view.active");
  if (current === view) return;
  document.querySelectorAll(".cat-view").forEach(function (v) {
    v.classList.remove("active");
  });
  view.classList.add("active");
  buildBreadcrumb(name);
  if (!initialRoute) {
    window.scrollTo({ top: 0, behavior: "auto" });
  }
  initialRoute = false;
}

function buildBreadcrumb(name) {
  const path = views[name].path;
  breadcrumb.innerHTML = "";
  path.forEach(function (label, i) {
    const isLast = i === path.length - 1;
    if (isLast) {
      const span = document.createElement("span");
      span.className = "current";
      span.textContent = label;
      breadcrumb.appendChild(span);
    } else {
      const a = document.createElement("a");
      a.href = "#" + labelToKey[label];
      a.textContent = label;
      breadcrumb.appendChild(a);
      const sep = document.createElement("span");
      sep.className = "sep";
      sep.textContent = "›";
      breadcrumb.appendChild(sep);
    }
  });
}

function route() {
  const hash = window.location.hash.replace("#", "") || "electronics";
  if (views[hash]) {
    setView(hash);
  } else {
    setView("electronics");
  }
}

window.addEventListener("hashchange", route);
window.addEventListener("DOMContentLoaded", route);

const modal = document.getElementById("productModal");
const modalStatus = document.getElementById("modalStatus");
const modalBuy = document.getElementById("modalBuy");
const swatches = document.getElementById("swatches");
const caseCard = document.getElementById("caseCard");
const imgA = document.getElementById("imgA");
const imgB = document.getElementById("imgB");
const layers = [imgA, imgB];
let current = 0;

const caseColors = [
  { name: "Yellow", file: "Yellow.png", soldOut: true },
  { name: "Black", file: "Black.png", soldOut: false, stock: "Only 4 Left!" },
  { name: "Blue", file: "Blue.png", soldOut: true },
  { name: "Cyan", file: "Cyan.png", soldOut: true },
  { name: "Green", file: "Green.png", soldOut: true },
  { name: "Magenta", file: "Magenta.png", soldOut: true },
  { name: "Orange", file: "Orange.png", soldOut: true },
  { name: "Pink", file: "Pink.png", soldOut: true },
  { name: "Purple", file: "Purple.png", soldOut: true },
  { name: "Red", file: "Red.png", soldOut: true },
  { name: "White", file: "White.png", soldOut: true }
];

const colorHex = {
  Yellow: "#f5d90a",
  Black: "#111114",
  Blue: "#2f6fed",
  Cyan: "#19c6d1",
  Green: "#2fbf71",
  Magenta: "#d63ac0",
  Orange: "#f58a1f",
  Pink: "#f4a7c3",
  Purple: "#7a4bd6",
  Red: "#e23b3b",
  White: "#ffffff"
};

const basePath = "../Textures/IphoneCase11/";
let selectedColor = caseColors.find(function (c) { return c.name === "Black"; });

function setImage(src, alt) {
  const currImg = layers[current];
  if (currImg.getAttribute("src") === src) {
    currImg.alt = alt;
    return;
  }
  const next = 1 - current;
  const nextImg = layers[next];
  nextImg.src = src;
  nextImg.alt = alt;
  const reveal = function () {
    nextImg.style.opacity = 1;
    currImg.style.opacity = 0;
    current = next;
    nextImg.removeEventListener("load", reveal);
    nextImg.removeEventListener("error", reveal);
  };
  if (nextImg.complete && nextImg.naturalWidth) {
    requestAnimationFrame(reveal);
  } else {
    nextImg.addEventListener("load", reveal);
    nextImg.addEventListener("error", reveal);
  }
}

function updateModalContent() {
  setImage(basePath + selectedColor.file, "Iphone 11 Case " + selectedColor.name);
  if (selectedColor.soldOut) {
    modalStatus.textContent = "Sold out";
    modalStatus.classList.remove("in-stock");
    modalBuy.disabled = true;
    modalBuy.textContent = "Sold out";
  } else {
    modalStatus.textContent = selectedColor.stock;
    modalStatus.classList.add("in-stock");
    modalBuy.disabled = false;
    modalBuy.textContent = "Purchase";
  }
  swatches.querySelectorAll(".swatch").forEach(function (s) {
    s.classList.toggle("selected", s.dataset.name === selectedColor.name);
  });
}

function buildSwatches() {
  caseColors.forEach(function (color) {
    const swatch = document.createElement("button");
    swatch.type = "button";
    swatch.className = "swatch";
    swatch.dataset.name = color.name;
    swatch.style.backgroundColor = colorHex[color.name];
    swatch.setAttribute("aria-label", color.name + (color.soldOut ? " sold out" : " available"));
    if (color.name === "White") swatch.classList.add("light");
    if (color.name === "Black") swatch.classList.add("dark");
    if (color.soldOut) swatch.classList.add("sold-out");
    swatch.addEventListener("click", function () {
      selectedColor = color;
      updateModalContent();
    });
    swatches.appendChild(swatch);
  });
}

function resetLayers() {
  current = 0;
  layers[0].setAttribute("src", basePath + "Black.png");
  layers[0].alt = "Iphone 11 Case Black";
  layers[0].style.opacity = 1;
  layers[1].style.opacity = 0;
  layers[1].removeAttribute("src");
  layers[1].alt = "";
}

function openModal() {
  resetLayers();
  selectedColor = caseColors.find(function (c) { return c.name === "Black"; });
  updateModalContent();
  modal.classList.add("open");
  modal.setAttribute("aria-hidden", "false");
  document.body.classList.add("lock");
}

function closeModal() {
  modal.classList.remove("open");
  modal.setAttribute("aria-hidden", "true");
  document.body.classList.remove("lock");
}

if (caseCard && modal) {
  caseCard.addEventListener("click", openModal);
  caseCard.addEventListener("keydown", function (e) {
    if (e.key === "Enter" || e.key === " ") {
      e.preventDefault();
      openModal();
    }
  });
  modal.addEventListener("click", function (e) {
    if (e.target.closest("[data-close]")) closeModal();
  });
  document.addEventListener("keydown", function (e) {
    if (e.key === "Escape" && modal.classList.contains("open")) closeModal();
  });
  buildSwatches();
}