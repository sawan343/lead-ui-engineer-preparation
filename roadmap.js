const roadmap = [
  {
    title: "Foundation",
    subtitle: "Weeks 1-2",
    color: "#635bdf",
    missions: [
      ["JavaScript & TypeScript", "ES6+, async patterns, types and generics"],
      ["HTML, CSS & Browser", "Semantic UI, layout, DOM and rendering"],
      ["Framework Expertise", "Advanced React, Angular or Vue"]
    ]
  },
  {
    title: "Enterprise Craft",
    subtitle: "Weeks 3-4",
    color: "#35b8c9",
    missions: [
      ["Application Architecture", "Micro-frontends, state and modularity"],
      ["UX & Design Systems", "Figma, Storybook and design tokens"],
      ["Accessibility", "WCAG, ARIA and keyboard experience"],
      ["Performance", "Core Web Vitals and rendering optimization"]
    ]
  },
  {
    title: "Delivery Engine",
    subtitle: "Weeks 5-6",
    color: "#ff9f43",
    missions: [
      ["Testing & Quality", "Unit, integration, visual and E2E testing"],
      ["Build & Delivery", "Vite, CI/CD, Docker and releases"],
      ["Backend Integration", "REST, GraphQL and async data"]
    ]
  },
  {
    title: "Scale & Intelligence",
    subtitle: "Weeks 7-8",
    color: "#8b63d7",
    missions: [
      ["Distributed Systems", "Kafka, Redis, cloud and real-time systems"],
      ["Security", "OWASP, authentication and privacy"],
      ["Generative AI", "RAG, MCP, agents and AI engineering"],
      ["System Design", "Architecture scenarios and trade-offs"]
    ]
  },
  {
    title: "Lead the Room",
    subtitle: "Final week",
    color: "#2fb383",
    missions: [
      ["Leadership & Ownership", "Mentoring, incidents and technical influence"],
      ["Interview Stories", "Metrics, decisions and STAR/CAR examples"]
    ]
  },
  {
    title: "Problem-solving Practice",
    subtitle: "Additional practice",
    color: "#635bdf",
    missions: [
      ["Data Structures & Algorithms", "Core structures, algorithms and practical UI challenges"]
    ]
  }
];

const journey = document.getElementById("journey");
let sectionIndex = 0;

roadmap.forEach((phase, phaseIndex) => {
  const phaseElement = document.createElement("section");
  phaseElement.className = "phase";

  const marker = document.createElement("div");
  marker.className = "phase-marker";
  marker.innerHTML = `
    <div>
      <span class="number">${phaseIndex + 1}</span>
      <strong>PHASE ${phaseIndex + 1}</strong>
      <span>${phase.subtitle}</span>
    </div>`;
  phaseElement.appendChild(marker);

  const card = document.createElement("article");
  card.className = "phase-card";
  card.innerHTML = `
    <div class="phase-card-header">
      <h2>${phase.title}</h2>
      <span class="phase-progress"></span>
    </div>
    <div class="mission-grid"></div>`;

  const grid = card.querySelector(".mission-grid");
  phase.missions.forEach(([title, detail], missionIndex) => {
    const id = `${phaseIndex}-${missionIndex}`;
    const currentSectionIndex = sectionIndex++;
    const mission = document.createElement("div");
    mission.className = "mission-card";
    const label = document.createElement("label");
    label.className = "mission";
    label.dataset.id = id;
    label.innerHTML = `
      <input type="checkbox">
      <div><strong>${title}</strong><small>${detail}</small></div>`;

    label.querySelector("input").addEventListener("change", event => {
      label.classList.toggle("done", event.target.checked);
      updateProgress();
      progressStore.update({ type: "mission", id, checked: event.target.checked });
    });
    mission.appendChild(label);

    const topics = document.createElement("details");
    topics.className = "mission-topics";
    const summary = document.createElement("summary");
    topics.appendChild(summary);
    const list = document.createElement("div");
    list.className = "mission-topic-list";

    sections[currentSectionIndex][1].forEach((topic, topicIndex) => {
      const topicId = `${currentSectionIndex}-${topicIndex}`;
      const topicLabel = document.createElement("label");
      topicLabel.className = "mission-topic";
      topicLabel.dataset.id = topicId;
      const input = document.createElement("input");
      input.type = "checkbox";
      const text = document.createElement("span");
      text.textContent = topic;
      input.addEventListener("change", () => {
        updateTopicCounts();
        progressStore.update({ type: "topic", id: topicId, checked: input.checked });
      });
      topicLabel.append(input, text);
      list.appendChild(topicLabel);
    });
    topics.appendChild(list);
    mission.appendChild(topics);
    grid.appendChild(mission);
  });

  phaseElement.appendChild(card);
  journey.appendChild(phaseElement);
});

function updateProgress() {
  let complete = 0;
  const missions = document.querySelectorAll(".mission");
  missions.forEach(mission => {
    if (mission.querySelector("input").checked) complete++;
  });

  const percent = missions.length ? Math.round((complete / missions.length) * 100) : 0;
  document.getElementById("progressPercent").textContent = `${percent}%`;
  document.querySelector(".score-orbit").style.setProperty("--progress", `${percent}%`);

  document.querySelectorAll(".phase").forEach((phaseElement, phaseIndex) => {
    const phaseMissions = [...phaseElement.querySelectorAll(".mission")];
    const done = phaseMissions.filter(mission => mission.querySelector("input").checked).length;
    phaseElement.querySelector(".phase-progress").textContent =
      `${done} / ${phaseMissions.length} missions`;
  });
}

function updateTopicCounts() {
  document.querySelectorAll(".mission-topics").forEach(topics => {
    const inputs = [...topics.querySelectorAll("input")];
    const count = inputs.filter(input => input.checked).length;
    topics.querySelector("summary").textContent = `View topics (${count}/${inputs.length} complete)`;
  });
}

document.getElementById("resetRoadmap").addEventListener("click", () => {
  if (!window.confirm("Reset mission progress? Your individual topic checkboxes will not change.")) return;
  document.querySelectorAll(".mission input").forEach(input => {
    input.checked = false;
    input.closest(".mission").classList.remove("done");
  });
  updateProgress();
  progressStore.update({ type: "resetMissions" });
});

document.addEventListener("progress-updated", event => {
  const completed = new Set(event.detail.missions);
  const completedTopics = new Set(event.detail.topics);
  document.querySelectorAll(".mission").forEach(label => {
    const checked = completed.has(label.dataset.id);
    label.querySelector("input").checked = checked;
    label.classList.toggle("done", checked);
  });
  document.querySelectorAll(".mission-topic").forEach(label => {
    label.querySelector("input").checked = completedTopics.has(label.dataset.id);
  });
  updateProgress();
  updateTopicCounts();
});

updateProgress();
updateTopicCounts();
