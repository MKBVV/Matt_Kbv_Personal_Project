import FigFlowPic from "../FigFlowPic.png";
import FigFlowCodeGen from "../FigFlowCodeGen.png";
import FigFlowFrontend from "../FigFlowFrontend.png";
import EmeraldIslesFrontend from "../EmeraldIslesFrontend.png";
import EmeraldIslesGoogleMap from "../EmeraldIslesGoogleMap.png";
import EmeraldIslesCarouselCards from "../EmeraldIslesCarouselCards.png";
import DnDAPI from "../DnDAPI.png";
import DnDDiceGen from "../DnDDiceGen.png";
import DnDSpells from "../DnDSpells.png";
import emeraldIslesPic from "../emeraldIslesPic.png";
import questlogPic from "../questlogPic.png";

const projects = [
  {
    id: "figflow",
    title: "FigFlow TW",
    role: "Design-to-Development tool",
    year: "2025-2026",
    summary:
      "A Figma plugin that provides designers and developers an advanced design panel and automated code generation.",
    description:
      "A tool to enhance the design-to-development handoff through the use of a Tailwind CSS token-based design panel and automated code generation for HTML and React components.",
    impact:
      "Built to support faster design-to-development handoff by maintaining design fidelity while generating various code outputs.",
    challenge:
      "The main challenge was expanding on the initial concept of a design panel to include the use of tokens for design consistency. This required a deeper understanding of the communication between the design and development environments, as well as how to structure a token library within the plugin.",
    outcome:
      "The tool produced focuses on providing a fast and efficient workflow for designers and developers through the use of a token-based design panel and automated code generation. This workflow allows for a seamless transition between the design and development stages, whilst reducing the amount of manual work required in the handoff process.",
    stack: ["TypeScript", "Figma Plugin API", "Tailwind CSS"],
    image: FigFlowPic,
    imageAlt: "FigFlow TW Promotional Image",
    imagePosition: "center center",
    gallery: [
      {
        src: FigFlowPic,
        alt: "FigFlow design workflow interface preview",
        position: "center center",
        label: "Promotional View",
        fit: "contain",
        caption:
          "Promotional image of the completed tool created through Canva.",
      },
      {
        src: FigFlowCodeGen,
        alt: "FigFlow code generation preview",
        position: "center center",
        label: "Codegen View",
        fit: "contain",
        caption:
          "The code generation panel showing generated output for the selected frame.",
      },
      {
        src: FigFlowFrontend,
        alt: "FigFlow frontend preview",
        position: "center center",
        label: "Frontend View",
        fit: "contain",
        caption:
          "A frontend-focused example showing the plugin’s layout and generated interface preview.",
      },
    ],
    links: {
      github: "https://github.com/MatthewDent03/CodeGenTestPlugin.git",
      live: "Not Live Yet",
    },
  },
  {
    id: "emerald-isles",
    title: "Emerald Isles",
    role: "Full-stack web app",
    year: "2025",
    summary:
      "A travel exploration app that allows users to browse destinations, view a live map, and comment on reccommendations.",
    description:
      "A travel-focused platform with various search and filter options to explore reccommended locations, through the use of rating, filter tags, and geographical location tracking, users can find their ideal adventure.",
    impact:
      "Demonstrates the usage of multiple APIs to provide a web application that combines a collaborative user community with a feature-rich browsing platform, which includes a live map, user reviews and search and filter options.",
    challenge:
      "The hardest part was incorporating a variety of APIs that work coherently throughout the application. This required extensive testing of requests, responses and displayed data to ensure a consistent output for users.",
    outcome:
      "It became a clean end-to-end project that demonstrates UI design, web routing, and application structure.",
    stack: ["React", "Vue.js", "Tailwind CSS"],
    image: emeraldIslesPic,
    imageAlt: "Emerald Isles travel app preview",
    imagePosition: "center top",
    gallery: [
      {
        src: EmeraldIslesFrontend,
        alt: "Emerald Isles frontend homepage preview",
        position: "center center",
        label: "Frontend View",
        fit: "contain",
        scale: 0.92,
        caption:
          "The main frontend page showing the travel-focused landing experience.",
      },
      {
        src: EmeraldIslesGoogleMap,
        alt: "Emerald Isles Google Maps view",
        position: "center top",
        label: "Map View",
        fit: "contain",
        scale: 0.86,
        caption:
          "The map-focused view showing the Google Maps section of the app.",
      },
      {
        src: EmeraldIslesCarouselCards,
        alt: "Emerald Isles carousel cards and suggested locations view",
        position: "center bottom",
        label: "Suggestions View",
        fit: "contain",
        scale: 0.88,
        caption:
          "The carousel cards and suggested locations section shown near the bottom of the page.",
      },
    ],
    links: {
      github: null,
      live: "Not Live Yet",
    },
  },
  {
    id: "dnd-rest-api",
    title: "Questlog RESTful API",
    role: "Backend + REST API",
    year: "2025",
    summary:
      "A custom REST API providing functionality for a Dungeons & Dragons campaign management system, where users can maintain their campaigns, quests, characters and more.",
    description:
      "Questlog is a full-stack application that provides a RESTful API for managing Dungeons & Dragons campaigns, quests, and characters. The backend is built with Node.js and Express, utilizing MongoDB for data storage and TypeScript for type safety.",
    impact:
      "Demonstrates API design, authentication/session management, database modelling and methods of deployment with a functional frontend application. ",
    challenge:
      "Designing a flexible data model that can interact with integrated APIs whilst maintaining functionality and stability. This required an understanding of data models, and the relationships between entities to provide accurate endpoints for the frontend application. ",
    outcome:
      "A deployed REST API with comprehensive CRUD endpoints, validation, authentication, maintainable full-stack application, and functional integration of public APi endpoints.",
    stack: ["Node.js", "Express", "TypeScript", "MongoDB", "Render"],
    image: questlogPic,
    imageAlt: "Questlog tabletop game API preview",
    imagePosition: "center top",
    gallery: [
      {
        src: DnDAPI,
        alt: "DnD API preview",
        position: "center top",
        label: "API View",
        fit: "contain",
        scale: 1,
        caption:
          "The main API screen showing the core Dungeons & Dragons data and campaign structure.",
      },
      {
        src: DnDDiceGen,
        alt: "DnD dice generator preview",
        position: "center center",
        label: "Generator View",
        fit: "cover",
        scale: 0.86,
        caption:
          "The generator view used for dice and utility interactions in the app.",
      },
      {
        src: DnDSpells,
        alt: "DnD spells reference preview",
        position: "center bottom",
        label: "Spells View",
        fit: "cover",
        scale: 0.92,
        caption:
          "The spells reference section showing content pulled for the tabletop tools.",
      },
    ],
    links: {
      github: null,
      live: "Not Live Yet",
    },
  },
];

export default projects;
