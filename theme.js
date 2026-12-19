const themeStorageKey = "lead-ui-preparation-theme";

function applyTheme(theme) {
  const selected = theme === "dark" ? "dark" : "light";
  document.documentElement.dataset.theme = selected;
  const control = document.getElementById("theme");
  if (control) control.value = selected;
}

applyTheme(localStorage.getItem(themeStorageKey));

document.addEventListener("DOMContentLoaded", () => {
  const control = document.getElementById("theme");
  control.value = document.documentElement.dataset.theme;
  control.addEventListener("change", () => {
    applyTheme(control.value);
    localStorage.setItem(themeStorageKey, control.value);
  });
});

window.addEventListener("storage", event => {
  if (event.key === themeStorageKey || event.key === null) {
    applyTheme(localStorage.getItem(themeStorageKey));
  }
});
