export const experiences = [
  {
    title: "Software Engineer Trainee",
    company: "PeopleStrong",
    period: "August 2025 - Present",
    description:
      "Currently working as a Software Engineer Trainee, focusing on full-stack development. Utilizing Angular, Node.js, MariaDB, and TailwindCSS to build and maintain web applications, enhancing both frontend interactivity and backend performance.",
    type: "internship",
  },
  {
    title: "Full Stack Developer",
    company: "Xellerate",
    period: "November 2024 - Present",
    description:
      "Currently working on a platform that involves both frontend and backend development. Utilized React, Node.js, and PostgreSQL to build and maintain scalable web applications, focusing on creating a seamless user experience and optimizing server-side performance.",
    type: "internship",
  },
  {
    title: "Frontend Developer",
    company: "Zenith Excelecia",
    period: "June 2023 - August 2023",
    description:
      "Developed responsive and dynamic web pages using HTML, CSS, and JavaScript. Collaborated closely with the design team to implement UI/UX improvements.",
    type: "internship",
  },
];

export const techStack = [
  // Frontend Basics
  { id: "html", tech: "HTML5", image: "/html_5.png" },
  { id: "css", tech: "CSS3", image: "/css.png" },
  { id: "js", tech: "JavaScript", image: "/javascript.png" },

  // Styling / UI
  { id: "tailwind", tech: "Tailwind CSS", image: "/tailwindcss.png" },

  // Frontend Frameworks
  { id: "reactjs", tech: "React.js", image: "/react.png" },
  { id: "nextjs", tech: "Next.js", image: "/nextjs.png" },

  // Backend
  { id: "nodejs", tech: "Node.js", image: "/node.png" },
  { id: "express", tech: "Express.js", image: "/express.png" },

  // Databases
  { id: "mongodb", tech: "MongoDB", image: "/mongodb.png" },
  { id: "mysql", tech: "MySQL", image: "/mysql.png" },

  // Tools / Others
  { id: "postman", tech: "Postman", image: "/Postman.png" },
  { id: "github", tech: "Git & GitHub", image: "/GitHub.png" },
];

export const projects = [
  {
    title: "Amazon Price Tracker",
    description:
      "Track amazon product prices in real time and get notified when the price drops through email notification.",
    technologies: [
      "Next.js",
      "TailwindCSS",
      "Node.js",
      "Rainforest API",
      "JWT",
      "MongoDB",
      "Nodemailer",
    ],
    image: "/projects/amazon-price-tracker.png",

    liveLink: " https://github.com/tamannamalik16/Amazon-Price-Tracker",
  },
  {
    title: "Blogging Application",
    description:
      "A simple blogging platform with authentication, allowing users to create, edit, and share blog posts.",
    technologies: [
      "React.js",
      "TailwindCSS",
      "Node.js",
      "Express.js",
      "REST APIs",
    ],
    image: "/projects/blog-ss.png",

    liveLink: "https://react-blog-project-indol.vercel.app",
  },
  {
    title: "NEWSWAVE",
    description:
      "Newswave is a dynamic news application that provides users with the latest news articles from various categories and sources. Built using React.js for the frontend and Node.js for the backend, it fetches real-time news data from the NewsAPI. allowing users to easily navigate through different news sections such as technology, sports, entertainment, and more. Users can also search for specific news topics and read detailed articles within the app.",
    technologies: [
      "React.js",
      "TailwindCSS",
      "NewsAPI",
      "React Router DOM",
      "React Icons",
    ],
    image: "/projects/Newswave.png",

    liveLink: "https://news-wave-project.vercel.app/",
  },
  {
    title: "NovaChat-Chatbot",
    description:
      "NovaChat is a react chatbot build using Gemini API , provide user with human-like conversations with ai intelligence , minimal & responsive ui, context based replies to the user queries. ",
    technologies: ["React", "plain css", "Google Gemini Api", "Node.js"],
    image: "/projects/chatbot.png",

    liveLink: "https://novachatbot-rb8x.onrender.com/",
  },
  {
    title: "Notezipper",
    description:
      "Notezipper is a platform where user can safely save their notes, with full authentication to their sensitive data through creating account and CRUD operations for managing personal notes.",
    technologies: [
      "React",
      "Node",
      "Express.js",
      "Mongo database",
      "Bootstrap css",
    ],
    image: "/projects/notezipper.png",
    liveLink: "https://notezipper-8hva.onrender.com",
  },
  {
    title: "Wanderlust- airbnb clone",
    description:
      "Wanderlust is a full mern accomodation booking platform with user authentication, location based listing using maps, CRUD functionality for property management. ",
    technologies: ["Node.js", "Express.js", "plain CSS", "REST APIs"],
    image: "/projects/wanderlust.png",

    liveLink: "https://wanderlust-project-b7l3.onrender.com/",
  },
];
