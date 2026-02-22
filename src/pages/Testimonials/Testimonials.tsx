import React from "react";
import "./Testimonials.css";
import NavBar from "../../components/header/NavBar";
import Footer from "../../components/footer/Footer";


function Testimonials() {
    return (
        <>
        <NavBar></NavBar>
            <h1>Testimonials</h1>
            <p>Here are what our clients say about us.</p>
            <h2>By All of us</h2>
            <p>Search about the modern layouts of testimonials pages</p>
            <p>Consider pinterest for inspiration and youtube for tutorials</p>
            <Footer></Footer>
        </>
    );
}

export default Testimonials;