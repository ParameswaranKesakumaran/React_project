// src/App.js
import React from 'react';
import { BrowserRouter as Router, Routes, Route } from 'react-router-dom';
import Navbar from './components/Navbar';
import Footer from './components/Footer';
import Home from './components/Home';
import About from './components/About';
import ContactUs from './components/ContactUs';
import Partners from './components/Partners';
import Events from './components/Events';
import Investments from './components/Investments';
import ProgramSriLanka from './components/ProgramSriLanka';
import ProgramNigeria from './components/ProgramNigeria';

function App() {
  return (
    <Router>
      <Navbar />
      <Routes>
        <Route path="/" element={<Home />} />
        <Route path="/about" element={<About />} />
        <Route path="/contact" element={<ContactUs />} />
        <Route path="/partners" element={<Partners />} />
        <Route path="/events" element={<Events />} />
        <Route path="/investments" element={<Investments />} />
        <Route path="/programs/sri-lanka" element={<ProgramSriLanka />} />
        <Route path="/programs/nigeria" element={<ProgramNigeria />} />
        {/* Add more program routes as needed */}
      </Routes>
      <Footer />
    </Router>
  );
}

export default App;