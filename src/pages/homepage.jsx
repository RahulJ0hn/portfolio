import React, { useState, useEffect, useRef } from "react";
import { Helmet } from "react-helmet";
import downloadImg from './download.png';
import { faMailBulk, faCode } from "@fortawesome/free-solid-svg-icons";
import { FontAwesomeIcon } from "@fortawesome/react-fontawesome";
import {
    faGithub,
    faLinkedin,
} from "@fortawesome/free-brands-svg-icons";
import Profile from './Profile.png';
import Logo from "../components/common/logo";
import Footer from "../components/common/footer";
import NavBar from "../components/common/navBar";
import IntroAnimation from "../components/common/IntroAnimation";
import Article from "../components/homepage/article";
import Works from "../components/homepage/works";
import AllProjects from "../components/projects/allProjects";

import INFO from "../data/user";
import SEO from "../data/seo";
import myArticles from "../data/articles";

import "./styles/homepage.css";

const Homepage = () => {
    const [stayLogo, setStayLogo]       = useState(false);
    const [logoSize, setLogoSize]       = useState(80);
    const [oldLogoSize, setOldLogoSize] = useState(80);

    // Skip intro on repeated visits within the same browser session
    const introAlreadyPlayed = sessionStorage.getItem("introPlayed") === "true";
    const [introComplete, setIntroComplete] = useState(introAlreadyPlayed);
    const [showProfileSpring, setShowProfileSpring] = useState(false);
    const [springOrigin, setSpringOrigin]           = useState(null);

    const logoContainerRef = useRef(null);
    const profileWrapRef   = useRef(null);

    const handleIntroComplete = () => {
        sessionStorage.setItem("introPlayed", "true");

        // Compute origin for mobile crumpled-paper spring (synchronous — DOM is stable)
        let origin = null;
        if (logoContainerRef.current && profileWrapRef.current) {
            const lr = logoContainerRef.current.getBoundingClientRect();
            const pr = profileWrapRef.current.getBoundingClientRect();
            origin = {
                x: `${lr.left + lr.width  / 2 - (pr.left + pr.width  / 2)}px`,
                y: `${lr.top  + lr.height / 2 - (pr.top  + pr.height / 2)}px`,
                s: lr.width / pr.width,
            };
        }

        // Batch all state updates into one render
        setSpringOrigin(origin);
        setShowProfileSpring(true);
        setIntroComplete(true);
    };

    useEffect(() => {
        window.scrollTo(0, 0);
    }, []);

    useEffect(() => {
        const handleScroll = () => {
            let scroll = Math.round(window.pageYOffset, 2);
            let newLogoSize = 80 - (scroll * 4) / 10;

            if (newLogoSize < oldLogoSize) {
                if (newLogoSize > 40) {
                    setLogoSize(newLogoSize);
                    setOldLogoSize(newLogoSize);
                    setStayLogo(false);
                } else {
                    setStayLogo(true);
                }
            } else {
                setLogoSize(newLogoSize);
                setStayLogo(false);
            }
        };

        window.addEventListener("scroll", handleScroll);
        return () => window.removeEventListener("scroll", handleScroll);
    }, [logoSize, oldLogoSize]);

    const currentSEO = SEO.find((item) => item.page === "home");

    // Logo is always opacity 1 — the solid overlay hides it during the intro.
    // The overlay fading IS the reveal. No opacity juggling needed.
    const logoStyle = {
        display: "flex",
        position: stayLogo ? "fixed" : "relative",
        top: stayLogo ? "3vh" : "auto",
        zIndex: 999,
        border:       stayLogo ? "1px solid rgba(0,229,160,0.3)" : "none",
        borderRadius: stayLogo ? "50%" : "none",
        boxShadow:    stayLogo ? "0 0 20px rgba(0,229,160,0.2)" : "none",
    };

    // CSS custom properties passed to the profile wrapper for the mobile spring origin
    const profileWrapperStyle = (showProfileSpring && springOrigin) ? {
        "--spring-ox": springOrigin.x,
        "--spring-oy": springOrigin.y,
        "--spring-os": springOrigin.s,
    } : {};

    // intro-pending: suppresses all content animations until intro finishes
    // content-revealed: triggers fresh staggered animations after intro
    const containerClass = introComplete ? "homepage-container content-revealed"
                                         : "homepage-container intro-pending";

    return (
        <React.Fragment>
            <Helmet>
                <title>{INFO.main.title}</title>
                <meta name="description" content={currentSEO.description} />
                <meta name="keywords" content={currentSEO.keywords.join(", ")} />
            </Helmet>

            {!introComplete && (
                <IntroAnimation
                    onComplete={handleIntroComplete}
                    targetRef={logoContainerRef}
                />
            )}

            <div className="page-content">
                <div className="hero-bg">
                    <div className="hero-orb hero-orb-1"></div>
                    <div className="hero-orb hero-orb-2"></div>
                </div>
                <NavBar active="home" />
                <div className="content-wrapper">
                    {/* Logo lives outside homepage-container so it's not suppressed */}
                    <div className="homepage-logo-container">
                        <div style={logoStyle} ref={logoContainerRef}>
                            <Logo width={logoSize} link={false} />
                        </div>
                    </div>

                    <div className={containerClass}>
                        <div className="homepage-first-area">
                            <div className="homepage-first-area-left-side">
                                <div className="title homepage-title">
                                    {INFO.homepage.title}
                                </div>
                                <div className="subtitle homepage-subtitle">
                                    {INFO.homepage.description}
                                </div>
                            </div>

                            {/* spring-active cancels parent fadeUp on mobile so
                                the crumpled-paper animation owns the reveal */}
                            <div className={`homepage-first-area-right-side${showProfileSpring ? " spring-active" : ""}`}>
                                <div className="homepage-image-container">
                                    <div
                                        ref={profileWrapRef}
                                        className={`homepage-image-wrapper${showProfileSpring ? " profile-spring" : ""}`}
                                        style={profileWrapperStyle}
                                    >
                                        <img
                                            src={Profile}
                                            alt="about"
                                            className="homepage-image"
                                        />
                                    </div>
                                </div>
                            </div>
                        </div>

                        <div className="homeIcon">
                            <div className="homepage-socials">
                                <a href={INFO.socials.github} target="_blank" rel="noopener noreferrer">
                                    <FontAwesomeIcon icon={faGithub} className="homepage-social-icon" />
                                </a>
                                <a href={INFO.socials.linkedin} target="_blank" rel="noopener noreferrer">
                                    <FontAwesomeIcon icon={faLinkedin} className="homepage-social-icon" />
                                </a>
                                <a href={INFO.socials.leetcode} target="_blank" rel="noopener noreferrer" title="LeetCode">
                                    <FontAwesomeIcon icon={faCode} className="homepage-social-icon" />
                                </a>
                                <a href={`mailto:${INFO.main.email}`} target="_blank" rel="noopener noreferrer">
                                    <FontAwesomeIcon icon={faMailBulk} className="homepage-social-icon" />
                                </a>
                            </div>
                            <div>
                                <button className="resumeButton">
                                    <a className="inBtn" href="https://drive.google.com/file/d/1HvSalevuWNl0geqHLb0JfjrVU4WVAuRC/view?usp=sharing" target="_blank" rel="noopener noreferrer">
                                        <img className="downloadIcon" src={downloadImg} alt="download" />
                                        <h4 className="inTxt">Resume</h4>
                                    </a>
                                </button>
                            </div>
                        </div>

                        <div className="homepage-projects">
                            <AllProjects />
                        </div>

                        <div className="homepage-after-title">
                            <div className="homepage-articles">
                                {myArticles.map((article, index) => (
                                    <div className="homepage-article" key={(index + 1).toString()}>
                                        <Article
                                            key={(index + 1).toString()}
                                            date={article().date}
                                            title={article().title}
                                            description={article().description}
                                            link={"/article/" + (index + 1)}
                                        />
                                    </div>
                                ))}
                            </div>

                            <div className="homepage-works">
                                <Works />
                            </div>
                        </div>

                        <div className="page-footer">
                            <Footer />
                        </div>
                    </div>
                </div>
            </div>
        </React.Fragment>
    );
};

export default Homepage;
