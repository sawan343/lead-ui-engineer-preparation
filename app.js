const storageKey = "lead-ui-preparation-progress";
const saved = JSON.parse(localStorage.getItem(storageKey) || "[]");
const completed = new Set(saved);
const checklist = document.getElementById("checklist");

sections.forEach(([title, topics], sectionIndex) => {
  const section = document.createElement("section");
  section.className = "section";
  section.dataset.section = String(sectionIndex);

  const header = document.createElement("div");
  header.className = "section-header";
  header.innerHTML = `<h2>${title}</h2><span class="section-count"></span>`;
  section.appendChild(header);

  const list = document.createElement("div");
  list.className = "topic-list";

  topics.forEach((topic, topicIndex) => {
    const id = `${sectionIndex}-${topicIndex}`;
    const label = document.createElement("label");
    label.className = "topic";
    label.dataset.done = completed.has(id) ? "true" : "false";
    if (completed.has(id)) label.classList.add("done");
    label.innerHTML = `<input type="checkbox" ${completed.has(id) ? "checked" : ""}><span>${topic}</span>`;

    const input = label.querySelector("input");
    input.addEventListener("change", () => {
      if (input.checked) completed.add(id);
      else completed.delete(id);
      label.classList.toggle("done", input.checked);
      label.dataset.done = input.checked ? "true" : "false";
      localStorage.setItem(storageKey, JSON.stringify([...completed]));
      updateProgress();
    });
    list.appendChild(label);
  });

  section.appendChild(list);
  checklist.appendChild(section);
});

function updateProgress() {
  const topics = document.querySelectorAll(".topic");
  let complete = 0;

  topics.forEach(topic => {
    const input = topic.querySelector("input");
    if (input.checked) complete++;
  });

  const percent = topics.length ? Math.round((complete / topics.length) * 100) : 0;
  document.getElementById("progressPercent").textContent = `${percent}%`;
  document.getElementById("progressCount").textContent = `${complete} of ${topics.length} complete`;
  document.getElementById("progressBar").style.width = `${percent}%`;

  document.querySelectorAll(".section").forEach(section => {
    const sectionTopics = [...section.querySelectorAll(".topic")];
    const sectionComplete = sectionTopics.filter(topic => topic.querySelector("input").checked).length;
    section.querySelector(".section-count").textContent = `${sectionComplete}/${sectionTopics.length}`;
    section.classList.toggle("completed", sectionComplete === sectionTopics.length);
  });

  applyFilter(document.querySelector(".filter.active")?.dataset.filter || "all");
}

function applyFilter(filter) {
  document.querySelectorAll(".section").forEach(section => {
    let visibleTopics = 0;
    section.querySelectorAll(".topic").forEach(topic => {
      const isDone = topic.querySelector("input").checked;
      const visible = filter === "all" || (filter === "done" ? isDone : !isDone);
      topic.classList.toggle("hidden", !visible);
      if (visible) visibleTopics++;
    });
    section.classList.toggle("hidden", visibleTopics === 0);
  });
}

document.querySelectorAll(".filter").forEach(button => {
  button.addEventListener("click", () => {
    document.querySelectorAll(".filter").forEach(item => item.classList.remove("active"));
    button.classList.add("active");
    applyFilter(button.dataset.filter);
  });
});

document.getElementById("resetButton").addEventListener("click", () => {
  if (!window.confirm("Reset all preparation progress?")) return;
  completed.clear();
  localStorage.removeItem(storageKey);
  document.querySelectorAll(".topic input").forEach(input => {
    input.checked = false;
    input.closest(".topic").classList.remove("done");
  });
  updateProgress();
});

updateProgress();
