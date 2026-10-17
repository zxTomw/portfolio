export const socialLinks = {
  email: "tom.wang3@uwaterloo.ca",
  linkedin: "https://linkedin.com/in/zxTomw",
  github: "https://github.com/zxTomw",
};

export interface PortfolioProject {
  id: string;
  image?: string | null;
  imageAlt?: string;
  title: string;
  category: string;
  number: string;
  github?: string | null;
  gitlab?: string | null;
  description: string;
  techStack: string[];
  detail?: string;
  theme: "ragbox" | "robot" | "goose" | "notes" | "chess" | "general";
  caption: string;
}

export const projectList: PortfolioProject[] = [
  {
    id: "ragbox",
    title: "Ragbox",
    category: "Browser-native search · Castorini",
    number: "01",
    github: "https://github.com/castorini/ragbox",
    description:
      "RAG in a box — right in your browser. Search document collections with DuckDB-Wasm, then generate cited answers with a language model running on your device.",
    techStack: ["TypeScript", "DuckDB-Wasm", "WebGPU", "Transformers.js"],
    detail:
      "Built with the Castorini Research Group at Waterloo. I developed browser-native full-text retrieval and BM25 ranking, OPFS-backed persistence, Parquet ingestion, and LLM integration. Ragbox supports NFCorpus and MS MARCO search, with optional WebGPU-powered answer generation through Transformers.js. Retrieval and inference run locally; initial setup downloads the required runtime, indexes, and model.",
    theme: "ragbox",
    caption: "Local retrieval. Local answers.",
  },
  {
    id: "path-robot",
    image: "/projects/path-robot.png",
    title: "Pathfinding Robot",
    category: "Robotics & autonomy",
    number: "02",
    github: "https://github.com/kenoi1/wato-asd",
    description:
      "Giving a robot a sense of direction. A LiDAR-powered navigation system that turns its surroundings into a collision-free path.",
    techStack: ["C++", "ROS2", "Docker", "Foxglove"],
    detail:
      "I built the cost-map node to turn raw LiDAR readings into local and global obstacle maps, then used A* to plan the shortest safe route for a differential-drive robot. Built with the WATonomous team.",
    theme: "robot",
    caption: "Sensing. Mapping. Finding a way.",
  },
  {
    id: "navigoose",
    image: "/projects/navgoose.jpg",
    title: "NaviGoose",
    category: "Computer vision · GeeseHacks 2025",
    number: "03",
    github: "https://github.com/kenoi1/geesehack",
    description:
      "A second set of eyes. A wearable Raspberry Pi prototype that spots obstacles and gives spoken guidance to people with visual impairments.",
    techStack: ["Python", "YOLO", "OpenCV", "Raspberry Pi"],
    detail:
      "Our team connected a Raspberry Pi camera to an object-detection pipeline, trained a YOLO model to recognize hazards, and translated detections into spoken warnings. A hackathon project about taking AI beyond the screen.",
    theme: "goose",
    caption: "Small hardware. A more accessible world.",
  },
  {
    id: "personal-notes",
    image: "/projects/personal-notes.png",
    title: "PersonalNotes",
    category: "AI & learning · Hack the North 2024",
    number: "04",
    github: "https://github.com/zxTomw/HTN2024",
    description:
      "Less searching, more understanding. A place to turn scattered notes and documents into summaries, flashcards, and questions.",
    techStack: ["Next.js", "OpenAI", "Flask", "PostgreSQL"],
    detail:
      "We built a document and note workspace with a Next.js interface and a Flask backend. OpenAI embeddings connect uploaded materials to a knowledge base, making it possible to ask questions and generate study materials from your own notes.",
    theme: "notes",
    caption: "A little clarity for a lot of notes.",
  },
  {
    id: "cli-chess",
    image: "/projects/chess.png",
    title: "CLI Chess",
    category: "Systems & algorithms",
    number: "05",
    github: "https://github.com/RC074/CS246-Chess",
    description:
      "A familiar game, built from the ground up. A C++ chess engine with multiplayer and an AI that thinks a few moves ahead.",
    techStack: ["C++", "Minimax", "Alpha–beta pruning", "CMake"],
    detail:
      "A team-built command-line chess game with human-versus-human and human-versus-computer modes. Minimax search and alpha–beta pruning power the computer opponent, with multiple difficulty levels.",
    theme: "chess",
    caption: "One more move. One better algorithm.",
  },
];

export const experiences = [
  {
    company: "Faire Wholesale",
    role: "Software Engineer Intern",
    date: "Sep 2026 — Present",
    description:
      "Shipping React and TypeScript features for merchant-facing pricing workflows. Working across application logic and APIs with engineering, product, and design, and building an internal analytics tool with typed integrations, asynchronous processing, and clear loading and error states.",
    tags: ["React", "TypeScript", "API integration"],
  },
  {
    company: "Castorini Research Group · UWaterloo",
    role: "Research Assistant",
    date: "Jun 2026 — Present",
    description:
      "Building browser-native retrieval with DuckDB-Wasm: full-text search, BM25 ranking, and persistent storage through OPFS. Extending the system with Parquet ingestion, local caching, and language-model workflows for search applications.",
    tags: ["DuckDB-Wasm", "WebAssembly", "OPFS", "RAG"],
  },
  {
    company: "ATS Corporation",
    role: "Software Engineer Intern",
    date: "Jan — Apr 2026",
    description:
      "Built ASP.NET and RabbitMQ services processing over 20,000 industrial sensor metrics per second. Added buffering, retries, recovery, and Grafana monitoring, then containerized and deployed the services on Siemens edge devices.",
    tags: ["C#", "ASP.NET", "RabbitMQ", "Docker"],
  },
  {
    company: "Studica Robotics",
    role: "Software Engineer Intern",
    date: "May — Aug 2025",
    description:
      "Made robot telemetry interfaces more responsive, reducing unnecessary re-renders by 50%. Fixed frontend defects, introduced Vitest, and restructured an Express backend in TypeScript with an MVC architecture and a CI/CD pipeline.",
    tags: ["React", "TypeScript", "Express", "Vitest"],
  },
  {
    company: "University of Waterloo · Faculty of Science",
    role: "Software Engineer Intern",
    date: "Jan — Aug 2024",
    description:
      "Built and maintained a Next.js application for remote healthcare, with server-side rendering, Auth0 authentication, and cloud integrations. Maintained Azure serverless services supporting authentication and video streaming.",
    tags: ["Next.js", "Auth0", "Azure"],
  },
];
