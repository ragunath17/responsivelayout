import { useState } from "react";
import "./index.css";

const Header = () => {
    const [menuOpen, setMenuOpen] = useState(false);

    const toggleMenu = () => {
        setMenuOpen(!menuOpen);
    };

    return (
        <header className="header">
            <p className="questions">WHICH MANUKA IS FOR ME?</p>

            <nav className={`nav ${menuOpen ? "active" : ""}`}>
                <a href="#shop">Shop</a>
                <a href="#explore">Explore</a>

                <div className="heading-card">
                    <img src="https://res.cloudinary.com/ducenz904/image/upload/v1756637674/Link_SVG_p93max.svg"
                        alt="logo" className="logo" />
                </div>

                <a href="#about">About</a>
                <a href="#rewards">Rewards</a>
                <a href="#contact">Contact</a>
            </nav>
            <div className="hamburger" onClick={toggleMenu}>
                <img src="https://res.cloudinary.com/ducenz904/image/upload/v1756705903/Vector_xaww60.svg"
                    alt="hamburger" />
            </div>
            <div className="heading-card">
                <img src="https://res.cloudinary.com/ducenz904/image/upload/v1756637674/Link_SVG_p93max.svg"
                    alt="logo" className="mobile-logo" />
            </div>
            <div className="icons-card">
                <img src="https://res.cloudinary.com/ducenz904/image/upload/v1756634890/Link_SVG_sivers.svg" alt="profile" className="icons" />
                <img src="https://res.cloudinary.com/ducenz904/image/upload/v1756703646/Vector_head_lavoqt.svg" alt="search" className="icons" />
                <img src="https://res.cloudinary.com/ducenz904/image/upload/v1756703752/Button_dialog_qgv09z.svg" alt="cart" className="icons" />
            </div>

        </header>
    );
};

export default Header;
