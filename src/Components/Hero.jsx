import React, { useEffect } from "react";
import { NavLink } from "react-router-dom";
import AOS from "aos";
import "aos/dist/aos.css";
import "../assets/Style/hero.css";
import fr1 from '../assets/Image/f11.png';
import fr2 from '../assets/Image/fr22.png';
import fr3 from '../assets/Image/fr33.png';

import girl2 from '../assets/Image/newgirl.png';
import lip from '../assets/Image/lip.png';
import lip2 from '../assets/Image/lip2.jpg';

function Hero(){

    // Start AOS animation
    useEffect(() => {
        AOS.init({
            duration: 1000,
            once: true
        });
    }, []);

    return(<>
        <section className="hero">

            {/* Center - girl image (goes behind everything) */}
            <div className="hero-girl-box">
                <img src={girl2} alt="model" className="hero-girl" data-aos="zoom-in" />
            </div>

            {/* Left side - content */}
            <div className="hero-left">

                <h1 className="hero-title" data-aos="fade-up">
                    Bold Lips,<br />
                    Golden Glow
                </h1>

                <p className="hero-text" data-aos="fade-up" data-aos-delay="200">
                    Rich shades, smooth finish and all day shine.
                    Find the lip colour that is made for you.
                </p>

                {/* Two buttons */}
                <div className="hero-buttons" data-aos="fade-up" data-aos-delay="400">
                    <button className="btn-fill">Discover Collection</button>
                    <button className="btn-outline">Explore Beauty</button>
                </div>

            </div>

            {/* Right side - features box + product card */}
            <div className="hero-right">

                {/* Features box */}
                <div className="features-box" data-aos="fade-down" data-aos-delay="300">
                    <p className="feature-item">1. 24 Signature Shades</p>
                    <p className="feature-item">2. Premium Beauty Formulas</p>
                    <p className="feature-item">3. Cruelty-Free Beauty</p>
                </div>

                {/* Product card (change lip image here later) */}
                <div className="product-card" data-aos="fade-up" data-aos-delay="500">
                    <img src={lip} alt="lip" className="product-img" />
                    <div className="product-info">
                        <h3 className="product-name">Velvet Matte Lipstick</h3>
                        <p className="product-shade">Shade: Ruby 08</p>
                        <button className="product-arrow">→</button>
                    </div>
                </div>

            </div>

            {/* Bottom right - big website name (LIP on first line, GOLD on second line) */}
            <div className="hero-brand">
                <h2 className="hero-brand-lip" data-aos="zoom-in" data-aos-delay="600">LIP</h2>
                <h2 className="hero-brand-gold" data-aos="zoom-in" data-aos-delay="800">GOLD</h2>
            </div>

            {/* Bottom - three small cards */}
            <div className="hero-cards">

                <div className="hero-card" data-aos="fade-up" data-aos-delay="600">
                    <img src={lip} alt="lip" className="card-img" />
                    <p className="card-text">Lip Collection</p>
                </div>

                <div className="hero-card" data-aos="fade-up" data-aos-delay="800">
                    <img src={fr2} alt="lip" className="card-img" />
                    <p className="card-text">Skin Essentials</p>
                </div>

                <div className="hero-card" data-aos="fade-up" data-aos-delay="1000">
                    <img src={fr1} alt="lip" className="card-img" />
                    <p className="card-text">Eye Definition</p>
                </div>

            </div>

        </section>
    </>);
}
export default Hero;