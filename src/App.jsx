import { Routes, Route } from "react-router-dom";
import Navbar from "./components/Navbar";
import HeroSection from "./components/HeroSection";
import About from "./components/About";
import Clients from "./components/Clients";
import CelebritySourcing from "./components/CelebritySourcing";
import Portfolio from "./components/Portfolio";
import FAQ from "./components/FAQ";
import Footer from "./components/Footer";
import ScrollToTop from "./components/ScrollToTop";

import Social from "./pages/Social";

function Home() {
  return (
    <>
      <HeroSection />
      <About />
      <CelebritySourcing />
      <Portfolio />
      <Clients />
      <FAQ />
    </>
  );
}

function App() {
  return (
    <>
      <ScrollToTop />
      <Navbar />

      <Routes>
        <Route path="/" element={<Home />} />
        <Route path="/social" element={<Social />} />
      </Routes>

      <Footer />
    </>
  );
}

export default App;
