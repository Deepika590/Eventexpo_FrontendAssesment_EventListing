import React from "react";

function ServiceCard({ service, onClick }) {
  return (
    <div className="card" onClick={onClick}>
      <img src={service.image} alt={service.name} className="card-img"/>
      <h3 className="card-title">{service.name}</h3>
      <p className="card-price">Price: ₹{service.price}</p>
      <p className="card-rating">Rating: ⭐{service.rating}</p>
      <p className="card-location">Location: {service.location}</p>
    </div>
  );
}

export default ServiceCard;
