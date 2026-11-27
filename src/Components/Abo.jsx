import React, { useEffect } from "react";
import { NavLink } from "react-router-dom";
import AOS from "aos";
import "aos/dist/aos.css";
import "../assets/Style/about.css";
import about1 from '../assets/Image/hgirl1.png';
import about2 from '../assets/Image/hgirl2.png';
import lip from '../assets/Image/lip.png';
import fr1 from '../assets/Image/f11.png';

function Abo(){

    // Start AOS animation
    useEffect(() => {
        AOS.init({
            duration: 1000,
            once: true
        });
    }, []);

    return(<>
        <section className="about">

            {/* Top heading - lip image + LIPGOLD ABOUT */}
            <div className="about-header">
                <img src={lip} alt="lip" className="about-lip" />
                <h1 className="about-title">LIPGOLD ABOUT</h1>
            </div>

            {/* Row 1 - image left, content right */}
            <div className="about-row">

                <div className="about-img-box" data-aos="fade-up">
                    <img src={about1} alt="about" className="about-img" />
                </div>

                <div className="about-content" data-aos="fade-up" data-aos-delay="200">
                    <p className="about-label">WHO WE ARE</p>
                    <h2 className="about-heading">Our Story</h2>
                    <p className="about-text">
                        LIPGOLD started with one simple idea: every lip deserves
                        a shade that feels like gold. We mix rich colour with soft,
                        caring formulas so you can look bold and feel comfortable
                        all day.
                    </p>
                    <p className="about-text">
                        From deep burgundy reds to warm nudes, every product is
                        tested with love and made to shine.
                    </p>
                </div>

            </div>

            {/* Line in the middle - two rows with a round image in the center */}
            <div className="about-line-box">

                {/* First line - left side to center */}
                <div className="about-line about-line-top"></div>

                {/* Second line - center to right side */}
                <div className="about-line about-line-bottom"></div>

                {/* Round shape in the center (lipstick comes out of it) */}
                <div className="about-round">
                    <img src={fr1} alt="lipstick" className="about-round-img" />
                </div>

            </div>

            {/* Row 2 - content left, image right */}
            <div className="about-row about-row-reverse">

                <div className="about-content" data-aos="fade-up">
                    <p className="about-label">WHY LIPGOLD</p>
                    <h2 className="about-heading">Our Promise</h2>
                    <p className="about-text">
                        Beauty should be kind to your skin and to the planet.
                        That is why all our products are cruelty-free and made
                        with premium ingredients.
                    </p>
                    <p className="about-point">24 Signature Shades</p>
                    <p className="about-point">Premium Beauty Formulas</p>
                    <p className="about-point">Cruelty-Free Beauty</p>
                </div>

                <div className="about-img-box" data-aos="fade-up" data-aos-delay="200">
                    <img src={about2} alt="about" className="about-img" />
                </div>

            </div>

        </section>
    </>);
}
export default Abo;