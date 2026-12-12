document.addEventListener("DOMContentLoaded", function () {
  function handleInfoRoute() {
    const hash = window.location.hash || "#home";
    
    if (hash === "#info") {
      document.body.classList.add("show-info");
      window.scrollTo({ top: 0, behavior: "smooth" });
      requestAnimationFrame(function () {
        document.querySelectorAll("#info .fade").forEach(function (el) {
          el.classList.add("in");
        });
      });
    } else {
      document.body.classList.remove("show-info");
    }
  }

  window.addEventListener("hashchange", handleInfoRoute);
  
  // Run once on load
  handleInfoRoute();
});