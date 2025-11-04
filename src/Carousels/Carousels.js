import { useState, useEffect } from 'react';
import { useNavigate } from 'react-router-dom';
import './Carousels.css';

function Carousels({ isOpen, onClose }) {
    const navigate = useNavigate();
    const [currentSlide, setCurrentSlide] = useState(0);

    const slides = [
        {
            title: "Web Development",
            description: "Custom, responsive web applications built with React.js and Angular. From single-page applications to complex enterprise solutions.",
            features: [
                "React.js & Angular Development",
                "Responsive Design",
                "Performance Optimization",
                "Modern UI/UX"
            ],
            price: "Starting at 2000 Bucks"
        },
        {
            title: "Frontend Services",
            description: "Transform your ideas into beautiful, functional interfaces. Specialized in creating engaging user experiences.",
            features: [
                "Component-Based Architecture",
                "State Management",
                "API Integration",
                "Cross-Browser Compatibility"
            ],
            price: "Starting at 5000 Bucks"
        },
    ];

    useEffect(() => {
        if (isOpen) {
            document.body.style.overflow = 'hidden';
        } else {
            document.body.style.overflow = 'unset';
        }
        return () => {
            document.body.style.overflow = 'unset';
        };
    }, [isOpen]);

    useEffect(() => {
        if (!isOpen) {
            setCurrentSlide(0);
        }
    }, [isOpen]);

    const nextSlide = () => {
        setCurrentSlide((prev) => (prev + 1) % slides.length);
    };

    const prevSlide = () => {
        setCurrentSlide((prev) => (prev - 1 + slides.length) % slides.length);
    };

    const goToSlide = (index) => {
        setCurrentSlide(index);
    };

    const handleBackdropClick = (e) => {
        if (e.target === e.currentTarget) {
            onClose();
        }
    };

    if (!isOpen) return null;

    return (
        <div className="carousel-overlay" onClick={handleBackdropClick}>
            <div className="carousel-container">
                <button className="carousel-close" onClick={onClose}>
                    <svg width="24" height="24" viewBox="0 0 24 24" fill="none" xmlns="http://www.w3.org/2000/svg">
                        <path d="M18 6L6 18M6 6L18 18" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" />
                    </svg>
                </button>

                <div className="carousel-wrapper">
                    <button className="carousel-nav carousel-nav-prev" onClick={prevSlide}>
                        <svg width="20" height="20" viewBox="0 0 20 20" fill="none" xmlns="http://www.w3.org/2000/svg">
                            <path d="M12 15L7 10L12 5" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" />
                        </svg>
                    </button>

                    <div className="carousel-slide-container">
                        {slides.map((slide, index) => (
                            <div
                                key={index}
                                className={`carousel-slide ${index === currentSlide ? 'active' : ''}`}
                                style={{ transform: `translateX(${(index - currentSlide) * 100}%)` }}
                            >
                                <div className="carousel-slide-content">
                                    <div className="carousel-slide-number">{String(index + 1).padStart(2, '0')}</div>
                                    <h2 className="carousel-slide-title">{slide.title}</h2>
                                    <p className="carousel-slide-description">{slide.description}</p>
                                    <div className="carousel-features">
                                        {slide.features.map((feature, idx) => (
                                            <div key={idx} className="carousel-feature-item">
                                                <svg width="16" height="16" viewBox="0 0 16 16" fill="none" xmlns="http://www.w3.org/2000/svg">
                                                    <path d="M13.3333 4L6 11.3333L2.66667 8" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" />
                                                </svg>
                                                <span>{feature}</span>
                                            </div>
                                        ))}
                                    </div>
                                    <div className="carousel-price">{slide.price}</div>
                                </div>
                            </div>
                        ))}
                    </div>

                    <button className="carousel-nav carousel-nav-next" onClick={nextSlide}>
                        <svg width="20" height="20" viewBox="0 0 20 20" fill="none" xmlns="http://www.w3.org/2000/svg">
                            <path d="M8 5L13 10L8 15" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" />
                        </svg>
                    </button>
                </div>

                <div className="carousel-dots">
                    {slides.map((_, index) => (
                        <button
                            key={index}
                            className={`carousel-dot ${index === currentSlide ? 'active' : ''}`}
                            onClick={() => goToSlide(index)}
                            aria-label={`Go to slide ${index + 1}`}
                        />
                    ))}
                </div>

                <div className="carousel-footer">
                    <button className="carousel-contact-btn" onClick={() => {
                        onClose();
                        navigate('/contact');
                    }}>
                        Contact Me
                    </button>
                </div>
            </div>
        </div>
    );
}

export default Carousels;
