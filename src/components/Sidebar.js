import React from "react";
import { NavLink } from "react-router-dom";
import { motion } from "framer-motion";
import "../App.css";

const links = [
  { to: "/dashboard", label: "Dashboard" },
  { to: "/enquiries", label: "Enquiries" },
  { to: "/quotes", label: "Quotes" },
  { to: "/orders", label: "Orders" },
  { to: "/payments", label: "Payments" },
  { to: "/customers", label: "Customers" },
  { to: "/users", label: "Users" },
  { to: "/contact", label: "Contact" },
];

export default function Sidebar() {
  return (
    <nav className="sidebar">
      <motion.div
        className="logo"
        initial={{ scale: 0.8, opacity: 0 }}
        animate={{ scale: 1, opacity: 1 }}
        transition={{ type: "spring", stiffness: 200, delay: 0.2 }}
      >
        <img src="/assets/logo.png" alt="ShootPrime Logo" />
        <span>ShootPrime</span>
      </motion.div>
      <ul>
        {links.map((link, idx) => (
          <motion.li
            whileHover={{ scale: 1.05, x: 10 }}
            transition={{ type: "spring", stiffness: 400 }}
            key={link.to}
          >
            <NavLink to={link.to} className={({ isActive }) => isActive ? "active-link" : ""}>
              {link.label}
            </NavLink>
          </motion.li>
        ))}
      </ul>
    </nav>
  );
}
