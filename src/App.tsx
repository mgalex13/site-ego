import './App.css';
import Header from './sections/Header';
import HeroSection from './sections/HeroSection';
import WorkSection from './sections/WorkSection';
import ServicesSection from './sections/ServicesSection';
import StudioSection from './sections/StudioSection';
import ContactSection from './sections/ContactSection';
import Footer from './sections/Footer';

function App() {
  return (
    <>
      <a className="skip-link" href="#main">Skip to content</a>
      <Header />
      <main id="main">
        <HeroSection />
        <WorkSection />
        <ServicesSection />
        <StudioSection />
        <ContactSection />
      </main>
      <Footer />
    </>
  );
}

export default App;
