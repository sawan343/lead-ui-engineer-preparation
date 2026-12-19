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

const storageKey = "lead-ui-roadmap-progress";
const saved = JSON.parse(localStorage.getItem(storageKey) || "[]");
const completed = new Set(saved);
const topicStorageKey = "lead-ui-preparation-progress";
const completedTopics = new Set(JSON.parse(localStorage.getItem(topicStorageKey) || "[]"));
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
    if (completed.has(id)) label.classList.add("done");
    label.innerHTML = `
      <input type="checkbox" ${completed.has(id) ? "checked" : ""}>
      <div><strong>${title}</strong><small>${detail}</small></div>`;

    label.querySelector("input").addEventListener("change", event => {
      if (event.target.checked) completed.add(id);
      else completed.delete(id);
      label.classList.toggle("done", event.target.checked);
      localStorage.setItem(storageKey, JSON.stringify([...completed]));
      updateProgress();
    });
    mission.appendChild(label);

    const topics = document.createElement("details");
    topics.className = "mission-topics";
    const summary = document.createElement("summary");
    topics.appendChild(summary);
    const list = document.createElement("div");
    list.className = "mission-topic-list";

    function updateTopicCount() {
      const count = sections[currentSectionIndex][1].filter((_, topicIndex) =>
        completedTopics.has(`${currentSectionIndex}-${topicIndex}`)
      ).length;
      summary.textContent = `View topics (${count}/${sections[currentSectionIndex][1].length} complete)`;
    }

    sections[currentSectionIndex][1].forEach((topic, topicIndex) => {
      const topicId = `${currentSectionIndex}-${topicIndex}`;
      const topicLabel = document.createElement("label");
      topicLabel.className = "mission-topic";
      const input = document.createElement("input");
      input.type = "checkbox";
      input.checked = completedTopics.has(topicId);
      const text = document.createElement("span");
      text.textContent = topic;
      input.addEventListener("change", () => {
        if (input.checked) completedTopics.add(topicId);
        else completedTopics.delete(topicId);
        localStorage.setItem(topicStorageKey, JSON.stringify([...completedTopics]));
        updateTopicCount();
      });
      topicLabel.append(input, text);
      list.appendChild(topicLabel);
    });
    updateTopicCount();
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

document.getElementById("resetRoadmap").addEventListener("click", () => {
  if (!window.confirm("Reset mission progress? Your individual topic checkboxes will not change.")) return;
  completed.clear();
  localStorage.removeItem(storageKey);
  document.querySelectorAll(".mission input").forEach(input => {
    input.checked = false;
    input.closest(".mission").classList.remove("done");
  });
  updateProgress();
});

updateProgress();
