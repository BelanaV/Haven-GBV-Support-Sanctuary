import React, { useEffect } from 'react';
import { HashRouter as Router, Routes, Route, Link } from 'react-router-dom';
import { AbuseType } from './types';
import SafeSpace from './components/SafeSpace';
import QuickExit from './components/QuickExit';
import Header from './components/Header';
import { ArrowRight, ShieldCheck, Users, BrainCircuit } from 'lucide-react';

const LandingPage = () => {
  return (
    <div className="relative min-h-screen">
      {/* Hero Section */}
      <div className="relative bg-slate-900 h-screen flex items-center overflow-hidden">
        <div className="absolute inset-0 opacity-40">
           <img 
             src="https://images.unsplash.com/photo-1493836512294-502baa1986e2?ixlib=rb-4.0.3&ixid=M3wxMjA3fDB8MHxwaG90by1wYWdlfHx8fGVufDB8fHx8fA%3D%3D&auto=format&fit=crop&w=2090&q=80" 
             alt="Calm water" 
             className="w-full h-full object-cover"
           />
        </div>
        <div className="absolute inset-0 bg-gradient-to-t from-slate-900 via-slate-900/80 to-slate-900/40" />
        
        <div className="relative max-w-7xl mx-auto px-6 w-full pt-20">
          <div className="max-w-3xl">
            <span className="inline-block py-1 px-3 rounded-full bg-rose-500/20 text-rose-300 border border-rose-500/30 text-sm font-semibold mb-6 tracking-wide">
              YOU ARE NOT ALONE
            </span>
            <h1 className="text-5xl md:text-7xl font-bold text-white mb-6 leading-tight">
              Healing starts with <br/> <span className="text-transparent bg-clip-text bg-gradient-to-r from-rose-400 to-indigo-400">feeling safe.</span>
            </h1>
            <p className="text-xl text-slate-300 mb-10 leading-relaxed max-w-2xl">
              Haven is a secure, anonymous community designed to support victims of gender-based violence. 
              Find professional help, connect with survivors, and use our AI mood companion to guide your healing journey.
            </p>
            
            <div className="flex flex-col sm:flex-row gap-4">
               <a href="#explore" className="px-8 py-4 bg-white text-slate-900 rounded-full font-bold text-lg hover:bg-slate-100 transition-colors flex items-center justify-center gap-2">
                 Find Support <ArrowRight size={20} />
               </a>
               <button className="px-8 py-4 bg-transparent border border-white/30 text-white rounded-full font-bold text-lg hover:bg-white/10 transition-colors">
                 Learn More
               </button>
            </div>
          </div>
        </div>
      </div>

      {/* Features Section */}
      <div id="explore" className="py-24 bg-slate-50 px-6">
        <div className="max-w-7xl mx-auto">
          <div className="text-center mb-16">
            <h2 className="text-3xl font-bold text-slate-900">Specialized Support for Your Journey</h2>
            <p className="text-slate-600 mt-4 max-w-2xl mx-auto">We understand that every experience is unique. Choose the path that resonates with your needs.</p>
          </div>

          <div className="grid md:grid-cols-3 gap-8">
            <Link to="/sexual-abuse" className="group bg-white p-8 rounded-3xl shadow-sm border border-slate-100 hover:shadow-xl hover:-translate-y-1 transition-all duration-300">
              <div className="w-14 h-14 bg-teal-100 rounded-2xl flex items-center justify-center mb-6 text-teal-600 group-hover:scale-110 transition-transform">
                <ShieldCheck size={28} />
              </div>
              <h3 className="text-2xl font-bold text-slate-900 mb-3 group-hover:text-teal-600 transition-colors">Sexual Abuse</h3>
              <p className="text-slate-500 leading-relaxed mb-6">
                Reclaim your autonomy. Access specialized trauma therapy, connect with survivors, and find resources for physical and mental recovery.
              </p>
              <div className="flex items-center text-teal-600 font-semibold gap-2">
                Enter Space <ArrowRight size={16} />
              </div>
            </Link>

            <Link to="/physical-abuse" className="group bg-white p-8 rounded-3xl shadow-sm border border-slate-100 hover:shadow-xl hover:-translate-y-1 transition-all duration-300">
              <div className="w-14 h-14 bg-rose-100 rounded-2xl flex items-center justify-center mb-6 text-rose-600 group-hover:scale-110 transition-transform">
                <Users size={28} />
              </div>
              <h3 className="text-2xl font-bold text-slate-900 mb-3 group-hover:text-rose-600 transition-colors">Physical Abuse</h3>
              <p className="text-slate-500 leading-relaxed mb-6">
                Safety first planning. Find safe houses, legal aid, and a community that understands the complexity of leaving and healing.
              </p>
              <div className="flex items-center text-rose-600 font-semibold gap-2">
                Enter Space <ArrowRight size={16} />
              </div>
            </Link>

            <Link to="/emotional-abuse" className="group bg-white p-8 rounded-3xl shadow-sm border border-slate-100 hover:shadow-xl hover:-translate-y-1 transition-all duration-300">
              <div className="w-14 h-14 bg-indigo-100 rounded-2xl flex items-center justify-center mb-6 text-indigo-600 group-hover:scale-110 transition-transform">
                <BrainCircuit size={28} />
              </div>
              <h3 className="text-2xl font-bold text-slate-900 mb-3 group-hover:text-indigo-600 transition-colors">Emotional Abuse</h3>
              <p className="text-slate-500 leading-relaxed mb-6">
                Validate your reality. Tools to identify gaslighting, rebuild self-esteem, and understand the impact of psychological harm.
              </p>
              <div className="flex items-center text-indigo-600 font-semibold gap-2">
                Enter Space <ArrowRight size={16} />
              </div>
            </Link>
          </div>
        </div>
      </div>
    </div>
  );
};

const App: React.FC = () => {
  useEffect(() => {
    // Add escape key listener for quick exit globally
    const handleKeyDown = (event: KeyboardEvent) => {
      if (event.key === 'Escape') {
        window.location.replace("https://www.google.com");
      }
    };
    window.addEventListener('keydown', handleKeyDown);
    return () => window.removeEventListener('keydown', handleKeyDown);
  }, []);

  return (
    <Router>
      <div className="font-sans text-slate-900">
        <Header />
        <Routes>
          <Route path="/" element={<LandingPage />} />
          <Route path="/sexual-abuse" element={<SafeSpace type={AbuseType.Sexual} />} />
          <Route path="/physical-abuse" element={<SafeSpace type={AbuseType.Physical} />} />
          <Route path="/emotional-abuse" element={<SafeSpace type={AbuseType.Emotional} />} />
        </Routes>
        <QuickExit />
      </div>
    </Router>
  );
};

export default App;
