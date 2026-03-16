import Hero from "./components/Hero";
import Navbar from "./components/Navbar";
import About from "./components/About";
import Project from "./components/Projects";
import Skills from "./components/Skills";
import Contact from "./components/Contact";
import Footer from "./components/Footer"
import Link from "next/link";

export default function Home(){
  return(
    <main>
    <Hero/>
    <Navbar/>
    <About/>
    <Skills/>
    <Project/>
    <Contact/>
    <Footer/>
    </main>
  )
}