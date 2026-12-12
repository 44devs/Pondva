document.addEventListener("DOMContentLoaded", function () {
  const chargerCard = document.getElementById("chargerCard");
  const chargerModal = document.getElementById("chargerModal");
  const chargerBuy = document.getElementById("chargerBuy");

  if (chargerCard && chargerModal) {
    function openChargerModal() {
      chargerModal.classList.add("open");
      chargerModal.setAttribute("aria-hidden", "false");
      document.body.classList.add("lock");
    }
    function closeChargerModal() {
      chargerModal.classList.remove("open");
      chargerModal.setAttribute("aria-hidden", "true");
      if (!document.getElementById("productModal").classList.contains("open")) {
        document.body.classList.remove("lock");
      }
    }
    chargerCard.addEventListener("click", openChargerModal);
    chargerCard.addEventListener("keydown", function (e) {
      if (e.key === "Enter" || e.key === " ") {
        e.preventDefault();
        openChargerModal();
      }
    });
    chargerModal.addEventListener("click", function (e) {
      if (e.target.closest("[data-close]")) closeChargerModal();
    });
    document.addEventListener("keydown", function (e) {
      if (e.key === "Escape" && chargerModal.classList.contains("open")) closeChargerModal();
    });
    if (chargerBuy) {
      chargerBuy.addEventListener("click", function () {
        alert("Purchased ProSmart 240W Charging Cable for 19€!");
      });
    }
  }
});