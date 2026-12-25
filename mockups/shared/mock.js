const root = document.documentElement;
const saved = new URLSearchParams(location.search).get("theme") ?? localStorage.getItem("mock-theme");
if (saved) root.dataset.theme = saved;

addEventListener("DOMContentLoaded", () => {
  const toggle = document.querySelector("[data-dark]");
  const isDark = () => (root.dataset.theme ?? (matchMedia("(prefers-color-scheme: dark)").matches ? "dark" : "light")) === "dark";
  const show = () => toggle.setAttribute("aria-pressed", isDark());
  toggle.onclick = () => {
    root.dataset.theme = isDark() ? "light" : "dark";
    localStorage.setItem("mock-theme", root.dataset.theme);
    show();
  };
  show();

  for (const button of document.querySelectorAll("[data-measure]")) {
    button.onclick = () => button.setAttribute("aria-pressed", button.ariaPressed !== "true");
  }
  for (const button of document.querySelectorAll("[data-unit]")) {
    button.onclick = () => {
      for (const other of document.querySelectorAll("[data-unit]")) other.setAttribute("aria-pressed", other === button);
      for (const amount of document.querySelectorAll("[data-oz]")) amount.textContent = amount.dataset[button.dataset.unit];
      for (const unit of document.querySelectorAll("[data-unit-name]")) unit.textContent = button.dataset.unit;
    };
  }
});
