/* Theme: Midnight by default; users can switch to Auto or Light. */
(() => {
  const media = window.matchMedia("(prefers-color-scheme: dark)");
  const modes = ["auto", "light", "dark"];
  const icons = { auto: "◐", light: "☀", dark: "☾" };
  const names = { auto: "Auto", light: "Light", dark: "Midnight" };
  const storageKey = "bloom-theme-v2";
  let mode = "dark";
  try {
    const saved = localStorage.getItem(storageKey);
    if (modes.includes(saved)) mode = saved;
  } catch (e) {}
  let button;
  const apply = () => {
    document.documentElement.dataset.theme = mode === "auto" ? (media.matches ? "dark" : "light") : mode;
    if (!button) return;
    button.textContent = icons[mode];
    button.title = "Theme: " + names[mode];
    button.setAttribute("aria-label", "Theme: " + names[mode] + ". Change theme");
  };
  apply();
  media.addEventListener("change", apply);
  document.addEventListener("DOMContentLoaded", () => {
    const header = document.querySelector(".top");
    if (!header) return;
    button = document.createElement("button");
    button.type = "button";
    button.className = "theme-toggle";
    button.addEventListener("click", () => {
      mode = modes[(modes.indexOf(mode) + 1) % modes.length];
      try { localStorage.setItem(storageKey, mode); } catch (e) {}
      apply();
    });
    header.insertBefore(button, header.querySelector(".btn"));
    apply();
  });
})();
