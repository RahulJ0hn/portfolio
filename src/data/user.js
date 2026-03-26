const INFO = {
    main: {
        title: "Rahul John J | Portfolio",
        name: "Rahul John J",
        email: "rahuljohn1211@gmail.com",
        logo: "../logo.png",
    },
    socials: {
        github: "https://github.com/RahulJ0hn",
        linkedin: "https://linkedin.com/in/raon-j",
        leetcode: "https://leetcode.com/u/msdrahuljohn/",
    },
    homepage: {
        title: "Full-Stack AI Engineer.",
        description:
            "Software Engineer with 1.8+ years of experience at Optisol Business Solutions, designing and building scalable full-stack solutions across the entire SDLC. I specialise in the MERN stack, FastAPI, and Python microservices, with production experience in PostgreSQL, AWS, Docker, and CI/CD pipelines. Passionate about clean code, performance, and shipping software that genuinely works.",
    },
    about: {
        title: "I'm Rahul John J, based in Chennai, India.",
        description:
            "Software Engineer at Optisol Business Solutions with 1.8+ years of experience applying scientific and analytical methods to build and optimise scalable software solutions. I specialise in full-stack development across the MERN stack, FastAPI, and Python, with production experience in PostgreSQL, AWS (EC2, S3), Docker, and GitHub Actions CI/CD. I hold a B.E. in Electronics & Communication Engineering from St. Joseph's Institute of Technology, Chennai (May 2024). I enjoy writing clean, maintainable code, mentoring junior engineers, and solving real engineering problems — from redesigning query execution plans to building multi-agent AI systems.",
    },
    articles: {
        title: "Thinking in Systems: Notes from the Engineering Trenches",
        description:
            "Sharing my journey as a software engineer — from debugging microservices to designing APIs, building AI-powered tools, and leading code reviews.",
    },
    projects: [
        {
            title: "Agentic SQL Assistant",
            description:
                "Built a production-ready multi-agent LLM system that converts natural language to SQL, enabling non-technical users to query databases without writing a single line of SQL. Implemented structured error handling, automated testing, and monitoring for zero critical failures in live sessions.",
            preview: require("./preview_sql_agent.png"),
            gradient: "linear-gradient(135deg, #0a0820 0%, #1a0a4a 45%, #0d3060 75%, #00b07a 100%)",
            tech: ["Python", "FastAPI", "React.js", "TypeScript", "REST APIs", "LLM"],
            linkText: "Live Demo",
            link: "https://sql-agent-neon.vercel.app/",
            sourceCode: "https://github.com/RahulJ0hn/SQLAgent.git",
        },
        {
            title: "Intelligent Expense Tracker",
            description:
                "Full-stack expense tracking application with normalised PostgreSQL schemas, ACID-compliant transactions, secure authentication, and Jest unit tests. Designed for concurrent users with zero data integrity issues.",
            preview: require("./preview_expense_tracker.png"),
            gradient: "linear-gradient(135deg, #051520 0%, #0a2a3a 45%, #0d4a30 75%, #22c55e 100%)",
            tech: ["React.js", "Next.js", "TypeScript", "PostgreSQL", "Jest"],
            linkText: "Live Demo",
            link: "https://expense-trackerai-phi.vercel.app/",
            sourceCode: "https://github.com/RahulJ0hn/Expense-Tracker.git",
        },
        {
            title: "Clarifi – AI Web Monitor",
            description:
                "Full-stack AI tool that monitors website changes, generates smart summaries, and answers queries using Claude via AWS Bedrock. Built with React.js, FastAPI, Zustand, and Clerk.",
            gradient: "linear-gradient(135deg, #12042a 0%, #2a0a50 45%, #4a1060 75%, #a855f7 100%)",
            tech: ["React.js", "FastAPI", "AWS Bedrock", "Zustand", "Clerk"],
            linkText: "Live Demo",
            link: "https://clarifi-production-535f.up.railway.app/",
            sourceCode: "https://github.com/RahulJ0hn/Clarifi.git",
        },
        {
            title: "Laundry Service App (DOBBY)",
            description:
                "MERN stack laundry platform connecting users to local services. Schedule pickups, track orders, and manage deliveries — all from a single web app.",
            preview: require("./preview_dobby.png"),
            gradient: "linear-gradient(135deg, #041828 0%, #0a2a48 45%, #0d3a6a 75%, #38bdf8 100%)",
            tech: ["MongoDB", "Express.js", "React.js", "Node.js"],
            linkText: "View Project",
            link: "https://adorable-bombolone-905452.netlify.app/",
            sourceCode: "https://github.com/RahulJ0hn/DOBYFE.git",
        },
    ],
};

export default INFO;
