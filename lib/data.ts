export const profile = {
  name: "Nikhil Dhanaji Wagh",
  shortName: "Nikhil Wagh",
  role: "Software Developer",
  location: "Pune, Maharashtra, India",
  email: "waghnikhil1018@gmail.com",
  phone: "+91 8767107498",
  github: "https://github.com/NikhilWagh1018",
  linkedin: "https://www.linkedin.com/in/nikhil-wagh-8716003a2/",
  resume: "/Nikhil-Wagh-Resume.pdf",
  intro:
    "I build practical software that solves real problems — from web platforms used in the field to connected mobile and cloud applications.",
  availability: "Open to software development opportunities"
};

export const projects = [
  {
    slug: "cycleaudit",
    number: "01",
    name: "CycleAudit",
    category: "Real-world product · Parisar NGO",
    summary: "A cycling infrastructure audit platform helping volunteers document and evaluate Pune's cycle tracks.",
    description:
      "Built during my Web Developer internship at Parisar NGO, CycleAudit turns on-ground cycling infrastructure audits into a structured digital workflow. Volunteers can work through road segments, record audit parameters and generate reports that help make track quality easier to understand.",
    year: "2026",
    featured: true,
    accent: "green",
    stack: ["PHP", "MySQL", "JavaScript", "REST APIs", "Google OAuth 2.0", "Docker", "Railway"],
    highlights: [
      "Used by 20+ NGO volunteers to audit Pune's cycling infrastructure.",
      "320+ road segments audited through the platform.",
      "Implemented a weighted scoring engine across 10 audit parameters: Safety 1.0×, Continuity 1.5× and Comfort 1.25×.",
      "Added Google OAuth 2.0 login, Admin / Volunteer roles and 8-hour sessions.",
      "Delivered dashboards, audit forms and printable PDF reports; containerised with Docker and deployed on Railway."
    ],
    role: "Web Developer Intern — contributed to frontend, backend workflows, database integration, testing and deployment.",
    repo: "https://github.com/NikhilWagh1018/Project-Parisar",
    live: "",
    visual: "cycle"
  },
  {
    slug: "lostlink",
    number: "02",
    name: "LostLink",
    category: "Android + Web · Personal project",
    summary: "A connected phone-recovery system pairing a native Android tracker with a live web dashboard.",
    description:
      "LostLink explores how a mobile device and a cloud-backed dashboard can work together to make a lost phone easier to locate. The Android app reports location updates while the web dashboard visualises the device position and helps the user navigate toward it.",
    year: "2026",
    featured: true,
    accent: "blue",
    stack: ["Kotlin", "Android", "Firebase", "Firestore", "JavaScript", "GitHub Actions"],
    highlights: [
      "Built a native Android tracker in Kotlin that reports location in the background at 10–20 second intervals.",
      "Created a Firebase / Firestore-backed web dashboard with a live map.",
      "Added distance and direction to the phone, one-tap directions and route tracing.",
      "Configured automated deployment through GitHub Actions."
    ],
    role: "End-to-end personal project spanning Android development, cloud integration and web UI.",
    repo: "https://github.com/NikhilWagh1018",
    live: "",
    visual: "map"
  },
  {
    slug: "flexwithnick",
    number: "03",
    name: "FlexWithNick",
    category: "Full-stack PWA · Personal project",
    summary: "A lightweight fitness companion for tracking habits, workouts, nutrition and progress.",
    description:
      "FlexWithNick is a mobile-first fitness tracker built without a frontend framework. It brings habit streaks, workout logging, macro and diet tracking, and progress analytics into one responsive experience.",
    year: "2026",
    featured: true,
    accent: "orange",
    stack: ["Vanilla JavaScript", "HTML", "CSS", "Supabase", "PostgreSQL", "jsPDF", "SheetJS"],
    highlights: [
      "Built a zero-framework, mobile-first application using modern vanilla JavaScript.",
      "Used Supabase / PostgreSQL with per-user data isolation.",
      "Added offline caching for a more resilient experience.",
      "Implemented one-click PDF and Excel exports using jsPDF and SheetJS.",
      "Deployed on GitHub Pages."
    ],
    role: "Designed and developed the full application, from UI and data model to deployment.",
    repo: "https://github.com/NikhilWagh1018",
    live: "https://nikhilwagh1018.github.io/flexwithnick/",
    visual: "fitness"
  },
  {
    slug: "gym-management-system",
    number: "04",
    name: "Gym Management System",
    category: "Academic project",
    summary: "A database-driven gym platform for memberships, attendance, bookings and fitness plans.",
    description:
      "An academic full-stack project focused on relational database design and everyday gym operations. The system organises member and admin workflows around a normalised MySQL database.",
    year: "2024",
    featured: false,
    accent: "purple",
    stack: ["PHP", "MySQL", "HTML", "CSS", "JavaScript"],
    highlights: [
      "Designed six normalised MySQL tables for registration, subscriptions, bookings, attendance, payments and diet / workout plans.",
      "Implemented Admin and Member access with session-based login.",
      "Added a calorie calculator based on the Harris–Benedict formula."
    ],
    role: "Academic project — database design and full-stack implementation.",
    repo: "https://github.com/NikhilWagh1018",
    live: "",
    visual: "gym"
  }
];

export const skillGroups = [
  { title: "Languages", items: ["Java", "PHP", "JavaScript", "SQL", "Kotlin (basic)"] },
  { title: "Web & Backend", items: ["HTML", "CSS", "Bootstrap", "REST APIs", "Google OAuth 2.0"] },
  { title: "Databases", items: ["MySQL", "PostgreSQL", "Firebase", "Firestore", "Supabase"] },
  { title: "DevOps & Tools", items: ["Docker", "Railway", "Git", "GitHub", "GitHub Actions", "Linux CLI", "XAMPP / Apache"] }
];

export const experience = [
  {
    period: "Jan 2026 — Nov 2026",
    role: "Web Developer Intern",
    company: "Parisar NGO",
    location: "Pune, India",
    description: "Contributed to CycleAudit, a live PHP / MySQL platform used by NGO volunteers to audit Pune's cycling infrastructure. Worked across application workflows, scoring, authentication, reporting, testing and deployment."
  }
];

export const education = [
  { period: "2023 — 2027", qualification: "B.E. Computer Engineering", institution: "Keystone School of Engineering, SPPU", result: "CGPA 7.99 / 10" },
  { period: "2020 — 2022", qualification: "HSC · Science", institution: "Smt. Nankibai Wadhwani Junior College", result: "92.00%" },
  { period: "2020", qualification: "SSC", institution: "Podar International School", result: "90.02%" }
];

export const certifications = [
  { name: "Programming in Java", issuer: "NPTEL · IIT Kharagpur", detail: "Elite · 90% · 2026", mark: "90%" },
  { name: "Machine Learning and Deep Learning: Fundamentals and Applications", issuer: "NPTEL · IIT Guwahati", detail: "Jul–Oct 2026", mark: "ML" },
  { name: "AI/ML for Geodata Analytics", issuer: "ISRO · IIRS Dehradun", detail: "10-hour course participation · Aug 2026", mark: "ISRO" },
  { name: "Networking", issuer: "AWS Educate", detail: "Certification", mark: "AWS" },
  { name: "Candidate", issuer: "ISC2", detail: "ISC2 Candidate", mark: "ISC²" }
];

export const achievements = [
  { title: "NPTEL Elite in Java", detail: "Scored 90% in Programming in Java, IIT Kharagpur; resume records top-performer distinction among 19,306 candidates.", tag: "Academic" },
  { title: "State-level Throwball Championship", detail: "Represented at the Maharashtra state-level championship.", tag: "Sports" },
  { title: "Division-level Football", detail: "Participated in division-level football.", tag: "Sports" },
  { title: "Shotokan Karate-Do", detail: "Yellow Belt · 8th Kyu.", tag: "Discipline" }
];

export const spokenLanguages = ["English · Advanced", "Hindi · Advanced", "Marathi · Native", "Japanese · Basic"];
