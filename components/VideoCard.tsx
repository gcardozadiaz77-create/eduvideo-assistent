import React from 'react';
import { Recommendation } from '../types';

interface VideoCardProps {
  video: Recommendation;
}

const VideoCard: React.FC<VideoCardProps> = ({ video }) => {
  return (
    <div className="flex flex-col sm:flex-row bg-white border border-gray-200 rounded-xl overflow-hidden shadow-sm hover:shadow-md transition-shadow duration-300 mb-4">
      <div className="sm:w-48 h-32 sm:h-auto flex-shrink-0 bg-gray-200 relative">
        <img 
          src={video.thumbnail} 
          alt={video.title} 
          className="w-full h-full object-cover"
        />
        <div className="absolute inset-0 flex items-center justify-center bg-black bg-opacity-10 hover:bg-opacity-20 transition-all">
          <svg className="w-10 h-10 text-white drop-shadow-lg" fill="currentColor" viewBox="0 0 20 20">
            <path d="M6.3 2.841A1.5 1.5 0 004 4.11V15.89a1.5 1.5 0 002.3 1.269l9.344-5.89a1.5 1.5 0 000-2.538L6.3 2.84z" />
          </svg>
        </div>
        <a href={video.url} target="_blank" rel="noopener noreferrer" className="absolute inset-0 z-10" aria-label={`Ver ${video.title}`}></a>
      </div>
      
      <div className="p-4 flex-1 flex flex-col justify-between">
        <div>
          <div className="flex justify-between items-start">
            <h3 className="text-lg font-semibold text-gray-900 leading-tight mb-1">
              <a href={video.url} target="_blank" rel="noopener noreferrer" className="hover:text-blue-600">
                {video.title}
              </a>
            </h3>
          </div>
          <div className="flex flex-wrap gap-2 text-xs mb-2">
            <span className="px-2 py-1 bg-blue-100 text-blue-800 rounded-full font-medium">
              {video.area}
            </span>
            <span className="px-2 py-1 bg-green-100 text-green-800 rounded-full font-medium">
              {video.grade}
            </span>
            <span className="px-2 py-1 bg-gray-100 text-gray-600 rounded-full">
              {video.topic}
            </span>
          </div>
          <p className="text-sm text-gray-600 mt-2 italic border-l-2 border-blue-200 pl-3">
             "{video.justification}"
          </p>
        </div>
      </div>
    </div>
  );
};

export default VideoCard;