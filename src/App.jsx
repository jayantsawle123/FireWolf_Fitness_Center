import { Routes, Route } from "react-router-dom";
import Navbar from "./Components/Navbar";
import Home from "./Pages/Home";
import Plans from "./Pages/Plans";
import About from "./Pages/About";
import Contact from "./Pages/Contact";
import "./App.css";
import Footer from "./Components/Footer";
import Trainers from "./Pages/Trainers";
import Services from "./Pages/Services";
import Gallery from "./Components/Gallery";

function App() {
  return (
    <div>
      <Navbar />
      <Routes>
        <Route path="/" element={<Home />} />
        <Route path="/plans" element={<Plans />} />
        <Route path="/trainers" element={<Trainers />} />
        <Route path="/services" element={<Services />} />
        <Route path="/about" element={<About />} />
        <Route path="/contact" element={<Contact />} />
      </Routes>
      <Footer/>
    </div>
  );
}

export default App;
