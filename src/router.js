import React, { useState } from "react";
import { BrowserRouter, Routes, Route, Navigate } from "react-router-dom";
import App from "./App";
import Projects from "./Projects/Projects";
import Footer from "./Footer/Footer";
import Experience from "./Experience/Experience";
import ProjectsSideBar from "./ProjectsSideBar/ProjectsSide";
import Header from "./Header/Header";
import Education from "./Education/Education";
import Contact from "./Contact/Contact";
import CursorEffect from "./CursorEffect/CursorEffect";
import BackgroundEffects from "./BackgroundEffects/BackgroundEffects";
import AboutMe from "./AboutMe/AboutMe";
import Carousels from "./Carousels/Carousels";

const normaliseString = (path) => {
    if (!path) return "/";
    const trimmed = String(path).trim();
    if (!trimmed) return "/";
    const withSlash = trimmed.startsWith("/") ? trimmed : `/${trimmed}`;
    return withSlash.replace(/\s+/g, "-").toLowerCase();
};

function AppRouter() {
    const [isCarouselOpen, setIsCarouselOpen] = useState(false);

    const handleOpenCarousel = () => {
        setIsCarouselOpen(true);
    };

    const handleCloseCarousel = () => {
        setIsCarouselOpen(false);
    };

    return (
        <BrowserRouter>
            <>
                <CursorEffect />
                <BackgroundEffects />
                <Carousels isOpen={isCarouselOpen} onClose={handleCloseCarousel} />
                <Routes>
                    <Route path={normaliseString("/")} element={<App />} />
                    <Route path={normaliseString("/home")} element={<App />} />
                    <Route
                        path={normaliseString("/projects")}
                        element={<><Header /><Projects /><Footer onGetQuoteClick={handleOpenCarousel} /></>}
                    />
                    <Route
                        path={normaliseString("/projects-sidebar")}
                        element={<><Header /><ProjectsSideBar /><Footer onGetQuoteClick={handleOpenCarousel} /></>}
                    />
                    <Route
                        path={normaliseString("/about")}
                        element={<><Header /><AboutMe /><Footer onGetQuoteClick={handleOpenCarousel} /></>}
                    />
                    <Route
                        path={normaliseString("/education")}
                        element={
                            <React.Fragment key="education-page">
                                <Header key="education-header" />
                                <Education key="education-content" />
                                <Footer key="education-footer" onGetQuoteClick={handleOpenCarousel} />
                            </React.Fragment>
                        }
                    />
                    <Route
                        path={normaliseString("/experience")}
                        element={<><Header /><Experience /><Footer onGetQuoteClick={handleOpenCarousel} /></>}
                    />
                    <Route
                        path={normaliseString("/contact")}
                        element={<><Header /><Contact /><Footer onGetQuoteClick={handleOpenCarousel} /></>}
                    />

                    {/* Fallback */}
                    <Route path="*" element={<Navigate to={normaliseString("/")} replace />} />
                </Routes>
            </>
        </BrowserRouter>
    );
}

export default AppRouter;