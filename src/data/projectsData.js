/**
 * Dedicated Projects Data for Malla Vijay Sai's Portfolio
 * Verified directly from public repositories at https://github.com/VIJAY-1326
 */

export const projectsData = [
  {
    id: "blisswebsite",
    number: "03",
    title: "Bliss Website",
    fullTitle: "Bliss Business & Corporate Services Showcase",
    category: "UI/UX PROJECT",
    railLabel: "UI/UX",
    badge: "Live Deployment",
    tagline: "Modern responsive web portal built for professional corporate and agency service presentation.",
    description: "A modern, responsive multi-section corporate website featuring service tiers, portfolios, and pricing.",
    detailedDescription: "A clean, modern multi-section website designed for corporate service presentation, agency portfolio showcases, transparent pricing packages, and team member introductions. Employs semantic HTML5 markup and advanced CSS3 layout techniques (Flexbox & CSS Grid).",
    technologies: ["HTML5", "CSS3", "Responsive Design"],
    modalTechnologies: ["HTML5", "CSS3", "Responsive Design", "Flexbox & Grid"],
    githubUrl: "https://github.com/VIJAY-1326/blisswebsite.io",
    liveDemoUrl: "https://vijay-1326.github.io/blisswebsite.io/",
    status: "Live on GitHub Pages",
    accentColor: "#EC4899", // Magenta / Hot Pink
    secondaryAccent: "#F43F5E",
    glowColor: "rgba(236, 72, 153, 0.45)",
    previewType: "bliss",
    highlights: [
      "Responsive multi-viewport corporate presentation across smartphones, tablets, and desktops",
      "Structured services grid with custom SVG graphics and typography hierarchy",
      "Transparent multi-tier pricing table with highlighted featured commercial plans",
      "Zero-dependency static architecture hosted on GitHub Pages"
    ],
    architecture: {
      frontend: "Semantic HTML5, Modern CSS Grid & Flexbox",
      deployment: "GitHub Pages static hosting",
      performance: "Optimized SVG assets, mobile-first breakpoints"
    }
  },
  {
    id: "restaura",
    number: "01",
    title: "Restaura",
    fullTitle: "Restaura — Full-Stack Gourmet Dining Platform",
    category: "WEB APPLICATION",
    railLabel: "Web App",
    badge: "Flagship Full-Stack",
    tagline: "Enterprise-grade culinary commerce and dining operations platform with Docker containerization.",
    description: "A full-stack gourmet dining platform with live order tracking, menu management, and Docker setup.",
    detailedDescription: "A comprehensive culinary platform built with a decoupled architecture featuring a modern React client and a robust Node.js/Express REST API backed by MySQL 8.0. Includes an Executive Administration Portal, multi-filter gastronomic menu, persistent cart & wishlist, 6-stage live order tracking, and multi-service Docker deployment.",
    technologies: ["React", "Node.js", "Express", "MySQL"],
    modalTechnologies: ["React 18", "Vite", "Node.js", "Express.js", "MySQL 8.0", "Tailwind CSS", "Docker", "JWT"],
    githubUrl: "https://github.com/VIJAY-1326/restaura",
    liveDemoUrl: null,
    status: "Production Architecture",
    accentColor: "#00F0FF", // Electric Cyan
    secondaryAccent: "#0072FF",
    glowColor: "rgba(0, 240, 255, 0.5)",
    previewType: "restaura",
    highlights: [
      "Executive Admin Portal with live operational metrics, revenue summaries, and CRUD catalog tools",
      "Gastronomic menu with dietary classification (Veg/Non-Veg/Vegan), search, and price sorting",
      "6-stage live order tracking timeline (PLACED -> CONFIRMED -> PREPARING -> READY -> OUT_FOR_DELIVERY -> DELIVERED)",
      "Secure JWT authentication with role-based access control (Admin & Customer roles)",
      "Persistent cart and wishlist management with real-time order calculations",
      "Containerized deployment workflow using Docker, Docker Compose, Railway & Render configs"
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
    number: "02",
    title: "Hostel Outpass",
    fullTitle: "Hostel Outpass Multi-Role Management System",
    category: "REACT APPLICATION",
    railLabel: "Multi-Role UI",
    badge: "Active System",
    tagline: "Multi-role campus hostel permission and QR-verified digital clearance workflow.",
    description: "An institutional hostel permission system with 6 role portals, Framer Motion UI, and QR passes.",
    detailedDescription: "An actively developed institutional hostel outpass platform (76+ commits) replacing manual paper gate-passes with a digital workflow. Built with React 19, Vite, Tailwind CSS v4, Framer Motion, and qrcode.react across six dedicated portals: Student, Caretaker, Hostel Admin, Security, Super Admin, and Public verification.",
    technologies: ["React", "Tailwind CSS", "Framer Motion", "QRCode.react"],
    modalTechnologies: ["React 19", "Vite 8", "Tailwind CSS v4", "Framer Motion", "React Router", "qrcode.react", "Lucide React"],
    githubUrl: "https://github.com/VIJAY-1326/Hostel_Outpass",
    liveDemoUrl: null,
    status: "Active Repository",
    accentColor: "#A855F7", // Electric Purple / Violet
    secondaryAccent: "#7C3AED",
    glowColor: "rgba(168, 85, 247, 0.5)",
    previewType: "outpass",
    highlights: [
      "Six dedicated role portals: Student, Caretaker, Hostel Admin, Security, Super Admin & Public",
      "Digital outpass generation with scannable QR code verification via qrcode.react",
      "Animated dashboard transitions and responsive layouts built with Framer Motion & Tailwind CSS v4",
      "Eliminates paper gate-passes with structured request, approval, and gate checkout tracking"
    ],
    architecture: {
      frontend: "React 19 + Vite 8 + Tailwind CSS v4 + Framer Motion",
      routing: "React Router v7 multi-role portal architecture",
      verification: "Dynamic QR pass encoding via qrcode.react"
    }
  },
  {
    id: "portfolio-v1",
    number: "04",
    title: "Portfolio",
    fullTitle: "Professional Developer Portfolio",
    category: "DEVELOPER TOOL",
    railLabel: "Portfolio",
    badge: "Live on Vercel",
    tagline: "Personal developer showcase featuring 3D curved carousels, IDE skills explorer, and live GitHub sync.",
    description: "A personal portfolio website built with React 19, Framer Motion, and Three.js, deployed live on Vercel.",
    detailedDescription: "Modern developer portfolio engineered with React 19, Vite, Framer Motion, and Three.js. Showcases interactive 3D project carousels, a VS Code-inspired IDE skills explorer, live GitHub REST API repository synchronization, dual dark/light themes, and a resume viewer modal.",
    technologies: ["React", "Framer Motion", "Three.js"],
    modalTechnologies: ["React 19", "Vite 8", "Framer Motion", "Three.js", "Lucide React", "HTML Canvas API"],
    githubUrl: "https://github.com/VIJAY-1326/professional-portfolio",
    liveDemoUrl: "https://professional-portfolio-beta-seven.vercel.app",
    status: "Live Production",
    accentColor: "#F59E0B", // Amber / Gold
    secondaryAccent: "#EA580C",
    glowColor: "rgba(245, 158, 11, 0.45)",
    previewType: "portfolio",
    highlights: [
      "Dark & Light adaptive themes with neon glassmorphism and interactive HTML Canvas particles",
      "3D curved panoramic project carousel with hover-pause physics",
      "Live GitHub REST API synchronization for real public repository metrics",
      "Interactive VS Code-style skills IDE and embedded PDF resume modal"
    ],
    architecture: {
      frontend: "React 19 + Vite 8 + Framer Motion + Three.js",
      styling: "Modular CSS + CSS Grid + Sticky Positioning",
      deployment: "Vercel & GitHub Pages continuous deployment"
    }
  },
  {
    id: "restaurant-application",
    number: "05",
    title: "Restaurant App",
    fullTitle: "Restaurant Application — Culinary Storefront",
    category: "ECOMMERCE UI",
    railLabel: "Storefront",
    badge: "Live on Vercel",
    tagline: "Interactive restaurant ordering storefront with menu, cart, checkout, and order history on Vercel.",
    description: "An interactive restaurant storefront with dynamic menu, cart, checkout, wishlist, and order tracking.",
    detailedDescription: "A responsive React 19 + Vite restaurant web application deployed live on Vercel. Implements complete customer commerce journeys including Home, Menu, Cart, Checkout, OrderSuccess, MyOrders, Wishlist, Profile, and full authentication pages with Axios integration.",
    technologies: ["React", "Tailwind CSS", "Framer Motion", "Axios"],
    modalTechnologies: ["React 19", "Vite 8", "Tailwind CSS v4", "Framer Motion", "React Router", "Axios", "Lucide React"],
    githubUrl: "https://github.com/VIJAY-1326/restaurant-application",
    liveDemoUrl: "https://restaurant-application-phi-six.vercel.app",
    status: "Live on Vercel",
    accentColor: "#10B981", // Emerald Green
    secondaryAccent: "#059669",
    glowColor: "rgba(16, 185, 129, 0.45)",
    previewType: "restaurant-app",
    highlights: [
      "Complete customer commerce pages: Home, Menu, Cart, Checkout, OrderSuccess, MyOrders & Wishlist",
      "Dedicated authentication flows: Login, Register, Forgot Password, and My Profile",
      "Smooth page transitions with Framer Motion and API client layer powered by Axios",
      "Hosted live on Vercel with mobile-first responsive CSS"
    ],
    architecture: {
      frontend: "React 19 + Vite 8 + Tailwind CSS v4 + Framer Motion",
      routing: "React Router DOM v7 + Context state management",
      deployment: "Vercel production edge deployment"
    }
  }
];
