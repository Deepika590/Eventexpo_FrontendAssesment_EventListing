import React, { useContext } from "react";
import { ServiceContext } from "../context/ServiceContext";
import ServiceCard from "../components/ServiceCard";
import ServiceModal from "../components/ServiceModal";
import Filters from "../components/Filters";

function ServiceList() {
  const { services, setSelectedService, filters } = useContext(ServiceContext);

  const filtered = services.filter(
    (s) =>
      s.name.toLowerCase().includes(filters.search.toLowerCase()) &&
      (filters.category ? s.category === filters.category : true)
  );

 return (
    <div>
      <Filters />
      <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
        {filtered.map((service) => (
          <ServiceCard key={service.id} service={service} onClick={() => setSelectedService(service)} />
        ))}
      </div>
      <ServiceModal />
    </div>
  );
}

export default ServiceList;
