import React from "react";
import { faBriefcase } from "@fortawesome/free-solid-svg-icons";

import Card from "../common/card";
import Recharga from '../../data/recharga.png';
import Optisol from '../../data/optisol.png';
import "./styles/works.css";

const Works = () => {
	return (
		<div className="works">
			<Card
				icon={faBriefcase}
				title="Work Experience"
				body={
					<div className="works-body">
						<div className="work">
							<img
								src={Optisol}
								alt="Optisol Business Solutions"
								className="work-image"
							/>
							<div className="work-title">Optisol Business Solutions</div>
							<div className="work-subtitle">
								Software Engineer · iBeam Team
							</div>
							<div className="work-duration">July 2024 – Present</div>
						</div>

						<div className="work">
							<img
								src={Recharga}
								alt="Recharga Charging"
								className="work-image"
							/>
							<div className="work-title">Recharga Charging</div>
							<div className="work-subtitle">
								Software Developer Intern
							</div>
							<div className="work-duration">Dec 2023 – Feb 2024</div>
						</div>
					</div>
				}
			/>
		</div>
	);
};

export default Works;
