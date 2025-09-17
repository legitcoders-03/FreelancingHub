import React from "react";
import {Link,NavLink} from "react-router-dom";
import "./header.css"

export default function Header(){
    return(
        <>
        <header className = "header">
            <nav className="navbar">
                <div className="container">
                    {/* logo */}
                    {/* <Link to="/"><img src="" alt="Logo" /></Link> */}
                </div>

                <div className="menu">
                    <ul>
                        <li>
                            <NavLink to="/" className={({isActive})=>(isActive?"active":"")}>Home</NavLink>
                        </li>
                        <li>
                            <NavLink to="/contact" className={({isActive})=>(isActive?"active":"")}>contact</NavLink>
                        </li>
                        <li>
                            <NavLink to="/about" className={({isActive})=>(isActive?"active":"")}>about</NavLink>
                        </li>
                    </ul>
                </div>

                <div className="auth-button">
                    <Link to="/login" className="btn login">Login</Link>
                    <Link to="/registration" className="btn register">Get Started</Link>
                </div>

            </nav>
        </header>
        </>
    )
}