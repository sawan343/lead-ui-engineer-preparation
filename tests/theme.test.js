const assert = require("node:assert/strict");
const { readFileSync } = require("node:fs");
const path = require("node:path");
const test = require("node:test");
const vm = require("node:vm");

function setup(initialValue) {
  const entries = new Map(initialValue ? [["lead-ui-preparation-theme", initialValue]] : []);
  const listeners = {};
  const control = {
    value: "light",
    addEventListener(type, handler) { listeners[type] = handler; }
  };
  const document = {
    documentElement: { dataset: {} },
    getElementById() { return control; },
    addEventListener(type, handler) { listeners[type] = handler; }
  };
  const localStorage = {
    getItem(key) { return entries.get(key) ?? null; },
    setItem(key, value) { entries.set(key, value); }
  };
  const window = { addEventListener(type, handler) { listeners[type] = handler; } };
  vm.runInNewContext(readFileSync(path.join(__dirname, "..", "theme.js"), "utf8"), {
    document, localStorage, window
  });
  return { document, control, listeners, localStorage };
}

test("applies a saved theme before content loads and defaults to light", () => {
  assert.equal(setup().document.documentElement.dataset.theme, "light");
  assert.equal(setup("invalid").document.documentElement.dataset.theme, "light");
  const page = setup("dark");
  assert.equal(page.document.documentElement.dataset.theme, "dark");
  page.listeners.DOMContentLoaded();
  assert.equal(page.control.value, "dark");
});

test("persists choices and reflects changes from another page", () => {
  const page = setup();
  page.listeners.DOMContentLoaded();
  page.control.value = "dark";
  page.listeners.change();
  assert.equal(page.document.documentElement.dataset.theme, "dark");
  assert.equal(page.localStorage.getItem("lead-ui-preparation-theme"), "dark");
  page.localStorage.setItem("lead-ui-preparation-theme", "light");
  page.listeners.storage({ key: "lead-ui-preparation-theme" });
  assert.equal(page.document.documentElement.dataset.theme, "light");
  assert.equal(page.control.value, "light");
});
