import React from "react";
import { BrowserRouter as Router, Routes, Route } from "react-router-dom";
import Navbar from "./components/Navbar";
import Home from "./pages/Home";
import Snippets from "./components/Snippets";
import Projects from "./pages/Projects"; // import your new page
import Resources from "./components/Resources";
import Community from "./pages/Community";

function App() {
  return (
    <Router>
      <Navbar />
      <Routes>
        <Route path="/" element={<Home />} />
        <Route path="/snippets" element={<Snippets />} />
        <Route path="/projects" element={<Projects />} /> {/* add here */}
        <Route path="/resources" element={<Resources />} />
        <Route path="/community" element={<Community />} />
      </Routes>
    </Router>
  );
}

export default App;
