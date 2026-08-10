const resume = {
  personalInfo: {
    name: "Shyam Singh",
    email: "shyamsingh.dev@gmail.com",
    phone: "+91 9876543210",
    location: "Uttar Pradesh, India",
    linkedin: "https://linkedin.com/in/shyamsingh",
    github: "https://github.com/shyamsingh",
    portfolio: "https://shyamsingh.vercel.app",
  },

  summary: `
MERN Stack Developer with hands-on experience in building responsive 
and scalable full-stack web applications using React.js, Node.js, 
Express.js, and MongoDB. Skilled in REST APIs, authentication, 
state management, and modern UI development. Passionate about 
problem-solving and creating user-friendly applications.
`,

  skills: {
    frontend: [
      "React.js",
      "Redux Toolkit",
      "JavaScript",
      "HTML5",
      "CSS3",
      "Tailwind CSS",
      "Bootstrap",
      "Chart.js",
    ],

    backend: [
      "Node.js",
      "Express.js",
      "REST API",
      "JWT Authentication",
      "Socket.io",
    ],

    database: [
      "MongoDB",
      "Mongoose",
      "MySQL",
    ],

    tools: [
      "Git",
      "GitHub",
      "Postman",
      "VS Code",
      "Render",
      "Vercel",
      "Netlify",
    ],
  },

  experience: [
    {
      company: "Sampark Software Pvt Ltd",
      role: "Frontend Developer Intern",
      duration: "Jan 2025 - Jun 2025",

      responsibilities: [
        "Developed responsive dashboard interfaces using React.js and Tailwind CSS.",
        "Integrated REST APIs for dynamic data rendering and analytics.",
        "Created reusable UI components for scalable frontend architecture.",
        "Implemented Chart.js graphs for data visualization.",
        "Worked with team using Git and GitHub for version control.",
      ],
    },
  ],

  projects: [
    {
      title: "AI Interview Platform",

      techStack: [
        "React.js",
        "Node.js",
        "Express.js",
        "MongoDB",
        "Gemini API",
      ],

      description: `
Developed an AI-powered interview preparation platform where users can 
select job roles and generate AI-based interview questions, resume summaries, 
and self introductions. Integrated Gemini API for intelligent content generation.
`,

      features: [
        "AI-generated interview questions",
        "Resume summary generation",
        "Authentication with JWT",
        "Responsive UI",
        "Role-based interview preparation",
      ],

      github: "https://github.com/shyamsingh/ai-interview",
      live: "https://ai-interview.vercel.app",
    },

    {
      title: "MERN Expense Tracker",

      techStack: [
        "MongoDB",
        "Express.js",
        "React.js",
        "Node.js",
        "Chart.js",
      ],

      description: `
Built a full-stack expense management system to track income and expenses 
with analytics dashboard and charts.
`,

      features: [
        "Add/Edit/Delete transactions",
        "Expense analytics dashboard",
        "JWT authentication",
        "Monthly expense charts",
        "Responsive design",
      ],

      github: "https://github.com/shyamsingh/expense-tracker",
      live: "https://expense-tracker.vercel.app",
    },

    {
      title: "Job Portal Application",

      techStack: [
        "React.js",
        "Node.js",
        "MongoDB",
        "Express.js",
      ],

      description: `
Created a job portal platform where recruiters can post jobs and candidates 
can apply with resume uploads and profile management.
`,

      features: [
        "Job posting system",
        "Resume upload",
        "User authentication",
        "Application tracking",
        "Search and filter jobs",
      ],

      github: "https://github.com/shyamsingh/job-portal",
      live: "https://job-portal.vercel.app",
    },
  ],

  education: [
    {
      degree: "Master of Computer Applications (MCA)",
      college: "GLA University",
      duration: "2024 - 2026",
      cgpa: "8.2 CGPA",
    },

    {
      degree: "Bachelor of Science (B.Sc)",
      college: "XYZ College",
      duration: "2021 - 2024",
      percentage: "75%",
    },
  ],

  certifications: [
    "MERN Stack Development",
    "JavaScript Advanced Concepts",
    "React.js Certification",
    "Node.js and Express.js",
  ],

  achievements: [
    "Solved 300+ DSA problems on coding platforms.",
    "Built multiple full-stack MERN applications.",
    "Completed 6-month frontend internship.",
  ],
};

const jobDescription = `
We are looking for a passionate MERN Stack Developer to join our 
development team. The candidate should have strong knowledge of 
React.js, Node.js, Express.js, and MongoDB with the ability to build 
scalable and responsive web applications.

Responsibilities:
- Develop and maintain full-stack web applications.
- Build reusable frontend components using React.js.
- Design RESTful APIs using Node.js and Express.js.
- Integrate MongoDB databases and optimize queries.
- Collaborate with UI/UX designers and backend developers.
- Debug and improve application performance.
- Write clean and maintainable code.

Required Skills:
- Strong knowledge of JavaScript ES6+.
- Experience with React.js and Redux Toolkit.
- Knowledge of Node.js and Express.js.
- Experience with MongoDB and Mongoose.
- Understanding of REST APIs.
- Familiarity with Git and GitHub.
- Basic understanding of authentication using JWT.

Preferred Skills:
- Experience with Tailwind CSS.
- Knowledge of deployment platforms like Vercel and Render.
- Understanding of Chart.js or data visualization libraries.
- Basic DSA and problem-solving skills.

Qualification:
- B.Tech / BCA / MCA / Computer Science related degree.
- Freshers and interns with strong projects can apply.

Job Type:
- Full Time

Location:
- Remote / Hybrid

Salary:
- ₹4 LPA - ₹8 LPA
`;

const selfDescription = `
Hi, my name is Shyam Singh. I am a MERN Stack Developer with hands-on 
experience in building full-stack web applications using React.js, 
Node.js, Express.js, and MongoDB.

I have worked on multiple real-world projects such as an AI Interview 
Platform, Expense Tracker, and Job Portal Application where I implemented 
authentication systems, REST APIs, dashboards, and responsive user interfaces.

I completed a 6-month frontend development internship where I worked on 
React.js applications, API integration, and data visualization using Chart.js.

I am passionate about problem-solving, learning new technologies, and 
building scalable and user-friendly applications. I enjoy working in 
team environments and continuously improving my development skills.

My strengths include quick learning, clean coding practices, teamwork, 
and the ability to adapt to new technologies efficiently.
`;

module.exports = {
    resume,
    jobDescription,
    selfDescription,
    
}