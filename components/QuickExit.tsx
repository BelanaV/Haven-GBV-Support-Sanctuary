import React from 'react';
import { LogOut } from 'lucide-react';

const QuickExit: React.FC = () => {
  const handleExit = () => {
    // Redirect to a benign site immediately
    window.location.replace("https://www.google.com");
  };

  return (
    <button
      onClick={handleExit}
      className="fixed bottom-6 right-6 z-50 bg-red-600 hover:bg-red-700 text-white px-6 py-4 rounded-full shadow-2xl flex items-center gap-2 font-bold text-lg transition-transform hover:scale-105 border-4 border-white"
      aria-label="Quick Exit to Google"
    >
      <LogOut size={24} />
      QUICK EXIT (ESC)
    </button>
  );
};

export default QuickExit;
