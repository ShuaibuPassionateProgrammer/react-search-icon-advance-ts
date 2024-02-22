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
            <h1>The Hidden Search Icon Components</h1>
        </section>
    );
};

export default HiddenSearchIcon;