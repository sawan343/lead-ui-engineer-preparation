const progressStore = (() => {
  const fileName = "lead-ui-engineer-preparation-progress.json";
  const tokenKey = "lead-ui-gist-token";
  const api = "https://api.github.com";
  let token = "";
  let gistId = "";
  let state = null;
  let pending = null;
  let busy = false;
  let stale = false;
  let login = "";

  const empty = () => ({ version: 1, topics: [], missions: [], theme: "light", legacyImported: false });

  function validate(value) {
    if (!value || value.version !== 1 ||
        !Array.isArray(value.topics) || !value.topics.every(item => typeof item === "string") ||
        !Array.isArray(value.missions) || !value.missions.every(item => typeof item === "string") ||
        !["light", "dark"].includes(value.theme) ||
        (value.legacyImported !== undefined && typeof value.legacyImported !== "boolean")) {
      throw new Error("The Gist contains invalid or unsupported progress data. No changes were saved.");
    }
    return value;
  }

  async function request(path, options = {}) {
    const response = await fetch(`${api}${path}`, {
      ...options,
      cache: "no-store",
      headers: {
        Accept: "application/vnd.github+json",
        Authorization: `Bearer ${token}`,
        "Content-Type": "application/json",
        "X-GitHub-Api-Version": "2022-11-28",
        ...options.headers
      }
    });
    if (!response.ok) {
      throw new Error(`GitHub request failed (${response.status}). Check your token, Gist permission, and GitHub rate limits.`);
    }
    return response.json();
  }

  async function findGist(login) {
    const matches = [];
    for (let page = 1; ; page++) {
      const gists = await request(`/gists?per_page=100&page=${page}`);
      if (!Array.isArray(gists)) throw new Error("GitHub returned an invalid Gist listing.");
      matches.push(...gists.filter(gist => gist.public === false &&
        gist.owner?.login === login && Object.hasOwn(gist.files || {}, fileName)));
      if (gists.length < 100) break;
    }
    if (matches.length > 1) {
      throw new Error("More than one progress Gist was found. Keep only one before connecting.");
    }
    return matches[0];
  }

  async function readGist() {
    const gist = await request(`/gists/${encodeURIComponent(gistId)}`);
    const file = gist.files?.[fileName];
    if (gist.public !== false || !file || file.truncated || typeof file.content !== "string") {
      throw new Error("The progress Gist is public, missing, or truncated. No changes were saved.");
    }
    try {
      return validate(JSON.parse(file.content));
    } catch (error) {
      if (error instanceof SyntaxError) throw new Error("The progress Gist contains invalid JSON. No changes were saved.");
      throw error;
    }
  }

  function apply(current, change) {
    const next = { ...current, topics: [...current.topics], missions: [...current.missions] };
    if (change.type === "topic" || change.type === "mission") {
      const key = change.type === "topic" ? "topics" : "missions";
      const items = new Set(next[key]);
      if (change.checked) items.add(change.id);
      else items.delete(change.id);
      next[key] = [...items];
    } else if (change.type === "resetTopics") {
      next.topics = [];
    } else if (change.type === "resetMissions") {
      next.missions = [];
    } else if (change.type === "theme") {
      next.theme = change.theme;
    } else if (change.type === "import") {
      if (next.legacyImported) throw new Error("Browser progress has already been imported into this Gist.");
      next.topics = [...new Set([...next.topics, ...change.data.topics])];
      next.missions = [...new Set([...next.missions, ...change.data.missions])];
      if (change.data.theme) next.theme = change.data.theme;
      next.legacyImported = true;
    } else {
      throw new Error("Unsupported progress change.");
    }
    return validate(next);
  }

  function status(message, error = false) {
    const element = document.getElementById("syncStatus");
    element.textContent = message;
    element.classList.toggle("sync-error", error);
  }

  function setBusy(value) {
    busy = value;
    document.getElementById("syncLoader").hidden = !value;
    document.getElementById("pageLoader").hidden = !value;
  }

  function controls() {
    document.querySelectorAll("#content input, #content button, #theme").forEach(control => {
      control.disabled = busy || Boolean(pending) || stale;
    });
    document.getElementById("retrySave").hidden = !pending || busy;
    document.getElementById("discardSave").hidden = !pending || busy;
    document.getElementById("importProgress").disabled = busy || Boolean(pending) || stale;
    document.getElementById("disconnect").disabled = busy || Boolean(pending);
    document.getElementById("refreshProgress").disabled = busy || Boolean(pending);
  }

  function notify() {
    document.dispatchEvent(new CustomEvent("progress-updated", { detail: state }));
    document.getElementById("importProgress").hidden = Boolean(state.legacyImported);
  }

  async function connect(value) {
    token = value.trim();
    setBusy(true);
    document.getElementById("connectButton").disabled = true;
    status("Connecting to GitHub...");
    try {
      const user = await request("/user");
      if (!user.login) throw new Error("GitHub did not return an authenticated user.");
      const found = await findGist(user.login);
      if (found) {
        gistId = found.id;
        state = await readGist();
      } else {
        const created = await request("/gists", {
          method: "POST",
          body: JSON.stringify({
            description: "Lead UI Engineer preparation progress",
            public: false,
            files: { [fileName]: { content: JSON.stringify(empty(), null, 2) } }
          })
        });
        if (!created.id || created.public !== false) throw new Error("GitHub did not create a secret Gist.");
        gistId = created.id;
        state = await readGist();
      }
      sessionStorage.setItem(tokenKey, token);
      login = user.login;
      document.getElementById("token").value = "";
      document.getElementById("connectionForm").hidden = true;
      document.getElementById("connectedActions").hidden = false;
      document.getElementById("content").hidden = false;
      notify();
      status(`Connected as ${user.login}. Progress is saved in a secret Gist.`);
    } catch (error) {
      token = "";
      sessionStorage.removeItem(tokenKey);
      status(error.message, true);
    } finally {
      setBusy(false);
      document.getElementById("connectButton").disabled = false;
      if (state) controls();
    }
  }

  async function refresh() {
    if (!state || busy || pending) return;
    setBusy(true);
    controls();
    status("Refreshing progress from GitHub...");
    try {
      state = await readGist();
      stale = false;
      notify();
      status(`Connected as ${login}. Progress refreshed from GitHub.`);
    } catch (error) {
      stale = true;
      status(`Could not refresh progress: ${error.message} Your displayed progress may be out of date. Retry refresh before editing.`, true);
    } finally {
      setBusy(false);
      controls();
    }
  }

  async function flush() {
    if (!pending || busy) return;
    setBusy(true);
    controls();
    status("Saving to GitHub...");
    try {
      const latest = await readGist();
      const next = apply(latest, pending);
      await request(`/gists/${encodeURIComponent(gistId)}`, {
        method: "PATCH",
        body: JSON.stringify({ files: { [fileName]: { content: JSON.stringify(next, null, 2) } } })
      });
      state = next;
      pending = null;
      notify();
      status(`Connected as ${login}. Saved to GitHub.`);
    } catch (error) {
      status(`${error.message} Your change is not saved. Retry or discard it before leaving.`, true);
    } finally {
      setBusy(false);
      controls();
    }
  }

  function update(change) {
    if (!state || pending || busy || stale) return;
    pending = change;
    flush();
  }

  function readLegacy() {
    const readList = key => {
      const raw = localStorage.getItem(key);
      if (raw === null) return [];
      const value = JSON.parse(raw);
      if (!Array.isArray(value) || !value.every(item => typeof item === "string")) {
        throw new Error("Browser progress is invalid and cannot be imported.");
      }
      return value;
    };
    const theme = localStorage.getItem("lead-ui-preparation-theme");
    if (theme !== null && !["light", "dark"].includes(theme)) {
      throw new Error("The browser theme is invalid and cannot be imported.");
    }
    const topics = readList("lead-ui-preparation-progress");
    const missions = readList("lead-ui-roadmap-progress");
    if (!topics.length && !missions.length && !theme) throw new Error("No saved browser progress was found.");
    return { topics, missions, theme };
  }

  document.addEventListener("DOMContentLoaded", () => {
    document.getElementById("connectionForm").addEventListener("submit", event => {
      event.preventDefault();
      connect(document.getElementById("token").value);
    });
    document.getElementById("retrySave").addEventListener("click", flush);
    document.getElementById("refreshProgress").addEventListener("click", refresh);
    document.getElementById("discardSave").addEventListener("click", () => {
      pending = null;
      notify();
      controls();
      status("Unsaved change discarded.", true);
    });
    document.getElementById("disconnect").addEventListener("click", () => {
      sessionStorage.removeItem(tokenKey);
      location.reload();
    });
    document.getElementById("importProgress").addEventListener("click", () => {
      if (!window.confirm("Merge this browser's saved topics and missions into the Gist? Its theme will replace the Gist theme. Existing browser data will be left untouched.")) return;
      try {
        update({ type: "import", data: readLegacy() });
      } catch (error) {
        status(`Could not import browser progress: ${error.message}`, true);
      }
    });
    const savedToken = sessionStorage.getItem(tokenKey);
    if (savedToken) connect(savedToken);
  });

  document.addEventListener("visibilitychange", () => {
    if (document.visibilityState === "visible") refresh();
  });

  window.addEventListener("beforeunload", event => {
    if (pending || busy) {
      event.preventDefault();
      event.returnValue = "";
    }
  });

  return { update };
})();
