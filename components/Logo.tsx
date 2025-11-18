import React from 'react';

export const Logo: React.FC<{ className?: string }> = ({ className = "w-12 h-12" }) => {
  return (
    <svg 
      viewBox="0 0 100 100" 
      className={className} 
      fill="none" 
      xmlns="http://www.w3.org/2000/svg"
    >
      {/* Wreath (Navy) - Simplified stylized laurel branches */}
      <path 
        d="M20 75 C 10 55, 10 35, 25 20" 
        stroke="currentColor" 
        strokeWidth="3" 
        strokeLinecap="round"
        className="text-primary-800 dark:text-white" 
      />
      <path 
        d="M20 75 C 15 65, 15 55, 22 45" 
        stroke="currentColor" 
        strokeWidth="3" 
        strokeLinecap="round"
        className="text-primary-800 dark:text-white" 
      />
      <path 
        d="M22 45 C 18 38, 18 30, 25 20" 
        stroke="currentColor" 
        strokeWidth="3" 
        strokeLinecap="round"
        className="text-primary-800 dark:text-white" 
      />
      {/* Right Wreath */}
      <path 
        d="M80 75 C 90 55, 90 35, 75 20" 
        stroke="currentColor" 
        strokeWidth="3" 
        strokeLinecap="round"
        className="text-primary-800 dark:text-white" 
      />
      <path 
        d="M80 75 C 85 65, 85 55, 78 45" 
        stroke="currentColor" 
        strokeWidth="3" 
        strokeLinecap="round"
        className="text-primary-800 dark:text-white" 
      />
      <path 
        d="M78 45 C 82 38, 82 30, 75 20" 
        stroke="currentColor" 
        strokeWidth="3" 
        strokeLinecap="round"
        className="text-primary-800 dark:text-white" 
      />
      
      {/* Wreath Bottom Connection */}
      <path 
        d="M25 80 Q 50 95 75 80" 
        stroke="currentColor" 
        strokeWidth="3" 
        className="text-primary-800 dark:text-white" 
      />

      {/* Globe (Gold) */}
      <circle cx="50" cy="35" r="18" stroke="#D4AF37" strokeWidth="2.5" fill="none" />
      <path d="M32 35 H 68" stroke="#D4AF37" strokeWidth="2" />
      <path d="M36 24 H 64" stroke="#D4AF37" strokeWidth="2" />
      <path d="M36 46 H 64" stroke="#D4AF37" strokeWidth="2" />
      <path d="M50 17 V 53" stroke="#D4AF37" strokeWidth="2" />
      <ellipse cx="50" cy="35" rx="9" ry="18" stroke="#D4AF37" strokeWidth="2" fill="none" />

      {/* Book (Navy) */}
      <path 
        d="M30 55 L 30 75 Q 50 85 70 75 L 70 55 Q 50 65 30 55 Z" 
        fill="#0F2342" // Force Navy
        stroke="#0F2342"
        strokeWidth="2"
        className="dark:fill-white dark:stroke-white"
      />
      <path 
        d="M50 60 V 80" 
        stroke="white" 
        strokeWidth="2"
        className="dark:stroke-primary-900"
      />
    </svg>
  );
};
