import React from 'react';
import { AbuseType } from '../types';
import MoodTracker from './MoodTracker';
import CommunityFeed from './CommunityFeed';
import TherapistList from './TherapistList';
import { Shield, ArrowLeft } from 'lucide-react';
import { Link } from 'react-router-dom';

interface SafeSpaceProps {
  type: AbuseType;
}

const SafeSpace: React.FC<SafeSpaceProps> = ({ type }) => {
  const getConfig = () => {
    switch (type) {
      case AbuseType.Sexual:
        return {
          title: 'Sexual Abuse Support',
          color: 'bg-teal-600',
          hover: 'hover:bg-teal-700',
          lightBg: 'bg-teal-50',
          borderColor: 'border-teal-200',
          moodColor: 'bg-teal-500', // for button
          description: "A safe haven to reclaim your body and voice. You are not defined by what happened to you."
        };
      case AbuseType.Physical:
        return {
          title: 'Physical Abuse Support',
          color: 'bg-rose-600',
          hover: 'hover:bg-rose-700',
          lightBg: 'bg-rose-50',
          borderColor: 'border-rose-200',
          moodColor: 'bg-rose-500',
          description: "Healing from physical trauma takes time. Here, safety is the priority and strength is rebuilt."
        };
      case AbuseType.Emotional:
        return {
          title: 'Emotional Abuse Support',
          color: 'bg-indigo-600',
          hover: 'hover:bg-indigo-700',
          lightBg: 'bg-indigo-50',
          borderColor: 'border-indigo-200',
          moodColor: 'bg-indigo-500',
          description: "Rebuild your self-worth and reality. You are worthy of respect, love, and kindness."
        };
    }
  };

  const config = getConfig();

  return (
    <div className="min-h-screen bg-slate-50 pb-20">
      {/* Page Header */}
      <div className={`${config.color} text-white pt-24 pb-12 px-6`}>
        <div className="max-w-7xl mx-auto">
          <Link to="/" className="inline-flex items-center gap-2 text-white/80 hover:text-white mb-6 text-sm font-medium transition-colors">
            <ArrowLeft size={16} /> Back to Home
          </Link>
          <div className="flex items-center gap-4 mb-4">
             <div className="p-3 bg-white/20 rounded-xl backdrop-blur-sm">
               <Shield className="w-8 h-8 text-white" />
             </div>
             <h1 className="text-3xl md:text-4xl font-bold">{config.title}</h1>
          </div>
          <p className="max-w-2xl text-lg text-white/90 leading-relaxed">
            {config.description}
          </p>
        </div>
      </div>

      {/* Main Content Grid */}
      <div className="max-w-7xl mx-auto px-6 -mt-8">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-6">
          
          {/* Left Column: Community (Larger on Desktop) */}
          <div className="lg:col-span-5 space-y-6">
             <CommunityFeed abuseType={type} />
          </div>

          {/* Right Column: Mood & Therapists */}
          <div className="lg:col-span-7 space-y-6">
             <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                <div className="h-full">
                   <MoodTracker abuseTypeColor={config.moodColor} />
                </div>
                <div className="h-full">
                   <TherapistList abuseType={type} />
                </div>
             </div>
             
             {/* Additional Resource Block */}
             <div className="bg-gradient-to-r from-slate-800 to-slate-900 rounded-2xl p-8 text-white flex flex-col md:flex-row items-center justify-between gap-6 shadow-xl">
                <div>
                   <h3 className="text-xl font-bold mb-2">You Are Stronger Than You Know</h3>
                   <p className="text-slate-300 text-sm max-w-md">
                     Every step forward is a victory. Explore our library of guided meditations, legal resources, and safety planning tools.
                   </p>
                </div>
                <button className="whitespace-nowrap bg-white text-slate-900 px-6 py-3 rounded-lg font-bold hover:bg-slate-100 transition-colors">
                  View Resources
                </button>
             </div>
          </div>

        </div>
      </div>
    </div>
  );
};

export default SafeSpace;
