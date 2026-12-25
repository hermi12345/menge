import Navbar from './components/Navbar.jsx';
import Hero from './components/Hero.jsx';
import Sectors from './components/Sectors.jsx';
import About from './components/About.jsx';
import Experience from './components/Experience.jsx';
import Expertise from './components/Expertise.jsx';
import Achievements from './components/Achievements.jsx';
import Portfolio from './components/Portfolio.jsx';
import Credentials from './components/Credentials.jsx';
import Contact from './components/Contact.jsx';
import Footer from './components/Footer.jsx';
import MobileCTA from './components/MobileCTA.jsx';

export default function App() {
  return (
    <>
      <Navbar />
      <main>
        <Hero />
        <Sectors />
        <About />
        <Experience />
        <Expertise />
        <Achievements />
        <Portfolio />
        <Credentials />
        <Contact />
      </main>
      <Footer />
      <MobileCTA />
    </>
  );
}
