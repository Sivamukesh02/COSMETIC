import React, { useEffect } from "react";
import { NavLink } from "react-router-dom";
import "../assets/Style/cont3.css";
import lip from '../assets/Image/lip.png';

function Cont3(){
    return(<>
        <section className="cont3">
            <div className="shop-box">

                {/* Left side - lip image */}
                <div className="shop-left">
                    <div className="shop-circle">
                        <img src={lip} alt="lip" className="shop-img" />
                    </div>
                </div>

                {/* Right side - content */}
                <div className="shop-right">
                    <h2 className="shop-title">Wear Your Confidence</h2>
                    <h3 className="shop-slogan">Colour that speaks. Shine that stays.</h3>
                    <p className="shop-text">
                        From soft nudes to bold reds, find the perfect shade
                        made with rich colour and a smooth finish that
                        lasts all day. Treat your lips to a touch of gold.
                    </p>
                    <NavLink to="/products" className="shop-btn">Shop Now</NavLink>
                </div>

            </div>
        </section>
    </>);
}
export default Cont3;