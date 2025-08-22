import React, { createContext, useState, useEffect } from "react";
import djimage from '../assets/images/djimage.jpg';
import catering from '../assets/images/catering.jpg';
import photographer from '../assets/images/photographer.jpg';

export const ServiceContext = createContext();

const mockServices = [
  {
    id: 1,
    name: "DJ Rockstar",
    price: 5000,
    rating: 4.5,
    category: "DJ",
    location: "Chennai",
    availableDates: ["2025-08-25", "2025-08-28"],
    image: djimage,
    reviews: ["Great music!", "Loved it!"]
  },
  {
    id: 2,
    name: "Catering Masters",
    price: 12000,
    rating: 4.2,
    category: "Caterer",
    location: "Bangalore",
    availableDates: ["2025-08-23", "2025-08-27"],
    image: catering,
    reviews: ["Delicious food!", "Nice service."]
  },
  {
    id: 3,
    name: "Photo Studio Pro",
    price: 8000,
    rating: 4.8,
    category: "Photographer",
    location: "Hyderabad",
    availableDates: ["2025-08-21", "2025-08-24"],
    image: photographer,
    reviews: ["Amazing photos!", "Highly recommended."]
  }
];

export const ServiceProvider = ({ children }) => {
  const [services, setServices] = useState([]);
  const [selectedService, setSelectedService] = useState(null);
  const [filters, setFilters] = useState({ search: "", category: "", rating: 0 });

  useEffect(() => {
    setTimeout(() => {
      setServices(mockServices);
    }, 1000);
  }, []);

  return (
    <ServiceContext.Provider value={{ services, selectedService, setSelectedService, filters, setFilters }}>
      {children}
    </ServiceContext.Provider>
  );
};