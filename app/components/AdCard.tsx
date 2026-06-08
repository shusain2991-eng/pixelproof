'use client';

import React from 'react';

interface AdCardProps {
  result: any;
}

// We use forwardRef so the download button can "see" this div
const AdCard = React.forwardRef<HTMLDivElement, AdCardProps>(({ result }, ref) => {
  return (
    <div 
      ref={ref} 
      className="w-[500px] h-[500px] p-8 bg-gradient-to-br from-indigo-600 to-purple-800 text-white rounded-xl shadow-2xl flex flex-col justify-between relative overflow-hidden"
    >
      {/* Decorative background circle */}
      <div className="absolute top-0 right-0 w-40 h-40 bg-white opacity-10 rounded-full -mr-20 -mt-20"></div>
      
      {/* Top Tag */}
      <div className="z-10">
        <span className="bg-white text-indigo-700 px-3 py-1 rounded-full text-xs font-bold uppercase tracking-wide">
          Customer Review
        </span>
      </div>

      {/* Main Copy */}
      <div className="z-10 space-y-4">
        <p className="text-3xl font-bold leading-tight">"{result.copy_1}"</p>
        <p className="text-lg font-medium text-white/90 border-l-4 border-white pl-4">
          {result.pain_point}
        </p>
      </div>

      {/* Bottom Branding */}
      <div className="z-10 flex justify-between items-center border-t border-white/20 pt-4">
        <span className="font-bold text-xl tracking-tighter">PixelProof</span>
        <span className="text-sm opacity-70">Generated with AI</span>
      </div>
    </div>
  );
});

AdCard.displayName = 'AdCard';
export default AdCard;