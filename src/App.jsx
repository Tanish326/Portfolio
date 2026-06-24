import Navbar from "./Navbar";
import Home from "./Home";
import Projects from "./Projects";
import Contact from "./Contact";
import { Routes, Route } from "react-router-dom";
import { useState } from "react";

const App = () => {

  
  return (
    <>
      <Navbar />

      <Routes>
        <Route path="/" element={<Home />} />
        <Route path="/projects" element={<Projects />} />
        <Route path="/Contact" element={<Contact />} />
        
      </Routes>

    </>
  );
};

export default App;