import Navigation from './components/Navigation';
import Hero from './components/Hero';
import Collections from './components/Collections';
import Products from './components/Products';
import About from './components/About';
import FAQ from './components/FAQ';
import Consultation from './components/Consultation';
import RareFinds from './components/RareFinds';
import Contact from './components/Contact';

function App() {
  return (
    <div className="min-h-screen bg-stone-50">
      <Navigation />
      <Hero />
      <Collections />
      <Products />
      <About />
      <FAQ />
      <Consultation />
      <RareFinds />
      <Contact />
    </div>
  );
}

export default App;
