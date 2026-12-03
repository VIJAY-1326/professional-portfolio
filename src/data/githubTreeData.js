/**
 * GitHub Repository Explorer Data & Classification Engine
 * Aligned with the visual reference layout and verified public repositories for @VIJAY-1326.
 */

export const GITHUB_USERNAME = 'VIJAY-1326';
export const GITHUB_PROFILE_URL = `https://github.com/${GITHUB_USERNAME}`;

export const BRANCH_CATEGORIES = [
  {
    id: 'react',
    name: 'React Development',
    accentColor: '#22D3EE', // Cyan
    gradient: 'linear-gradient(135deg, #22D3EE, #0284C7)',
    glowColor: 'rgba(34, 211, 238, 0.35)',
    iconType: 'Atom',
    defaultRepoName: 'restaura'
  },
  {
    id: 'javascript',
    name: 'JavaScript Projects',
    accentColor: '#8B5CF6', // Electric Violet
    gradient: 'linear-gradient(135deg, #8B5CF6, #6366F1)',
    glowColor: 'rgba(139, 92, 246, 0.35)',
    iconType: 'Code2',
    defaultRepoName: 'Hostel_Outpass'
  },
  {
    id: 'webdev',
    name: 'Web Development',
    accentColor: '#EC4899', // Pink / Magenta
    gradient: 'linear-gradient(135deg, #EC4899, #DB2777)',
    glowColor: 'rgba(236, 72, 153, 0.35)',
    iconType: 'Globe',
    defaultRepoName: 'blisswebsite.io'
  },
  {
    id: 'uiexperiments',
    name: 'Modern UI Portfolios',
    accentColor: '#14B8A6', // Turquoise / Teal
    gradient: 'linear-gradient(135deg, #14B8A6, #0D9488)',
    glowColor: 'rgba(20, 184, 166, 0.35)',
    iconType: 'Palette',
    defaultRepoName: 'professional-portfolio'
  },
  {
    id: 'other',
    name: 'Profile & Docs',
    accentColor: '#F59E0B', // Gold / Amber
    gradient: 'linear-gradient(135deg, #F59E0B, #D97706)',
    glowColor: 'rgba(245, 158, 11, 0.35)',
    iconType: 'Folder',
    defaultRepoName: 'VIJAY-1326'
  }
];

export const VERIFIED_REPOSITORIES = [
  {
    id: 'restaura',
    name: 'restaura',
    fullName: `${GITHUB_USERNAME}/restaura`,
    category: 'react',
    description: 'Full-Stack Gourmet Dining Platform with React 18, Vite, Node.js, Express, MySQL 8.0, and Docker containerization.',
    language: 'JavaScript',
    visibility: 'Public',
    defaultBranch: 'main',
    stargazers_count: 0,
    forks_count: 0,
    watchers_count: 0,
    commits_count: 6,
    updated_at: '2026-10-10T20:07:47Z',
    license: 'Public',
    html_url: `https://github.com/${GITHUB_USERNAME}/restaura`,
    topics: ['React', 'Vite', 'Tailwind CSS', 'Node.js', 'Express', 'MySQL 8.0', 'Docker'],
    languagesBreakdown: [
      { name: 'JavaScript', percent: 98, color: '#F1E05A' },
      { name: 'CSS', percent: 1, color: '#22D3EE' },
      { name: 'HTML / Docker', percent: 1, color: '#E34C26' }
    ],
    features: [
      'Gastronomic menu with dietary filters, keyword search & price sorting',
      '6-stage live order tracking timeline from placement to delivery',
      'Executive Administration Portal with CRUD catalog and revenue summaries',
      'Decoupled Node.js/Express REST API with relational MySQL 8.0 persistence',
      'Multi-container Docker, Docker Compose, Railway & Render deployment configs'
    ]
  },
  {
    id: 'restaurant-application',
    name: 'restaurant-application',
    fullName: `${GITHUB_USERNAME}/restaurant-application`,
    category: 'react',
    description: 'Interactive restaurant storefront with Menu, Cart, Checkout, Wishlist & Orders pages, deployed live on Vercel.',
    language: 'CSS',
    visibility: 'Public',
    defaultBranch: 'main',
    stargazers_count: 0,
    forks_count: 0,
    watchers_count: 0,
    commits_count: 10,
    updated_at: '2026-11-06T03:47:05Z',
    license: 'Public',
    html_url: `https://github.com/${GITHUB_USERNAME}/restaurant-application`,
    homepage: 'https://restaurant-application-phi-six.vercel.app',
    topics: ['React 19', 'Vite 8', 'Tailwind CSS', 'Framer Motion', 'Axios', 'Vercel'],
    languagesBreakdown: [
      { name: 'CSS', percent: 54, color: '#22D3EE' },
      { name: 'JavaScript', percent: 45, color: '#F1E05A' },
      { name: 'HTML', percent: 1, color: '#E34C26' }
    ],
    features: [
      'Complete commerce pages: Home, Menu, Cart, Checkout, OrderSuccess & MyOrders',
      'User Wishlist, Profile, Login, Register, and Forgot Password flows',
      'React Router v7 navigation with Axios API layer and Framer Motion UI',
      'Live cloud deployment configured on Vercel'
    ]
  },
  {
    id: 'hostel-outpass',
    name: 'Hostel_Outpass',
    fullName: `${GITHUB_USERNAME}/Hostel_Outpass`,
    category: 'javascript',
    description: 'Multi-role campus hostel outpass management system with React 19, Tailwind CSS v4, Framer Motion & QR code passes.',
    language: 'JavaScript',
    visibility: 'Public',
    defaultBranch: 'main',
    stargazers_count: 0,
    forks_count: 0,
    watchers_count: 0,
    commits_count: 76,
    updated_at: '2026-12-03T06:00:36Z',
    license: 'Public',
    html_url: `https://github.com/${GITHUB_USERNAME}/Hostel_Outpass`,
    topics: ['React 19', 'Vite 8', 'Tailwind CSS v4', 'Framer Motion', 'React Router', 'QRCode.react'],
    languagesBreakdown: [
      { name: 'JavaScript', percent: 99, color: '#F1E05A' },
      { name: 'HTML / CSS', percent: 1, color: '#8B5CF6' }
    ],
    features: [
      'Six dedicated role portals: Student, Caretaker, Hostel Admin, Security, Super Admin & Public',
      'Scannable QR code digital outpass generation via qrcode.react',
      'Animated page transitions and interactive UI powered by Framer Motion',
      'Replaces manual paper gate-passes across institutional hostel workflows'
    ]
  },
  {
    id: 'professional-portfolio',
    name: 'professional-portfolio',
    fullName: `${GITHUB_USERNAME}/professional-portfolio`,
    category: 'uiexperiments',
    description: 'Interactive 3D developer portfolio with React 19, Vite, Framer Motion, Three.js, and live GitHub API sync.',
    language: 'JavaScript',
    visibility: 'Public',
    defaultBranch: 'main',
    stargazers_count: 0,
    forks_count: 0,
    watchers_count: 0,
    commits_count: 6,
    updated_at: '2026-11-06T12:09:29Z',
    license: 'Public',
    html_url: `https://github.com/${GITHUB_USERNAME}/professional-portfolio`,
    homepage: 'https://professional-portfolio-beta-seven.vercel.app',
    topics: ['React 19', 'Vite 8', 'Framer Motion', 'Three.js', 'Portfolio', 'Vercel'],
    languagesBreakdown: [
      { name: 'JavaScript', percent: 60, color: '#14B8A6' },
      { name: 'CSS', percent: 39, color: '#22D3EE' },
      { name: 'HTML', percent: 1, color: '#E34C26' }
    ],
    features: [
      '3D curved panoramic project carousel and Three.js / Canvas visuals',
      'Interactive GitHub repository explorer with live Bezier connections',
      'VS Code-inspired sticky IDE skills explorer and embedded PDF resume viewer',
      'Light and Dark dual theme support deployed live on Vercel'
    ]
  },
  {
    id: 'blisswebsite',
    name: 'blisswebsite.io',
    fullName: `${GITHUB_USERNAME}/blisswebsite.io`,
    category: 'webdev',
    description: 'Modern, responsive multi-section corporate showcase website featuring service tiers, portfolio, and CSS Grid/Flexbox layouts.',
    language: 'CSS',
    visibility: 'Public',
    defaultBranch: 'main',
    stargazers_count: 0,
    forks_count: 0,
    watchers_count: 0,
    commits_count: 4,
    updated_at: '2026-08-22T06:09:44Z',
    license: 'Public',
    html_url: `https://github.com/${GITHUB_USERNAME}/blisswebsite.io`,
    homepage: 'https://vijay-1326.github.io/blisswebsite.io/',
    topics: ['HTML5', 'CSS3', 'Responsive Design', 'Flexbox', 'CSS Grid', 'GitHub Pages'],
    languagesBreakdown: [
      { name: 'CSS', percent: 56, color: '#EC4899' },
      { name: 'HTML', percent: 44, color: '#E34C26' }
    ],
    features: [
      'Responsive multi-viewport corporate presentation',
      'Custom SVG graphics and modern typography hierarchy',
      'Transparent multi-tier pricing table with highlighted plans',
      'Zero-dependency static build hosted on GitHub Pages'
    ]
  },
  {
    id: 'basic-portfolio',
    name: 'basic-portfolio',
    fullName: `${GITHUB_USERNAME}/basic-portfolio`,
    category: 'webdev',
    description: 'First-generation responsive personal portfolio built with semantic HTML5 and CSS3, live on GitHub Pages.',
    language: 'CSS',
    visibility: 'Public',
    defaultBranch: 'main',
    stargazers_count: 0,
    forks_count: 0,
    watchers_count: 0,
    commits_count: 12,
    updated_at: '2026-11-04T07:07:16Z',
    license: 'Public',
    html_url: `https://github.com/${GITHUB_USERNAME}/basic-portfolio`,
    homepage: 'https://vijay-1326.github.io/basic-portfolio/',
    topics: ['HTML5', 'CSS3', 'Portfolio', 'GitHub Pages', 'Responsive'],
    languagesBreakdown: [
      { name: 'CSS', percent: 70, color: '#EC4899' },
      { name: 'HTML', percent: 30, color: '#E34C26' }
    ],
    features: [
      'Foundational web engineering portfolio project',
      'Pure HTML5 & CSS3 layout structuring and responsive media queries',
      'Deployed publicly to GitHub Pages hosting',
      'Interactive navigation and personal project presentation'
    ]
  },
  {
    id: 'vijay-profile',
    name: 'VIJAY-1326',
    fullName: `${GITHUB_USERNAME}/VIJAY-1326`,
    category: 'other',
    description: 'GitHub Profile README repository featuring developer arsenal, learning roadmap, 3D contribution graph, and analytics.',
    language: 'Markdown',
    visibility: 'Public',
    defaultBranch: 'main',
    stargazers_count: 0,
    forks_count: 0,
    watchers_count: 0,
    commits_count: 62,
    updated_at: '2026-12-02T20:02:29Z',
    license: 'Public',
    html_url: `https://github.com/${GITHUB_USERNAME}/VIJAY-1326`,
    topics: ['Profile Readme', 'Markdown', 'Shields Badges', '3D Contrib', 'GitHub Analytics'],
    languagesBreakdown: [
      { name: 'Markdown', percent: 92, color: '#F59E0B' },
      { name: 'SVG', percent: 8, color: '#38BDF8' }
    ],
    features: [
      'Developer Arsenal across C, C++, Java, JavaScript, MERN, Power BI & Figma',
      'Currently Learning roadmap (React, Node.js, Express, MongoDB, REST APIs)',
      'Automated 3D night-view contribution graph and streak analytics',
      'Social touchpoints and collaboration goals'
    ]
  }
];

export const VERIFIED_README_CACHE = {
  restaura: `# RESTAURA - Full-Stack Restaurant Ordering & Management Platform
An elevated culinary ordering and management system featuring a modern React client, Express API, relational MySQL 8.0 persistence, and Docker containerization.

### Key Architecture & Features
- **Frontend Architecture**: React 18 with Vite, Tailwind CSS, Lucide icons, and React Router.
- **REST Backend Engine**: Node.js and Express.js REST API with structured controllers.
- **Relational Persistence**: MySQL 8.0 schema with foreign key constraints and automated seeding.
- **DevOps**: Multi-service Docker, Docker Compose, Railway, and Render configurations.`,

  'restaurant-application': `# Restaurant Application — Live on Vercel
A responsive restaurant web application built with React 19, Vite, Tailwind CSS, Framer Motion, and Axios.

### Live Demo & Details
- **Live URL**: https://restaurant-application-phi-six.vercel.app
- **Stack**: React 19, Vite 8, Tailwind CSS v4, Framer Motion, React Router, Axios
- **Features**: Home, Menu, Cart, Checkout, OrderSuccess, MyOrders, Wishlist & Auth flows.`,

  Hostel_Outpass: `# Hostel Outpass Management System
A multi-role campus hostel outpass workflow platform engineered with React 19, Vite, Tailwind CSS v4, Framer Motion, and qrcode.react.

### Key Highlights
- **6 Role Portals**: Student, Caretaker, Hostel Admin, Security, Super Admin, and Public.
- **QR Code Passes**: Scannable digital outpass generation via qrcode.react.
- **Active Development**: 76+ commits with continuous UI and portal enhancements.`,

  'professional-portfolio': `# Professional Developer Portfolio
Interactive 3D developer portfolio engineered with React 19, Vite, Framer Motion, and Three.js.

### Highlights
- **Live URL**: https://professional-portfolio-beta-seven.vercel.app
- **Key Features**: 3D curved project carousel, VS Code IDE skills explorer, live GitHub API tree, dual theme system.`,

  'blisswebsite.io': `# Bliss Commercial Web Platform
A modern multi-section responsive corporate portal engineered for service presentation, pricing catalogs, and client engagement.

### Key Highlights
- **Live URL**: https://vijay-1326.github.io/blisswebsite.io/
- **Performance**: Zero-dependency semantic HTML5 & CSS3 Grid/Flexbox hosted on GitHub Pages.`,

  'basic-portfolio': `# Basic Personal Portfolio — Live on GitHub Pages
First-generation portfolio website built with semantic HTML5 and responsive CSS3.

### Details
- **Live URL**: https://vijay-1326.github.io/basic-portfolio/
- **Focus**: Responsive navigation, mobile adaptability, clean structure.`,

  'VIJAY-1326': `# 👋 Hi, I'm Vijay Sai Malla
### Software Developer • UI/UX Enthusiast • B.Tech Data Science Undergraduate

B.Tech student at Aditya Institute of Technology and Management (AITAM). Aspiring Full-Stack Developer building with C, C++, Java, JavaScript, MERN Stack, Figma, and Power BI.`
};

/**
 * Categorizes repositories into the 5 tree branches
 */
export function groupRepositoriesIntoBranches(repositories) {
  const branchMap = {};
  BRANCH_CATEGORIES.forEach(b => {
    branchMap[b.id] = {
      ...b,
      repositories: []
    };
  });

  repositories.forEach(repo => {
    const name = (repo.name || '').toLowerCase();
    let categoryId = 'other';

    if (name === 'restaura' || name === 'restaurant-application') {
      categoryId = 'react';
    } else if (name === 'hostel_outpass' || name.includes('outpass')) {
      categoryId = 'javascript';
    } else if (name === 'blisswebsite.io' || name === 'basic-portfolio') {
      categoryId = 'webdev';
    } else if (name === 'professional-portfolio') {
      categoryId = 'uiexperiments';
    } else if (name === 'vijay-1326') {
      categoryId = 'other';
    } else {
      if ((repo.language || '').toLowerCase() === 'javascript') {
        categoryId = 'javascript';
      } else if ((repo.language || '').toLowerCase() === 'css') {
        categoryId = 'webdev';
      }
    }

    if (branchMap[categoryId]) {
      branchMap[categoryId].repositories.push(repo);
    } else {
      branchMap['other'].repositories.push(repo);
    }
  });

  return Object.values(branchMap);
}
