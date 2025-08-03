import React from "react";
import Navbar from "./components/Navbar";
import Hero from "./components/Hero";
import Features from "./components/Features";
import Analytics from "./components/Analytics";
import Dashboard from "./components/Dashboard";
import Contact from "./components/Contact";
import Footer from "./components/Footer";
import "./styles/main.css";
import "./styles/animations.css";

function App() {
  return (
    <>
      <Navbar />
      <Hero />
      <Features />
      <Analytics />
      <Dashboard />
      <Contact />
      <Footer />
    </>
  );
}

export default App;

// End of App.js
