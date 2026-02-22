import React from "react"
import { Link } from "react-router-dom"
import "./HomePage.css"
import NavBar from "../../components/header/NavBar"
import Footer from "../../components/footer/Footer"

function HomePage() {
    return (
        <>
            <NavBar></NavBar>
            <div>
                <h1>Welcome to AsOne</h1>
                <div>
                    <h1>By Joseph</h1>
                    <p>Search about the modern layouts of home pages</p>
                    <p>Consider pinterest for inspiration and youtube for tutorials</p>
                    <p>Cards, coloring, links, buttons etc</p>
                </div>
            </div>

            <Footer></Footer>
        </>
    )
}

export default HomePage