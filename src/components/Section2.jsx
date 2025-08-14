import React from "react";
import history1 from '../assets/history1.jpg';
import history2 from '../assets/history2.jpg';
import history3 from '../assets/history3.jpg';
import './section2.css'

const Section2 = () => {
  const historyItems = [
    { 
      title: "Pathanamba Swami Temple", 
      description: "A historic temple dedicated to Lord Shiva, known for its unique architecture and serene surroundings.", 
      image: history1 
    },
    { 
      title: "Spice Trade", 
      description: "Kerala played a major role in spice trade with Europe.", 
      image: history2 
    },
    { 
      title: "Cheenavala", 
      description: "The iconic Chinese fishing nets of Kochi, a unique traditional fishing method.", 
      image: history3 
    },
  ];

  return (
    <section id="history" className="py-5" style={{ backgroundColor: "#dcf5ffff" }}>
      <div className="container">
        <h2 className="text-center text-primary mb-5 fw-bold">Tastes Of Kerala</h2>
        <div className="row g-4">
          {historyItems.map((item, index) => (
            <div className="col-12 col-sm-6 col-md-4" key={index}>
              <div className="card h-100 shadow-lg border-0 rounded-4 hover-scale" style={{ transition: "transform 0.3s" }}>
                <img 
                  src={item.image} 
                  alt={item.title} 
                  className="card-img-top rounded-top-4" 
                  style={{ height: "200px", objectFit: "cover" }} 
                />
                <div className="card-body text-center">
                  <h5 className="card-title fw-bold">{item.title}</h5>
                  <p className="card-text text-muted">{item.description}</p>
                  <a href="#history-details" className="btn btn-outline-warning mt-3">
                    Read More
                  </a>
                </div>
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
};

export default Section2;
