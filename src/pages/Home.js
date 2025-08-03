import React from 'react';
import AnimationWrapper from '../components/AnimationWrapper';
import ContactForm from '../components/ContactForm';

const Home = () => (
  <AnimationWrapper>
    <section className="hero-section">
      <h1>ShootPrime</h1>
      <p>
        Experience the power of modern technology with our comprehensive suite of business tools.
      </p>
      <ul>
        <li>Analytics & Reporting</li>
        <li>Real-time Collaboration</li>
        <li>Integrations</li>
        <li>Automation</li>
        <li>Mobile Experience</li>
        <li>24/7 Support</li>
      </ul>
      <ContactForm />
    </section>
  </AnimationWrapper>
);

export default Home;
