import React from "react";
import "./App.css";
import Navbar from "./components/Navbar";
import HeroSection from "./components/HeroSection";
import { Route, Routes } from "react-router";
import ReviewsPage from "./components/ReviewsPage";
import MenuPage from "./components/MenuPage";

import ReservationsPage from "./components/ReservationsPage";
import LocationPage from "./components/LocationPage";
import Footer from "./components/footer";
import AboutUsPage from "./components/AboutUsPage";

const App = () => {
  return (
    <div>
      <Navbar />

      <Routes>
        <Route path="/" element={<HeroSection />} />
        <Route path="/reviews" element={<ReviewsPage />} />
        <Route path="/menu" element={<MenuPage />} />
        <Route path="/reservations" element={<ReservationsPage />} />
        <Route path="/location" element={<LocationPage />} />
        <Route path="/about" element={<AboutUsPage />} />
      </Routes>

      <Footer />
    </div>
  );
};

export default App;
