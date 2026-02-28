import React, { useRef, useState, useEffect } from 'react';
import { SnakeGame, SnakeGameHandle } from './components/SnakeGame';
import { MusicPlayer } from './components/MusicPlayer';
import { motion } from 'motion/react';
import { Terminal, Cpu, Activity, Zap, Play, Pause, Square } from 'lucide-react';

export default function App() {
  const gameRef = useRef<SnakeGameHandle>(null);
  const [gameState, setGameState] = useState({ isPaused: true, isGameOver: false });
  const [terminalText, setTerminalText] = useState('');
  const fullText = "INITIALIZING_NEURAL_LINK... [OK]\nCONNECTING_TO_GRID... [OK]\nSYNCHRONIZING_AUDIO_STREAM... [OK]\nREADY_FOR_INPUT_COMMANDS.";

  useEffect(() => {
    let i = 0;
    const interval = setInterval(() => {
      setTerminalText(fullText.slice(0, i));
      i++;
      if (i > fullText.length) clearInterval(interval);
    }, 50);
    return () => clearInterval(interval);
  }, []);

  useEffect(() => {
    const interval = setInterval(() => {
      if (gameRef.current) {
        setGameState({
          isPaused: gameRef.current.isPaused,
          isGameOver: gameRef.current.isGameOver
        });
      }
    }, 100);
    return () => clearInterval(interval);
  }, []);

  return (
    <div className="min-h-screen flex flex-col items-center p-4 md:p-8 relative overflow-hidden selection:bg-magenta selection:text-white">
      <div className="crt-overlay" />
      <div className="scanline" />

      <header className="w-full max-w-6xl flex flex-col md:flex-row items-center justify-between mb-12 gap-6 z-10">
        <motion.div 
          initial={{ skewX: -10, opacity: 0 }}
          animate={{ skewX: 0, opacity: 1 }}
          className="flex flex-col"
        >
          <h1 className="text-5xl md:text-7xl font-black tracking-tighter text-cyan glitch-text" data-text="VOID_RUNNER">
            VOID_RUNNER
          </h1>
          <div className="flex items-center gap-2 mt-1">
            <Activity size={14} className="text-magenta animate-pulse" />
            <span className="text-xs uppercase tracking-[0.3em] text-magenta font-bold">SYSTEM_OVERRIDE_ACTIVE</span>
          </div>
        </motion.div>

        <div className="flex items-center gap-4">
          <div className="flex flex-col items-end">
            <span className="text-[10px] text-cyan/50">NODE_ID: 0x42A9</span>
            <span className="text-[10px] text-magenta/50">STATUS: UNSTABLE</span>
          </div>
          <div className="w-12 h-12 border-2 border-cyan flex items-center justify-center animate-noise">
            <Cpu size={24} className="text-cyan" />
          </div>
        </div>
      </header>

      <main className="w-full max-w-6xl flex flex-col lg:flex-row gap-8 items-start z-10">
        
        <div className="w-full lg:w-1/4 flex flex-col gap-6 order-2 lg:order-1">
          <div className="p-6 bg-glitch-bg pixel-border">
            <h3 className="text-sm font-bold text-magenta uppercase tracking-widest mb-6 flex items-center gap-2">
              <Terminal size={16} /> COMMAND_CENTER
            </h3>
            <div className="flex flex-col gap-4">
              <button 
                onClick={() => gameRef.current?.play()}
                disabled={!gameState.isPaused || gameState.isGameOver}
                className="pixel-button flex items-center justify-center gap-3 font-bold disabled:opacity-20"
              >
                EXECUTE_PLAY
              </button>
              <button 
                onClick={() => gameRef.current?.pause()}
                disabled={gameState.isPaused || gameState.isGameOver}
                className="pixel-button flex items-center justify-center gap-3 font-bold border-magenta text-magenta hover:bg-magenta hover:text-glitch-bg disabled:opacity-20"
              >
                HALT_PROCESS
              </button>
              <button 
                onClick={() => gameRef.current?.stop()}
                className="pixel-button flex items-center justify-center gap-3 font-bold border-white text-white hover:bg-white hover:text-glitch-bg"
              >
                TERMINATE
              </button>
            </div>
          </div>

          <div className="p-4 bg-glitch-bg border border-cyan/20 text-[10px] whitespace-pre-wrap leading-tight text-cyan/70">
            {terminalText}
            <span className="animate-pulse">_</span>
          </div>
        </div>

        <div className="w-full lg:w-1/2 flex flex-col items-center order-1 lg:order-2">
          <div className="relative">
            <div className="absolute -inset-2 border-2 border-magenta/30 animate-noise pointer-events-none" />
            <SnakeGame ref={gameRef} />
          </div>
        </div>

        <div className="w-full lg:w-1/4 flex flex-col gap-6 order-3">
          <div className="pixel-border p-2 bg-magenta/5">
            <MusicPlayer />
          </div>

          <div className="p-6 bg-glitch-bg pixel-border border-magenta">
            <h3 className="text-xs font-bold text-cyan uppercase tracking-widest mb-4 flex items-center gap-2">
              <Zap size={14} /> SIGNAL_ANALYSIS
            </h3>
            <div className="flex items-end gap-1 h-16">
              {[...Array(16)].map((_, i) => (
                <motion.div 
                  key={i}
                  animate={{ 
                    height: [10, Math.random() * 50 + 10, 10],
                    backgroundColor: i % 2 === 0 ? '#00ffff' : '#ff00ff'
                  }}
                  transition={{ repeat: Infinity, duration: 0.2 + Math.random() * 0.3, ease: "steps(4)" }}
                  className="flex-1"
                />
              ))}
            </div>
          </div>
        </div>
      </main>

      <footer className="mt-16 w-full max-w-6xl flex justify-between items-center text-[10px] text-cyan/40 font-bold uppercase tracking-[0.2em] z-10 border-t border-cyan/10 pt-8">
        <span>CORE_OS_V2.9.0</span>
        <div className="flex gap-4">
          <span className="text-magenta animate-pulse">CONNECTION_SECURE</span>
          <span>LATENCY: 14MS</span>
        </div>
      </footer>
    </div>
  );
}
