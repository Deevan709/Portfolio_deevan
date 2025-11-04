import React, { useState, useEffect } from "react";
import emailjs from "@emailjs/browser";
import { FaEnvelope, FaPhone, FaMapMarkerAlt, FaGithub, FaLinkedin, FaInstagram, FaPaperPlane } from 'react-icons/fa';
import "./Contact.css";

const Contact = () => {
    useEffect(() => {
        // Ensure the page scrolls to top when component mounts
        window.scrollTo(0, 0);
    }, []);

    const [formData, setFormData] = useState({
        name: "",
        email: "",
        message: "",
    });

    const [status, setStatus] = useState("");
    const [isLoading, setIsLoading] = useState(false);

    const handleChange = (e) => {
        setFormData({ ...formData, [e.target.name]: e.target.value });
        // Clear status message when user starts typing
        if (status) {
            setStatus("");
        }
    };

    const handleSubmit = (e) => {
        e.preventDefault();
        setIsLoading(true);
        setStatus("Sending...");

        emailjs
            .send(
                "service_b3ilakn",
                "template_jy0zb5l",
                formData,
                "MeyMgn-8SAVPhTiDJ"
            )
            .then(
                () => {
                    setStatus("Message sent successfully! I'll get back to you soon.");
                    setFormData({ name: "", email: "", message: "" });
                    setIsLoading(false);
                },
                (error) => {
                    console.error(error);
                    setStatus("Failed to send message! Please try again.");
                    setIsLoading(false);
                }
            );
    };

    const handleInstagramClick = () => {
        window.open("https://www.instagram.com/_d_e_e_v_a_n_63_?igsh=MTlpeGRkeDV6cW9kOA==", '_blank', 'noopener,noreferrer');
    };

    const handleLinkedInClick = () => {
        window.open("http://linkedin.com/in/garugu-deevan-kumar-507a56338", '_blank', 'noopener,noreferrer');
    };

    const handleGitHubClick = () => {
        window.open("https://github.com", '_blank', 'noopener,noreferrer');
    };

    const handleEmailClick = () => {
        window.location.href = 'mailto:deevangarugu6@gmail.com';
    };

    const handlePhoneClick = () => {
        window.location.href = 'tel:+917093610349';
    };

    return (
        <>
            <section className="contact-hero">
                <div className="contact-hero-inner">
                    <h1 className="contact-title">Get In Touch</h1>
                </div>
            </section>
            <div className="contact-container">
                <div className="contact-content">
                    {/* Left Section - Contact Information */}
                    <div className="contact-info-section">
                        <h2 className="contact-info-title">Let's Talk About Your Project</h2>
                        <p className="contact-info-description">
                            Feel free to reach out if you're looking for a developer, have a question, or just want to connect.
                        </p>

                        <div className="contact-details">
                            <div className="contact-detail-item" onClick={handleEmailClick}>
                                <div className="contact-icon">
                                    <FaEnvelope />
                                </div>
                                <div className="contact-detail-content">
                                    <h3 className="contact-detail-label">Email</h3>
                                    <p className="contact-detail-value">deevangarugu6@gmail.com</p>
                                </div>
                            </div>

                            <div className="contact-detail-item" onClick={handlePhoneClick}>
                                <div className="contact-icon">
                                    <FaPhone />
                                </div>
                                <div className="contact-detail-content">
                                    <h3 className="contact-detail-label">Phone</h3>
                                    <p className="contact-detail-value">+91 7093610349</p>
                                </div>
                            </div>

                            <div className="contact-detail-item">
                                <div className="contact-icon">
                                    <FaMapMarkerAlt />
                                </div>
                                <div className="contact-detail-content">
                                    <h3 className="contact-detail-label">Location</h3>
                                    <p className="contact-detail-value">Andhra Pradesh, India</p>
                                </div>
                            </div>
                        </div>

                        <div className="contact-social-icons">
                            <button className="contact-social-icon" onClick={handleGitHubClick} aria-label="GitHub">
                                <FaGithub />
                            </button>
                            <button className="contact-social-icon" onClick={handleLinkedInClick} aria-label="LinkedIn">
                                <FaLinkedin />
                            </button>
                            <button className="contact-social-icon" onClick={handleInstagramClick} aria-label="Instagram">
                                <FaInstagram />
                            </button>
                        </div>
                    </div>

                    {/* Right Section - Contact Form */}
                    <div className="contact-form-section">
                        <form className="contact-form" onSubmit={handleSubmit} action="#" method="post">
                            <div className="form-group">
                                <label htmlFor="name" className="form-label">Name:</label>
                                <input
                                    type="text"
                                    id="name"
                                    name="name"
                                    className="form-input"
                                    value={formData.name}
                                    onChange={handleChange}
                                    required
                                />
                            </div>

                            <div className="form-group">
                                <label htmlFor="email" className="form-label">Email:</label>
                                <input
                                    type="email"
                                    id="email"
                                    name="email"
                                    className="form-input"
                                    value={formData.email}
                                    onChange={handleChange}
                                    required
                                />
                            </div>

                            <div className="form-group">
                                <label htmlFor="message" className="form-label">Message:</label>
                                <textarea
                                    id="message"
                                    name="message"
                                    className="form-textarea"
                                    rows="6"
                                    value={formData.message}
                                    onChange={handleChange}
                                    required
                                ></textarea>
                            </div>

                            {status && (
                                <div className={`form-status ${status.includes("successfully")
                                    ? 'form-status-success'
                                    : status === "Sending..."
                                        ? 'form-status-sending'
                                        : 'form-status-error'
                                    }`}>
                                    {status}
                                </div>
                            )}
                            <button
                                type="submit"
                                className="form-submit-button"
                                disabled={isLoading}
                            >
                                {isLoading ? (
                                    <>
                                        <span>Sending...</span>
                                        <div className="form-spinner"></div>
                                    </>
                                ) : (
                                    <>
                                        <span>Send Message</span>
                                        <FaPaperPlane />
                                    </>
                                )}
                            </button>
                        </form>
                    </div>
                </div>
            </div>
        </>
    );
};

export default Contact;
