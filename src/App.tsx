import { useState } from 'react';
import Loader from './components/Loader';
import Cursor from './components/Cursor';
import GridBackground from './components/GridBackground';
import Nav from './components/Nav';
import Hero from './components/Hero';
import About from './components/About';
import Education from './components/Education';
import Skills from './components/Skills';
import Building from './components/Building';
import Hobbies from './components/Hobbies';
import Contact from './components/Contact';
import Footer from './components/Footer';
import { useLenis } from './lib/useLenis';

function App() {
  const [loaded, setLoaded] = useState(false);
  useLenis(loaded);

  return (
    <>
      <Loader onDone={() => setLoaded(true)} />
      <div className="noise" />
      <GridBackground />
      <Cursor />
      <Nav />
      <main className="relative">
        <Hero />
        <About />
        <Education />
        <Skills />
        <Building />
        <Hobbies />
        <Contact />
      </main>
      <Footer />
    </>
  );
}

export default App;
