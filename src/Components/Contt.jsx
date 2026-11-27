import React, { useEffect, useState } from "react";
import { NavLink } from "react-router-dom";
import AOS from "aos";
import "aos/dist/aos.css";
import { FaUser, FaEnvelope, FaPhoneAlt, FaMapMarkerAlt, FaClock, FaPen, FaCommentDots } from "react-icons/fa";
import "../assets/Style/contact.css";
import lip from '../assets/Image/lip.png';

function Contt(){

    // Start AOS animation
    useEffect(() => {
        AOS.init({
            duration: 1000,
            once: true
        });
    }, []);

    // Form values
    const [name, setName] = useState("");
    const [email, setEmail] = useState("");
    const [phone, setPhone] = useState("");
    const [subject, setSubject] = useState("");
    const [message, setMessage] = useState("");
    const [done, setDone] = useState("");

    // When Send Message button is clicked
    function handleSubmit(e){
        e.preventDefault();
        setDone("Thank you! We will contact you soon.");
        setName("");
        setEmail("");
        setPhone("");
        setSubject("");
        setMessage("");
    }

    return(<>
        <section className="contact">

            {/* Top heading - lip image + LIPGOLD CONTACT */}
            <div className="contact-header">
                <img src={lip} alt="lip" className="contact-lip" />
                <h1 className="contact-title">LIPGOLD CONTACT</h1>
            </div>

            {/* Info box + form box */}
            <div className="contact-main">

                {/* Left - contact details */}
                <div className="contact-info" data-aos="fade-up">

                    <h2 className="contact-info-title">Get In Touch</h2>
                    <p className="contact-info-text">
                        Have a question about our shades or your order?
                        Send us a message and we will reply soon.
                    </p>

                    <div className="contact-item">
                        <span className="contact-item-icon"><FaMapMarkerAlt /></span>
                        <div>
                            <h4 className="contact-item-title">Address</h4>
                            <p className="contact-item-text">123 Glow Street, Beauty City,Madurai</p>
                        </div>
                    </div>

                    <div className="contact-item">
                        <span className="contact-item-icon"><FaPhoneAlt /></span>
                        <div>
                            <h4 className="contact-item-title">Phone</h4>
                            <p className="contact-item-text">+91 98765 43210</p>
                        </div>
                    </div>

                    <div className="contact-item">
                        <span className="contact-item-icon"><FaEnvelope /></span>
                        <div>
                            <h4 className="contact-item-title">Email</h4>
                            <p className="contact-item-text">hello@lipgold.com</p>
                        </div>
                    </div>

                    <div className="contact-item">
                        <span className="contact-item-icon"><FaClock /></span>
                        <div>
                            <h4 className="contact-item-title">Opening Hours</h4>
                            <p className="contact-item-text">Mon - Sat : 10 AM - 8 PM</p>
                        </div>
                    </div>

                </div>

                {/* Right - form */}
                <div className="contact-form-box" data-aos="fade-up" data-aos-delay="200">

                    <h2 className="contact-form-title">Send Message</h2>

                    <form className="contact-form" onSubmit={handleSubmit}>

                        <div className="contact-input-box">
                            <span className="contact-input-icon"><FaUser /></span>
                            <input
                                type="text"
                                placeholder="Your Name"
                                className="contact-input"
                                value={name}
                                onChange={(e) => setName(e.target.value)}
                                required
                            />
                        </div>

                        <div className="contact-input-box">
                            <span className="contact-input-icon"><FaEnvelope /></span>
                            <input
                                type="email"
                                placeholder="Your Email"
                                className="contact-input"
                                value={email}
                                onChange={(e) => setEmail(e.target.value)}
                                required
                            />
                        </div>

                        <div className="contact-input-box">
                            <span className="contact-input-icon"><FaPhoneAlt /></span>
                            <input
                                type="tel"
                                placeholder="Phone Number"
                                className="contact-input"
                                value={phone}
                                onChange={(e) => setPhone(e.target.value)}
                            />
                        </div>

                        <div className="contact-input-box">
                            <span className="contact-input-icon"><FaPen /></span>
                            <input
                                type="text"
                                placeholder="Subject"
                                className="contact-input"
                                value={subject}
                                onChange={(e) => setSubject(e.target.value)}
                            />
                        </div>

                        <div className="contact-input-box">
                            <span className="contact-input-icon contact-input-icon-top"><FaCommentDots /></span>
                            <textarea
                                placeholder="Your Message"
                                className="contact-input contact-textarea"
                                value={message}
                                onChange={(e) => setMessage(e.target.value)}
                                required
                            ></textarea>
                        </div>

                        <button type="submit" className="contact-btn">Send Message</button>

                    </form>

                    <p className="contact-done">{done}</p>

                </div>

            </div>

        </section>
    </>);
}
export default Contt;