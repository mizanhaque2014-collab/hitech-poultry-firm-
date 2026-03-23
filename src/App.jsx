import React, { useState, useEffect } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { ShoppingCart, Heart, ShieldCheck, ArrowRight, User, Phone, Mail, MapPin, CheckCircle2, Menu, X, Sparkles, Scale, Thermometer, Droplets } from 'lucide-react';
import './index.css';

// Components
const Navbar = () => {
  const [scrolled, setScrolled] = useState(false);
  const [isOpen, setIsOpen] = useState(false);

  useEffect(() => {
    const handleScroll = () => {
      setScrolled(window.scrollY > 20);
    };
    window.addEventListener('scroll', handleScroll);
    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

  const navLinks = [
    { name: 'Home', href: '#home' },
    { name: 'Product Detail', href: '#product-detail' },
    { name: 'Hygiene', href: '#hygiene' },
    { name: 'B2B Inquiry', href: '#inquiry' },
    { name: 'Contact', href: '#contact' }
  ];

  return (
    <nav className={`fixed top-0 w-full z-50 transition-all duration-300 ${scrolled ? 'glass py-4 shadow-lg' : 'bg-transparent py-6'}`}>
      <div className="container flex justify-between items-center bg-transparent">
        <div className="flex items-center gap-3">
          <div className="w-10 h-10 bg-primary rounded-lg flex items-center justify-center shadow-lg">
            <ShieldCheck className="text-accent" />
          </div>
          <span className={`text-2xl font-bold font-outfit tracking-tight ${scrolled ? 'text-primary' : 'text-white'}`}>HITECH POULTRY</span>
        </div>

        <div className="hidden md:flex items-center gap-10">
          {navLinks.map((item) => (
            <a key={item.name} href={item.href} className={`font-semibold text-sm uppercase tracking-widest transition-all hover:scale-105 ${scrolled ? 'text-primary/70 hover:text-primary' : 'text-white/70 hover:text-white'}`}>
              {item.name}
            </a>
          ))}
          <a href="#inquiry" className="btn btn-accent px-6 py-2.5 shadow-xl shadow-accent/20">Get Quote</a>
        </div>

        <div className="md:hidden cursor-pointer" onClick={() => setIsOpen(!isOpen)}>
          {isOpen ? <X size={32} className={scrolled ? 'text-primary' : 'text-white'} /> : <Menu size={32} className={scrolled ? 'text-primary' : 'text-white'} />}
        </div>
      </div>
      
      {/* Mobile Menu */}
      <AnimatePresence>
        {isOpen && (
          <motion.div 
            initial={{ opacity: 0, y: -20 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0, y: -20 }}
            className="absolute top-full left-0 w-full bg-white shadow-xl md:hidden py-6 border-t border-gray-100"
          >
            <div className="flex flex-col container gap-4">
              {navLinks.map((item) => (
                <a key={item.name} href={item.href} className="text-primary font-semibold text-lg hover:text-accent transition-colors" onClick={() => setIsOpen(false)}>
                  {item.name}
                </a>
              ))}
              <a href="#inquiry" className="btn btn-primary w-full mt-2" onClick={() => setIsOpen(false)}>Get Quote</a>
            </div>
          </motion.div>
        )}
      </AnimatePresence>
    </nav>
  );
};

const Hero = () => {
  const images = [
    '/assets/hero-1.png',
    '/assets/hero-2.png'
  ];
  const [currentIdx, setCurrentIdx] = useState(0);

  useEffect(() => {
    const timer = setInterval(() => {
      setCurrentIdx((prev) => (prev + 1) % images.length);
    }, 6000);
    return () => clearInterval(timer);
  }, []);

  return (
    <section id="home" className="relative h-screen min-h-[750px] flex items-center overflow-hidden bg-primary">
      <AnimatePresence mode="wait">
        <motion.div
          key={currentIdx}
          initial={{ opacity: 0, scale: 1.1 }}
          animate={{ opacity: 0.5, scale: 1 }}
          exit={{ opacity: 0, scale: 1.05 }}
          transition={{ duration: 2, ease: "easeInOut" }}
          className="absolute inset-0 z-0"
          style={{
            backgroundImage: `url(${images[currentIdx]})`,
            backgroundSize: 'cover',
            backgroundPosition: 'center'
          }}
        />
      </AnimatePresence>
      
      <div className="absolute inset-0 bg-gradient-to-r from-primary via-primary/60 to-transparent z-10" />

      <div className="container relative z-20 text-white">
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 1, delay: 0.2 }}
          className="max-w-3xl"
        >
          <div className="inline-flex items-center gap-2 px-4 py-1.5 rounded-full border border-accent/20 bg-accent/5 backdrop-blur-md mb-8">
            <Sparkles className="text-accent w-4 h-4" />
            <span className="text-accent text-sm font-bold tracking-wider uppercase">Future of Poultry</span>
          </div>
          <h1 className="text-6xl md:text-8xl font-bold mb-8 leading-[1.1] font-outfit">
            Mastering the <span className="text-accent">Kruler</span> Legacy
          </h1>
          <p className="text-xl md:text-2xl text-white/70 mb-10 leading-relaxed max-w-2xl font-light">
            From Day-1 hatchlings to premium 3.5kg harvesting, our Kruler chickens are raised in a scientific, hyper-hygienic environment for the meat market.
          </p>
          <div className="flex flex-col sm:flex-row gap-5 items-start">
            <a href="#inquiry" className="btn btn-accent text-lg px-8 py-4 shadow-xl shadow-accent/20">
              Start Partnership <ArrowRight className="ml-2 w-5 h-5 transition-transform group-hover:translate-x-1" />
            </a>
            <a href="#product-detail" className="btn bg-white/5 border border-white/20 hover:bg-white/10 text-white backdrop-blur-md text-lg px-8 py-4">
              Our Farming Process
            </a>
          </div>
        </motion.div>
      </div>

      <div className="absolute bottom-0 left-0 w-full h-32 bg-gradient-to-t from-white to-transparent z-20" />
    </section>
  );
};

const ProductDetail = () => {
  const specs = [
    { icon: <Scale />, title: "Weight Profile", desc: "Average weight ranges from 2.5kg to 3.5kg per bird." },
    { icon: <CheckCircle2 />, title: "Purpose", desc: "Optimized specifically for high-quality, succulent meat production." },
    { icon: <Thermometer />, title: "Climate Control", desc: "Scientific monitoring of temperature for stress-free growth." },
    { icon: <Droplets />, title: "Hygiene", desc: "Zero-tolerance for contamination, maintain strictly clean farms." }
  ];

  return (
    <section id="product-detail" className="section-padding bg-white relative overflow-hidden">
      <div className="container relative z-10">
        <div className="grid lg:grid-cols-2 gap-16 items-center">
          <motion.div 
            initial={{ opacity: 0, x: -50 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true }}
            className="order-2 lg:order-1"
          >
            <h2 className="text-4xl md:text-5xl mb-6">Unmatched <span className="text-accent-light bg-primary px-3 rounded text-white">Quality</span> in Every Harvest</h2>
            <p className="text-gray-600 text-lg mb-8 leading-relaxed">
              Our Kruler (Kuroiler) breed is globally recognized for its resilience and meat-to-bone ratio. We manage the entire lifecycle from day-one chicks to final harvesting, ensuring that every 2.5kg - 3.5kg bird meets international food safety standards.
            </p>
            
            <div className="grid sm:grid-cols-2 gap-6">
              {specs.map((spec, i) => (
                <div key={i} className="p-6 rounded-2xl border border-gray-100 hover:border-primary/20 transition-all hover:shadow-xl group">
                  <div className="w-12 h-12 rounded-xl bg-gray-50 flex items-center justify-center text-primary mb-4 group-hover:bg-primary group-hover:text-white transition-colors">
                    {spec.icon}
                  </div>
                  <h4 className="text-xl mb-2">{spec.title}</h4>
                  <p className="text-gray-500 text-sm">{spec.desc}</p>
                </div>
              ))}
            </div>
          </motion.div>
          
          <motion.div 
            initial={{ opacity: 0, scale: 0.8 }}
            whileInView={{ opacity: 1, scale: 1 }}
            viewport={{ once: true }}
            className="order-1 lg:order-2 relative"
          >
            <div className="bg-primary/5 absolute -inset-4 rounded-[40px] rotate-3 blur-2xl" />
            <img src="/assets/hero-2.png" alt="Kruler Chicken" className="rounded-[40px] shadow-2xl relative z-10 w-full" />
            <div className="absolute -bottom-6 -left-6 glass p-6 rounded-2xl z-20 shadow-xl border-white/50">
              <p className="text-primary font-bold text-3xl">3.5kg</p>
              <p className="text-gray-500 text-xs uppercase tracking-widest">Max Harvest Weight</p>
            </div>
          </motion.div>
        </div>
      </div>
    </section>
  );
};

const HygieneShowcase = () => {
  return (
    <section id="hygiene" className="section-padding bg-bg-soft">
      <div className="container text-center mb-16">
        <h2 className="text-4xl md:text-5xl mb-4">Cleanliness as a <span className="text-text-muted">Commitment</span></h2>
        <p className="text-gray-500 max-w-2xl mx-auto text-lg leading-relaxed">
          We maintain a zero-contamination environment with scheduled sanitation and automated monitoring.
        </p>
      </div>
      
      <div className="container grid md:grid-cols-3 gap-8">
        {[
          { title: "Day 1 Protection", desc: "Rigorous biosecurity from the moment chicks arrive at our facility." },
          { title: "Automated Systems", desc: "Self-cleaning feeders and waterers to minimize human contact." },
          { title: "Eco-Harvesting", desc: "Sustainable and hygienic harvesting processes tailored for meat quality." }
        ].map((item, i) => (
          <motion.div 
            key={i}
            initial={{ opacity: 0, y: 30 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ delay: i * 0.2 }}
            className="bg-white p-10 rounded-[32px] shadow-lg border border-gray-100/50 hover:shadow-2xl transition-shadow text-left"
          >
            <div className="w-14 h-14 rounded-full bg-primary/10 flex items-center justify-center text-primary mb-6">
              <ShieldCheck size={28} />
            </div>
            <h3 className="text-2xl mb-4">{item.title}</h3>
            <p className="text-gray-500 leading-relaxed">{item.desc}</p>
          </motion.div>
        ))}
      </div>
    </section>
  );
};

const InquirySection = () => {
  const [formData, setFormData] = useState({
    name: '',
    businessType: 'b2c',
    quantity: '',
    location: '',
    message: ''
  });

  const handleSubmit = (e) => {
    e.preventDefault();
    alert('Inquiry sent! We will contact you soon.');
  };

  return (
    <section id="inquiry" className="section-padding bg-white">
      <div className="container">
        <div className="max-w-6xl mx-auto rounded-[40px] overflow-hidden shadow-2xl flex flex-col lg:row-reverse lg:flex-row-reverse">
          <div className="lg:w-1/2 p-12 lg:p-20 bg-primary text-white flex flex-col justify-center">
            <h2 className="text-white text-4xl mb-6 leading-tight font-outfit">Scale Your Business with <span className="text-accent underline decoration-accent/30 font-bold">HITECH POULTRY</span></h2>
            <p className="text-white/70 text-lg mb-8 leading-relaxed">
              For direct scales inquiries and bulk bookings, get in touch with our Sales Lead, <strong>Shaikh Mizanur Haque</strong>.
            </p>
            <div className="space-y-6">
              <div className="flex gap-4 items-center">
                <div className="w-12 h-12 rounded-xl bg-white/10 flex items-center justify-center text-accent">
                  <Phone size={24} />
                </div>
                <div>
                  <p className="text-white/50 text-xs uppercase tracking-widest">Call / WhatsApp</p>
                  <p className="text-xl font-bold font-outfit">+91 75969 45149</p>
                </div>
              </div>
              <div className="flex gap-4 items-center">
                <div className="w-12 h-12 rounded-xl bg-white/10 flex items-center justify-center text-accent">
                  <MapPin size={24} />
                </div>
                <div>
                  <p className="text-white/50 text-xs uppercase tracking-widest">Location</p>
                  <p className="text-sm font-semibold opacity-90 leading-snug">
                    Davanga, Pirpur, Uluberia,<br/>
                    Howrah, W.B, India - 711303
                  </p>
                </div>
              </div>
            </div>
          </div>

          <div className="lg:w-1/2 p-12 lg:p-20 bg-white">
            <h3 className="text-3xl mb-8">Business Inquiry</h3>
            <form onSubmit={handleSubmit} className="space-y-6">
              <div>
                <label className="block text-sm font-bold text-gray-700 mb-2 uppercase tracking-wider">Full Name</label>
                <input 
                  type="text" 
                  required 
                  className="w-full px-6 py-4 rounded-xl border border-gray-200 focus:border-primary outline-none transition-colors bg-gray-50"
                  placeholder="Enter your name"
                  value={formData.name}
                  onChange={(e) => setFormData({...formData, name: e.target.value})}
                />
              </div>
              <div className="grid sm:grid-cols-2 gap-6">
                <div>
                  <label className="block text-sm font-bold text-gray-700 mb-2 uppercase tracking-wider">Type</label>
                  <select 
                    className="w-full px-6 py-4 rounded-xl border border-gray-200 focus:border-primary outline-none transition-colors bg-gray-50"
                    value={formData.businessType}
                    onChange={(e) => setFormData({...formData, businessType: e.target.value})}
                  >
                    <option value="b2c">B2C (Individual)</option>
                    <option value="b2b">B2B (Business)</option>
                  </select>
                </div>
                <div>
                  <label className="block text-sm font-bold text-gray-700 mb-2 uppercase tracking-wider">Quantity</label>
                  <input 
                    type="number" 
                    required 
                    className="w-full px-6 py-4 rounded-xl border border-gray-200 focus:border-primary outline-none transition-colors bg-gray-50"
                    placeholder="E.g. 500 units"
                    value={formData.quantity}
                    onChange={(e) => setFormData({...formData, quantity: e.target.value})}
                  />
                </div>
              </div>
              <div>
                <label className="block text-sm font-bold text-gray-700 mb-2 uppercase tracking-wider">Location</label>
                <input 
                  type="text" 
                  required 
                  className="w-full px-6 py-4 rounded-xl border border-gray-200 focus:border-primary outline-none transition-colors bg-gray-50"
                  placeholder="Business location / City"
                  value={formData.location}
                  onChange={(e) => setFormData({...formData, location: e.target.value})}
                />
              </div>
              <button type="submit" className="btn btn-primary w-full py-5 text-lg shadow-xl shadow-primary/20">
                Submit Inquiry
              </button>
            </form>
          </div>
        </div>
      </div>
    </section>
  );
};

const Footer = () => {
  return (
    <footer id="contact" className="bg-primary pt-20 pb-10 text-white">
      <div className="container grid md:grid-cols-4 gap-12 mb-20">
        <div className="col-span-1 md:col-span-1">
          <div className="flex items-center gap-2 mb-6">
            <div className="w-10 h-10 bg-white rounded-lg flex items-center justify-center shadow-lg shadow-white/10">
              <ShieldCheck className="text-primary" />
            </div>
            <span className="text-xl font-bold font-outfit tracking-tight">HITECH POULTRY</span>
          </div>
          <p className="text-white/50 leading-relaxed mb-6">
            Pioneering the next generation of poultry farming with health, technology, and hygiene at our core.
          </p>
          <div className="space-y-3 opacity-60 text-sm">
            <div className="flex gap-3 items-start">
              <MapPin size={18} className="shrink-0 text-accent" />
              <p>Davanga, Pirpur, Uluberia, Howrah, W.B, India 711303</p>
            </div>
            <div className="flex gap-3 items-center">
              <Phone size={18} className="shrink-0 text-accent" />
              <p>+91 75969 45149</p>
            </div>
          </div>
        </div>
        <div>
          <h4 className="text-xl mb-6 text-accent">Quick Links</h4>
          <ul className="space-y-4 text-white/60">
            <li><a href="#home" className="hover:text-white transition-colors">Home</a></li>
            <li><a href="#product-detail" className="hover:text-white transition-colors">Products</a></li>
            <li><a href="#hygiene" className="hover:text-white transition-colors">Hygiene Standards</a></li>
            <li><a href="#inquiry" className="hover:text-white transition-colors">Inquiry Form</a></li>
          </ul>
        </div>
        <div>
          <h4 className="text-xl mb-6 text-accent">Our Values</h4>
          <ul className="space-y-4 text-white/60">
            <li>Modern Technology</li>
            <li>Hygiene Protocol</li>
            <li>B2B Distributions</li>
            <li>Meat Quality Focus</li>
          </ul>
        </div>
        <div>
          <h4 className="text-xl mb-6 text-accent">Newsletter</h4>
          <p className="text-white/60 mb-6 text-sm">Join our network of poultry professionals.</p>
          <div className="flex">
            <input type="email" placeholder="Email" className="bg-white/10 px-4 py-3 rounded-l-xl outline-none w-full border border-white/10" />
            <button className="bg-accent text-primary px-6 py-3 rounded-r-xl font-bold">Join</button>
          </div>
        </div>
      </div>
      <div className="container border-t border-white/10 pt-10 text-center text-white/30 text-sm">
        <p>© 2026 Hitech Poultry Firm. All rights reserved. Professional Kruler Meat Farming.</p>
      </div>
    </footer>
  );
};

const App = () => {
  return (
    <div className="relative font-inter selection:bg-accent selection:text-primary">
      <Navbar />
      <Hero />
      <main>
        <ProductDetail />
        <HygieneShowcase />
        <InquirySection />
      </main>
      <Footer />
    </div>
  );
};

export default App;
