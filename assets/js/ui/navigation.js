export const initNavigation = () => {
  const header = document.querySelector("[data-header]");
  const toggle = document.querySelector("[data-menu-toggle]");
  const navigation = document.querySelector("[data-navigation]");
  const menuLabel = toggle?.querySelector("[data-menu-label]");

  if (!header || !toggle || !navigation) return;

  const isOpen = () => toggle.getAttribute("aria-expanded") === "true";
  const setMenuOpen = (open) => {
    toggle.setAttribute("aria-expanded", String(open));
    if (menuLabel) menuLabel.textContent = open ? "Tancar el menú" : "Obrir el menú";
  };

  toggle.addEventListener("click", () => setMenuOpen(!isOpen()));

  header.addEventListener("keydown", (event) => {
    if (event.key !== "Escape" || !isOpen()) return;

    setMenuOpen(false);
    toggle.focus();
  });

  navigation.addEventListener("click", (event) => {
    if (event.target.closest("a")) setMenuOpen(false);
  });

  header.addEventListener("focusout", (event) => {
    if (!header.contains(event.relatedTarget)) setMenuOpen(false);
  });

  document.addEventListener("click", (event) => {
    if (isOpen() && !header.contains(event.target)) setMenuOpen(false);
  });

  const mobileViewport = window.matchMedia("(max-width: 820px)");
  mobileViewport.addEventListener("change", (event) => {
    setMenuOpen(false);
    if (event.matches && navigation.contains(document.activeElement)) toggle.focus();
  });

  header.classList.add("has-menu-toggle");
  const syncHeader = () => header.classList.toggle("is-scrolled", window.scrollY > 12);
  window.addEventListener("scroll", syncHeader, { passive: true });
  syncHeader();
};
