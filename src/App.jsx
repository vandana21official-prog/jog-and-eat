import React from "react";
import "./App.css";
import Navbar from "./components/nav.jsx";
import Footer from "./components/footer.jsx";

export default function App() {
  return (
    <div className="site" id="home">
      <Navbar />
      <main className="home-content" />
      <Footer />
    </div>
  );
}
