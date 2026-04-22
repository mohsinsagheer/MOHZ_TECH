import Navbar from "./components/Navbar";
import Hero from "./components/Hero";
import BrandCarousel from "./components/BrandCarousel";
import Services from "./components/Services";
import Teams from "./components/Team";
import Footer from "./components/Footer";

import { Routes, Route } from "react-router-dom";

function App() {
  return (
    <>
      <Navbar />

      <Routes>
        {/* ✅ HOME (LANDING PAGE) */}
        <Route
          path="/"
          element={
            <>
              <Hero />
              <BrandCarousel />
            </>
          }
        />

        {/* ✅ SERVICES */}
        <Route path="/services" element={<Services />} />

        {/* ✅ TEAM */}
        <Route path="/team" element={<Teams />} />
      </Routes>
      <Footer />
    </>
  );
}

export default App;