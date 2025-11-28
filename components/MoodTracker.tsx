import React, { useState, useEffect } from 'react';
import { analyzeMood } from '../services/geminiService';
import { MoodAnalysisResponse } from '../types';
import { Sparkles, Send, Loader2, AlertCircle } from 'lucide-react';
import { LineChart, Line, XAxis, YAxis, CartesianGrid, Tooltip, ResponsiveContainer } from 'recharts';

interface MoodTrackerProps {
  abuseTypeColor: string;
}

const MoodTracker: React.FC<MoodTrackerProps> = ({ abuseTypeColor }) => {
  const [input, setInput] = useState('');
  const [loading, setLoading] = useState(false);
  const [result, setResult] = useState<MoodAnalysisResponse | null>(null);
  const [history, setHistory] = useState<{ day: string; score: number }[]>([
    { day: 'Mon', score: 4 },
    { day: 'Tue', score: 3 },
    { day: 'Wed', score: 5 },
    { day: 'Thu', score: 2 },
    { day: 'Fri', score: 6 },
  ]);

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    if (!input.trim()) return;

    setLoading(true);
    try {
      const data = await analyzeMood(input);
      setResult(data);
      // Mock updating history
      setHistory(prev => [...prev.slice(1), { day: 'Today', score: data.sentimentScore }]);
    } catch (err) {
      console.error(err);
    } finally {
      setLoading(false);
    }
  };

  // Determine color class based on prop for consistent theming
  const getThemeColor = () => {
    if (abuseTypeColor.includes('rose')) return 'text-rose-600 border-rose-200 bg-rose-50';
    if (abuseTypeColor.includes('indigo')) return 'text-indigo-600 border-indigo-200 bg-indigo-50';
    return 'text-teal-600 border-teal-200 bg-teal-50'; // Default/Sexual
  };

  const themeClass = getThemeColor();

  return (
    <div className="bg-white rounded-2xl shadow-sm border border-slate-100 p-6 h-full flex flex-col">
      <div className="mb-6">
        <h3 className="text-xl font-semibold text-slate-800 flex items-center gap-2">
          <Sparkles className={`w-5 h-5 ${abuseTypeColor.replace('bg-', 'text-')}`} />
          AI Emotional Support
        </h3>
        <p className="text-sm text-slate-500 mt-1">
          Share how you're feeling. Our private AI companion is here to listen and help.
        </p>
      </div>

      <div className="flex-grow space-y-6">
        {/* Input Area */}
        <form onSubmit={handleSubmit} className="relative">
          <textarea
            value={input}
            onChange={(e) => setInput(e.target.value)}
            placeholder="I'm feeling..."
            className="w-full h-32 p-4 rounded-xl border border-slate-200 focus:ring-2 focus:ring-opacity-50 focus:border-transparent outline-none resize-none text-slate-700 bg-slate-50 transition-all focus:bg-white"
            style={{ borderColor: 'inherit' }} // Inherits parent color context if set, otherwise slate
          />
          <button
            type="button" // Prevent default submission if clicked accidentally, only explicit click or Enter should work if configured
            onClick={handleSubmit}
            disabled={loading || !input.trim()}
            className={`absolute bottom-3 right-3 p-2 rounded-lg transition-colors disabled:opacity-50 disabled:cursor-not-allowed ${abuseTypeColor} text-white`}
          >
            {loading ? <Loader2 className="w-5 h-5 animate-spin" /> : <Send className="w-5 h-5" />}
          </button>
        </form>

        {/* Results Area */}
        {result && (
          <div className="animate-fade-in space-y-4">
            <div className={`p-4 rounded-xl border ${themeClass}`}>
              <div className="flex justify-between items-start mb-2">
                <span className="font-semibold text-lg">{result.sentimentLabel}</span>
                <span className="text-xs font-mono opacity-70">Intensity: {result.sentimentScore}/10</span>
              </div>
              <p className="text-sm leading-relaxed mb-4">{result.empatheticSummary}</p>
              
              <div className="space-y-2">
                <h4 className="text-xs font-bold uppercase tracking-wider opacity-60">Gentle Suggestions</h4>
                <ul className="space-y-2">
                  {result.copingStrategies.map((tip, idx) => (
                    <li key={idx} className="flex items-start gap-2 text-sm">
                      <span className="mt-1.5 w-1.5 h-1.5 rounded-full bg-current opacity-50 flex-shrink-0" />
                      {tip}
                    </li>
                  ))}
                </ul>
              </div>
            </div>
          </div>
        )}

        {/* Chart Area */}
        <div className="mt-8 pt-6 border-t border-slate-100">
           <h4 className="text-sm font-medium text-slate-400 mb-4">Your Wellness Journey</h4>
           <div className="h-32 w-full">
             <ResponsiveContainer width="100%" height="100%">
               <LineChart data={history}>
                 <CartesianGrid strokeDasharray="3 3" vertical={false} stroke="#e2e8f0" />
                 <XAxis dataKey="day" axisLine={false} tickLine={false} tick={{fontSize: 12, fill: '#94a3b8'}} />
                 <YAxis hide domain={[0, 10]} />
                 <Tooltip 
                    contentStyle={{ borderRadius: '8px', border: 'none', boxShadow: '0 4px 6px -1px rgb(0 0 0 / 0.1)' }}
                    cursor={{ stroke: '#cbd5e1', strokeWidth: 1 }}
                 />
                 <Line 
                    type="monotone" 
                    dataKey="score" 
                    stroke={abuseTypeColor.includes('rose') ? '#e11d48' : abuseTypeColor.includes('indigo') ? '#4f46e5' : '#0d9488'} 
                    strokeWidth={2} 
                    dot={{ r: 3, fill: '#fff', strokeWidth: 2 }} 
                    activeDot={{ r: 5 }} 
                  />
               </LineChart>
             </ResponsiveContainer>
           </div>
        </div>
      </div>
    </div>
  );
};

export default MoodTracker;
