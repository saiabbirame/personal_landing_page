"use client";

import { useState } from "react";
import "./main.css";

export default function Main() {
    const [showMessage, setShowMessage] = useState(false);

    const handleClick = () => {
        setShowMessage(!showMessage);
    };

    return (
        <div className="main">
            <h2>My Skills & Interests</h2>
            <p>HTML , CSS, JavaScript, TypeScript, React, PHP</p>

            <button onClick={handleClick}>
                {showMessage ? 'Hide Info' : 'Learn More'}
            </button>

            {showMessage && (
                <p className="hidden-message">
                    I enjoy building websites that are simple and easy to use.
                </p>
            )}
        
            <div className="extra">
                <h2>About Me</h2>
                <p>I'm passionate about learning new technologies and creating clean, simple, user-friendly websites.</p>
            </div>
        </div>
    );
}