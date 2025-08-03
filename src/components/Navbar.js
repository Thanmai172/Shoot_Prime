import React from "react";
import { motion } from "framer-motion";
import "./../styles/animations.css";

function Navbar() {
  return (
    <motion.nav
      className="navbar"
      initial={{ y: -80, opacity: 0 }}
      animate={{ y: 0, opacity: 1 }}
      transition={{ type: "spring", stiffness: 80 }}
    >
      <div className="navbar__logo">ShootPrime</div>
      <ul className="navbar__links">
        <li>Home</li>
        <li>Features</li>
        <li>Analytics</li>
        <li>Dashboard</li>
        <li>Contact</li>
      </ul>
    </motion.nav>
  );
}

export default Navbar;

// End of Navbar.js
