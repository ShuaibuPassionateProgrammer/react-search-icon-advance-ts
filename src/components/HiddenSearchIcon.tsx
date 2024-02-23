import React, { useState } from "react";
import { FaSearch } from "react-icons/fa";

const HiddenSearchIcon = () => {
    const [showInput, setShowInput] = useState(false);
    const [bgColor, setBgColor] = useState("white");

    return (
        <section
            className="container"
            style={{ backgroundColor: bgColor }}
            onClick={handleClick}>
            {showInput ? (
                <input type="text" placeholder="Search..." />
            ) : (
                <FaSearch onClick={() => setShowInput(true)} />
            )}
        </section>
    );
};

export default HiddenSearchIcon;