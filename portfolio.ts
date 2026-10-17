export const socialLinks = {
  email: "tom.wang3@uwaterloo.ca",
  linkedin: "https://linkedin.com/in/zxTomw",
  github: "https://github.com/zxTomw",
};

export const projectList = [
  {
    id: "path-robot",
    image: "/projects/path-robot.png",
    title: "Pathfinding Robot",
    category: "Robotics & autonomy",
    number: "01",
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
    number: "02",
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
    number: "03",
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
    number: "04",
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
    company: "Studica",
    role: "Robotics & Fullstack Software Engineer",
    date: "May — Aug 2025",
    description:
      "Bringing mobile robots and their interfaces closer together. Worked on ROS2 navigation and SLAM, built sensor visualizations with React and PixiJS, and developed tools for robot simulation and deployment.",
    tags: ["ROS2", "React", "PixiJS", "Docker"],
  },
  {
    company: "WATonomous",
    role: "Autonomous Software Developer",
    date: "Jan — Apr 2025",
    description:
      "Helping robots understand where they are and where to go. Built obstacle-aware pathfinding, integrated monocular depth estimation, and explored camera and sensor anomaly detection.",
    tags: ["C++", "ROS", "Perception"],
  },
  {
    company: "Mespere Lifesciences × UWaterloo",
    role: "Remote Healthcare IoT Software Engineer",
    date: "Jan — Aug 2024",
    description:
      "Making health data easier to see as it happens. Built real-time vital-sign visualizations with React and WebGL, alongside a serverless backend with Azure Functions and Cosmos DB.",
    tags: ["TypeScript", "WebGL", "Azure"],
  },
];
