// src/App.tsx
import "./App.css";
import Header from "./Component/Header";
import Banner from "./Component/Banner";
import About from "./Component/About";
import Service from "./Component/Service";
import Contact from "./Component/Contact";

import { BrowserRouter as Router, Routes, Route } from "react-router-dom";

function App() {
  return (
    <Router>
      <Header />

      <Routes>
        <Route path="/" element={<Banner />} />
        <Route path="/about" element={<About />} />
        <Route path="/services" element={<Service />} />
        <Route path="/contact" element={<Contact />} />
      </Routes>
    </Router>
  );
}

export default App;
