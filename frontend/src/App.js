import React from "react";
import "./App.css";
import { BrowserRouter, Routes, Route } from "react-router-dom";
import Navbar from "./components/Navbar";
import Footer from "./components/Footer";
import WhatsAppButton from "./components/WhatsAppButton";
import Home from "./pages/Home";
import RentalMobil from "./pages/RentalMobil";
import RentalMotor from "./pages/RentalMotor";
import OpenTrip from "./pages/OpenTrip";
import VehicleDetail from "./pages/VehicleDetail";
import TripDetail from "./pages/TripDetail";
import Tentang from "./pages/Tentang";
import Kontak from "./pages/Kontak";
import { Toaster } from "./components/ui/sonner";

function App() {
  return (
    <div className="App">
      <BrowserRouter>
        <Navbar />
        <Routes>
          <Route path="/" element={<Home />} />
          <Route path="/mobil" element={<RentalMobil />} />
          <Route path="/motor" element={<RentalMotor />} />
          <Route path="/open-trip" element={<OpenTrip />} />
          <Route path="/kendaraan/:id" element={<VehicleDetail />} />
          <Route path="/trip/:id" element={<TripDetail />} />
          <Route path="/tentang" element={<Tentang />} />
          <Route path="/kontak" element={<Kontak />} />
        </Routes>
        <Footer />
        <WhatsAppButton />
        <Toaster />
      </BrowserRouter>
    </div>
  );
}

export default App;
