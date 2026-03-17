import React from "react";

function Navbar() {
  return (
    <nav className="nav">
      <h2>My Portfolio</h2>
      <div>
        <a href="#about">About</a>
        <a href="#projects">Projects</a>
        <a href="#skills">Skills</a>
        <a href="#contact">Contact</a>
      </div>
    </nav>
  );
}

export default Navbar;