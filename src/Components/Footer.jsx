import React, { useState } from "react";
import { NavLink } from "react-router-dom";
import { FaInstagram, FaFacebookF, FaTwitter, FaPinterestP } from "react-icons/fa";
import "../assets/Style/footer.css";
import lip from '../assets/Image/lip.png';

function Footer(){

    // Email box value
    const [email, setEmail] = useState("");
    const [message, setMessage] = useState("");

    // When subscribe button is clicked
    function handleSubmit(e){
        e.preventDefault();
        setMessage("Thank you for subscribing!");
        setEmail("");
    }

    return(<>
        <footer className="footer">

            {/* 4 columns */}
            <div className="footer-top">

                {/* Column 1 - brand */}
                <div className="footer-col">
                    <div className="footer-logo">
                        <img src={lip} alt="lip" className="footer-logo-img" />
                        <span className="footer-logo-text">LIPGOLD</span>
                    </div>
                    <p className="footer-about">
                        Rich colours, smooth finish and all day shine.
                        Find the lip colour that is made for you.
                    </p>
                </div>

                {/* Column 2 - quick links */}
                <div className="footer-col">
                    <h3 className="footer-title">Quick Links</h3>
                    <ul className="footer-list">
                        <li><NavLink to="/" className="footer-link">Home</NavLink></li>
                        <li><NavLink to="/products" className="footer-link">Products</NavLink></li>
                        <li><NavLink to="/about" className="footer-link">About</NavLink></li>
                        <li><NavLink to="/contact" className="footer-link">Contact</NavLink></li>
                    </ul>
                </div>

                {/* Column 3 - social media */}
                <div className="footer-col">
                    <h3 className="footer-title">Follow Us</h3>
                    <ul className="footer-list">
                        <li>
                            <a href="#" className="social-link">
                                <span className="social-icon"><FaInstagram /></span>
                                Instagram
                            </a>
                        </li>
                        <li>
                            <a href="#" className="social-link">
                                <span className="social-icon"><FaFacebookF /></span>
                                Facebook
                            </a>
                        </li>
                        <li>
                            <a href="#" className="social-link">
                                <span className="social-icon"><FaTwitter /></span>
                                Twitter
                            </a>
                        </li>
                        <li>
                            <a href="#" className="social-link">
                                <span className="social-icon"><FaPinterestP /></span>
                                Pinterest
                            </a>
                        </li>
                    </ul>
                </div>

                {/* Column 4 - email */}
                <div className="footer-col">
                    <h3 className="footer-title">Newsletter</h3>
                    <p className="footer-about">
                        Get new shades and offers in your inbox.
                    </p>
                    <form className="footer-form" onSubmit={handleSubmit}>
                        <input
                            type="email"
                            placeholder="Enter your email"
                            className="footer-input"
                            value={email}
                            onChange={(e) => setEmail(e.target.value)}
                            required
                        />
                        <button type="submit" className="footer-btn">Subscribe</button>
                    </form>
                    <p className="footer-message">{message}</p>
                </div>

            </div>

            {/* Bottom line */}
            <div className="footer-bottom">
                <p className="footer-copy">© 2026 LIPGOLD. All rights reserved.</p>
            </div>

        </footer>
    </>);
}
export default Footer;