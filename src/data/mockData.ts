export const mockProfile = {
  name: "Priyanshu Yadav",
  title: "Senior Full Stack Engineer",
  subtitle: "Crafting high-performance web applications & scalable cloud solutions with modern technologies.",
  bio: "Senior Software Engineer with 15+ years of experience designing, building, and deploying robust full-stack applications. Specialized in Node.js, React, cloud architectures, and database systems. Passionate about writing clean, maintainable code, optimizing system performance, and mentoring engineering teams.",
  email: "alex.Yadav.dev@example.com",
  phone: "+1 (555) 019-2834",
  location: "San Francisco, CA (Open to Remote)",
  resumeUrl: "/assets/resume.pdf",
  avatarUrl: "https://images.unsplash.com/photo-1534528741775-53994a69daeb?auto=format&fit=crop&w=300&h=300&q=80",
  socialLinks: {
    github: "https://github.com",
    linkedin: "https://linkedin.com",
    twitter: "https://twitter.com",
    medium: "https://medium.com",
    stackoverflow: "https://stackoverflow.com"
  },
  experienceYears: 15,
  completedProjects: 120,
  happyClients: 85,
  experience: [
    {
      id: "exp1",
      role: "Lead Full Stack Architect",
      company: "InnovateTech Solutions",
      period: "2021 - Present",
      description: "Directing technical architecture for a high-traffic microservices-based SaaS platform. Leading a team of 8 engineers. Re-architected legacy backend services to Node.js / Express and NestJS, reducing API response times by 40% and infrastructure costs by 25%. Implemented robust CI/CD pipelines and orchestrated Docker containers using Kubernetes.",
      technologies: ["Node.js", "Express", "TypeScript", "React", "MongoDB", "Docker", "AWS"]
    },
    {
      id: "exp2",
      role: "Senior Software Engineer",
      company: "CloudVantage Labs",
      period: "2016 - 2021",
      description: "Designed and developed scalable backend RESTful APIs and real-time data streaming microservices. Created reactive dashboards using React and Tailwind CSS. Managed relational PostgreSQL databases and optimized complex queries, improving reporting engine speeds by 60%. Integrated various third-party payment, authentication, and communication gateways.",
      technologies: ["JavaScript", "Express.js", "PostgreSQL", "Redis", "Angular", "GCP"]
    },
    {
      id: "exp3",
      role: "Full Stack Developer",
      company: "WebCraft Studio",
      period: "2011 - 2016",
      description: "Built responsive client-facing e-commerce applications, content management systems, and interactive portfolios. Handled end-to-end development, client consultation, database design, and hosting. Collaborated with UI/UX designers to deliver high-quality web assets complying with strict accessibility and SEO standards.",
      technologies: ["HTML5/CSS3", "jQuery", "PHP", "MySQL", "Node.js", "Bootstrap"]
    }
  ],
  education: [
    {
      id: "edu1",
      degree: "M.S. in Computer Science & Engineering",
      school: "Stanford University",
      period: "2009 - 2011",
      description: "Specialization in Software Systems and Distributed Databases. Graduated with Honors."
    },
    {
      id: "edu2",
      degree: "B.S. in Computer Science",
      school: "University of California, Berkeley",
      period: "2005 - 2009",
      description: "Core focus on Algorithms, Data Structures, Web Development, and Database Management."
    }
  ]
};

export const mockSkills = [
  // Frontend
  { name: "React & Next.js", percentage: 95, category: "frontend", icon: "Code" },
  { name: "TypeScript / JavaScript (ES6+)", percentage: 98, category: "frontend", icon: "Code" },
  { name: "HTML5 & CSS3 (Modern)", percentage: 95, category: "frontend", icon: "Layout" },
  { name: "Tailwind CSS & SASS", percentage: 92, category: "frontend", icon: "Paintbrush" },
  
  // Backend
  { name: "Node.js & Express.js", percentage: 96, category: "backend", icon: "Database" },
  { name: "Mongoose & MongoDB", percentage: 90, category: "backend", icon: "Server" },
  { name: "RESTful & GraphQL APIs", percentage: 94, category: "backend", icon: "Radio" },
  { name: "SQL (PostgreSQL / MySQL)", percentage: 88, category: "backend", icon: "Database" },
  
  // DevOps & Cloud
  { name: "Docker & Containerization", percentage: 85, category: "devops", icon: "Cpu" },
  { name: "AWS & Google Cloud Platform", percentage: 82, category: "devops", icon: "Cloud" },
  { name: "CI/CD (GitHub Actions, Jenkins)", percentage: 88, category: "devops", icon: "GitBranch" },
  { name: "Linux System Administration", percentage: 80, category: "devops", icon: "Terminal" },
  
  // Tools & Professional
  { name: "Git & Version Control", percentage: 95, category: "tools", icon: "GitPullRequest" },
  { name: "System Architecture & MVC", percentage: 92, category: "tools", icon: "Layers" },
  { name: "Figma & UI/UX Principles", percentage: 78, category: "tools", icon: "Framer" },
  { name: "Agile/Scrum Leadership", percentage: 85, category: "tools", icon: "Users" }
];

export const mockProjects = [
  {
    title: "Enterprise E-Commerce Cloud Platform",
    description: "A production-ready full-stack e-commerce marketplace featuring secure payment gateways, inventory management, user profiles, order tracking, and administrative dashboards. Powered by Express, MongoDB, and React.",
    image: "https://images.unsplash.com/photo-1563013544-824ae1d704d3?auto=format&fit=crop&w=600&h=400&q=80",
    technologies: ["Node.js", "Express", "MongoDB", "React", "Stripe API", "Tailwind CSS"],
    demoUrl: "#",
    githubUrl: "https://github.com",
    category: "web",
    featured: true,
    order: 1
  },
  {
    title: "AI-Powered Real-time Analytics Dashboard",
    description: "An advanced business intelligence dashboard integrating machine learning algorithms to visualize predictive customer churn analytics. Features real-time WebSocket data streaming and fully responsive custom SVG charting layouts.",
    image: "https://images.unsplash.com/photo-1551288049-bebda4e38f71?auto=format&fit=crop&w=600&h=400&q=80",
    technologies: ["Node.js", "Express", "TypeScript", "D3.js", "WebSockets", "Python API"],
    demoUrl: "#",
    githubUrl: "https://github.com",
    category: "ai",
    featured: true,
    order: 2
  },
  {
    title: "Collaborative Agile Kanban Workspace",
    description: "A real-time workspace for developers and product owners to coordinate agile boards, chat, create issues, track progress with Gantt charts, and integrated Google Calendar sync features.",
    image: "https://images.unsplash.com/photo-1611224923853-80b023f02d71?auto=format&fit=crop&w=600&h=400&q=80",
    technologies: ["TypeScript", "Express", "MongoDB", "React", "Socket.io", "Tailwind"],
    demoUrl: "#",
    githubUrl: "https://github.com",
    category: "web",
    featured: false,
    order: 3
  },
  {
    title: "Secure Encrypted Instant Messaging Suite",
    description: "A lightweight mobile-responsive chat application supporting end-to-end user message encryption, media file shares, typing indicators, and user presence notifications with full offline support.",
    image: "https://images.unsplash.com/photo-1611746872915-64382b5c76da?auto=format&fit=crop&w=600&h=400&q=80",
    technologies: ["React Native", "Node.js", "Socket.io", "WebCrypto API", "MongoDB"],
    demoUrl: "#",
    githubUrl: "https://github.com",
    category: "mobile",
    featured: false,
    order: 4
  }
];

export const mockContactSubmissions: any[] = [];
