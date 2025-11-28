import React, { useState, useEffect } from 'react';
import { Link, useLocation } from 'react-router-dom';
import { Menu, X, HeartHandshake } from 'lucide-react';

const Header: React.FC = () => {
  const [isScrolled, setIsScrolled] = useState(false);
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);
  const location = useLocation();

  useEffect(() => {
    const handleScroll = () => setIsScrolled(window.scrollY > 20);
    window.addEventListener('scroll', handleScroll);
    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

  // Close mobile menu on route change
  useEffect(() => {
    setMobileMenuOpen(false);
  }, [location]);

  return (
    <header 
      className={`fixed top-0 left-0 right-0 z-40 transition-all duration-300 ${
        isScrolled ? 'bg-white/80 backdrop-blur-md shadow-sm py-4' : 'bg-transparent py-6'
      }`}
    >
      <div className="max-w-7xl mx-auto px-6 flex justify-between items-center">
        <Link to="/" className="flex items-center gap-2 group">
          <div className="bg-rose-500 p-2 rounded-lg text-white group-hover:bg-rose-600 transition-colors">
            <HeartHandshake size={24} />
          </div>
          <span className={`text-2xl font-bold tracking-tight ${isScrolled || location.pathname !== '/' ? 'text-slate-900' : 'text-slate-900 lg:text-white'}`}>
            Haven
          </span>
        </Link>

        {/* Desktop Nav */}
        <nav className="hidden md:flex items-center gap-8">
          {[
            { name: 'Sexual Abuse Support', path: '/sexual-abuse' },
            { name: 'Physical Abuse Support', path: '/physical-abuse' },
            { name: 'Emotional Abuse Support', path: '/emotional-abuse' },
          ].map((item) => (
            <Link
              key={item.path}
              to={item.path}
              className={`text-sm font-medium transition-colors hover:text-rose-500 ${
                 isScrolled || location.pathname !== '/' ? 'text-slate-600' : 'text-slate-200'
              }`}
            >
              {item.name}
            </Link>
          ))}
          <a 
            href="#contact" 
            className={`px-5 py-2.5 rounded-full text-sm font-bold transition-all ${
              isScrolled || location.pathname !== '/'
                ? 'bg-slate-900 text-white hover:bg-slate-800'
                : 'bg-white text-slate-900 hover:bg-slate-100'
            }`}
          >
            Get Help Now
          </a>
        </nav>

        {/* Mobile Menu Toggle */}
        <button 
          onClick={() => setMobileMenuOpen(!mobileMenuOpen)}
          className={`md:hidden p-2 rounded-lg ${isScrolled || location.pathname !== '/' ? 'text-slate-900' : 'text-white'}`}
        >
          {mobileMenuOpen ? <X /> : <Menu />}
        </button>
      </div>

      {/* Mobile Nav Overlay */}
      {mobileMenuOpen && (
        <div className="absolute top-full left-0 right-0 bg-white border-b border-slate-100 shadow-xl p-6 md:hidden flex flex-col gap-4 animate-fade-in">
           <Link to="/sexual-abuse" className="text-slate-600 font-medium py-2 border-b border-slate-50">Sexual Abuse Support</Link>
           <Link to="/physical-abuse" className="text-slate-600 font-medium py-2 border-b border-slate-50">Physical Abuse Support</Link>
           <Link to="/emotional-abuse" className="text-slate-600 font-medium py-2 border-b border-slate-50">Emotional Abuse Support</Link>
           <button className="bg-rose-600 text-white py-3 rounded-xl font-bold mt-2">Get Help Now</button>
        </div>
      )}
    </header>
  );
};

export default Header;
