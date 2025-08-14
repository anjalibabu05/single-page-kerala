import React from "react";

const Navbar = () => {
  return (
    <nav className="navbar navbar-expand-lg navbar-dark" style={{ background: "linear-gradient(to right, #FFD700, #228B22)" }}>
      <div className="container">
        <a className="navbar-brand fw-bold text-dark" href="#home">🌿 Kerala</a>
        <button className="navbar-toggler" type="button" data-bs-toggle="collapse" data-bs-target="#navbarNav">
          <span className="navbar-toggler-icon"></span>
        </button>
        <div className="collapse navbar-collapse" id="navbarNav">
          <ul className="navbar-nav ms-auto ">
            <li className="nav-item "><a className="nav-link text-dark fw-bold" href="#culture">Culture</a></li>
            <li className="nav-item "><a className="nav-link text-dark fw-bold" href="#festivals">Festivals</a></li>
            <li className="nav-item "><a className="nav-link text-dark fw-bold" href="#plan">Plan Visit</a></li>
          </ul>
        </div>
      </div>
    </nav>
  );
};

export default Navbar;
