import React from 'react';

const LoadingDots: React.FC = () => {
  return (
    <div className="flex space-x-2 p-4 bg-white rounded-lg rounded-tl-none shadow-sm w-fit items-center">
      <div className="w-2 h-2 bg-blue-400 rounded-full animate-bounce [animation-delay:-0.3s]"></div>
      <div className="w-2 h-2 bg-blue-400 rounded-full animate-bounce [animation-delay:-0.15s]"></div>
      <div className="w-2 h-2 bg-blue-400 rounded-full animate-bounce"></div>
    </div>
  );
};

export default LoadingDots;