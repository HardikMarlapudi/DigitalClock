import React, {useState, useEffect} from 'react';
import '../styles/Toggle.css';


function Toggle() {

    const [darkMode, setDarkMode] = useState(true);

    useEffect(() => {
        if (darkMode) {
            document.documentElement.classList.add("darkMode");
        } else {
            document.documentElement.classList.remove("darkMode");
        }
    }, [darkMode]);

    return (
        <>
        
        <button id="toggleBtn" onClick={() => setDarkMode(!darkMode)}>
            {darkMode ? "Light Mode" : "Dark Mode"}
        </button>

        </>
    )

}

export default Toggle;
