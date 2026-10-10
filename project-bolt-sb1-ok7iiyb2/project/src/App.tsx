import { MotionConfig } from 'framer-motion';
import Navigation from './components/Navigation';
import Hero from './components/Hero';
import Projects from './components/Projects';
import Experience from './components/Experience';
import About from './components/About';
import Contact from './components/Contact';

export default function App() {
  return (
    <MotionConfig reducedMotion="user" transition={{ type: 'spring', bounce: 0, duration: 0.4 }}>
      <a className="skip-link" href="#main">Skip to content</a>
      <Navigation />
      <main id="main"><Hero /><Projects /><Experience /><About /><Contact /></main>
      <footer className="footer shell">
        <a className="wordmark" href="#home">SB<span>.</span></a>
        <p>Shubham Baghel <span>© {new Date().getFullYear()}</span></p>
        <a href="#home">Back to top ↑</a>
      </footer>
    </MotionConfig>
  );
}
