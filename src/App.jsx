import './App.css';
import Navbar from './components/Navbar';
import Hero from './components/Hero';
import About from './components/About';
import Experience from './components/Experience';
import Projects from './components/Projects';
import Skills from './components/Skills';
import Contact from './components/Contact';
import ThreeScene from './components/ThreeScene';
import CursorPointer from './components/CursorPointer';
import ScrollReveal from './components/ScrollReveal';

function App() {
  return (
    <>
      <ThreeScene />
      <CursorPointer />
      <Navbar />
      <main className="site-main">
        <Hero />
        <div className="content-frame">
          <ScrollReveal><About /></ScrollReveal>
          <ScrollReveal delay={0.06}><Experience /></ScrollReveal>
          <ScrollReveal delay={0.1}><Projects /></ScrollReveal>
          <ScrollReveal delay={0.08}><Skills /></ScrollReveal>
          <ScrollReveal delay={0.04}><Contact /></ScrollReveal>
        </div>
      </main>
    </>
  );
}

export default App;
