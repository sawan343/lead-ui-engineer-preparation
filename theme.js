function applyTheme(theme) {
  document.documentElement.dataset.theme = theme;
  document.getElementById("theme").value = theme;
}

document.addEventListener("progress-updated", event => applyTheme(event.detail.theme));

document.addEventListener("DOMContentLoaded", () => {
  document.getElementById("theme").addEventListener("change", event => {
    applyTheme(event.target.value);
    progressStore.update({ type: "theme", theme: event.target.value });
  });
});
