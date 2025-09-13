import React from 'react';
import Navbar from './components/Navbar';
import HeroSection from './components/HeroSection';
import Footer from './components/Footer'; // Import the new Footer component
import './styles.css';

function App() {
  return (
    <div className="App">
      <Navbar />
      <HeroSection />
      <Footer /> {/* Add the Footer component here */}
    </div>
  );
}

export default App;