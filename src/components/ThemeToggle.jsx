import React, { useState, useEffect } from 'react';
import { FaMoon, FaSun } from 'react-icons/fa';

const ThemeToggle = () => {
    const [darkMode, setDarkMode]= useState(true);

    useEffect(() => {
        const root = window.document.documentElement;
        if (darkMode) {
            root.classList.add('dark');
        } else {
            root.classList.remove('dark');
        }
    }, [darkMode]);

    return (
        <button
        onClick={() => setDarkMode(!darkMode)}
        className="fixed top-20 right-4 z-50 p-2 rounded-full bg-gray-800 text-white hover:bg-gray-700"
        aria-label='Toggle Dark Mode'
        >
            {darkMode ? <FaSun /> : <FaMoon />}
        </button>
    );
};
export default ThemeToggle;


