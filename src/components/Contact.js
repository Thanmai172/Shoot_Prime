import React from "react";
import { motion } from "framer-motion";

function Contact() {
  return (
    <section className="contact">
      <h2>Contact Us</h2>
      <motion.form
        className="contact-form"
        initial={{ opacity: 0, scale: 0.95 }}
        whileInView={{ opacity: 1, scale: 1 }}
        transition={{ duration: 0.6 }}
      >
        <input placeholder="Name" type="text" required />
        <input placeholder="Email" type="email" required />
        <input placeholder="Phone" type="tel" />
        <textarea placeholder="Your message" required />
        <button>Send Message</button>
      </motion.form>
      <div className="contact__info">
        <span>hello@shootprime.com</span>
        <span>+91 9985 85 3328</span>
        <span>Hyderabad, Telangana, India, 500058</span>
      </div>
    </section>
  );
}

export default Contact;

// End of Contact.js
