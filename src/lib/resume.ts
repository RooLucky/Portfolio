/** About-section content, taken from Alro's resume. */
export const resume = {
  summary:
    "Full Stack Software Engineer with professional experience developing web and cross-platform applications for government and private-sector projects. I build RESTful APIs and work across the stack with modern frameworks and databases, delivering scalable, maintainable software and collaborating throughout the software development lifecycle. To keep pace with emerging technology, I've adapted AI into my everyday workflow, using tools like Claude Code, Codex and Grok to plan, build, debug and review code faster while keeping the quality high.",
  experience: [
    {
      role: "Full Stack Software Developer",
      company: "Quanby Solutions Inc.",
      period: "Aug 2024 – Present",
      highlights: [
        "Build enterprise web and mobile applications for business workflows.",
        "Design databases for management systems.",
        "Develop REST APIs with Node.js, Laravel and PostgreSQL.",
        "Ship UIs with React, Next.js and Tailwind CSS.",
      ],
    },
  ],
  education: [
    {
      degree: "BS in Information Technology",
      school: "Divine Word College of Legazpi",
      period: "Major in Web Development · Graduated 2024",
      notes: ["Dean’s Lister", "Completed capstone project"],
    },
    {
      degree: "Senior High School, TVL – ICT (Computer Systems Servicing)",
      school: "Tabaco National High School",
      period: "2-year Senior High School · Graduated 2020",
      notes: ["NC II Networking holder"],
    },
  ],
  // AI tools mentioned in the About intro.
  aiTools: ["Claude Code", "Codex", "Grok"],
  // Systems built at Quanby Solutions (from the resume's Projects list).
  systems: [
    { name: "Headless Content Management System", short: "CMS", description: "A headless CMS with its own admin UI: administrators manage website content, announcements and media assets, and any frontend pulls the content through an API." },
    { name: "Inventory Management System", short: "IMS", description: "Monitors stocks, suppliers, products and transactions, with reporting and tracking workflows." },
    { name: "Attendance Management System", short: "AMS", description: "Digital attendance monitoring that tracks employee or student attendance records and reports." },
    { name: "Civil Registry Information System", short: "CRIS", description: "Manages and organizes civil records such as birth, marriage and death certificates." },
    { name: "Document Management System", short: "DMS", description: "A secure platform for digital file organization and workflow management." },
    { name: "Ticketing Management System", short: "TMS", description: "Creates, assigns and tracks support tickets from request to resolution, with status updates and reporting." },
    { name: "Event Management System", short: "EMS", description: "Handles event registrations, scheduling and participant coordination." },
    { name: "Learning Management System", short: "LMS", description: "Supports online learning modules and educational content delivery." },
    { name: "Remove Background", short: "RBG", description: "An AI-powered background removal tool using OpenAI image models, with a Next.js frontend and Python backend." },
  ],
  certifications: [
    { name: "Introduction to Claude Code", issuer: "Claude", date: "Aug 2026", pdf: "/certificates/claude.pdf" },
    { name: "Azure: Create a Virtual Machine and Deploy a Web Server", issuer: "Microsoft Azure", date: "Oct 2026", pdf: "/certificates/azure.pdf" },
    { name: "Microsoft AI & ML Engineering", issuer: "Microsoft", date: "Oct 2026", pdf: "/certificates/microsoft-ai-ml.pdf" },
    { name: "Google Project Management: Professional Certificate", issuer: "Google", date: "Oct 2026", pdf: "/certificates/google-pm.pdf" },
    { name: "IBM Data Analyst Professional Certificate", issuer: "IBM", date: "Oct 2026", pdf: "/certificates/ibm.pdf" },
    { name: "Competency in Data Analysis Essentials", issuer: "CompTIA", date: "Oct 2026", pdf: "/certificates/comptia.pdf" },
    { name: "WordPress for Beginners", issuer: "WordPress", date: "Oct 2026", pdf: "/certificates/wordpress.pdf" },
  ],
} as const;
