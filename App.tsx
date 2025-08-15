
import React, { useState, useEffect, useRef } from 'react';
import { getAudioFiles } from './services/supabase';
import type { AudioFile } from './types';
import Header from './components/Header';
import AudioList from './components/AudioList';
import Player from './components/Player';
import { RefreshIcon } from './components/icons/RefreshIcon';

const App: React.FC = () => {
  const [audioFiles, setAudioFiles] = useState<AudioFile[]>([]);
  const [currentTrackIndex, setCurrentTrackIndex] = useState<number | null>(null);
  const [isPlaying, setIsPlaying] = useState<boolean>(false);
  const [isLoading, setIsLoading] = useState<boolean>(true);
  const [error, setError] = useState<string | null>(null);
  const [duration, setDuration] = useState<number>(0);
  const [currentTime, setCurrentTime] = useState<number>(0);

  const audioRef = useRef<HTMLAudioElement>(null);

  const fetchAudioFiles = async () => {
    try {
      setIsLoading(true);
      setError(null);
      const files = await getAudioFiles();
      setAudioFiles(files);
    } catch (err) {
      setError('Failed to load audio files. Please check your Supabase configuration and bucket policies.');
      console.error(err);
    } finally {
      setIsLoading(false);
    }
  };

  useEffect(() => {
    fetchAudioFiles();
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, []);

  useEffect(() => {
    const audio = audioRef.current;
    if (audio && currentTrackIndex !== null) {
      audio.src = audioFiles[currentTrackIndex].publicURL;
      if (isPlaying) {
        audio.load();
        audio.play().catch(e => {
          console.error("Error auto-playing new track:", e);
          setIsPlaying(false);
        });
      }
    }
  }, [currentTrackIndex, audioFiles, isPlaying]);

  useEffect(() => {
    const audio = audioRef.current;
    if (!audio) return;

    if (isPlaying && audio.src) {
      audio.play().catch(e => console.error("Error playing audio:", e));
    } else {
      audio.pause();
    }
  }, [isPlaying]);

  const handlePlayPause = () => {
    if (currentTrackIndex === null && audioFiles.length > 0) {
      setCurrentTrackIndex(0);
      setIsPlaying(true);
    } else {
      setIsPlaying(prev => !prev);
    }
  };
  
  const handleTrackSelect = (index: number) => {
    if (index === currentTrackIndex) {
      handlePlayPause();
    } else {
      setCurrentTrackIndex(index);
      setIsPlaying(true);
    }
  };
  
  const onLoadedMetadata = () => {
    if (audioRef.current) {
        setDuration(audioRef.current.duration);
    }
  };

  const onTimeUpdate = () => {
     if (audioRef.current) {
        setCurrentTime(audioRef.current.currentTime);
     }
  };

  const onTrackEnded = () => {
    const audio = audioRef.current;
    if (!audio) return;

    if (currentTrackIndex !== null && currentTrackIndex < audioFiles.length - 1) {
      // Play next track
      setCurrentTrackIndex(currentTrackIndex + 1);
    } else {
      // End of playlist, rewind and pause
      setIsPlaying(false);
      audio.currentTime = 0;
      setCurrentTime(0);
    }
  };

  const handleProgressChange = (e: React.ChangeEvent<HTMLInputElement>) => {
    if (audioRef.current) {
        audioRef.current.currentTime = Number(e.target.value);
        setCurrentTime(Number(e.target.value));
    }
  };
  
  const currentTrack = currentTrackIndex !== null ? audioFiles[currentTrackIndex] : null;
  const showInitialLoader = isLoading && audioFiles.length === 0;

  return (
    <div className="min-h-screen bg-slate-900 text-slate-300 flex flex-col">
      <Header />
      <main className="flex-grow container mx-auto p-4 md:p-6 lg:p-8 flex flex-col">
        <audio
            ref={audioRef}
            onLoadedMetadata={onLoadedMetadata}
            onTimeUpdate={onTimeUpdate}
            onEnded={onTrackEnded}
            className="hidden"
        />

        {showInitialLoader && (
          <div className="flex-grow flex items-center justify-center">
            <div className="flex items-center gap-3">
              <svg className="animate-spin h-8 w-8 text-violet-400" xmlns="http://www.w3.org/2000/svg" fill="none" viewBox="to 0 24 24">
                <circle className="opacity-25" cx="12" cy="12" r="10" stroke="currentColor" strokeWidth="4"></circle>
                <path className="opacity-75" fill="currentColor" d="M4 12a8 8 0 018-8V0C5.373 0 0 5.373 0 12h4zm2 5.291A7.962 7.962 0 014 12H0c0 3.042 1.135 5.824 3 7.938l3-2.647z"></path>
              </svg>
              <span className="text-lg text-slate-400">Loading Tracks...</span>
            </div>
          </div>
        )}
        {error && (
           <div className="flex-grow flex items-center justify-center">
            <div className="bg-red-900/50 border border-red-700 text-red-300 p-6 rounded-lg text-center">
              <h3 className="font-bold text-xl mb-2">An Error Occurred</h3>
              <p>{error}</p>
            </div>
          </div>
        )}
        {!showInitialLoader && !error && (
          <div className="flex-grow space-y-4 mb-24">
            <div className="flex items-center justify-between gap-4">
                <h2 className="text-2xl font-bold text-slate-100">Playlist</h2>
                <button
                    onClick={fetchAudioFiles}
                    disabled={isLoading}
                    className="p-2 rounded-full text-slate-400 hover:bg-slate-700 hover:text-slate-100 transition-colors disabled:opacity-50 disabled:cursor-not-allowed"
                    aria-label="Refresh playlist"
                >
                    <RefreshIcon className={`w-6 h-6 ${isLoading ? 'animate-spin' : ''}`} />
                </button>
            </div>
            <AudioList 
              files={audioFiles}
              currentTrackIndex={currentTrackIndex}
              isPlaying={isPlaying}
              onTrackSelect={handleTrackSelect}
            />
          </div>
        )}
      </main>
      
      <Player 
        currentTrack={currentTrack}
        isPlaying={isPlaying}
        duration={duration}
        currentTime={currentTime}
        onPlayPause={handlePlayPause}
        onProgressChange={handleProgressChange}
      />
    </div>
  );
};

export default App;
