import HeroContent from "./HeroContent";
import "./Hero.css";

import DesktopVideo from "../../../assets/images/cover video.mp4";
import MobileVideo from "../../../assets/images/coverMob.mp4";

const Hero = () => {
    return (
        <section className="hero" id="home">

            {/* Desktop Video */}
            <video
                className="hero-video"
                src={DesktopVideo}
                autoPlay
                muted
                loop
                playsInline
            />

            {/* Mobile GIF */}
            
            <video
                className="hero-mobile-image"
                src={MobileVideo}
                autoPlay
                muted
                loop
                playsInline
            />

            <div className="hero-overlay"></div>

            <div className="page-container hero-container">
                <HeroContent
                    heading={
                        <>
                        Play Bold.
                        <br />
                        Play Clout.
                        </>
                    }
                    description="Gear up for every game. Discover quality cricket equipment designed for players who live and breathe cricket."
                    primaryButton={{
                        text: "Explore Collections",
                        link: "/shop"
                    }}
                    secondaryButton={{
                        text: "Our Story",
                        link: "/about-us"
                    }}
                />
            </div>

        </section>
    );
};

export default Hero;