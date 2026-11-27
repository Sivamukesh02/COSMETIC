import React, { useEffect } from "react";
import { NavLink } from "react-router-dom";
import "../assets/Style/cont1.css";
import lip from '../assets/Image/lip.png';
import lip2 from '../assets/Image/lip2.jpg';
import girl2 from '../assets/Image/herogirl1.png';
import girl1 from '../assets/Image/herogirl3.png';
import girl4 from '../assets/Image/hgirl2.png';

import l1 from '../assets/Image/l10.jpg';
import l2 from '../assets/Image/l1.jpg';
import l3 from '../assets/Image/l2.jpg';
import l4 from '../assets/Image/l3.jpg';
import l5 from '../assets/Image/l4.jpg';
import l6 from '../assets/Image/l5.jpg';
import l7 from '../assets/Image/l6.jpg';
import l8 from '../assets/Image/l7.jpg';
import l9 from '../assets/Image/l8.jpg';
import l10 from '../assets/Image/l9.jpg';

function Cont1(){

    // Brand names (each brand has its own font style class)
    const brands = [
        { name: "LAKMÉ", style: "brand-lakme" },
        { name: "L'ORÉAL PROFESSIONNEL", style: "brand-loreal-pro" },
        { name: "MAC", style: "brand-mac" },
        { name: "plum", style: "brand-plum" },
        { name: "Pyunkang Yul", style: "brand-pyunkang" },
        { name: "L'ORÉAL PARIS", style: "brand-loreal-paris" },
        { name: "e.l.f", style: "brand-elf" },
        { name: "The Ordinary.", style: "brand-ordinary" },
        { name: "LANEIGE", style: "brand-laneige" },
        { name: "Beauty of Joseon", style: "brand-joseon" },
        { name: "innisfree", style: "brand-innisfree" },
        { name: "Yves Saint Laurent", style: "brand-ysl" },
        { name: "Dove", style: "brand-dove" },
        { name: "beauty & planet", style: "brand-planet" },
        { name: "Bath&Body Works", style: "brand-bath" },
        { name: "Victoria's Secret", style: "brand-victoria" }
    ];

    // Category cards (10 cards, each card has its own image - change the img of each card here)
    const categories = [
        { name: "Lipsticks", img: l1 },
        { name: "Lip Gloss", img: l2 },
        { name: "Lip Balm", img: l3 },
        { name: "Lip Liner", img: l4 },
        { name: "Serums", img: l5 },
        { name: "Foundation", img: l6 },
        { name: "Fragrance", img: l7 },
        { name: "Moisturizer", img: l8 },
        { name: "Eye Liner", img: l9 },
        { name: "Hair Care", img: l10 }
    ];

    return(<>
        <section className="cont1">

            {/* Brands heading */}
            <h2 className="heading-band">Brands</h2>

            {/* Brand cards */}
            <div className="brand-grid">
                {brands.map((item, index) => (
                    <div className={"brand-card " + item.style} key={index}>
                        {item.name}
                    </div>
                ))}
            </div>

            {/* Parallax image with categories */}
            <div className="parallax" style={{ backgroundImage: `url(${lip2})` }}>
                <div className="parallax-content">

                    {/* Categories heading */}
                    <h2 className="heading-band">Categories</h2>

                    {/* Category cards */}
                    <div className="category-row">
                        {categories.map((item, index) => (
                            <div className="category-card" key={index}>
                                <img src={item.img} alt={item.name} className="category-img" />
                                <div className="category-label">
                                    <h3 className="category-name">{item.name}</h3>
                                    <span className="category-arrow">→</span>
                                </div>
                            </div>
                        ))}
                    </div>

                </div>
            </div>

        </section>
    </>);
}
export default Cont1;