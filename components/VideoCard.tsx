import React from 'react';
import { Recommendation } from '../types';

interface VideoCardProps {
  video: Recommendation;
}

// Helper to extract YouTube ID from standard URLs
const getYouTubeEmbedUrl = (url: string) => {
    // Regex covers standard watch?v=, embed/, youtu.be, etc.
    const regExp = /^.*(youtu.be\/|v\/|u\/\w\/|embed\/|watch\?v=|&v=)([^#&?]*).*/;
    const match = url.match(regExp);
    const id = (match && match[2].length === 11) ? match[2] : null;
    return id ? `https://www.youtube.com/embed/${id}` : null;
};

const VideoCard: React.FC<VideoCardProps> = ({ video }) => {
  const embedUrl = getYouTubeEmbedUrl(video.url);

  return (
    <div className="flex flex-col bg-white border border-gray-200 rounded-xl overflow-hidden shadow-sm hover:shadow-md transition-shadow duration-300 mb-6 w-full max-w-2xl mx-auto">
      {/* Video Container - Aspect Ratio 16:9 */}
      <div className="relative w-full pt-[56.25%] bg-black">
        {embedUrl ? (
            <iframe 
                className="absolute top-0 left-0 w-full h-full"
                src={embedUrl} 
                title={video.title}
                allow="accelerometer; autoplay; clipboard-write; encrypted-media; gyroscope; picture-in-picture" 
                allowFullScreen
            ></iframe>
        ) : (
             <div className="absolute top-0 left-0 w-full h-full flex items-center justify-center text-white bg-gray-800">
                <span className="text-sm">Video no disponible para vista previa</span>
             </div>
        )}
      </div>
      
      <div className="p-5">
        <div className="flex justify-between items-start mb-3">
          <h3 className="text-lg font-bold text-gray-900 leading-tight">
             {video.title}
          </h3>
          <a href={video.url} target="_blank" rel="noopener noreferrer" className="text-blue-600 hover:text-blue-800 ml-2 p-1" title="Abrir en YouTube">
             <svg className="w-5 h-5" fill="currentColor" viewBox="0 0 24 24"><path d="M23.498 6.186a3.016 3.016 0 0 0-2.122-2.136C19.505 3.545 12 3.545 12 3.545s-7.505 0-9.377.505A3.017 3.017 0 0 0 .502 6.186C0 8.07 0 12 0 12s0 3.93.502 5.814a3.016 3.016 0 0 0 2.122 2.136c1.871.505 9.376.505 9.376.505s7.505 0 9.377-.505a3.015 3.015 0 0 0 2.122-2.136C24 15.93 24 12 24 12s0-3.93-.502-5.814zM9.545 15.568V8.432L15.818 12l-6.273 3.568z"/></svg>
          </a>
        </div>

        <div className="flex flex-wrap gap-2 text-xs mb-4">
          <span className="px-2.5 py-1 bg-blue-100 text-blue-800 rounded-full font-medium">
            {video.area}
          </span>
          <span className="px-2.5 py-1 bg-green-100 text-green-800 rounded-full font-medium">
            {video.grade}
          </span>
          <span className="px-2.5 py-1 bg-gray-100 text-gray-600 rounded-full border border-gray-200">
            {video.topic}
          </span>
        </div>

        <div className="bg-blue-50 border-l-4 border-blue-400 p-3 rounded-r-lg">
             <p className="text-sm text-gray-700 italic">
                "{video.justification}"
             </p>
        </div>
      </div>
    </div>
  );
};

export default VideoCard;