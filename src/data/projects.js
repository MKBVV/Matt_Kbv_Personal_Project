import FigFlowPic from "../FigFlowPic.png";
import emeraldIslesPic from "../emeraldIslesPic.png";
import questlogPic from "../questlogPic.png";

const projects = [
  {
    id: "figflow",
    title: "FigFlow",
    role: "Productivity tool",
    year: "2025",
    summary:
      "A workflow plugin that reduces repetitive design tasks and keeps handoff steps organized.",
    description:
      "A design workflow plugin built to streamline handoff, reduce repetitive clicks, and keep design decisions organized.",
    impact:
      "Built to support faster design-to-development handoff and a cleaner plugin experience.",
    challenge:
      "The main challenge was keeping the interface lightweight while still making the core actions easy to discover.",
    outcome:
      "The final flow focuses on speed, clarity, and a repeatable process for recurring design tasks.",
    stack: ["React", "Figma Plugin API", "Tailwind CSS"],
    image: FigFlowPic,
    imageAlt: "FigFlow design workflow interface preview",
    imagePosition: "center center",
    links: {
      github: "#",
      live: "#",
    },
  },
  {
    id: "emerald-isles",
    title: "Emerald Isles",
    role: "Full-stack web app",
    year: "2025",
    summary:
      "A travel exploration app that mixes search, browsing, and polished presentation.",
    description:
      "A travel-focused platform with destination search, mapping, and a polished browsing experience for planning trips.",
    impact:
      "Shows full-stack planning, interface design, and practical feature integration in one project.",
    challenge:
      "The hardest part was balancing visual polish with the structure needed for feature-rich browsing.",
    outcome:
      "It became a clean end-to-end project that demonstrates UI design, routing, and application structure.",
    stack: ["React", "Laravel", "Tailwind CSS"],
    image: emeraldIslesPic,
    imageAlt: "Emerald Isles travel app preview",
    imagePosition: "center top",
    links: {
      github: "#",
      live: "#",
    },
  },
  {
    id: "dnd-rest-api",
    title: "DnD REST API",
    role: "Backend + API system",
    year: "2025",
    summary:
      "A structured API built around reusable endpoints and clean data handling.",
    description:
      "A REST API for tabletop game data with a clear data model, reusable endpoints, and room for future expansion.",
    impact:
      "Highlights backend structure, endpoint design, and data-driven application thinking.",
    challenge:
      "The key design decision was making the data model flexible enough for future content without adding clutter.",
    outcome:
      "The project presents a clear backend foundation with room to extend into a larger product.",
    stack: ["API Design", "Node.js", "Database"],
    image: questlogPic,
    imageAlt: "Questlog tabletop game API preview",
    imagePosition: "center top",
    links: {
      github: "#",
      live: "#",
    },
  },
];

export default projects;
