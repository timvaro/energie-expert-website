const menuButton = document.querySelector(".menu-button");
const mainNav = document.querySelector(".main-nav");
const form = document.querySelector("#tariffForm");
const success = document.querySelector(".form-success");

menuButton.addEventListener("click", () => {
  const isOpen = mainNav.classList.toggle("open");
  menuButton.setAttribute("aria-expanded", String(isOpen));
});

mainNav.querySelectorAll("a").forEach(link => {
  link.addEventListener("click", () => {
    mainNav.classList.remove("open");
    menuButton.setAttribute("aria-expanded", "false");
  });
});

form.addEventListener("submit", (event) => {
  event.preventDefault();
  success.textContent =
    "Vielen Dank! Das Formular ist aktuell eine Demo. Vor dem Start wird es mit Ihrer neuen E-Mail-Adresse verbunden.";
});
