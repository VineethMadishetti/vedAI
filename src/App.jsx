import React, { useEffect } from 'react';
// Import all the components
import Navbar from './components/Navbar';
import Hero from './components/Hero';
import About from './components/About';
import Services from './components/Services';
import Impact from './components/Impact';
import Team from './components/Team';
import Clients from './components/Clients';
import Contact from './components/Contact';
import Footer from './components/Footer';
import FloatingButtons from './components/FloatingButtons';


import './App.css'; // If we need specific animations or styles for the app layout

function App() {
  useEffect(() => {
    window.history.scrollRestoration = 'manual'; // prevent browser auto scroll
    window.scrollTo(0, 0);
  }, []);
  return (
    <>
      <Navbar />
      <main>
        <Hero />
        <Services />
        <Team />
        {/* <About /> */}
        <Impact />
        <Clients />
        <Contact />
      </main>
      <Footer />
      <FloatingButtons />
    </>
  );
}

export default App;