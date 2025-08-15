
import React from 'react';
import type { AudioFile } from '../types';

interface AudioListProps {
  files: AudioFile[];
  currentTrackIndex: number | null;
  isPlaying: boolean;
  onTrackSelect: (index: number) => void;
}

const AudioList: React.FC<AudioListProps> = ({ files, currentTrackIndex, isPlaying, onTrackSelect }) => {
  return (
    <div className="bg-slate-800/50 rounded-lg shadow-lg overflow-hidden">
      <ul className="divide-y divide-slate-700">
        {files.length > 0 ? files.map((file, index) => (
          <li key={file.id}>
            <button
              onClick={() => onTrackSelect(index)}
              className={`w-full text-left p-4 flex items-center gap-4 transition-colors duration-200 ${
                currentTrackIndex === index ? 'bg-violet-500/20' : 'hover:bg-slate-700/50'
              }`}
            >
              <div className={`text-lg font-medium ${currentTrackIndex === index ? 'text-violet-400' : 'text-slate-400'}`}>
                {String(index + 1).padStart(2, '0')}
              </div>
              <span className={`flex-grow ${currentTrackIndex === index ? 'text-slate-100' : 'text-slate-300'}`}>
                {decodeURIComponent(file.name).replace(/\.mp3$/i, '')}
              </span>
              {currentTrackIndex === index && isPlaying && (
                 <div className="text-violet-400">
                    <svg className="w-5 h-5" viewBox="0 0 16 16" fill="currentColor"><path d="M11.5 8.125a.5.5 0 0 1-.5.5h-1a.5.5 0 0 1-.5-.5v-4a.5.5 0 0 1 .5-.5h1a.5.5 0 0 1 .5.5v4zM7.5 8.125a.5.5 0 0 1-.5.5h-1a.5.5 0 0 1-.5-.5v-4a.5.5 0 0 1 .5-.5h1a.5.5 0 0 1 .5.5v4zM4.5 8.125a.5.5 0 0 1-.5.5h-1a.5.5 0 0 1-.5-.5v-4a.5.5 0 0 1 .5-.5h1a.5.5 0 0 1 .5.5v4z"></path></svg>
                 </div>
              )}
            </button>
          </li>
        )) : (
          <li className="p-8 text-center text-slate-500">
            No audio files found in the bucket.
          </li>
        )}
      </ul>
    </div>
  );
};

export default AudioList;
