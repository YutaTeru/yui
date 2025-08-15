
import React from 'react';
import type { AudioFile } from '../types';
import { PlayIcon } from './icons/PlayIcon';
import { PauseIcon } from './icons/PauseIcon';

const formatTime = (timeInSeconds: number): string => {
  if (isNaN(timeInSeconds) || timeInSeconds < 0) return '00:00';
  const minutes = Math.floor(timeInSeconds / 60);
  const seconds = Math.floor(timeInSeconds % 60);
  return `${minutes.toString().padStart(2, '0')}:${seconds.toString().padStart(2, '0')}`;
};

interface PlayerProps {
  currentTrack: AudioFile | null;
  isPlaying: boolean;
  duration: number;
  currentTime: number;
  onPlayPause: () => void;
  onProgressChange: (e: React.ChangeEvent<HTMLInputElement>) => void;
}

const Player: React.FC<PlayerProps> = ({ currentTrack, isPlaying, duration, currentTime, onPlayPause, onProgressChange }) => {
  if (!currentTrack) {
    return null;
  }

  return (
    <footer className="bg-slate-800/80 backdrop-blur-md sticky bottom-0 border-t border-slate-700 p-4 shadow-2xl">
        <div className="container mx-auto">
            <div className="flex flex-col md:flex-row md:items-center md:gap-6">
                {/* Track info and main play button */}
                <div className="flex items-center gap-4 flex-grow min-w-0">
                     <div className="flex-shrink-0 w-12 h-12 bg-slate-700 rounded-md flex items-center justify-center">
                        <svg xmlns="http://www.w3.org/2000/svg" className="h-6 w-6 text-slate-400" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth={1.5}>
                            <path strokeLinecap="round" strokeLinejoin="round" d="M9 19V6l12-3v13M9 19c0 1.105-1.343 2-3 2s-3-.895-3-2 1.343-2 3-2 3 .895 3 2zm12-3c0 1.105-1.343 2-3 2s-3-.895-3-2 1.343-2 3-2 3 .895 3 2z" />
                        </svg>
                     </div>
                     <div className="flex-grow flex flex-col justify-center min-w-0">
                        <p className="font-semibold text-slate-100 truncate">{decodeURIComponent(currentTrack.name).replace(/\.mp3$/i, '')}</p>
                        <p className="text-sm text-slate-400">Now Playing</p>
                     </div>
                     <div className="flex-shrink-0">
                        <button onClick={onPlayPause} className="w-14 h-14 flex items-center justify-center rounded-full bg-violet-500 text-white hover:bg-violet-600 transition-colors duration-200 shadow-lg">
                            {isPlaying ? <PauseIcon className="w-7 h-7"/> : <PlayIcon className="w-7 h-7"/>}
                        </button>
                     </div>
                </div>
                
                {/* Progress Bar */}
                <div className="flex items-center gap-3 w-full mt-3 md:mt-0 md:flex-grow">
                    <span className="text-sm text-slate-400 font-mono w-12 text-right">{formatTime(currentTime)}</span>
                    <input
                        type="range"
                        value={currentTime}
                        max={duration || 0}
                        onChange={onProgressChange}
                        className="w-full h-1.5 bg-slate-600 rounded-full appearance-none cursor-pointer [&::-webkit-slider-thumb]:appearance-none [&::-webkit-slider-thumb]:w-4 [&::-webkit-slider-thumb]:h-4 [&::-webkit-slider-thumb]:rounded-full [&::-webkit-slider-thumb]:bg-violet-400"
                        step="0.01"
                    />
                    <span className="text-sm text-slate-400 font-mono w-12">{formatTime(duration)}</span>
                </div>
            </div>
        </div>
    </footer>
  );
};

export default Player;
