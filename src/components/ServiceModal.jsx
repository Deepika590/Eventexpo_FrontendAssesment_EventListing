import React, { useContext } from "react";
import { ServiceContext } from "../context/ServiceContext";
import BookingForm from "./BookingForm";

function ServiceModal() {
  const { selectedService, setSelectedService } = useContext(ServiceContext);
  if(!selectedService) return null;

  return (
    <div className="modal">
      <div className="modal-content">
        <button className="button" onClick={() => setSelectedService(null)}>Close</button>
        <h2>{selectedService.name}</h2>
        <img src={selectedService.image} alt="" />
        <p>Price: ₹{selectedService.price}</p>
        <p>Rating: ⭐{selectedService.rating}</p>
        <p>Available Dates: {selectedService.availableDates.join(", ")}</p>
        <BookingForm service={selectedService} />
      </div>
    </div>
  );
}

export default ServiceModal;
