import React from "react";
import "./Gallery.css";
import NavBar from "../../components/header/NavBar";
import Footer from "../../components/footer/Footer";


function Gallery() {
    return (
        <>
            <NavBar></NavBar>
            <div>
                <h1>Gallery</h1>
                <h1>By Ketra</h1>
                <p>Search about cards, carousels and image galleries.</p>
                <p>After you can create the page well</p>
                <p>Go to pinterest.com and you get some inspiration on how to create a gallery page.</p>
            </div>

            <Footer></Footer>
        </>
    )
}

export default Gallery