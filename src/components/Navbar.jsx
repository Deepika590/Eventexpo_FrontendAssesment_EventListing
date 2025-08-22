// Navbar.jsx
import React, { useState } from "react";

function Navbar() {
  const [darkMode, setDarkMode] = useState(false);
  const toggleDark = () => setDarkMode(!darkMode);
  
  return (
    <div className={`navbar ${darkMode ? "dark" : ""}`}>
      <h1 className="navbar-title">Event Booking</h1>
      <button className="navbar-button" onClick={toggleDark}>Toggle Dark</button>
    </div>
  );
}
export default Navbar;


