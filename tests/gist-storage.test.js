const assert = require("node:assert/strict");
const { readFileSync } = require("node:fs");
const path = require("node:path");
const test = require("node:test");
const vm = require("node:vm");

const source = readFileSync(path.join(__dirname, "..", "gist-storage.js"), "utf8");
const file = "lead-ui-engineer-preparation-progress.json";
const initial = () => ({ version: 1, topics: ["0-0"], missions: [], theme: "light", legacyImported: false });

function setup(options = {}) {
  const listeners = {};
  const element = () => ({
    hidden: false, disabled: false, value: "", textContent: "",
    classList: { toggle() {} },
    addEventListener(type, handler) { this[type] = handler; }
  });
  const ids = ["syncStatus", "connectButton", "token", "connectionForm", "connectedActions",
    "content", "retrySave", "discardSave", "importProgress", "disconnect"];
  const elements = Object.fromEntries(ids.map(id => [id, element()]));
  const controls = [element(), element()];
  const events = [];
  const session = new Map();
  const local = new Map(Object.entries(options.local || {}));
  let localReads = 0;
  const localStorage = { getItem(key) { localReads++; return local.get(key) ?? null; } };
  const sessionStorage = {
    getItem: key => session.get(key) ?? null,
    setItem: (key, value) => session.set(key, value),
    removeItem: key => session.delete(key)
  };
  const document = {
    getElementById: id => elements[id],
    querySelectorAll: () => controls,
    addEventListener: (type, handler) => { listeners[type] = handler; },
    dispatchEvent: event => { events.push(event); }
  };
  const window = {
    addEventListener(type, handler) { listeners[type] = handler; },
    confirm: () => true
  };
  const remote = { state: options.state || initial(), patches: 0, failPatch: false, created: false };
  const gist = () => ({
    id: "123", public: false, owner: { login: "tester" },
    files: { [file]: { content: options.invalidJson ? "invalid" : JSON.stringify(remote.state), truncated: false } }
  });
  const fetch = async (url, request = {}) => {
    assert.equal(request.headers.Authorization, "Bearer mock-token");
    const response = (data, status = 200) => ({ ok: status < 400, status, json: async () => data });
    if (url.endsWith("/user")) return options.unauthorized ? response({}, 401) : response({ login: "tester" });
    if (url.includes("/gists?")) return response(options.duplicates ? [gist(), gist()] : options.noGist && !remote.created ? [] : [gist()]);
    if (url.endsWith("/gists") && request.method === "POST") {
      const body = JSON.parse(request.body);
      assert.equal(body.public, false);
      remote.state = JSON.parse(body.files[file].content);
      remote.created = true;
      return response(gist(), 201);
    }
    if (url.endsWith("/gists/123") && request.method === "PATCH") {
      remote.patches++;
      if (remote.failPatch) return response({}, 403);
      remote.state = JSON.parse(JSON.parse(request.body).files[file].content);
      return response(gist());
    }
    if (url.endsWith("/gists/123")) return response(gist());
    throw new Error(`Unexpected request: ${url}`);
  };
  class CustomEvent {
    constructor(type, options) { this.type = type; this.detail = options.detail; }
  }
  const context = vm.createContext({ document, window, sessionStorage, localStorage, fetch, CustomEvent, location: { reload() {} } });
  vm.runInContext(source, context);
  listeners.DOMContentLoaded();
  elements.token.value = "mock-token";
  const connect = () => elements.connectionForm.submit({ preventDefault() {} });
  return {
    connect, context, elements, listeners, events, remote, session, controls,
    localReads: () => localReads,
    update: change => { context.change = change; vm.runInContext("progressStore.update(change)", context); }
  };
}

async function waitFor(predicate) {
  for (let i = 0; i < 100; i++) {
    if (predicate()) return;
    await new Promise(resolve => setImmediate(resolve));
  }
  throw new Error("Timed out waiting for the operation");
}

test("connects without reading browser progress and creates a secret Gist when needed", async () => {
  const page = setup({ noGist: true });
  page.connect();
  await waitFor(() => page.events.length > 0);
  assert.equal(page.remote.created, true);
  assert.equal(page.session.get("lead-ui-gist-token"), "mock-token");
  assert.equal(page.localReads(), 0);
  assert.equal(page.elements.content.hidden, false);
});

test("merges a change with current Gist data and saves it", async () => {
  const page = setup();
  page.connect();
  await waitFor(() => page.events.length > 0);
  page.remote.state.topics.push("1-1");
  page.update({ type: "topic", id: "2-2", checked: true });
  await waitFor(() => page.elements.syncStatus.textContent === "Saved to GitHub.");
  assert.deepEqual(page.remote.state.topics, ["0-0", "1-1", "2-2"]);
  assert.equal(page.remote.patches, 1);
});

test("failed saves remain pending until retried or discarded", async () => {
  const page = setup();
  page.connect();
  await waitFor(() => page.events.length > 0);
  page.remote.failPatch = true;
  page.update({ type: "mission", id: "1-0", checked: true });
  await waitFor(() => page.elements.syncStatus.textContent.includes("not saved"));
  assert.equal(page.elements.retrySave.hidden, false);
  assert.equal(page.controls[0].disabled, true);
  assert.deepEqual(page.remote.state.missions, []);
  page.remote.failPatch = false;
  page.elements.retrySave.click();
  await waitFor(() => page.elements.syncStatus.textContent === "Saved to GitHub.");
  assert.deepEqual(page.remote.state.missions, ["1-0"]);
  assert.equal(page.controls[0].disabled, false);
});

test("one-time import merges old browser progress without deleting it", async () => {
  const page = setup({ local: {
    "lead-ui-preparation-progress": '["1-1"]',
    "lead-ui-roadmap-progress": '["0-0"]',
    "lead-ui-preparation-theme": "dark"
  } });
  page.connect();
  await waitFor(() => page.events.length > 0);
  page.elements.importProgress.click();
  await waitFor(() => page.elements.syncStatus.textContent === "Saved to GitHub.");
  assert.deepEqual(page.remote.state.topics, ["0-0", "1-1"]);
  assert.deepEqual(page.remote.state.missions, ["0-0"]);
  assert.equal(page.remote.state.theme, "dark");
  assert.equal(page.remote.state.legacyImported, true);
  assert.equal(page.elements.importProgress.hidden, true);
});

test("multiple matching Gists prevent connecting and do not write data", async () => {
  const page = setup({ duplicates: true });
  page.connect();
  await waitFor(() => page.elements.syncStatus.textContent.includes("More than one"));
  assert.equal(page.remote.patches, 0);
  assert.equal(page.session.size, 0);
});

test("invalid credentials and corrupt data do not unlock editing", async () => {
  for (const options of [{ unauthorized: true }, { invalidJson: true }]) {
    const page = setup(options);
    page.elements.content.hidden = true;
    page.connect();
    await waitFor(() => page.elements.syncStatus.textContent.includes(options.unauthorized ? "(401)" : "invalid JSON"));
    assert.equal(page.elements.content.hidden, true);
    assert.equal(page.remote.patches, 0);
    assert.equal(page.session.size, 0);
  }
});

test("discarding a failed change restores the last loaded state", async () => {
  const page = setup();
  page.connect();
  await waitFor(() => page.events.length > 0);
  page.remote.failPatch = true;
  page.update({ type: "resetTopics" });
  await waitFor(() => page.elements.syncStatus.textContent.includes("not saved"));
  page.elements.discardSave.click();
  assert.equal(page.events.at(-1).detail.topics[0], "0-0");
  assert.equal(page.controls[0].disabled, false);
  assert.equal(page.elements.retrySave.hidden, true);
});
