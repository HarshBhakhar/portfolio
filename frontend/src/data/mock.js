// Mock data for Harsh Bhakhar's Portfolio

export const personalInfo = {
  name: "Harsh Bhakhar",
  title: "Full-Stack Web Developer",
  tagline: "Aspiring full-stack developer passionate about building modern, scalable web applications",
  email: "harshbhakhar@gmail.com",
  phone: "+91 9081316790",
  location: "Surat, India",
  github: "https://github.com/HarshBhakhar",
  linkedin: "https://linkedin.com/in/harshbhakhar",
  resumeUrl: "https://customer-assets.emergentagent.com/job_e60b0f78-eeea-42bd-9608-459b0b6495c1/artifacts/y49y48g2_Harsh-Bhakhar-Resume%20%282%29.pdf",
  bio: "I'm an MCA student and aspiring full-stack web developer with a strong foundation in React, Node.js, and modern web technologies. My journey in web development is driven by a passion for creating intuitive, scalable applications that solve real-world problems. I'm constantly learning and evolving, committed to mastering both frontend and backend development to contribute meaningfully to the tech industry."
};

export const skills = {
  languages: [
    { name: "JavaScript", level: 85 },
    { name: "HTML/CSS", level: 90 },
    { name: "Java", level: 75 },
    { name: "C", level: 70 },
    { name: "SQL", level: 80 }
  ],
  frontend: [
    { name: "React.js", level: 85 },
    { name: "Redux Toolkit", level: 80 },
    { name: "Tailwind CSS", level: 90 },
    { name: "Bootstrap", level: 85 },
    { name: "jQuery", level: 75 }
  ],
  backend: [
    { name: "Express.js", level: 75 },
    { name: "Node.js", level: 75 },
    { name: "MongoDB", level: 80 },
    { name: "MySQL", level: 75 },
    { name: "Appwrite", level: 70 }
  ],
  tools: [
    { name: "Git & GitHub", level: 80 },
    { name: "Figma", level: 70 },
    { name: "VS Code", level: 90 },
    { name: "Postman", level: 75 }
  ]
};

export const projects = [
  {
    id: 1,
    title: "Blog Website",
    description: "A full-featured blog platform with authentication, protected pages, and rich text editing. Built with Appwrite backend for seamless data management and image uploads.",
    technologies: ["React.js", "Redux Toolkit", "Tailwind CSS", "Appwrite"],
    features: [
      "User authentication (Signup/Signin)",
      "Protected pages and routes",
      "Visual rich text editor",
      "Image upload functionality",
      "Complete CRUD operations"
    ],
    github: "https://github.com/HarshBhakhar",
    demo: null,
    image: "https://images.unsplash.com/photo-1499750310107-5fef28a66643?w=800&q=80"
  },
  {
    id: 2,
    title: "iNootbook",
    description: "A comprehensive note-taking application with full CRUD functionality. Features secure authentication, session management, and an intuitive interface for managing personal notes.",
    technologies: ["React.js", "Express.js", "MongoDB", "Node.js"],
    features: [
      "Create, read, update, delete notes",
      "User authentication & authorization",
      "Session management",
      "RESTful API architecture",
      "Responsive design"
    ],
    github: "https://github.com/HarshBhakhar",
    demo: null,
    image: "https://images.unsplash.com/photo-1484480974693-6ca0a78fb36b?w=800&q=80"
  },
  {
    id: 3,
    title: "Todos - React App",
    description: "A dynamic and intuitive To-Do List application built with React. Features a clean UI for managing daily tasks with real-time updates and local storage persistence.",
    technologies: ["React.js", "CSS", "Local Storage"],
    features: [
      "Add, edit, delete tasks",
      "Mark tasks as complete",
      "Filter tasks by status",
      "Persistent storage",
      "Intuitive user interface"
    ],
    github: "https://github.com/HarshBhakhar",
    demo: null,
    image: "https://images.unsplash.com/photo-1484480974693-6ca0a78fb36b?w=800&q=80"
  }
];

export const experience = [
  {
    id: 1,
    title: "Frontend Developer Intern",
    company: "Arham Web Works",
    location: "Surat, India",
    duration: "December 2023 - March 2024",
    startDate: "2023-12",
    endDate: "2024-03",
    responsibilities: [
      "Developed responsive web applications using React.js and modern CSS frameworks",
      "Collaborated with design team to implement pixel-perfect UI components",
      "Optimized application performance and improved load times",
      "Participated in code reviews and implemented best practices",
      "Worked with RESTful APIs for data integration"
    ]
  }
];

export const education = [
  {
    id: 1,
    degree: "Master of Computer Application (MCA)",
    institution: "Dharmsinh Desai University",
    location: "Nadiad, India",
    duration: "2024 - 2026",
    startDate: "2024",
    endDate: "Present",
    description: "Pursuing advanced studies in computer applications with focus on full-stack development and software engineering."
  },
  {
    id: 2,
    degree: "Bachelor of Computer Application (BCA)",
    institution: "Veer Narmad South Gujarat University",
    location: "Surat, India",
    duration: "2021 - 2024",
    startDate: "2021",
    endDate: "2024",
    description: "Completed undergraduate studies with strong foundation in programming, web development, and database management."
  }
];

export const certifications = [
  {
    id: 1,
    name: "SQL (Basic)",
    issuer: "HackerRank",
    date: "2024",
    description: "Certified in basic SQL concepts including queries, joins, and database operations."
  }
];

export const socialLinks = [
  {
    name: "GitHub",
    url: "https://github.com/HarshBhakhar",
    icon: "github"
  },
  {
    name: "LinkedIn",
    url: "https://linkedin.com/in/harshbhakhar",
    icon: "linkedin"
  },
  {
    name: "Email",
    url: "https://mail.google.com/mail/?view=cm&to=harshbhakhar@gmail.com",
    icon: "mail"
  }
];
