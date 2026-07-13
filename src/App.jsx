import { BrowserRouter as Router, Routes, Route } from "react-router-dom";
import Header from "./components/Header";
import Hero from "./components/Hero";
import About from "./components/About";
import Projects from "./components/Projects";
import Contact from "./components/Contact";
import BendingGrid from "./components/BendGrids";

export default function App() {
  return (
    <>
      <BendingGrid />
      <div className="flex flex-col h-min-screen font-[500]">
        <Header />
        <Hero />
        <About />
        <Projects />
        <Contact />
      </div>
    </>
  );
}
