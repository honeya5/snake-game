import React, { useState, useRef, useEffect } from 'react';
import { motion } from 'motion/react';
import { Play, Pause, SkipForward, SkipBack, Music } from 'lucide-react';
import { Track } from '../types';

interface MusicPlayerProps {
  tracks: Track[];
  onTrackChange?: (track: Track) => void;
}

const MusicPlayer: React.FC<MusicPlayerProps> = ({ tracks, onTrackChange }) => {
  const [currentTrackIndex, setCurrentTrackIndex] = useState(0);
  const [isPlaying, setIsPlaying] = useState(false);
  const [progress, setProgress] = useState(0);
  const audioRef = useRef<HTMLAudioElement | null>(null);

  const currentTrack = tracks[currentTrackIndex];

  useEffect(() => {
    if (isPlaying) {
      audioRef.current?.play().catch(() => setIsPlaying(false));
    } else {
      audioRef.current?.pause();
    }
  }, [isPlaying, currentTrackIndex]);

  useEffect(() => {
    if (onTrackChange) onTrackChange(currentTrack);
  }, [currentTrack, onTrackChange]);

  const handleTimeUpdate = () => {
    if (audioRef.current) {
      const p = (audioRef.current.currentTime / audioRef.current.duration) * 100;
      setProgress(p || 0);
    }
  };

  const handleNext = () => {
    setCurrentTrackIndex((prev) => (prev + 1) % tracks.length);
  };

  const handlePrev = () => {
    setCurrentTrackIndex((prev) => (prev - 1 + tracks.length) % tracks.length);
  };

  return (
    <div className="h-24 bg-slate-card border border-slate-800 rounded-2xl p-4 flex items-center gap-6 shadow-2xl relative overflow-hidden">
      {/* Background glow decoration */}
      <div className="absolute -left-20 -top-20 w-40 h-40 bg-brand-cyan/10 blur-[100px] rounded-full" />
      
      <div className="w-14 h-14 bg-gradient-to-br from-brand-cyan to-brand-fuchsia rounded-xl shadow-lg flex-shrink-0 flex items-center justify-center relative overflow-hidden">
         <motion.img 
            key={currentTrack.id}
            src={currentTrack.cover} 
            className="absolute inset-0 w-full h-full object-cover opacity-50 contrast-125"
            initial={{ scale: 1.5 }}
            animate={{ scale: 1 }}
         />
         <Music className="text-white relative z-10 w-8 h-8" />
      </div>

      <div className="flex-1 min-w-0">
        <div className="flex justify-between text-xs font-black uppercase tracking-wider mb-2">
          <span className="text-brand-cyan truncate max-w-[200px]">{currentTrack.title}</span>
          <span className="text-slate-500 font-mono">
            {audioRef.current ? Math.floor(audioRef.current.currentTime).toString().padStart(2, '0') : '00'}:
            {audioRef.current ? Math.floor(audioRef.current.currentTime % 60).toString().padStart(2, '0') : '00'} / 
            {audioRef.current && !isNaN(audioRef.current.duration) ? Math.floor(audioRef.current.duration / 60).toString().padStart(2, '0') + ':' + Math.floor(audioRef.current.duration % 60).toString().padStart(2, '0') : '03:42'}
          </span>
        </div>
        <div className="h-1.5 w-full bg-slate-800 rounded-full overflow-hidden">
          <motion.div
            className="h-full bg-gradient-to-r from-brand-cyan to-brand-fuchsia rounded-full shadow-[0_0_10px_#06b6d4]"
            style={{ width: `${progress}%` }}
            transition={{ type: "spring", bounce: 0, duration: 0.2 }}
          />
        </div>
      </div>

      <div className="flex items-center gap-4">
        <button onClick={handlePrev} className="p-2 text-slate-400 hover:text-brand-cyan transition-colors transform active:scale-90">
          <SkipBack size={24} fill="currentColor" className="opacity-50" />
        </button>
        
        <button 
          onClick={() => setIsPlaying(!isPlaying)}
          className="w-12 h-12 bg-white text-black rounded-full flex items-center justify-center shadow-[0_0_20px_rgba(255,255,255,0.4)] hover:scale-110 active:scale-95 transition-all"
        >
          {isPlaying ? <Pause size={24} fill="currentColor" /> : <Play size={24} fill="currentColor" className="ml-1" />}
        </button>

        <button onClick={handleNext} className="p-2 text-slate-400 hover:text-brand-cyan transition-colors transform active:scale-90">
          <SkipForward size={24} fill="currentColor" className="opacity-50" />
        </button>
      </div>

      <audio
        ref={audioRef}
        src={currentTrack.url}
        onTimeUpdate={handleTimeUpdate}
        onEnded={handleNext}
      />
    </div>
  );
};

export default MusicPlayer;
