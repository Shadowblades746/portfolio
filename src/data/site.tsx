export type Link = { label: string; href: string };

export const site = {
  name: "Emad Riyaz Ahamed",
  email: "emadriyaz1@gmail.com",
  intro:
    "I study Computer Science (Artificial Intelligence) at the University of Sheffield. I'm currently on my placement year at Jaguar Land Rover in Gaydon, working on a Python document-extraction pipeline. Outside work I build machine learning, computer vision and robotics projects.",
  links: [
    { label: "Email", href: "mailto:emadriyaz1@gmail.com" },
    { label: "GitHub", href: "https://github.com/Shadowblades746" },
    { label: "LinkedIn", href: "https://www.linkedin.com/in/emad-riyaz/" },
    { label: "CV (PDF)", href: "/Emad_Riyaz_Ahamed_CV.pdf" },
  ] satisfies Link[],
};

export const experience = [
  {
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
  note?: string;
  links: Link[];
};

export const projects: Project[] = [
  {
    title: "Clash Royale Deck Analyser",
    summary:
      "Desktop app that analyses and optimises Clash Royale decks with a classifier I trained, plus gameplay metrics in a Tkinter GUI.",
    stack: "Python · PyTorch · Tkinter",
    note: "HackSheffield10, People's Choice Award",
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
      "Racing agent in TORCS, benchmarking SAC against PPO and rule-based baselines. Reward shaping and speed constraints cut Laguna Seca lap time from 3:05 to 1:24.",
    stack: "Python · PyTorch · TORCS",
    note: "Team project",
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
      "Word-search reader built from scratch in NumPy using PCA (400-D to 20-D) and k-NN. 100% word accuracy on clean grids, 58.3% on degraded ones.",
    stack: "Python · NumPy",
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