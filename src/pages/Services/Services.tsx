import React from "react";
import "./Services.css";
import NavBar from "../../components/header/NavBar";
import Footer from "../../components/footer/Footer";


function Services() {
    return (
        <div>
            <NavBar></NavBar>
            <div>
                <h1>Services</h1>
                <h1>By Sarah</h1>

                <p>Search about the modern layouts of services pages</p>
                <p>Consider pinterest for inspiration and youtube for tutorials</p>
                <p>Cards, coloring, links, buttons etc</p>
            </div>

            <Footer></Footer>
        </div>
    );
}

export default Services;