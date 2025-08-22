import React from "react";
import Navbar from "./components/Navbar";
import { ServiceProvider } from './context/ServiceContext';
import ServiceList from "./pages/ServiceList";
import "./App.css";

function App() {
  return (
    <ServiceProvider>
      <div className="app">
        <Navbar />
        <div className="container">
          <ServiceList />
        </div>
      </div>
    </ServiceProvider>
  );
}

export default App;
