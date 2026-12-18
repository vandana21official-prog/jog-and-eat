import React from "react";
import Navbar from "./components/nav";
import FAQ from "./components/faq";
import Footer from "./components/footer";
import "./App.css";

export default function App() {
  return (
    <div className="site" id="home">
      <Navbar />
      <main className="home-content">
        <FAQ />
      </main>
      <Footer />
    </div>
  );
}
