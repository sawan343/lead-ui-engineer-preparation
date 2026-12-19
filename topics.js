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

// Append topics to preserve the existing section and topic IDs stored in the browser.
const additionalTopics = [
  [
    "Execution context, scope, hoisting and closures",
    "Prototypes, inheritance and object-oriented JavaScript",
    "Functional programming, array methods and immutability",
    "Promises, async/await and asynchronous error handling",
    "TypeScript interfaces, unions, narrowing and utility types",
    "Type-safe component props and API data models",
    "Generators and JavaScript iterators"
  ],
  [
    "HTML5 forms, validation and semantic landmarks",
    "CSS cascade, specificity, animations and transitions",
    "Responsive images, mobile-first layouts and container queries",
    "DOM traversal, manipulation and event propagation",
    "Browser event loop, rendering pipeline and long tasks",
    "Modern Web APIs, Web Workers and browser storage",
    "Cross-browser compatibility and progressive enhancement"
  ],
  [
    "React hooks, custom hooks and effect lifecycle",
    "Component composition, controlled inputs and reusable APIs",
    "React Context, Redux and server-state management",
    "React rendering, reconciliation, memoization and error boundaries",
    "SSR, hydration, Suspense and React Server Components",
    "Angular components, dependency injection, RxJS and signals",
    "Vue Composition API, reactivity, routing and Pinia",
    "Choose one framework for deep hands-on preparation"
  ],
  [
    "Frontend technical design, application structure and component boundaries",
    "Application state ownership, routing and data-flow patterns",
    "Shared UI frameworks, component libraries and package boundaries",
    "Micro-frontend trade-offs, integration and deployment",
    "Server-side rendering, code splitting and lazy loading",
    "Modular development, monorepos and dependency management",
    "Legacy application modernization and incremental migration",
    "Large datasets, dynamic interfaces and complex workflows"
  ],
  [
    "Translating wireframes and prototypes into responsive interfaces",
    "Usability, interaction design, visual hierarchy and navigation",
    "Information architecture and complex workflow design",
    "Figma collaboration and design-to-development handoff",
    "Design tokens for typography, color, spacing and themes",
    "Component behavior, APIs, documentation and Storybook",
    "Design system governance, versioning and adoption",
    "Loading, empty, error and success states"
  ],
  [
    "WCAG principles and WAI-ARIA roles, states and properties",
    "Semantic HTML, landmarks and accessible names",
    "Keyboard navigation, focus order and focus management",
    "Screen reader compatibility and live regions",
    "Accessible forms, validation, dialogs and data tables",
    "Color contrast, text scaling and reduced motion",
    "Automated accessibility checks and manual assistive-technology testing"
  ],
  [
    "Core Web Vitals: Largest Contentful Paint, Cumulative Layout Shift and Interaction to Next Paint",
    "Measure loading, responsiveness and rendering with browser DevTools",
    "Bundle size, tree shaking, code splitting and route-level lazy loading",
    "Network requests, HTTP caching and CDN delivery",
    "Rendering pipelines, reflow, repaint and long tasks",
    "Memoization, efficient state management and rerender profiling",
    "Virtualization, pagination and large datasets",
    "Image, font and third-party resource optimization",
    "Real-user monitoring, synthetic tests and performance budgets",
    "Memory leaks and application monitoring"
  ],
  [
    "Unit, component, integration and end-to-end testing",
    "Jest, Testing Library, Playwright and Cypress",
    "Accessibility and visual regression testing",
    "Mock APIs, fixtures and asynchronous workflows",
    "Testing real-time updates and complex user journeys",
    "Code reviews, maintainability and engineering standards",
    "Continuous integration, flaky tests and reliable test suites"
  ],
  [
    "Webpack, Vite and Babel build pipelines",
    "Bundle analysis, build caching and build optimization",
    "CI/CD automation, deployment and release processes",
    "Environment configuration, source maps and versioning",
    "Feature flags, rollout strategies and rollback",
    "Developer tooling, linting and productivity improvements",
    "Docker and cloud-native delivery fundamentals"
  ],
  [
    "RESTful API design, HTTP methods, status codes and error handling",
    "GraphQL queries, mutations, subscriptions and caching",
    "API contracts, service interfaces and data models",
    "Pagination, cursor-based loading and large-scale datasets",
    "Asynchronous state, request cancellation and race conditions",
    "Optimistic updates, retries, timeouts and error recovery",
    "Real-time updates with WebSockets and server-sent events",
    "Backend-for-frontend patterns and troubleshooting across layers",
    "Working knowledge of Node.js, Java and Spring Boot"
  ],
  [
    "Microservices and distributed application architecture",
    "Asynchronous communication, events and message queues",
    "Kafka, Redis and event-driven integration patterns",
    "Caching strategies, invalidation and eventual consistency",
    "SQL and NoSQL databases and data modeling fundamentals",
    "WebSockets and real-time application development",
    "Solr, Elasticsearch and OpenSearch",
    "AWS, Docker, Kubernetes and cloud-native architecture",
    "Enterprise CMS, digital asset management and media asset management",
    "Adobe Experience Manager and enterprise content platforms",
    "Scalability, reliability, observability and fault tolerance"
  ],
  [
    "Cross-site scripting, CSRF, CORS and content security policy",
    "Authentication, authorization, OAuth 2.0 and OpenID Connect",
    "JWT, sessions and secure token storage",
    "Dependency, supply-chain and third-party script security",
    "Secure file handling, privacy and sensitive data",
    "Security review for API and AI integrations"
  ],
  [
    "GitHub Copilot, ChatGPT and Claude for development",
    "AI-assisted code generation, debugging, test creation and documentation",
    "Validate generated code for correctness, performance, security and privacy",
    "LLM APIs, tokens, context windows and structured outputs",
    "Prompt engineering and prompt injection awareness",
    "Embeddings, semantic search and vector databases",
    "Retrieval-augmented generation, chunking and retrieval pipelines",
    "Model orchestration and intelligent recommendations",
    "Conversational interfaces, streaming and human-in-the-loop workflows",
    "Agentic workflows, tool calling and Model Context Protocol",
    "Evaluation, grounding, hallucinations and source validation",
    "Cost, latency, privacy, observability and AI guardrails"
  ],
  [
    "Clarify functional requirements and non-functional requirements",
    "Component boundaries, state management, routing and data flow",
    "API contracts, microservices and distributed integration",
    "Scalability, reliability, security and cloud-native deployment",
    "Performance, accessibility, caching and large datasets",
    "Design a design system or reusable component platform",
    "Design a real-time application, enterprise dashboard or CMS",
    "Design semantic search, RAG and an AI-powered interface",
    "Migration, rollout, observability and failure recovery",
    "Explain trade-offs, alternatives, constraints and costs"
  ],
  [
    "Own initiatives from requirements and design through production",
    "Lead technical design discussions and architectural decisions",
    "Mentor engineers through reviews and knowledge sharing",
    "Collaborate with UX, product, backend and infrastructure teams",
    "Influence stakeholders and communicate technical trade-offs",
    "Investigate production issues across UI, API and service layers",
    "Incident response, root-cause analysis and sustainable fixes",
    "Reduce engineering complexity and modernize legacy platforms",
    "Estimation, prioritization and technical debt management"
  ],
  [
    "Design system, accessibility and performance achievements",
    "Architecture decisions, alternatives and measurable impact",
    "Cross-team collaboration, mentoring and technical influence",
    "Production incident, root cause and follow-up improvements",
    "AI-assisted workflow or AI-powered application example",
    "Requirements ambiguity, trade-offs and lessons learned"
  ]
];

additionalTopics.forEach((topics, index) => sections[index][1].push(...topics));

sections.push(["Data Structures and Algorithms", []]);

