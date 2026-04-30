import React, { useState, useEffect } from 'react';
import { motion } from 'motion/react';
import SnakeGame from './components/SnakeGame';
import MusicPlayer from './components/MusicPlayer';
import { TRACKS } from './constants';
import { Track } from './types';
import { Music as MusicIcon, Zap } from 'lucide-react';

export default function App() {
  const [currentScore, setCurrentScore] = useState(0);
  const [highScore, setHighScore] = useState(() => {
    const saved = localStorage.getItem('synthsnake_highscore');
    return saved ? parseInt(saved, 10) : 0;
  });
  const [activeTrack, setActiveTrack] = useState<Track>(TRACKS[0]);

  useEffect(() => {
    if (currentScore > highScore) {
      setHighScore(currentScore);
      localStorage.setItem('synthsnake_highscore', currentScore.toString());
    }
  }, [currentScore, highScore]);

  return (
    <div className="min-h-screen bg-slate-dark text-slate-100 flex justify-center items-center py-12 p-4">
      {/* Central Container to match width instruction */}
      <div className="w-full max-w-[1024px] aspect-[4/3] bg-slate-dark flex flex-col overflow-hidden border border-slate-800 rounded-2xl shadow-2xl border-8 border-slate-card">
        
        {/* Navigation Bar */}
        <nav className="h-16 bg-slate-card border-b border-brand-cyan/30 flex items-center justify-between px-8 shadow-[0_0_15px_rgba(6,182,212,0.1)] relative z-50">
          <div className="flex items-center gap-3">
            <div className="w-8 h-8 bg-brand-cyan rounded-lg flex items-center justify-center shadow-[0_0_10px_#06b6d4]">
              <Zap className="w-5 h-5 text-black" fill="currentColor" />
            </div>
            <span className="font-black text-xl tracking-tighter uppercase italic text-transparent bg-clip-text bg-gradient-to-r from-brand-cyan to-brand-fuchsia">
              SynthSnake v1.0
            </span>
          </div>

          <div className="flex items-center gap-12">
            <div className="flex flex-col items-end">
              <span className="text-[10px] uppercase tracking-widest text-brand-cyan/60 font-black">High Record</span>
              <span className="font-mono text-2xl text-brand-cyan leading-none text-glow-cyan">
                {highScore.toString().padStart(6, '0')}
              </span>
            </div>
            <div className="flex flex-col items-end">
              <span className="text-[10px] uppercase tracking-widest text-brand-fuchsia/60 font-black">Current Yield</span>
              <span className="font-mono text-2xl text-brand-fuchsia leading-none text-glow-fuchsia">
                {currentScore.toString().padStart(6, '0')}
              </span>
            </div>
          </div>
        </nav>

        {/* Main Workspace */}
        <main className="flex-1 flex gap-6 p-6 overflow-hidden">
          
          {/* Sidebar */}
          <aside className="w-72 flex flex-col gap-4 h-full">
            <div className="bg-slate-card/80 border border-slate-800 rounded-2xl backdrop-blur-md p-5 flex-1 flex flex-col overflow-hidden">
              <h3 className="text-[10px] font-black uppercase tracking-[0.2em] text-slate-500 mb-4 flex items-center gap-2">
                <div className="w-1.5 h-1.5 bg-brand-cyan animate-pulse"></div>
                Audio Hub
              </h3>
              
              <div className="flex-1 overflow-y-auto space-y-3 pr-2 scrollbar-hide">
                {TRACKS.map((track) => (
                  <div 
                    key={track.id}
                    className={`p-3 border rounded-2xl flex items-center gap-3 cursor-pointer transition-all duration-300 group ${
                      activeTrack.id === track.id ? 'bg-brand-cyan/10 border-brand-cyan/40 scale-102' : 'hover:bg-white/5 border-transparent'
                    }`}
                  >
                    <div className={`w-10 h-10 rounded-md flex items-center justify-center transition-colors overflow-hidden ${
                      activeTrack.id === track.id ? 'bg-brand-cyan/20 text-brand-cyan' : 'bg-slate-800 text-slate-400 group-hover:text-slate-200'
                    }`}>
                      <img src={track.cover} className="w-full h-full object-cover opacity-50" />
                    </div>
                    <div className="overflow-hidden">
                      <p className={`text-sm font-bold truncate ${activeTrack.id === track.id ? 'text-brand-cyan' : 'text-slate-300'}`}>
                        {track.title}
                      </p>
                      <p className="text-[9px] text-slate-500 uppercase tracking-tighter">
                        {track.artist}
                      </p>
                    </div>
                  </div>
                ))}
              </div>
            </div>

            <div className="bg-slate-card/80 border border-slate-800 rounded-2xl backdrop-blur-md p-5 shrink-0">
               <h3 className="text-[10px] font-black uppercase tracking-[0.2em] text-slate-500 mb-3">Protocol mapping</h3>
               <div className="grid grid-cols-2 gap-2">
                 {['W ↑', 'S ↓', 'A ←', 'D →'].map(key => (
                   <div key={key} className="bg-slate-800/50 p-2 rounded-lg text-center text-[10px] font-mono text-slate-400 border border-slate-700/50">
                     {key}
                   </div>
                 ))}
               </div>
            </div>
          </aside>

          {/* Game & Music Section */}
          <section className="flex-1 flex flex-col gap-6">
            <div className="flex-1 min-h-0 flex flex-col items-center justify-center">
              <SnakeGame onScoreUpdate={setCurrentScore} />
            </div>

            {/* Global Music Player Bar */}
            <MusicPlayer tracks={TRACKS} onTrackChange={setActiveTrack} />
          </section>
        </main>
      </div>
      
      {/* Dynamic Background Accents */}
      <div className="fixed inset-0 pointer-events-none -z-10">
        <div className="absolute top-0 right-0 w-1/3 h-1/3 bg-brand-cyan/5 blur-[120px] rounded-full animate-pulse-soft"></div>
        <div className="absolute bottom-0 left-0 w-1/3 h-1/3 bg-brand-fuchsia/5 blur-[120px] rounded-full animate-pulse-soft"></div>
      </div>
    </div>
  );
}
