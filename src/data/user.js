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
        title: "Agentic AI Engineer.",
        description:
            "AI Engineer with 2.5+ years of experience at OptiSol Business Solutions, building production-grade agentic AI systems on the iBeam platform. I specialise in multi-agent architectures, RAG pipelines, MCP/A2A protocols, and full-stack AI product delivery using FastAPI, React, and AWS Bedrock. Passionate about shipping AI that genuinely works in production.",
    },
    about: {
        title: "I'm Rahul John J, based in Chennai, India.",
        description:
            "Agentic AI Engineer at OptiSol Business Solutions with 2.5+ years of experience building production-grade AI systems. I work on iBeam — a multi-agent AI product platform — designing and shipping multi-agent systems, RAG pipelines, and agentic tool integrations. My stack spans FastAPI, React.js/Next.js, AWS Bedrock, Claude API, ChromaDB, Qdrant, Redis, and Docker. I've shipped full-lifecycle AI products end-to-end: from hybrid search RAG with Cohere reranking and semantic caching, to LLM observability with Langfuse and RAGAS evals. I hold a B.E. in Electronics & Communication Engineering from St. Joseph's Institute of Technology, Chennai (May 2024).",
    },
    articles: {
        title: "Building in AI: Notes from the Engineering Trenches",
        description:
            "Sharing my journey as an AI engineer — from multi-agent architectures and RAG pipelines to agentic protocols, deep learning experiments, and lessons from shipping AI to production.",
    },
    projects: [
        {
            title: "Production RAG Chat System",
            description:
                "End-to-end production RAG system with hybrid dense+sparse search (Qdrant), Cohere reranking, two-layer semantic caching (Redis), and SSE streaming. Achieved 38% relevancy improvement and 45% LLM call reduction. Deployed on Google Cloud (Docker + nginx + CI/CD) with a Next.js frontend on Vercel.",
            gradient: "linear-gradient(135deg, #0a0820 0%, #1a0a4a 45%, #0d3060 75%, #00b07a 100%)",
            tech: ["FastAPI", "Next.js", "Qdrant", "Redis", "Cohere", "AWS S3", "Langfuse", "Docker"],
            linkText: "Live Demo",
            link: "https://rag-frontend-olive.vercel.app",
            sourceCode: "https://github.com/RahulJ0hn/rag-chat-system",
        },
        {
            title: "MNIST Digit Predictor",
            description:
                "Full-stack digit recognition app built on a trained ANN/CNN model. FastAPI backend serves the model as a REST API; React frontend lets users draw a digit on a canvas and displays the live prediction with confidence scores across all 10 digit classes.",
            gradient: "linear-gradient(135deg, #051520 0%, #0a2a3a 45%, #0d4a30 75%, #6366f1 100%)",
            tech: ["Python", "FastAPI", "React.js", "TensorFlow/Keras", "MNIST"],
            linkText: "View Code",
            link: "https://github.com/RahulJ0hn/NumberPredictionModel",
            sourceCode: "https://github.com/RahulJ0hn/NumberPredictionModel",
        },
        {
            title: "Agentic SQL Assistant",
            description:
                "Production-ready multi-agent LLM system that converts natural language to SQL, enabling non-technical users to query databases without writing a single line of SQL. Includes structured error handling, automated testing, and live monitoring.",
            preview: require("./preview_sql_agent.png"),
            gradient: "linear-gradient(135deg, #12042a 0%, #2a0a50 45%, #4a1060 75%, #a855f7 100%)",
            tech: ["Python", "FastAPI", "React.js", "TypeScript", "LLM", "REST APIs"],
            linkText: "Live Demo",
            link: "https://sql-agent-neon.vercel.app/",
            sourceCode: "https://github.com/RahulJ0hn/SQLAgent.git",
        },
    ],
};

export default INFO;
