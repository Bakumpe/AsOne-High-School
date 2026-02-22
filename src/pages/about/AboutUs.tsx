import React from "react";
import "./AboutUs.css";
import NavBar from "../../components/header/NavBar";
import Footer from "../../components/footer/Footer";

function AboutUs() {
    return (
        <>
            <NavBar></NavBar>
            <div className="about-us-container">
                <h1>Welcome to AsOne</h1>
                <div>
                    <h1>By Ayuen</h1>
                    <p>Search about the modern layouts of About us pages</p>
                    <p>Consider pinterest for inspiration and youtube for tutorials</p>
                    <p>Cards, coloring, links, buttons etc</p>
                </div>
            </div>

            <Footer></Footer>
        </>
    )
}

export default AboutUs;