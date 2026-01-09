import { Routes, Route } from 'react-router-dom';
import { Navbar } from './components/Navbar';
import { HeroSection } from './components/HeroSection';
import { WhyChooseUs } from './components/WhyChooseUs';
import { MenuSection } from './components/MenuSection';
import { HowToOrder } from './components/HowToOrder';
import { Testimonials } from './components/Testimonials';
import { FinalCTA } from './components/FinalCTA';
import { Footer } from './components/Footer';
import { WhatsAppFloating } from './components/WhatsAppFloating';
import { MenuPage } from './components/MenuPage';

function HomePage() {
  return (
    <div className="min-h-screen bg-[#F8F9FA]">
      <Navbar />
      <HeroSection />
      <WhyChooseUs />
      <MenuSection />
      <HowToOrder />
      <Testimonials />
      <FinalCTA />
      <Footer />
    </div>
  );
}

export default function App() {
  return (
    <>
      <WhatsAppFloating />
      <Routes>
        <Route path="/" element={<HomePage />} />
        <Route path="/menu" element={<MenuPage />} />
      </Routes>
    </>
  );
}