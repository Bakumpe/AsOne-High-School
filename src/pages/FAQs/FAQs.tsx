import React from "react";
import "./FAQs.css";
import NavBar from "../../components/header/NavBar";
import Footer from "../../components/footer/Footer";

function FAQs() {
    return (
        <>
            <NavBar></NavBar>
            <div>
                <h1>This is FAQ Page</h1>
                <h1>By Tongo</h1>
                <p>Search about the modern layouts of FAQ pages</p>
                <p>Consider pinterest for inspiration and youtube for tutorials</p>
                <p>Cards, coloring, links, buttons etc</p>
                <p>Use listing layouts and possible feedback fill out form </p>
            </div>
            <Footer></Footer>
        </>
    )
}

export default FAQs;