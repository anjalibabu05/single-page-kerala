import React from "react";
import { FaFacebookF, FaTwitter, FaInstagram, FaLinkedinIn } from "react-icons/fa";
import './Footer.css'

const Footer = () => {
  return (
    <footer
      className="text-white pt-5 pb-3"
      style={{
        background: "linear-gradient(to right, #006400, #228B22)",
      }}
    >
      <div className="container">
        <div className="row text-center text-md-start">
          {/* About Section */}
          <div className="col-md-4 mb-4">
            <h5 className="fw-bold mb-3">Kerala Tourism</h5>
            <p>Explore the beautiful backwaters, hills, beaches, and rich culture of God's Own Country.</p>
          </div>

          {/* Quick Links */}
          <div className="col-md-4 mb-4">
            <h5 className="fw-bold mb-3">Quick Links</h5>
            <ul className="list-unstyled">
              <li><a href="#home" className="text-white text-decoration-none footer-link">Home</a></li>
              <li><a href="#places" className="text-white text-decoration-none footer-link">Places</a></li>
              <li><a href="#services" className="text-white text-decoration-none footer-link">Services</a></li>
              <li><a href="#contact" className="text-white text-decoration-none footer-link">Contact</a></li>
            </ul>
          </div>

          {/* Social Media */}
          <div className="col-md-4 mb-4 text-center text-md-start">
            <h5 className="fw-bold mb-3">Follow Us</h5>
            <div className="d-flex gap-3 justify-content-center justify-content-md-start">
              <a href="#" className="text-white fs-5 footer-icon"><FaFacebookF /></a>
              <a href="#" className="text-white fs-5 footer-icon"><FaTwitter /></a>
              <a href="#" className="text-white fs-5 footer-icon"><FaInstagram /></a>
              <a href="#" className="text-white fs-5 footer-icon"><FaLinkedinIn /></a>
            </div>
          </div>
        </div>

        <hr className="bg-light" />

        <div className="text-center">
          <small>© {new Date().getFullYear()} Kerala Tourism | All Rights Reserved</small>
        </div>
      </div>
    </footer>
  );
};

export default Footer;
