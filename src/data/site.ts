export type Link = { label: string; href: string };
export type Tone = "peach" | "butter" | "mint" | "sky";

export const site = {
  name: "Emad Riyaz Ahamed",
  email: "emadriyaz1@gmail.com",
  cv: "/Emad_Riyaz_Ahamed_CV.pdf",
  tagline: "I build software and machine learning systems in Python.",
  intro:
    "Computer Science (AI) student at the University of Sheffield, on my placement year at Jaguar Land Rover. There I build a Python pipeline that turns a ~80-hour manual document job into 3–4 hours.",
  github: "https://github.com/Shadowblades746",
  linkedin: "https://www.linkedin.com/in/emad-riyaz/",
  // Put a photo at public/me.jpg and set this to "/me.jpg". "" hides it.
  photo: "/me.jpg",
  // Optional sticker, e.g. "Open to summer 2027 internships". "" hides it.
  seeking: "",
  // Short handwritten line under the hero buttons. "" hides it.
  now: "Placement at Jaguar Land Rover, mentoring Sheffield students applying for placements.",
};

export const nav = [
  { id: "experience", label: "Experience" },
  { id: "projects", label: "Projects" },
  { id: "skills", label: "Skills" },
  { id: "education", label: "Education" },
  { id: "hobbies", label: "Hobbies" },
  { id: "contact", label: "Contact" },
];

export const stats: { value: string; label: string; tone: Tone }[] = [
  {
    value: "~80h → 3–4h",
    label: "Document extraction at Jaguar Land Rover, manual versus my pipeline",
    tone: "peach",
  },
  {
    value: "10,000 → 2,500",
    label: "Files reduced to structured records by that pipeline",
    tone: "mint",
  },
  {
    value: "3:05 → 1:24",
    label: "Laguna Seca lap time for my reinforcement learning race car",
    tone: "sky",
  },
  {
    value: "First (71.1%)",
    label: "Year 1, BSc Computer Science (AI), Sheffield. John Roach Scholar",
    tone: "butter",
  },
];

export const skills: { label: string; tone: Tone; items: string[] }[] = [
  {
    label: "Languages",
    tone: "peach",
    items: ["Python", "Java", "Ruby", "JavaScript", "SQL", "HTML/CSS", "C#", "Haskell"],
  },
  {
    label: "ML & data",
    tone: "mint",
    items: ["PyTorch", "NumPy", "pandas", "OpenCV", "PyMuPDF", "RapidOCR"],
  },
  {
    label: "Engineering",
    tone: "sky",
    items: [
      "Git",
      "Linux command line",
      "pytest",
      "Agile & Scrum",
      "ROS 2",
      "Spring Boot",
      "React",
      "IntelliJ IDEA",
      "VS Code",
    ],
  },
];

export const experience: {
  role: string;
  org: string;
  place: string;
  dates: string;
  tone: Tone | "paper";
  bullets: string[];
}[] = [
  {
    role: "Software Engineering Placement Student",
    org: "Jaguar Land Rover",
    place: "Gaydon, UK",
    dates: "Jul 2026 – Present",
    tone: "peach",
    bullets: [
      "Build and maintain a Python document-extraction pipeline (PyMuPDF, RapidOCR, regex, pandas) in an Agile/Scrum team using Git, Pytest and code review.",
      "Refactored it into modular extraction, filtering and normalisation layers, with regression validation.",
      "Takes ~10,000 files down to ~2,500 records in 3–4 hours, versus ~80 hours manually.",
    ],
  },
  {
    role: "Volunteer, Digital Tech Committee",
    org: "Digital Helpdesk, Reigate Grammar School",
    place: "Reigate, UK",
    dates: "Apr 2023 – Apr 2024",
    tone: "paper",
    bullets: [
      "In a team of 5 volunteers, troubleshot 50+ student device issues over the school year, often with several requests open at once.",
    ],
  },
];

export type Project = {
  title: string;
  summary: string;
  highlights: string[];
  stack: string;
  tone: Tone;
  note?: string;
  result?: string;
  resultNote?: string;
  // Optional handwritten note in your own words, e.g. "my first reward
  // function made the car spin in circles". Leave out to hide.
  lesson?: string;
  links: Link[];
};

export const projects: Project[] = [
  {
    title: "Autonomous Race Car (Reinforcement Learning)",
    summary:
      "Autonomous racing agent in the TORCS simulator, built as a team project.",
    highlights: [
      "Benchmarked SAC against PPO and rule-based baselines.",
      "Refined reward shaping and geofenced speed constraints.",
      "Cut Laguna Seca lap time from 3:05 to 1:24.",
    ],
    stack: "Python · PyTorch · TORCS",
    tone: "peach",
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
    title: "Autonomous ROS 2 SLAM & Vision-Guided Navigation",
    summary:
      "TurtleBot3 that autonomously maps an arena and locates targets, built as a team project.",
    highlights: [
      "Multi-threaded ROS 2 exploration pipeline.",
      "Fuses 360° LiDAR obstacle avoidance with OpenCV HSV vision.",
      "Asynchronous Nav2 SaveMap persistence for the generated maps.",
    ],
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
    title: "Clash Royale Deck Analyser",
    summary: "Desktop app that analyses and optimises Clash Royale decks.",
    highlights: [
      "Designed and trained a custom machine-learning classifier.",
      "Calculates gameplay metrics and presents insights in an interactive Tkinter GUI.",
      "Won the People's Choice Award at HackSheffield10.",
    ],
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
    title: "Noisy Word Search OCR",
    summary:
      "Computer-vision pipeline built from scratch in NumPy to read word-search grids.",
    highlights: [
      "PCA from 400-D to 20-D, keeping over 91% of the variance.",
      "k-NN classifier (k = 7) with noisy 8-directional match scoring.",
      "100% word accuracy on clean grids, 58.3% on degraded ones.",
    ],
    stack: "Python · NumPy",
    tone: "mint",
    result: "100% / 58.3%",
    resultNote: "Word accuracy, clean / degraded grids",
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
      "Web app connecting university mentors and mentees, built as a team project.",
    highlights: [
      "Secure authentication and comprehensive profile management.",
      "Mentor approval workflows and admin dashboards on a SQLite database.",
      "Built with Git, the Linux command line and Agile/Scrum.",
    ],
    stack: "Ruby · Sinatra · HTML/CSS · SQLite",
    tone: "sky",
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

// Edit these so they say exactly what's true for you. Add real numbers
// (e.g. lift PRs) only if you want them public.
export const hobbies: { title: string; text: string; tone: Tone }[] = [
  {
    title: "powerlifting",
    text: "Competitive raw powerlifter (British Powerlifting, junior U66 kg). 160 kg squat and 115 kg bench in competition, 237.5 kg deadlift in the gym. I care about the mechanics and the programming, not just adding plates.",
    tone: "peach",
  },
  {
    title: "piano",
    text: "Relearning it and playing by ear, mostly anime and contemporary pieces. I bought a second-hand digital piano with a dead key, opened it up, cleaned the sensor, and it works again.",
    tone: "sky",
  },
  {
    title: "local AI",
    text: "I run local LLMs with Ollama and LM Studio and tinker with how they behave on my own hardware.",
    tone: "mint",
  },
  {
    title: "anime, games & books",
    text: "Frieren, Clannad and Steins;Gate on the anime side, Far Cry and Clash Royale clan wars on the gaming side, and fantasy novels on the Kindle.",
    tone: "butter",
  },
];

export const facts = [
  "I type about 130 WPM",
  "I wrote and hosted a 30-question pub quiz for ~80 people at the JLR Christmas dinner",
  "I once hiked 20 km across the Chiltern Hills",
];