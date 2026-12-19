const assert = require("node:assert/strict");
const { readFileSync } = require("node:fs");
const path = require("node:path");
const test = require("node:test");
const vm = require("node:vm");

test("theme follows loaded Gist data and saves selections through the store", () => {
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
  const changes = [];
  const progressStore = { update(change) { changes.push(change); } };
  vm.runInNewContext(readFileSync(path.join(__dirname, "..", "theme.js"), "utf8"), {
    document, progressStore
  });
  listeners.DOMContentLoaded();
  listeners["progress-updated"]({ detail: { theme: "dark" } });
  assert.equal(document.documentElement.dataset.theme, "dark");
  assert.equal(control.value, "dark");
  control.value = "light";
  listeners.change({ target: control });
  assert.equal(document.documentElement.dataset.theme, "light");
  assert.equal(changes[0].type, "theme");
  assert.equal(changes[0].theme, "light");
});
