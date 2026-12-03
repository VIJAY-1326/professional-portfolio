/**
 * Centralized Portfolio Data for Malla Vijay Sai
 * All information is verified directly from GitHub profile: https://github.com/VIJAY-1326
 * 
 * Instructions to update your resume:
 * Place your resume file inside the /public folder named as 'resume.pdf' (i.e. public/resume.pdf).
 * The button will automatically download it.
 */

export const personalInfo = {
  name: "Malla Vijay Sai",
  preferredName: "Vijay Sai",
  title: "Full-Stack Developer & UI/UX Enthusiast",
  subtitle: "B.Tech Data Science Undergraduate • MERN, MySQL & Modern Web",
  location: "Tekkali, Srikakulam, Andhra Pradesh, India",
  institution: "Aditya Institute of Technology and Management (AITAM)",
  degree: "B.Tech in Data Science (2024 - 2028)",
  status: "Available for internships & software engineering roles",
  bio: "B.Tech Data Science undergraduate at AITAM and aspiring full-stack developer building modern, responsive web applications. Experienced in React, Vite, Tailwind CSS, Node.js, Express, and MySQL, with a strong programming foundation in C, C++, Java, and JavaScript, alongside UI/UX prototyping in Figma and analytics in Power BI.",
  
  // Contact details verified from public profile & repositories
  email: "vijaysaimalla@gmail.com",
  phone: "+91 8074325649",
  whatsappUrl: "https://wa.me/918074325649",
  github: "https://github.com/VIJAY-1326",
  githubUsername: "VIJAY-1326",
  linkedin: "https://www.linkedin.com/in/vijay-sai-malla-6020453b7/",
  instagram: "https://www.instagram.com/vjaymalla13_/",

  // Resume configuration:
  // Live compiled PDF placed in public/resume.pdf
  resumeUrl: "/resume.pdf",
  hasLocalResume: true
};

export const stats = [
  { label: "Public Repositories", value: "7", description: "Verified repositories on GitHub" },
  { label: "GitHub Commits", value: "176+", description: "Active commits across 2026" },
  { label: "Live Deployments", value: "4", description: "Hosted on Vercel & GitHub Pages" },
  { label: "Practical Projects", value: "6", description: "Full-stack & frontend web apps" }
];

export const corePrinciples = [
  {
    title: "Problem Solving",
    description: "Approaching real-world operational challenges with algorithmic thinking and clean, structured logic.",
    icon: "CheckCircle2"
  },
  {
    title: "Scalable Architecture",
    description: "Designing modular frontends, decoupled REST APIs, and normalized database schemas that scale cleanly.",
    icon: "Layers"
  },
  {
    title: "Performance Optimization",
    description: "Focusing on rapid load speeds, semantic HTML, efficient state management, and lightweight responsive design.",
    icon: "Zap"
  },
  {
    title: "Continuous Learning",
    description: "Actively mastering the MERN stack, database design, Docker containerization, and modern UI engineering.",
    icon: "Code2"
  }
];

export const skillCategories = [
  {
    name: "Programming Languages",
    description: "Core languages verified from GitHub profile",
    skills: [
      { name: "C", level: "Foundation", icon: "Terminal", tag: "Procedural Logic" },
      { name: "C++", level: "Intermediate", icon: "Cpu", tag: "Problem Solving" },
      { name: "Java", level: "Intermediate", icon: "Coffee", tag: "OOP & DSA" },
      { name: "JavaScript", level: "Advanced", icon: "Code2", tag: "Web Programming" }
    ]
  },
  {
    name: "Frontend Development",
    description: "Verified frontend libraries, styling, and build tools across GitHub repos",
    skills: [
      { name: "HTML5", level: "Proficient", icon: "FileCode", tag: "Semantic Markup" },
      { name: "CSS3", level: "Proficient", icon: "Palette", tag: "Responsive Styling" },
      { name: "React.js", level: "Proficient", icon: "Atom", tag: "Component Architecture" },
      { name: "Tailwind CSS", level: "Proficient", icon: "Wind", tag: "Utility-First UI" },
      { name: "Framer Motion", level: "Intermediate", icon: "Sparkles", tag: "60fps Animations" },
      { name: "Vite", level: "Proficient", icon: "Zap", tag: "Modern Build Tool" }
    ]
  },
  {
    name: "Backend & Database",
    description: "Verified backend runtimes, frameworks, and data stores",
    skills: [
      { name: "Node.js", level: "Intermediate", icon: "Server", tag: "Backend Runtime" },
      { name: "Express.js", level: "Intermediate", icon: "Network", tag: "REST APIs" },
      { name: "MySQL", level: "Intermediate", icon: "Database", tag: "Relational SQL" },
      { name: "MongoDB", level: "Intermediate", icon: "HardDrive", tag: "NoSQL Database" }
    ]
  },
  {
    name: "Development & DevOps Tools",
    description: "Version control, containers, deployment, and development environments",
    skills: [
      { name: "Git", level: "Proficient", icon: "GitBranch", tag: "Version Control" },
      { name: "GitHub", level: "Proficient", icon: "Github", tag: "Code Hosting" },
      { name: "Git Bash", level: "Proficient", icon: "Terminal", tag: "CLI & Scripting" },
      { name: "VS Code", level: "Proficient", icon: "Laptop", tag: "Development IDE" },
      { name: "Docker", level: "Intermediate", icon: "Box", tag: "Containerization" },
      { name: "Vercel", level: "Proficient", icon: "Globe", tag: "Cloud Deployment" }
    ]
  },
  {
    name: "Design & Data Visualization",
    description: "UI/UX design tools and business data dashboards",
    skills: [
      { name: "Figma", level: "Intermediate", icon: "PenTool", tag: "UI/UX Prototyping" },
      { name: "Canva", level: "Proficient", icon: "Image", tag: "Digital Assets" },
      { name: "Power BI", level: "Intermediate", icon: "BarChart3", tag: "Data Visualization" }
    ]
  }
];

export const featuredProjects = [
  {
    id: "restaura",
    title: "Restaura — Full-Stack Gourmet Dining Platform",
    category: "Full-Stack Web App",
    badge: "Flagship Project",
    tagline: "Enterprise-grade restaurant ordering and management platform with Docker containerization.",
    description: "A comprehensive full-stack culinary commerce and operations platform. Built with a decoupled architecture featuring a modern React client and a robust Node.js/Express REST API backed by MySQL 8.0. Includes an Executive Administration Portal, multi-filter gastronomic menu, persistent cart & wishlist, 6-stage live order tracking, and Docker/Railway/Render deployment workflows.",
    technologies: ["React.js", "Vite", "Node.js", "Express.js", "MySQL 8.0", "Tailwind CSS", "Docker", "JWT"],
    githubUrl: "https://github.com/VIJAY-1326/restaura",
    liveDemoUrl: null,
    status: "Production Ready Architecture",
    highlights: [
      "Executive Admin Portal with live operational metrics, revenue summaries, and CRUD catalog management",
      "Gastronomic menu with dietary filters (Veg/Non-Veg/Vegan), keyword search, and price sorting",
      "6-stage live order tracking timeline (PLACED -> CONFIRMED -> PREPARING -> READY -> OUT_FOR_DELIVERY -> DELIVERED)",
      "Secure JWT authentication with role-based access control and relational MySQL 8.0 persistence",
      "Containerized multi-service deployment workflow using Docker and Docker Compose"
    ],
    architecture: {
      frontend: "React 18 + Vite + Tailwind CSS + Lucide React + React Router",
      backend: "Node.js + Express.js REST API with structured controllers",
      database: "MySQL 8.0 relational schema with foreign keys & automated seeding",
      devops: "Docker, Docker Compose, Railway & Render configurations"
    }
  },
  {
    id: "hostel-outpass",
    title: "Hostel Outpass Management System",
    category: "Multi-Role Web Application",
    badge: "Active Development",
    tagline: "Multi-role campus hostel permission and QR-verified digital clearance workflow.",
    description: "An actively developed institutional hostel outpass platform (76+ commits) replacing paper gate-passes with a digital multi-portal workflow. Features dedicated interfaces for Students, Caretakers, Hostel Admins, Gate Security, Super Admins, and Public verification with animated UI transitions and QR code pass generation.",
    technologies: ["React 19", "Vite", "Tailwind CSS", "Framer Motion", "React Router", "QRCode.react"],
    githubUrl: "https://github.com/VIJAY-1326/Hostel_Outpass",
    liveDemoUrl: null,
    status: "Active Repository",
    highlights: [
      "Six dedicated role portals: Student, Caretaker, Hostel Admin, Security, Super Admin, and Public",
      "Digital outpass generation with QR code verification via qrcode.react",
      "Smooth interactive transitions and responsive layouts built with Framer Motion & Tailwind CSS v4",
      "Streamlines campus leave requests, approvals, and gate checkout tracking"
    ]
  },
  {
    id: "restaurant-application",
    title: "Restaurant Application — Culinary Storefront",
    category: "Frontend Web Application",
    badge: "Live on Vercel",
    tagline: "Interactive restaurant ordering frontend with full customer flow, deployed live on Vercel.",
    description: "A responsive React 19 + Vite restaurant web application featuring complete user journeys: dynamic menu browsing, wishlist, shopping cart, multi-step checkout, order confirmation, order history tracking, and user authentication flows.",
    technologies: ["React 19", "Vite", "Tailwind CSS", "Framer Motion", "React Router", "Axios"],
    githubUrl: "https://github.com/VIJAY-1326/restaurant-application",
    liveDemoUrl: "https://restaurant-application-phi-six.vercel.app",
    status: "Live on Vercel",
    highlights: [
      "Complete customer commerce pages: Home, Menu, Cart, Checkout, OrderSuccess, MyOrders & Wishlist",
      "Client-side routing with React Router DOM v7 and API integration via Axios",
      "Authentication screens including Login, Register, Forgot Password, and My Profile",
      "Deployed in production on Vercel with responsive styling across mobile and desktop"
    ]
  },
  {
    id: "blisswebsite",
    title: "Bliss Business & Corporate Services Showcase",
    category: "Frontend Web Design",
    badge: "GitHub Pages",
    tagline: "Modern responsive web portal built for corporate and agency service presentation.",
    description: "A clean, multi-section website designed for corporate service presentation, agency portfolio showcases, transparent pricing packages, and team member introductions using semantic HTML5 markup and modern CSS3 layouts.",
    technologies: ["HTML5", "CSS3", "Responsive Design", "Flexbox & Grid"],
    githubUrl: "https://github.com/VIJAY-1326/blisswebsite.io",
    liveDemoUrl: "https://vijay-1326.github.io/blisswebsite.io/",
    status: "Live on GitHub Pages",
    highlights: [
      "Responsive layout optimized for smartphones, tablets, and desktop displays",
      "Structured services grid with custom SVG graphics and typography hierarchy",
      "Transparent multi-tier pricing table with highlighted featured plans",
      "Zero-dependency static build hosted on GitHub Pages"
    ]
  },
  {
    id: "professional-portfolio",
    title: "Professional Developer Portfolio",
    category: "Interactive Web Showcase",
    badge: "Live on Vercel",
    tagline: "Interactive 3D developer portfolio with live GitHub API sync, IDE skills explorer, and dual themes.",
    description: "Modern personal developer portfolio built with React 19, Vite, Framer Motion, and Three.js. Features a 3D curved project carousel, interactive VS Code-style skills IDE, live GitHub repository tree explorer, dual dark/light themes, and a resume viewer modal.",
    technologies: ["React 19", "Vite", "Framer Motion", "Three.js", "Lucide React"],
    githubUrl: "https://github.com/VIJAY-1326/professional-portfolio",
    liveDemoUrl: "https://professional-portfolio-beta-seven.vercel.app",
    status: "Live on Vercel",
    highlights: [
      "Live GitHub REST API synchronization with interactive Bezier repository explorer",
      "3D curved panoramic project showcase and WebGL/Canvas ambient backgrounds",
      "VS Code-inspired sticky IDE skills explorer with instant copyable imports",
      "Deployed continuously to Vercel and GitHub Pages"
    ]
  },
  {
    id: "basic-portfolio",
    title: "Basic Personal Portfolio v1.0",
    category: "Web Design & Frontend",
    badge: "Live on GitHub Pages",
    tagline: "First-generation responsive personal portfolio built with semantic HTML5 and custom CSS3.",
    description: "The foundational iteration of Vijay's personal portfolio website, featuring custom dark-mode styling, responsive navigation, skills presentation, and academic milestones hosted on GitHub Pages.",
    technologies: ["HTML5", "CSS3", "Responsive Design"],
    githubUrl: "https://github.com/VIJAY-1326/basic-portfolio",
    liveDemoUrl: "https://vijay-1326.github.io/basic-portfolio/",
    status: "Live on GitHub Pages",
    highlights: [
      "Pure HTML5 & CSS3 architecture with custom styling and responsive layout",
      "Foundational milestone showcasing personal projects and academic background",
      "Deployed publicly on GitHub Pages"
    ]
  }
];

export const educationHistory = [
  {
    id: "intermediate",
    position: "left",
    level: "Higher Secondary (10+2)",
    degree: "Intermediate (MPC)",
    institution: "Narayana Junior College",
    location: "Andhra Pradesh, India",
    course: "Mathematics, Physics & Chemistry",
    period: "2022 - 2024",
    status: "Completed (2024)",
    isCurrent: false,
    badge: "COMPLETED",
    badgeColor: "indigo",
    accentColor: "#6366F1",
    icon: "BookOpen",
    subjects: [
      "Mathematics (Calculus & Algebra)",
      "Physics (Mechanics & Waves)",
      "Chemistry (Physical & Organic)"
    ],
    highlightNote: "State Board • Higher Secondary Qualification"
  },
  {
    id: "btech",
    position: "center", // Main visual focus
    level: "Bachelor of Technology (B.Tech)",
    degree: "B.Tech in Data Science",
    institution: "Aditya Institute of Technology and Management (AITAM)",
    location: "Tekkali, Srikakulam, Andhra Pradesh",
    course: "Data Science & Computing",
    period: "2024 - 2028",
    status: "Active / In Progress",
    isCurrent: true,
    badge: "CURRENT FOCUS",
    badgeColor: "indigo-cyan",
    accentColor: "#4F46E5",
    icon: "GraduationCap",
    subjects: [
      "Data Structures & Algorithms",
      "DBMS & Relational MySQL",
      "OOP with Java & C++",
      "Computer Networks & Architecture"
    ],
    highlightNote: "Autonomous Institute • JNTU-GV Affiliated • CGPA: 8.75"
  },
  {
    id: "ssc",
    position: "right",
    level: "Secondary School Certificate (SSC)",
    degree: "Secondary School",
    institution: "Bhashyam High School",
    location: "Andhra Pradesh, India",
    course: "General Sciences & Mathematics",
    status: "Completed (2022)",
    isCurrent: false,
    badge: "DISTINCTION",
    badgeColor: "cyan",
    accentColor: "#0EA5E9",
    icon: "Award",
    subjects: [
      "Foundational Mathematics & Geometry",
      "Physical & Biological Sciences",
      "Computer Literacy & Logic"
    ],
    highlightNote: "Board of Secondary Education • Academic Distinction"
  }
];

/**
 * Fallback repository list for the GitHub Integration section
 * Used when GitHub API hits rate limits or is offline.
 */
export const fallbackRepositories = [
  {
    id: 1,
    name: "Hostel_Outpass",
    full_name: "VIJAY-1326/Hostel_Outpass",
    html_url: "https://github.com/VIJAY-1326/Hostel_Outpass",
    description: "Multi-role campus hostel outpass management system built with React 19, Vite, Tailwind CSS, Framer Motion, and QR code verification.",
    language: "JavaScript",
    stargazers_count: 0,
    forks_count: 0,
    topics: ["react", "vite", "tailwindcss", "framer-motion", "qrcode"],
    updated_at: "2026-12-03T06:00:36Z"
  },
  {
    id: 2,
    name: "professional-portfolio",
    full_name: "VIJAY-1326/professional-portfolio",
    html_url: "https://github.com/VIJAY-1326/professional-portfolio",
    homepage: "https://professional-portfolio-beta-seven.vercel.app",
    description: "Interactive 3D developer portfolio with React 19, Vite, Framer Motion, Three.js, and live GitHub API sync.",
    language: "JavaScript",
    stargazers_count: 0,
    forks_count: 0,
    topics: ["react", "vite", "framer-motion", "threejs", "portfolio"],
    updated_at: "2026-11-06T12:09:29Z"
  },
  {
    id: 3,
    name: "restaurant-application",
    full_name: "VIJAY-1326/restaurant-application",
    html_url: "https://github.com/VIJAY-1326/restaurant-application",
    homepage: "https://restaurant-application-phi-six.vercel.app",
    description: "Interactive restaurant web application with menu catalog, cart, checkout, wishlist, and order tracking, live on Vercel.",
    language: "CSS",
    stargazers_count: 0,
    forks_count: 0,
    topics: ["react", "vite", "tailwindcss", "framer-motion", "vercel"],
    updated_at: "2026-11-06T03:47:05Z"
  },
  {
    id: 4,
    name: "restaura",
    full_name: "VIJAY-1326/restaura",
    html_url: "https://github.com/VIJAY-1326/restaura",
    description: "Full-Stack Restaurant Ordering and Management Platform with React, Vite, Node.js, Express, MySQL 8.0, and Docker containerization.",
    language: "JavaScript",
    stargazers_count: 0,
    forks_count: 0,
    topics: ["react", "vite", "nodejs", "express", "mysql", "docker", "full-stack"],
    updated_at: "2026-10-10T20:07:47Z"
  },
  {
    id: 5,
    name: "basic-portfolio",
    full_name: "VIJAY-1326/basic-portfolio",
    html_url: "https://github.com/VIJAY-1326/basic-portfolio",
    homepage: "https://vijay-1326.github.io/basic-portfolio/",
    description: "First-generation responsive personal portfolio web application built with HTML5 and CSS3, live on GitHub Pages.",
    language: "CSS",
    stargazers_count: 0,
    forks_count: 0,
    topics: ["portfolio", "css3", "html5", "github-pages"],
    updated_at: "2026-11-04T07:07:16Z"
  },
  {
    id: 6,
    name: "blisswebsite.io",
    full_name: "VIJAY-1326/blisswebsite.io",
    html_url: "https://github.com/VIJAY-1326/blisswebsite.io",
    homepage: "https://vijay-1326.github.io/blisswebsite.io/",
    description: "Modern, responsive multi-section commercial website with services showcase, portfolio, and pricing tiers.",
    language: "CSS",
    stargazers_count: 0,
    forks_count: 0,
    topics: ["html5", "css3", "responsive-design"],
    updated_at: "2026-08-22T06:09:44Z"
  },
  {
    id: 7,
    name: "VIJAY-1326",
    full_name: "VIJAY-1326/VIJAY-1326",
    html_url: "https://github.com/VIJAY-1326/VIJAY-1326",
    description: "GitHub Profile README repository featuring developer arsenal, learning roadmap, 3D contribution graph, and analytics.",
    language: "Markdown",
    stargazers_count: 0,
    forks_count: 0,
    topics: ["profile", "github-readme"],
    updated_at: "2026-12-02T20:02:29Z"
  }
];
