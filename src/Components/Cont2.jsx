import React, { useEffect } from "react";
import { NavLink } from "react-router-dom";
import AOS from "aos";
import "aos/dist/aos.css";
import "../assets/Style/cont2.css";
import banner from '../assets/Image/banner.jpg';
import lip from '../assets/Image/lip.png';
import lips1 from '../assets/Image/lips1.jpg';
import lips2 from '../assets/Image/lips2.jpg';
import lips3 from '../assets/Image/lips3.jpg';
import girl3 from '../assets/Image/hgirl1.png';

import fr1 from '../assets/Image/f11.png';
import fr2 from '../assets/Image/fr22.png';
import fr3 from '../assets/Image/fr33.png';

import cosmetic1 from '../assets/Image/cos1.jpg';
import cosmetic2 from '../assets/Image/cos2.jpg';
import cosmetic3 from '../assets/Image/cos3.jpg';


function Cont2(){

    // Start AOS animation
    useEffect(() => {
        AOS.init({
            duration: 1000,
            once: true
        });
    }, []);

    // 3 cards right under the banner (change the img of each card here)
    const bannerCards = [
        { img: cosmetic1 },
        { img: cosmetic2 },
        { img: cosmetic3 }
    ];

    // Fresh Arrivals cards (each card has its own image)
    const arrivals = [
        { img: fr1, name: "Velvet Red", text: "Deep matte colour" },
        { img: fr3, name: "Rose Nude", text: "Soft everyday shade" },
        { img: fr2, name: "Berry Bliss", text: "Juicy glossy finish" }
    ];

    // Products cards
    const products = [
        { img: lips1, name: "Ruby Matte LipStick", price: "₹499" },
        { img: lips2, name: "Glossy Rose LipStick", price: "₹349" },
        { img: lips3, name: "Golden Nude LipStick", price: "₹299" }
    ];

    return(<>
        <section className="cont2">

            {/* Banner with big text half on image */}
            <div className="banner-box" data-aos="fade-up">

                <img src={banner} alt="banner" className="banner-img" />

                <h2 className="banner-big">
                    LIPS THAT<br />
                    SPEAK LOUD
                </h2>

                <div className="banner-info">
                    <h3 className="banner-title">Rich Colour, Soft Finish & Lasting Shine</h3>
                    <p className="banner-text">
                        Pick your favourite shade from our new golden collection.
                    </p>
                    <NavLink to="/products" className="banner-link">VIEW THE COLLECTION</NavLink>
                </div>

            </div>

            {/* 3 cards right under the banner */}
            <div className="banner-cards">
                {bannerCards.map((item, index) => (
                    <div className="banner-card" key={index} data-aos="fade-up" data-aos-delay={index * 200}>
                        <img src={item.img} alt="card" className="banner-card-img" />
                    </div>
                ))}
            </div>

            {/* Fresh Arrivals heading + 3 cards */}
            <h2 className="cont2-heading" data-aos="fade-up">Fresh Arrivals</h2>

            <div className="arrive-row">
                {arrivals.map((item, index) => (
                    <div className="arrive-card" key={index} data-aos="zoom-in" data-aos-delay={index * 200}>
                        <img src={item.img} alt={item.name} className="arrive-img" />
                        <h3 className="arrive-name">{item.name}</h3>
                        <p className="arrive-text">{item.text}</p>
                    </div>
                ))}
            </div>

            {/* Products heading + 3 cards */}
            <h2 className="cont2-heading" data-aos="fade-up">Products</h2>

            <div className="product-row">
                {products.map((item, index) => (
                    <div className="product-box" key={index} data-aos="fade-up" data-aos-delay={index * 200}>
                        <img src={item.img} alt={item.name} className="product-pic" />
                        <div className="product-body">
                            <h3 className="product-title">{item.name}</h3>
                            <p className="product-price">{item.price}</p>
                            <button className="product-btn">Add to Cart</button>
                        </div>
                    </div>
                ))}
            </div>

        </section>
    </>);
}
export default Cont2;