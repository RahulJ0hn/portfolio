import React from "react";
import image1 from './recharga.png'
import image2 from './optisol.png'

function article_1() {
	return {
		date: "Jan 2024 – Present",
		title: "Software Developer (Full-Time) at OptiSol Business Solutions",
		description: "As a Software Engineer in the iBeam team at OptiSol, I build agents and tools to leverage modernisation and support developers — including test case generators, code migration systems, and developer automation platforms using React.js, FastAPI, and AWS Bedrock.",
		keywords: [
			"OptiSol",
			"Software Developer",
			"Automation",
			"Rahul",
			"Claude",
			"FastAPI",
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
						I work in <strong>iBeam</strong>, an internal product team at OptiSol that builds agents and tools to leverage modernisation and support developers. I've built tools like <strong>unit test case generators</strong> using LLMs, a PowerBuilder-to-React migration assistant, and document generation systems, all leveraging <strong>Claude (via AWS Bedrock)</strong>, <strong>FastAPI</strong>, and <strong>React.js</strong>. These tools streamlined repetitive tasks, increased code quality, and contributed to product delivery acceleration. I also contributed to internal DevEx enhancements and participated in AI prompt engineering for scalable logic handling.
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
		date: "Nov 2023 to Dec 2023",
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
