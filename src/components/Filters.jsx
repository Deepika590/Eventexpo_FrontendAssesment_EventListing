import React, { useContext } from "react"; 
import { ServiceContext } from "../context/ServiceContext";

function Filters() { const { filters, setFilters } = useContext(ServiceContext); 
return ( 
<div className="filters"> <input type="text" placeholder="Search..."
     value={filters.search} onChange={(e) => setFilters({ ...filters, search: e.target.value })} />
      <select value={filters.category} onChange={(e) => setFilters({ ...filters, category: e.target.value })} >
         <option value="">All</option> <option value="DJ">DJ</option>
          <option value="Photographer">Photographer</option> 
          <option value="Caterer">Caterer</option>
           </select>
            </div> ); }
 export default Filters;