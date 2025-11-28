import React from 'react';
import { Therapist } from '../types';
import { MapPin, Star, Calendar, Phone } from 'lucide-react';

interface TherapistListProps {
  abuseType: string;
}

const MOCK_THERAPISTS: Therapist[] = [
  {
    id: '1',
    name: 'Dr. Sarah Mitchell',
    specialty: 'Trauma & PTSD Specialist',
    location: 'Online / New York',
    imageUrl: 'https://picsum.photos/200/200?random=10',
    available: true,
    rating: 4.9,
  },
  {
    id: '2',
    name: 'Elena Rodriguez, LCSW',
    specialty: 'Domestic Violence Counseling',
    location: 'Chicago, IL',
    imageUrl: 'https://picsum.photos/200/200?random=11',
    available: true,
    rating: 4.8,
  },
  {
    id: '3',
    name: 'Dr. James Chen',
    specialty: 'Emotional Abuse Recovery',
    location: 'Online',
    imageUrl: 'https://picsum.photos/200/200?random=12',
    available: false,
    rating: 5.0,
  },
];

const TherapistList: React.FC<TherapistListProps> = ({ abuseType }) => {
  return (
    <div className="space-y-4">
      <div className="flex justify-between items-center mb-2">
         <h3 className="text-xl font-semibold text-slate-800">Verified Specialists</h3>
         <button className="text-sm text-blue-600 hover:underline">View All</button>
      </div>
     
      <div className="grid grid-cols-1 gap-4">
        {MOCK_THERAPISTS.map((therapist) => (
          <div key={therapist.id} className="bg-white rounded-xl p-4 border border-slate-100 hover:shadow-md transition-shadow flex gap-4 items-center">
            <div className="relative">
              <img src={therapist.imageUrl} alt={therapist.name} className="w-16 h-16 rounded-full object-cover" />
              {therapist.available && (
                <span className="absolute bottom-0 right-0 w-4 h-4 bg-green-500 border-2 border-white rounded-full" title="Available Now"></span>
              )}
            </div>
            <div className="flex-1">
              <div className="flex justify-between items-start">
                <h4 className="font-semibold text-slate-800">{therapist.name}</h4>
                <div className="flex items-center gap-1 text-yellow-400 text-xs font-bold">
                  <Star size={12} fill="currentColor" />
                  <span className="text-slate-600">{therapist.rating}</span>
                </div>
              </div>
              <p className="text-xs text-blue-600 font-medium mb-1">{therapist.specialty}</p>
              <div className="flex items-center gap-1 text-slate-400 text-xs mb-3">
                <MapPin size={12} />
                {therapist.location}
              </div>
              <div className="flex gap-2">
                <button className="flex-1 bg-slate-900 hover:bg-slate-800 text-white py-1.5 rounded-lg text-xs font-medium flex justify-center items-center gap-2 transition-colors">
                  <Calendar size={12} /> Book
                </button>
                <button className="px-3 py-1.5 border border-slate-200 hover:bg-slate-50 text-slate-600 rounded-lg text-xs font-medium transition-colors">
                  Profile
                </button>
              </div>
            </div>
          </div>
        ))}
      </div>
      
      <div className="bg-blue-50 rounded-xl p-4 border border-blue-100 mt-4 flex items-start gap-3">
        <Phone className="w-5 h-5 text-blue-600 mt-1 flex-shrink-0" />
        <div>
          <h5 className="font-semibold text-blue-900 text-sm">Need immediate help?</h5>
          <p className="text-xs text-blue-700 mt-1">
            Our therapists are here for long-term support. For emergencies, call the National Domestic Violence Hotline at <span className="font-bold">800-799-SAFE (7233)</span>.
          </p>
        </div>
      </div>
    </div>
  );
};

export default TherapistList;
