import React from "react";
import image1 from './recharga.png'
import image2 from './optisol.png'

function article_1() {
	return {
		date: "Jan 2024 – Present",
		title: "Agentic AI Engineer (Full-Time) at OptiSol Business Solutions",
		description: "Building production-grade multi-agent AI systems on the iBeam platform. Designing agent graphs, RAG pipelines, and agentic tool integrations using FastAPI, AWS Bedrock, Claude API, Qdrant, Redis, and MCP/A2A protocols.",
		keywords: [
			"OptiSol",
			"Agentic AI",
			"iBeam",
			"elsai",
			"Multi-Agent",
			"Rahul",
			"FastAPI",
			"AWS Bedrock",
			"MCP",
		],
		style: `
			.article-content {
				display: flex;
				flex-direction: column;
				align-items: center;
			}
			.randImage {
				display:flex;
				width:60vw;
				margin:10px;
				align-self: center;
				outline: 2px solid red;
			}
		`,
		body: (
			<React.Fragment>
				<div className="article-content">
					<div className="paragraph">
						I work on <strong>iBeam</strong> — a multi-agent AI product platform at OptiSol — built on the <strong>elsai</strong> in-house AI engineering stack. The elsai stack includes <strong>Agentkit</strong> (model-agnostic agent framework with multi-agent graphs, swarms, MCP, and A2A protocol support), <strong>elsai Core</strong> (embeddings, vector stores, RAG, ChromaDB), <strong>elsai ARMS</strong> (LLM observability — traces, cost, latency, evals), and <strong>elsai Instructions Manager</strong> (versioned prompt and skills management at runtime).
					</div>
					<div className="paragraph">
						In this role I design and ship full-lifecycle agentic systems: from agent graph architecture and tool integration, to production RAG pipelines, semantic caching with Redis, and observability instrumentation. My day-to-day stack spans <strong>FastAPI</strong>, <strong>React.js</strong>, <strong>AWS Bedrock</strong>, <strong>Claude API</strong>, <strong>ChromaDB</strong>, <strong>Redis (redisvl)</strong>, and <strong>Docker</strong> — with protocol-level work on MCP and A2A/ACP for agent-to-agent and agent-to-tool communication.
					</div>
					<a href="https://www.optisolbusiness.com/">Company Website</a>
					<img src={image2} alt="OptiSol Work" className="randImage" />
				</div>
			</React.Fragment>
		),
	};
}

function article_2() {
	return {
		date: "Dec 2023 – Feb 2024",
		title: "Full-Stack Developer (INTERNSHIP)",
		description: "As a Full Stack Intern at Recharga Chargine, I spearheaded the front end development efforts, utilizing React.js to craft a dynamic and intuitive website. Contributed directly to enhancing the company's digital presence in the sustainable energy sector. Exciting hands-on experience in a startup environment, driving innovation in electric battery technology.",
		keywords: [
			"Full Stack Developer",
			"Rahul",
			"Rahul John",
			"Recharga Chargine",
		],
		style: `
			.article-content {
				display: flex;
				flex-direction: column;
				align-items: center;
			}
			.randImage {
				display:flex;
				width:60vw;
				margin:10px;
				align-self: center;
				outline: 2px solid red;
			}
		`,
		body: (
			<React.Fragment>
				<div className="article-content">
					<div className="paragraph">
						During my internship at Recharga Chargine, I played a pivotal role in developing the company's B2B-focused website. My primary responsibility involved creating an engaging and user-friendly front end interface using React.js. This included designing and implementing features such as a newsletter subscription system, enabling users to receive regular updates directly to their email addresses. Additionally, I contributed to the creation of a captivating main page featuring animated elements to showcase the company's innovative battery solutions. Through this experience, I gained valuable insight into B2B web development and honed my skills in crafting dynamic digital experiences.
					</div>
					<a href="https://www.rechargachargine.com/">Official Site</a>
					<img src={image1} alt="Recharga" className="randImage" />
				</div>
			</React.Fragment>
		),
	};
}

const myArticles = [article_1, article_2];

export default myArticles;
