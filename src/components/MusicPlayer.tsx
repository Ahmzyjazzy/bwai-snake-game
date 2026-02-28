import React, { useState, useEffect, useCallback, useRef } from 'react';
import { Play, Pause, SkipBack, SkipForward, Volume2, Music } from 'lucide-react';

interface Track {
  id: number;
  title: string;
  artist: string;
  url: string;
  cover: string;
}

const DUMMY_TRACKS: Track[] = [
  {
    id: 1,
    title: "Cybernetic Pulse",
    artist: "Neon AI",
    url: "https://www.soundhelix.com/examples/mp3/SoundHelix-Song-1.mp3",
    cover: "https://picsum.photos/seed/cyber/200/200"
  },
  {
    id: 2,
    title: "Synthwave Dreams",
    artist: "Retro Mind",
    url: "https://www.soundhelix.com/examples/mp3/SoundHelix-Song-2.mp3",
    cover: "https://picsum.photos/seed/synth/200/200"
  },
  {
    id: 3,
    title: "Digital Horizon",
    artist: "Vector Flow",
    url: "https://www.soundhelix.com/examples/mp3/SoundHelix-Song-3.mp3",
    cover: "https://picsum.photos/seed/horizon/200/200"
  }
];

export const MusicPlayer: React.FC = () => {
  const [currentTrackIndex, setCurrentTrackIndex] = useState(0);
  const [isPlaying, setIsPlaying] = useState(false);
  const audioRef = useRef<HTMLAudioElement | null>(null);
  const currentTrack = DUMMY_TRACKS[currentTrackIndex];

  useEffect(() => {
    if (audioRef.current) {
      if (isPlaying) {
        audioRef.current.play().catch(() => setIsPlaying(false));
      } else {
        audioRef.current.pause();
      }
    }
  }, [isPlaying, currentTrackIndex]);

  const togglePlay = () => setIsPlaying(!isPlaying);

  const nextTrack = () => {
    setCurrentTrackIndex((prev) => (prev + 1) % DUMMY_TRACKS.length);
    setIsPlaying(true);
  };

  const prevTrack = () => {
    setCurrentTrackIndex((prev) => (prev - 1 + DUMMY_TRACKS.length) % DUMMY_TRACKS.length);
    setIsPlaying(true);
  };

  return (
    <div className="bg-glitch-bg p-6 pixel-border flex flex-col gap-4 w-full max-w-md">
      <div className="flex items-center gap-4">
        <div className="relative">
          <img 
            src={currentTrack.cover} 
            alt={currentTrack.title} 
            className="w-20 h-20 object-cover border-2 border-magenta animate-noise"
            referrerPolicy="no-referrer"
          />
          <div className="absolute inset-0 bg-cyan/20 mix-blend-overlay" />
        </div>
        <div className="flex-1 overflow-hidden">
          <h3 className="text-xl font-bold text-cyan truncate glitch-text" data-text={currentTrack.title}>{currentTrack.title}</h3>
          <p className="text-magenta text-xs truncate uppercase tracking-tighter">{currentTrack.artist}</p>
        </div>
      </div>

      <audio 
        ref={audioRef} 
        src={currentTrack.url} 
        onEnded={nextTrack}
      />

      <div className="flex items-center justify-between mt-2">
        <div className="flex items-center gap-4">
          <button 
            onClick={prevTrack}
            className="p-1 text-cyan hover:text-magenta transition-colors"
          >
            <SkipBack size={20} />
          </button>
          <button 
            onClick={togglePlay}
            className="pixel-button p-3"
          >
            {isPlaying ? <Pause size={24} fill="currentColor" /> : <Play size={24} fill="currentColor" />}
          </button>
          <button 
            onClick={nextTrack}
            className="p-1 text-cyan hover:text-magenta transition-colors"
          >
            <SkipForward size={20} />
          </button>
        </div>
        <div className="flex items-center gap-2 text-magenta/50">
          <Volume2 size={14} />
          <div className="w-16 h-2 bg-cyan/10 border border-cyan/30 overflow-hidden">
            <div className="w-2/3 h-full bg-magenta animate-noise" />
          </div>
        </div>
      </div>

      <div className="flex items-center gap-2 mt-4 pt-4 border-t border-cyan/10">
        <Music size={12} className="text-cyan animate-pulse" />
        <span className="text-[8px] uppercase tracking-widest text-cyan/60 font-bold">STREAM_SOURCE: VOID_RADIO_01</span>
      </div>
    </div>
  );
};
