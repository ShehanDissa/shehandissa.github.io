import { useState, useEffect } from 'react';
import Navbar from './components/Navbar';
import Hero from './components/Hero';
import About from './components/About';
import Projects from './components/Projects';
import Skills from './components/Skills';
import Experience from './components/Experience';
import Contact from './components/Contact';
import ThreeScene from './components/ThreeScene';
import CustomizerBar from './components/CustomizerBar';

function App() {
  // Theme state: light vs dark
  const [theme, setTheme] = useState(() => {
    const savedTheme = localStorage.getItem('portfolio-theme');
    return savedTheme ? savedTheme : 'dark';
  });

  // 3D Material / Accent customizer state (WebGi style)
  const [activeColorTheme, setActiveColorTheme] = useState({
    id: 'violet',
    name: 'Violet Glow',
    hex: '#8b5cf6',
    secondaryHex: '#06b6d4',
  });

  const [isWireframe, setIsWireframe] = useState(false);
  const [isInteractiveMode, setIsInteractiveMode] = useState(false);

  useEffect(() => {
    // Apply theme class to body element
    document.body.className = theme;
    localStorage.setItem('portfolio-theme', theme);
  }, [theme]);

  // Update dynamic CSS custom variables when active 3D color theme changes
  useEffect(() => {
    if (activeColorTheme?.hex) {
      document.documentElement.style.setProperty('--color-primary', activeColorTheme.hex);
      document.documentElement.style.setProperty(
        '--color-primary-glow',
        `${activeColorTheme.hex}25`
      );
      document.documentElement.style.setProperty(
        '--color-primary-border',
        `${activeColorTheme.hex}50`
      );
    }
    if (activeColorTheme?.secondaryHex) {
      document.documentElement.style.setProperty('--color-secondary', activeColorTheme.secondaryHex);
    }
  }, [activeColorTheme]);

  const toggleTheme = () => {
    setTheme((prevTheme) => (prevTheme === 'dark' ? 'light' : 'dark'));
  };

  return (
    <>
      {/* Persistent Full-Viewport 3D Background Canvas (Top to Bottom Scroll Animation) */}
      <div className={`persistent-3d-canvas-container ${isInteractiveMode ? 'interactive-mode' : ''}`}>
        <ThreeScene
          theme={theme}
          activeColorTheme={activeColorTheme}
          isWireframe={isWireframe}
          isInteractiveMode={isInteractiveMode}
        />
      </div>

      <Navbar theme={theme} toggleTheme={toggleTheme} />
      <main>
        <Hero />
        <About />
        <Projects />
        <Skills />
        <Experience />
        <Contact />
      </main>

      {/* WebGi-Style Floating 3D Customizer Bar */}
      <CustomizerBar
        activeColorTheme={activeColorTheme}
        setActiveColorTheme={setActiveColorTheme}
        isWireframe={isWireframe}
        setIsWireframe={setIsWireframe}
        isInteractiveMode={isInteractiveMode}
        setIsInteractiveMode={setIsInteractiveMode}
      />
    </>
  );
}

export default App;
