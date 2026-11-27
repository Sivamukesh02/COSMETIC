import React, { useEffect } from "react";
import { NavLink } from "react-router-dom";
import AOS from "aos";
import "aos/dist/aos.css";
import "../assets/Style/navbar.css";

import lip from '../assets/Image/lip.png';

function Navbar(){

    // Start AOS animation
    useEffect(() => {
        AOS.init({
            duration: 1000,
            once: true
        });
    }, []);

    return(<>
        <nav className="navbar" data-aos="fade-down">

            {/* Left side - lip image + website name */}
            <div className="logo">
                <img src={lip} alt="lip" className="logo-img" />
                <span className="logo-text">LIPGOLD</span>
            </div>

            {/* Right side - menu links */}
            <ul className="nav-links">
                <li><NavLink to="/" className="nav-link">Home</NavLink></li>
                <li><NavLink to="/products" className="nav-link">Products</NavLink></li>
                <li><NavLink to="/about" className="nav-link">About</NavLink></li>
                <li><NavLink to="/contact" className="nav-link">Contact</NavLink></li>
            </ul>

        </nav>
    </>);
}
export default Navbar;