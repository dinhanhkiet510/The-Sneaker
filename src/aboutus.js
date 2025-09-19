import React from "react";
import "./aboutus.css";
import aboutUsImage from "./hinh1/about us.jpg";

const AboutUs = () => {
  return (
    <div className="aboutus-container">
      <div className="aboutus-content">
        <h2 className="aboutus-title">Our Story</h2>
        <p className="aboutus-text">
          In 2024, <strong>The Sneaker</strong> was founded with a simple
          mission: to create comfort in walking forever.
        </p>
        <p className="aboutus-text">
          Originally started as a school project, The Sneaker is now
          continuously evolving to deliver the best experience and style for our
          customers.
        </p>
      </div>
      <div className="aboutus-image">
        <img src={aboutUsImage} alt="about us" />
      </div>
    </div>
  );
};

export default AboutUs;
