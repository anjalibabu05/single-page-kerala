import React from "react";
import kathakaliImg from "../assets/kathakali.jpg";
import 'animate.css';

const Hero = () => {
  return (
    <section
      id="home"
      style={{
        backgroundImage: `url(${kathakaliImg})`,
        backgroundSize: "cover",
        backgroundPosition: "center",
        height: "70vh",
        position: "relative",
        display: "flex",
        alignItems: "flex-start" // align content to top
      }}
    >
      <div
        className="container text-center text-md-start animate__animated animate__fadeInLeft"
        style={{
          paddingTop: "20px", // closer to navbar
          maxWidth: "600px"
        }}
      >
        <h1 className="fw-bolder display-5  hero-text mt-3">
          Namaskāram • നമസ്കാരം
        </h1>
        <p className="lead mt-2 fw-bold  hero-text">
          Experience the culture, nature, and traditions of Kerala
        </p>
        <button className="btn btn-outline-success mt-3 hero-btn">
          Explore Now
        </button>
      </div>

      <style jsx>{`
        .hero-text:hover {
          color: #28a745; /* darker green on hover */
          transform: scale(1.05);
          transition: all 0.3s ease;
        }
        .hero-btn:hover {
          background-color: #28a745;
          color: #fff;
          transform: scale(1.1);
          transition: all 0.3s ease;
        }
      `}</style>
    </section>
  );
};

export default Hero;
