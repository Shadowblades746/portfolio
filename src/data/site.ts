export type Link = { label: string; href: string };
export type Tone = "blush" | "peach" | "butter" | "mint" | "sky" | "lilac";

export const site = {
  name: "Emad Riyaz Ahamed",
  email: "emadriyaz1@gmail.com",
  cv: "/Emad_Riyaz_Ahamed_CV.pdf",
  tagline: "I build things with Python, mostly ML and robotics.",
  intro:
    "I study Computer Science (Artificial Intelligence) at the University of Sheffield. I'm currently on my placement year at Jaguar Land Rover in Gaydon, working on a Python document-extraction pipeline.",
  github: "https://github.com/Shadowblades746",
  linkedin: "https://www.linkedin.com/in/emad-riyaz/",
  // Optional: put a photo at public/me.jpg and set this to "/me.jpg". "" hides it.
  photo: "",
};

export const nav = [
  { id: "about", label: "About" },
  { id: "experience", label: "Experience" },
  { id: "projects", label: "Projects" },
  { id: "education", label: "Education" },
  { id: "contact", label: "Contact" },
];

export const ticker = [
  "Computer Science (AI) at Sheffield",
  "Placement at Jaguar Land Rover",
  "HackSheffield10 People's Choice",
  "~10,000 files → ~2,500 records",
  "Laguna Seca lap 3:05 → 1:24",
  "John Roach Scholar",
  "Year 1: First Class (71.1%)",
];

export const stats: { value: string; label: string; tone: Tone }[] = [
  {
    value: "~80h → 3–4h",
    label: "Document extraction at Jaguar Land Rover, manual versus my pipeline",
    tone: "peach",
  },
  {
    value: "10,000 → 2,500",
    label: "Files reduced to records by that same pipeline",
    tone: "mint",
  },
  {
    value: "3:05 → 1:24",
    label: "Laguna Seca lap time for my reinforcement learning race car",
    tone: "lilac",
  },
];

export const about = [
  "I study Computer Science (AI) at Sheffield and I'm on my placement year at Jaguar Land Rover, where I work on a Python pipeline that turns thousands of documents into structured records.",
  "Outside work I build machine learning, computer vision and robotics projects: a Clash Royale deck optimiser that won People's Choice at HackSheffield10, a TurtleBot that maps arenas on its own, and a reinforcement learning agent that learned to race.",
  "I also mentor Sheffield students applying for placements, mostly on CVs, coding assessments and interviews.",
];

export const skills: { label: string; tone: Tone; items: string[] }[] = [
  {
    label: "Languages",
    tone: "blush",
    items: ["Python", "Java", "Ruby", "JavaScript", "SQL", "HTML/CSS", "C#", "Haskell"],
  },
  {
    label: "Tools",
    tone: "sky",
    items: ["Git", "Linux command line", "IntelliJ IDEA", "VS Code", "Agile & Scrum"],
  },
  {
    label: "Libraries",
    tone: "mint",
    items: [
      "PyTorch",
      "PyMuPDF",
      "RapidOCR",
      "pytest",
      "NumPy",
      "pandas",
      "OpenCV",
      "ROS 2",
      "Spring Boot",
      "React",
    ],
  },
];

export const experience = [
  {
    tab: "Jaguar Land Rover",
    role: "Software Engineering Placement Student",
    org: "Jaguar Land Rover",
    place: "Gaydon, UK",
    dates: "Jul 2026 – Present",
    bullets: [
      "Build and maintain a Python document-extraction pipeline (PyMuPDF, RapidOCR, regex, pandas) in an Agile/Scrum team using Git, Pytest and code review.",
      "Refactored it into modular extraction, filtering and normalisation layers, with regression validation.",
      "Takes ~10,000 files down to ~2,500 records in 3–4 hours, versus ~80 hours manually.",
    ],
  },
  {
    tab: "School Helpdesk",
    role: "Volunteer, Digital Tech Committee",
    org: "Digital Helpdesk, Reigate Grammar School",
    place: "Reigate, UK",
    dates: "Apr 2023 – Apr 2024",
    bullets: [
      "In a team of 5 volunteers, troubleshot 50+ student device issues over the school year, often with several requests open at once.",
    ],
  },
];

export type Project = {
  title: string;
  summary: string;
  stack: string;
  tone: Tone;
  note?: string;
  result?: string;
  resultNote?: string;
  links: Link[];
};

export const projects: Project[] = [
  {
    title: "Clash Royale Deck Analyser",
    summary:
      "Desktop app that analyses and optimises Clash Royale decks with a classifier I trained, plus gameplay metrics in a Tkinter GUI.",
    stack: "Python · PyTorch · Tkinter",
    tone: "butter",
    note: "Hackathon winner",
    result: "People's Choice",
    resultNote: "HackSheffield10",
    links: [
      {
        label: "Code",
        href: "https://github.com/Shadowblades746/Clash-Royale-Deck-Analyzer-HackSheffield-10-Peoples-Choice-award",
      },
      {
        label: "Demo",
        href: "https://devpost.com/software/clash-royale-deck-simulator",
      },
    ],
  },
  {
    title: "Autonomous ROS 2 SLAM & Vision-Guided Navigation",
    summary:
      "Multi-threaded ROS 2 pipeline on a TurtleBot3 that combines LiDAR obstacle avoidance, OpenCV HSV vision and Nav2 map saving to map an arena and find targets.",
    stack: "Python · OpenCV · ROS 2",
    tone: "sky",
    note: "Team project",
    links: [
      {
        label: "Code",
        href: "https://github.com/Shadowblades746/ros2-autonomous-slam-navigation",
      },
    ],
  },
  {
    title: "Autonomous Race Car (Reinforcement Learning)",
    summary:
      "Racing agent in TORCS, benchmarking SAC against PPO and rule-based baselines, with reward shaping and speed constraints tuned along the way.",
    stack: "Python · PyTorch · TORCS",
    tone: "blush",
    note: "Team project",
    result: "3:05 → 1:24",
    resultNote: "Laguna Seca lap time",
    links: [
      {
        label: "Code",
        href: "https://github.com/Shadowblades746/torcs-rl-autonomous-racer",
      },
    ],
  },
  {
    title: "Noisy Word Search OCR",
    summary:
      "Word-search reader built from scratch in NumPy using PCA (400-D to 20-D) and k-NN with noisy 8-directional match scoring.",
    stack: "Python · NumPy",
    tone: "mint",
    result: "100% / 58.3%",
    resultNote: "Word accuracy on clean / degraded grids",
    links: [
      {
        label: "Code",
        href: "https://github.com/Shadowblades746/noisy-wordsearch-ocr",
      },
    ],
  },
  {
    title: "Uni-Connect",
    summary:
      "Web app connecting university mentors and mentees, with authentication, profiles, mentor approval workflows and admin dashboards.",
    stack: "Ruby · Sinatra · HTML/CSS · SQLite",
    tone: "lilac",
    note: "Team project",
    links: [
      { label: "Code", href: "https://github.com/Shadowblades746/Uni-Connect" },
    ],
  },
];

export const education = [
  {
    title: "The University of Sheffield",
    detail:
      "BSc Computer Science (Artificial Intelligence) with an Industrial Placement Year. Year 1: First Class (71.1%).",
    dates: "Expected Jun 2028",
  },
  {
    title: "Reigate Grammar School",
    detail:
      "A Levels in Computer Science, Mathematics, Physics and CyberEPQ: A* A A B.",
    dates: "2022 – 2024",
  },
];

export const mentoring = [
  {
    title: "Placement Peer Mentor, University of Sheffield",
    detail:
      "1-to-1 sessions advising prospective placement students on technical CVs, coding assessments and interviews, drawing on my placement at Jaguar Land Rover.",
    dates: "Oct 2026 – Present",
  },
  {
    title:
      "Team Lead, Engineering Without Borders Global Engineering Challenge Week",
    detail:
      "Led a team of 6 over 5 days to design a sustainable community hub for Makers Valley. Produced an 18-page proposal and a 16-slide presentation.",
    dates: "Jan 2024",
  },
];

export const awards = [
  {
    title: "HackSheffield10, People's Choice Award",
    detail: "Clash Royale Deck Analyser",
  },
  { title: "John Roach Scholar", detail: "University of Sheffield" },
];