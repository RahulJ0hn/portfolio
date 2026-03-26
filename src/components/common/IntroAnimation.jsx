import React, { useEffect, useRef, useState } from "react";
import Logo from "./logo";
import "./styles/introAnimation.css";

const CHARGE_MS  = 1850;  // charging phase duration
const LAUNCH_MS  = 700;   // fires just before overlay finishes fading (730ms) — closes the gap

const IntroAnimation = ({ onComplete, targetRef }) => {
    const [phase, setPhase] = useState("charging"); // charging | launching | done
    const logoWrapRef = useRef(null);

    // ── Charging → Launching ───────────────────────────────────
    useEffect(() => {
        const t = setTimeout(() => setPhase("launching"), CHARGE_MS);
        return () => clearTimeout(t);
    }, []);

    // ── Launching: measure target, fire CSS transition, then done ──
    useEffect(() => {
        if (phase !== "launching") return;

        const wrap   = logoWrapRef.current;
        const target = targetRef?.current;

        if (wrap && target) {
            const tRect = target.getBoundingClientRect();
            const lRect = wrap.getBoundingClientRect();
            const dx = tRect.left + tRect.width  / 2 - (lRect.left + lRect.width  / 2);
            const dy = tRect.top  + tRect.height / 2 - (lRect.top  + lRect.height / 2);
            const sr = tRect.width / lRect.width;

            // Set transition first, then apply target transform on next two frames
            // (double rAF guarantees initial state is painted before transition fires)
            wrap.style.transition =
                "transform 0.48s cubic-bezier(0.16,1,0.3,1), opacity 0.16s ease 0.34s";
            requestAnimationFrame(() => {
                requestAnimationFrame(() => {
                    wrap.style.transform = `translate(${dx}px, ${dy}px) scale(${sr})`;
                    wrap.style.opacity   = "0";
                });
            });
        }

        const t = setTimeout(() => {
            setPhase("done");
            if (onComplete) onComplete();
        }, LAUNCH_MS);
        return () => clearTimeout(t);
    }, [phase, targetRef, onComplete]);

    if (phase === "done") return null;

    const charging = phase === "charging";

    return (
        <div className={`intro-overlay${!charging ? " intro-overlay-exit" : ""}`}
             aria-hidden="true">

            {/* Expanding energy rings */}
            {charging && (
                <div className="intro-rings">
                    <div className="intro-ring r1" />
                    <div className="intro-ring r2" />
                    <div className="intro-ring r3" />
                </div>
            )}

            {/* Floating bubbles */}
            {charging && (
                <div className="intro-bubbles">
                    {[0,1,2,3,4,5,6,7,8,9].map(i => (
                        <span key={i} className={`intro-bubble b${i}`} />
                    ))}
                </div>
            )}

            {/* Logo — centered during charge, flies to target on launch */}
            <div ref={logoWrapRef}
                 className={`intro-logo-wrap${charging ? " intro-logo-charging" : ""}`}>
                <Logo width={90} link={false} />
            </div>
        </div>
    );
};

export default IntroAnimation;
