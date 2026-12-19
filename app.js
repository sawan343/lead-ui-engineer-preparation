const sections = [
  ["JavaScript and TypeScript", [
    "JavaScript ES6+ syntax and advanced concepts",
    "Scope, closures, hoisting and prototypes",
    "Event loop, promises and async/await",
    "Modules, memory management and garbage collection",
    "Debouncing, throttling and concurrency",
    "TypeScript types, generics and utility types",
    "Strict typing and type-safe API contracts",
    "Migrating JavaScript applications to TypeScript"
  ]],
  ["HTML, CSS and Browser Internals", [
    "Semantic HTML and accessible forms",
    "Flexbox, CSS Grid and responsive layouts",
    "CSS architecture, Sass, CSS Modules and CSS-in-JS",
    "Design tokens, theming and visual hierarchy",
    "DOM events, event delegation and browser APIs",
    "Rendering pipeline, reflow and repaint",
    "Critical rendering path and browser storage",
    "Web Workers and cross-browser behavior"
  ]],
  ["Framework Expertise", [
    "React components, hooks and custom hooks",
    "React state management and routing",
    "Redux, Zustand or equivalent state tools",
    "React Server Components, Suspense and SSR",
    "Angular or Vue advanced architecture",
    "RxJS, signals or Composition API as applicable",
    "Component composition and error boundaries",
    "Rendering, reconciliation and framework debugging"
  ]],
  ["Application Architecture", [
    "Scalable component architecture",
    "Feature-based project structure",
    "Micro-frontends and module federation",
    "Reusable libraries and shared frameworks",
    "State ownership and data-flow patterns",
    "Routing, modularity and clean architecture",
    "Monorepo, design system and migration strategies",
    "Architectural Decision Records"
  ]],
  ["UX and Design Systems", [
    "UX principles and interaction design",
    "Information architecture and navigation",
    "Figma-to-development workflow",
    "Storybook component documentation",
    "Enterprise design systems and governance",
    "Typography, color, spacing and theming",
    "Loading, empty, error and success states",
    "Internationalization and localized UX"
  ]],
  ["Accessibility", [
    "WCAG 2.1 and 2.2",
    "WAI-ARIA and semantic HTML",
    "Keyboard navigation and focus management",
    "Screen readers and assistive technology",
    "Accessible forms, dialogs and tables",
    "Color contrast and text scaling",
    "Axe and Lighthouse accessibility testing",
    "Accessibility testing in CI"
  ]],
  ["Performance", [
    "LCP, CLS and INP",
    "Chrome DevTools and Lighthouse",
    "Bundle analysis and code splitting",
    "Lazy loading and tree shaking",
    "Memoization and virtualization",
    "Browser and HTTP caching",
    "Image, font and third-party optimization",
    "SSR, hydration and performance budgets"
  ]],
  ["Testing and Quality", [
    "Testing pyramid and test strategy",
    "Jest or Vitest unit testing",
    "React Testing Library",
    "Cypress and Playwright end-to-end testing",
    "Visual and accessibility testing",
    "API mocking with MSW",
    "Testing asynchronous and real-time workflows",
    "Flaky test prevention and CI automation"
  ]],
  ["Build and Delivery", [
    "Webpack, Vite, Babel and esbuild",
    "npm, pnpm or Yarn and monorepo tools",
    "GitHub Actions or equivalent CI/CD",
    "Docker and build optimization",
    "Feature flags and release strategies",
    "Semantic versioning and component publishing",
    "Logging, observability and error tracking",
    "Rollback, canary and deployment automation"
  ]],
  ["Backend and API Integration", [
    "REST APIs and HTTP fundamentals",
    "GraphQL queries, mutations and subscriptions",
    "API contracts and OpenAPI",
    "Authentication, authorization and CORS",
    "Pagination and optimistic updates",
    "Request cancellation and race conditions",
    "Caching and network error handling",
    "Backend-for-frontend patterns"
  ]],
  ["Distributed Systems and Cloud", [
    "Microservices and event-driven architecture",
    "Kafka and Redis",
    "WebSockets and real-time applications",
    "SQL, NoSQL and caching",
    "Elasticsearch, Solr or OpenSearch",
    "AWS, Docker and Kubernetes fundamentals",
    "CMS, DAM, MAM and AEM concepts",
    "Reliability, scalability and root-cause analysis"
  ]],
  ["Security", [
    "OWASP Top 10 and API security",
    "XSS, CSRF and DOM sanitization",
    "OAuth 2.0, OIDC and JWT",
    "Secure token storage and sessions",
    "Content Security Policy",
    "Dependency and supply-chain security",
    "Secure file uploads and PII handling",
    "Privacy and secure third-party integrations"
  ]],
  ["Generative AI", [
    "GitHub Copilot and AI-assisted coding",
    "Prompt engineering and code validation",
    "AI-assisted debugging and testing",
    "LLM context, temperature and structured outputs",
    "Embeddings and vector databases",
    "RAG retrieval pipelines",
    "Agentic AI, tool calling and MCP",
    "AI security, evaluation and observability"
  ]],
  ["System Design", [
    "Enterprise dashboard architecture",
    "CMS or DAM platform design",
    "Micro-frontend migration",
    "Real-time collaborative application",
    "Large table and data visualization",
    "RAG-based enterprise search",
    "Requirements and non-functional requirements",
    "Caching, failure, observability and rollout strategies"
  ]],
  ["Leadership and Production Ownership", [
    "Technical leadership and mentoring",
    "Code review and engineering standards",
    "Architectural decision communication",
    "Cross-functional collaboration",
    "Influencing stakeholders and resolving conflict",
    "Incident triage and root-cause analysis",
    "Blameless postmortems and technical debt",
    "Ownership from analysis through production"
  ]],
  ["Interview Stories", [
    "Complex architecture decision",
    "Major performance improvement",
    "Accessibility transformation",
    "Design system implementation",
    "Micro-frontend or legacy modernization",
    "REST or GraphQL integration challenge",
    "Real-time application feature",
    "AI-assisted productivity improvement",
    "Difficult production incident",
    "Cross-team conflict resolution",
    "Measurable engineering outcome",
    "STAR/CAR format for each story"
  ]]
];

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

const allTopics = [...document.queryAll ? document.queryAll(".topic") : document.querySelectorAll(".topic")];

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
