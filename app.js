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
    label.dataset.id = id;
    label.innerHTML = `<input type="checkbox"><span>${topic}</span>`;

    const input = label.querySelector("input");
    input.addEventListener("change", () => {
      label.classList.toggle("done", input.checked);
      updateProgress();
      progressStore.update({ type: "topic", id, checked: input.checked });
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
  document.querySelectorAll(".topic input").forEach(input => {
    input.checked = false;
    input.closest(".topic").classList.remove("done");
  });
  updateProgress();
  progressStore.update({ type: "resetTopics" });
});

document.addEventListener("progress-updated", event => {
  const completed = new Set(event.detail.topics);
  document.querySelectorAll(".topic").forEach(label => {
    const checked = completed.has(label.dataset.id);
    label.querySelector("input").checked = checked;
    label.classList.toggle("done", checked);
  });
  updateProgress();
});

updateProgress();
