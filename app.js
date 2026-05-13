import React, { useState } from 'react';
import { Utensils, Star, ChefHat, MapPin, Clock, Phone } from 'lucide-react';
import './App.css';

const App = () => {
  const [isMenuOpen, setIsMenuOpen] = useState(false);

  // Smooth scroll handler
  const scrollTo = (id) => {
    const element = document.getElementById(id);
    element?.scrollIntoView({ behavior: 'smooth' });
    setIsMenuOpen(false);
  };

  return (
    <div className="app-container">
      {/* Navigation */}
      <nav className="navbar">
        <div className="logo" onClick={() => scrollTo('home')}>
          <Utensils className="logo-icon" /> Akis
        </div>
        <ul className={`nav-links ${isMenuOpen ? 'active' : ''}`}>
          <li onClick={() => scrollTo('about')}>About</li>
          <li onClick={() => scrollTo('menu')}>Menu</li>
          <li onClick={() => scrollTo('gallery')}>Gallery</li>
          <li onClick={() => scrollTo('contact')}>Contact</li>
        </ul>
      </nav>

      {/* Hero Section */}
      <section 
        id="home" 
        className="hero" 
        style={{ backgroundImage: `linear-gradient(rgba(0,0,0,0.5), rgba(0,0,0,0.5)), url('image_3a3ab3.jpg')` }}
      >
        <div className="hero-content">
          <h1>Welcome to Akis</h1>
          <p>Authentic Mediterranean Cuisine</p>
          <div className="hero-btns">
            <button className="btn btn-orange" onClick={() => scrollTo('menu')}>View Menu</button>
            <button className="btn btn-white" onClick={() => scrollTo('contact')}>Reserve Table</button>
          </div>
        </div>
      </section>

      {/* About Section */}
      <section id="about" className="about">
        <h2 className="section-title">Our Story</h2>
        <div className="about-container">
          <img src="image_3a3ad2.jpg" alt="Chef at Akis" className="about-img" />
          <div className="about-text">
            <p>At Akis, we bring the vibrant flavors of the Mediterranean to your table. Our recipes are passed down through generations with a modern culinary approach.</p>
            <div className="about-icons">
              <div className="icon-box"><Utensils /><span>Fresh Ingredients</span></div>
              <div className="icon-box"><ChefHat /><span>Expert Chefs</span></div>
              <div className="icon-box"><Star /><span>5-Star Rating</span></div>
            </div>
          </div>
        </div>
      </section>

      {/* Dynamic Menu Section */}
      <section id="menu" className="menu">
        <h2 className="section-title">Our Menu</h2>
        <MenuCategory title="Appetizers" items={[
          { name: "Greek Mezze Platter", desc: "Hummus, tzatziki, dolmades, and pita bread", price: "$18" },
          { name: "Saganaki", desc: "Pan-fried kasseri cheese flambéed with ouzo", price: "$14" }
        ]} />
        <MenuCategory title="Main Courses" items={[
          { name: "Moussaka", desc: "Traditional layered eggplant and beef casserole", price: "$26" },
          { name: "Grilled Sea Bass", desc: "Fresh Mediterranean sea bass with herbs", price: "$32" }
        ]} />
      </section>

      {/* Contact Section */}
      <section id="contact" className="contact">
        <h2 className="section-title white">Visit Us</h2>
        <div className="contact-cards">
          <ContactCard icon={<MapPin />} title="Location" content="123 Mediterranean Avenue, Downtown" />
          <ContactCard icon={<Clock />} title="Hours" content="Mon-Thu: 11am - 10pm" />
          <ContactCard icon={<Phone />} title="Contact" content="(555) 123-4567" />
        </div>
      </section>
    </div>
  );
};

// Sub-components for better organization
const MenuCategory = ({ title, items }) => (
  <div className="menu-category">
    <h3>{title}</h3>
    {items.map((item, idx) => (
      <div key={idx} className="menu-item">
        <div className="item-info">
          <h4>{item.name}</h4>
          <p>{item.desc}</p>
        </div>
        <div className="item-price">{item.price}</div>
      </div>
    ))}
  </div>
);

const ContactCard = ({ icon, title, content }) => (
  <div className="card">
    <div className="card-icon">{icon}</div>
    <h4>{title}</h4>
    <p>{content}</p>
  </div>
);

const images = [
  "image_3a3ad9.jpg",
  "image_3a3af6.png",
  "image_3a3b18.jpg",
  "image_3a3b36.jpg"
];

const Gallery = () => {
  const [selectedImg, setSelectedImg] = useState(null);

  return (
    <section id="gallery" className="gallery-section">
      <h2 className="section-title">Gallery</h2>
      
      <div className="gallery-grid">
        {images.map((img, index) => (
          <div key={index} className="gallery-item" onClick={() => setSelectedImg(img)}>
            <img src={img} alt={`Gallery dish ${index + 1}`} />
          </div>
        ))}
      </div>

      {/* Lightbox Overlay */}
      {selectedImg && (
        <div className="lightbox-overlay" onClick={() => setSelectedImg(null)}>
          <span className="close-btn">&times;</span>
          <img src={selectedImg} alt="Enlarged view" className="lightbox-img" />
        </div>
      )}
    </section>
  );
};

export default Gallery;

export default App;