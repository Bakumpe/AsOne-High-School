
import React from "react";
import './Contact.css';
import NavBar from "../../components/header/NavBar";
import Footer from "../../components/footer/Footer";


function Contact() {
    return (
        <>
            <NavBar></NavBar>
            <div>
                <h1>By Mercy</h1>
                <div className="contact-form">
                  <h2>Contact Us</h2>
                  <form action = "#" method="post"></form>
                  <div className="form-control">
                    <label for="name">Name</label>
                    <input type="text" id="name" name="name" placeholder="Your name" required></input>
                  </div>
                  <div className="form-control">
                    <label for="email">Email</label>
                    <input type="email" id="email" placeholder="Your email" required></input>
                  </div>
                  <div className="form-control">
                    <label for="message">Message</label>
                    <textarea name="message" id="message" rows="5" placeholder="Your message" required></textarea>
                  </div>
                  <div className="form-control">
                    <button type="submit">Send message</button>
                  </div>
                </div>
            </div>

            <Footer></Footer>
        </>
    );
}

export default Contact;