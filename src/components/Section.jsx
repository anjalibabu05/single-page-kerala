import React from "react";
import 'animate.css';

const Section = ({ id, title, items }) => {
  return (
    <section
      id={id}
      className="py-5"
      style={{
        background: "linear-gradient(to right, #99b2a3ff, #ffffff)",
      }}
    >
      <div className="container">
        <h2 className="text-center text-success mb-5 fw-bold animate__animated animate__fadeInDown">
          {title}
        </h2>
        <div className="row g-4">
          {items.map((item, index) => (
            <div className="col-12 col-sm-6 col-md-4" key={index}>
              <div
                className="card h-100 shadow-lg border-0 rounded-4 hover-scale animate__animated animate__zoomIn"
                style={{ transition: "transform 0.3s" }}
              >
                {/* IMAGE */}
                {item.image && (
                  <img
                    src={item.image} // must be the imported variable
                    alt={item.name}
                    className="card-img-top rounded-top-4"
                    style={{ height: "200px", objectFit: "cover" }}
                  />
                )}
                <div className="card-body text-center">
                  {/* Optional icon */}
                  {item.icon && (
                    <div className="mb-3 text-success" style={{ fontSize: "2rem" }}>
                      {item.icon}
                    </div>
                  )}
                  <h5 className="card-title fw-bold">{item.name}</h5>
                  <p className="card-text text-muted">{item.description}</p>
                  <button className="btn btn-outline-success mt-3">
                    Learn More
                  </button>
                </div>
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
};

export default Section;
