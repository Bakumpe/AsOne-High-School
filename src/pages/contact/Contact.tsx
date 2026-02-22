
import React from "react";
import './Contact.css';
import NavBar from "../../components/header/NavBar";
import Footer from "../../components/footer/Footer";


function Contact() {
    return (
        <>
            <NavBar></NavBar>
            <div>
                <h1>Contact Us</h1>
                <h1>By Mercy</h1>
                <div>
                    <p>Utilise the knowledge of modern contact page layouts</p>
                    <p>Cards, coloring, links, buttons etc</p>
                    <p>Search about the modern layouts of contact pages</p>
                    <p>COnsider pinterest for inspiration and youtube for tutorials</p>
                </div>
            </div>

            <Footer></Footer>
        </>
    );
}

export default Contact;