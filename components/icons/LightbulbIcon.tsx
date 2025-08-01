import React from 'react';

interface LightbulbIconProps {
  className?: string;
}

const LightbulbIcon: React.FC<LightbulbIconProps> = ({ className }) => {
  return (
    <svg 
      xmlns="http://www.w3.org/2000/svg" 
      fill="none" 
      viewBox="0 0 24 24" 
      strokeWidth={1.5} 
      stroke="currentColor" 
      className={className}
    >
      <path strokeLinecap="round" strokeLinejoin="round" d="M12 18v-5.25m0 0a6.01 6.01 0 001.5-.189m-1.5.189a6.01 6.01 0 01-1.5-.189m3.75 7.478a12.06 12.06 0 01-4.5 0m3.75 2.311a7.5 7.5 0 01-7.5 0c-1.42 0-2.798-.31-4.097-.872l-1.01-.342a1.125 1.125 0 01-.89-1.294A11.962 11.962 0 0112 3c4.876 0 9.143 2.89 11.026 7.151.217.582.022 1.254-.44 1.64l-1.01.342a12.06 12.06 0 01-4.097.872z" />
    </svg>
  );
};

export default LightbulbIcon;
