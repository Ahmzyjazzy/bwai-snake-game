import React, { useState, useEffect, useCallback, useRef, useImperativeHandle, forwardRef } from 'react';
import { motion, AnimatePresence } from 'motion/react';
import { Trophy, RotateCcw, Play, Pause, Square } from 'lucide-react';

const GRID_SIZE = 20;
const INITIAL_SNAKE = [{ x: 10, y: 10 }, { x: 10, y: 11 }, { x: 10, y: 12 }];
const INITIAL_DIRECTION = { x: 0, y: -1 };

export interface SnakeGameHandle {
  play: () => void;
  pause: () => void;
  stop: () => void;
  isPaused: boolean;
  isGameOver: boolean;
}

export const SnakeGame = forwardRef<SnakeGameHandle, {}>((props, ref) => {
  const [snake, setSnake] = useState(INITIAL_SNAKE);
  const [food, setFood] = useState({ x: 5, y: 5 });
  const [direction, setDirection] = useState(INITIAL_DIRECTION);
  const [isGameOver, setIsGameOver] = useState(false);
  const [score, setScore] = useState(0);
  const [highScore, setHighScore] = useState(0);
  const [isPaused, setIsPaused] = useState(true);
  const gameLoopRef = useRef<number | null>(null);

  useImperativeHandle(ref, () => ({
    play: () => {
      if (!isGameOver) setIsPaused(false);
    },
    pause: () => {
      setIsPaused(true);
    },
    stop: () => {
      setSnake(INITIAL_SNAKE);
      setDirection(INITIAL_DIRECTION);
      setScore(0);
      setIsGameOver(false);
      setIsPaused(true);
    },
    isPaused,
    isGameOver
  }));

  const generateFood = useCallback(() => {
    let newFood;
    while (true) {
      newFood = {
        x: Math.floor(Math.random() * GRID_SIZE),
        y: Math.floor(Math.random() * GRID_SIZE),
      };
      const isOnSnake = snake.some(segment => segment.x === newFood.x && segment.y === newFood.y);
      if (!isOnSnake) break;
    }
    setFood(newFood);
  }, [snake]);

  const moveSnake = useCallback(() => {
    if (isGameOver || isPaused) return;

    setSnake(prevSnake => {
      const head = prevSnake[0];
      const newHead = {
        x: (head.x + direction.x + GRID_SIZE) % GRID_SIZE,
        y: (head.y + direction.y + GRID_SIZE) % GRID_SIZE,
      };

      // Collision with self
      if (prevSnake.some(segment => segment.x === newHead.x && segment.y === newHead.y)) {
        setIsGameOver(true);
        return prevSnake;
      }

      const newSnake = [newHead, ...prevSnake];

      // Check if food eaten
      if (newHead.x === food.x && newHead.y === food.y) {
        setScore(s => s + 10);
        generateFood();
      } else {
        newSnake.pop();
      }

      return newSnake;
    });
  }, [direction, food, isGameOver, isPaused, generateFood]);

  useEffect(() => {
    const handleKeyDown = (e: KeyboardEvent) => {
      switch (e.key) {
        case 'ArrowUp': if (direction.y === 0) setDirection({ x: 0, y: -1 }); break;
        case 'ArrowDown': if (direction.y === 0) setDirection({ x: 0, y: 1 }); break;
        case 'ArrowLeft': if (direction.x === 0) setDirection({ x: -1, y: 0 }); break;
        case 'ArrowRight': if (direction.x === 0) setDirection({ x: 1, y: 0 }); break;
        case ' ': setIsPaused(p => !p); break;
      }
    };
    window.addEventListener('keydown', handleKeyDown);
    return () => window.removeEventListener('keydown', handleKeyDown);
  }, [direction]);

  useEffect(() => {
    const interval = Math.max(50, 150 - Math.floor(score / 50) * 5);
    gameLoopRef.current = window.setInterval(moveSnake, interval);
    return () => {
      if (gameLoopRef.current) clearInterval(gameLoopRef.current);
    };
  }, [moveSnake, score]);

  useEffect(() => {
    if (score > highScore) setHighScore(score);
  }, [score, highScore]);

  const resetGame = () => {
    setSnake(INITIAL_SNAKE);
    setDirection(INITIAL_DIRECTION);
    setScore(0);
    setIsGameOver(false);
    setIsPaused(false);
    generateFood();
  };

  return (
    <div className="flex flex-col items-center gap-6">
      <div className="flex justify-between w-full max-w-[400px] px-4">
        <div className="flex flex-col">
          <span className="text-[10px] uppercase tracking-widest text-cyan/50 font-bold">DATA_SCORE</span>
          <span className="text-3xl font-mono text-cyan glitch-text" data-text={score.toString().padStart(4, '0')}>{score.toString().padStart(4, '0')}</span>
        </div>
        <div className="flex flex-col items-end">
          <span className="text-[10px] uppercase tracking-widest text-magenta/50 font-bold">MAX_RECORD</span>
          <span className="text-3xl font-mono text-magenta glitch-text" data-text={highScore.toString().padStart(4, '0')}>{highScore.toString().padStart(4, '0')}</span>
        </div>
      </div>

      <div className="relative p-1 bg-glitch-bg pixel-border overflow-hidden">
        <div 
          className="grid bg-glitch-bg" 
          style={{ 
            gridTemplateColumns: `repeat(${GRID_SIZE}, 1fr)`,
            width: 'min(80vw, 400px)',
            height: 'min(80vw, 400px)'
          }}
        >
          {Array.from({ length: GRID_SIZE * GRID_SIZE }).map((_, i) => {
            const x = i % GRID_SIZE;
            const y = Math.floor(i / GRID_SIZE);
            const isSnakeHead = snake[0].x === x && snake[0].y === y;
            const isSnakeBody = snake.slice(1).some(s => s.x === x && s.y === y);
            const isFood = food.x === x && food.y === y;

            return (
              <div 
                key={i} 
                className={`w-full h-full border-[0.5px] border-cyan/5 flex items-center justify-center`}
              >
                {isSnakeHead && (
                  <motion.div 
                    layoutId="head"
                    className="w-[90%] h-[90%] bg-cyan shadow-[0_0_10px_#00ffff]" 
                  />
                )}
                {isSnakeBody && (
                  <div className="w-[80%] h-[80%] bg-cyan/30" />
                )}
                {isFood && (
                  <motion.div 
                    animate={{ 
                      scale: [1, 1.4, 1],
                      backgroundColor: ['#ff00ff', '#00ffff', '#ff00ff']
                    }}
                    transition={{ repeat: Infinity, duration: 0.5, ease: "steps(2)" }}
                    className="w-[70%] h-[70%] bg-magenta shadow-[0_0_10px_#ff00ff]" 
                  />
                )}
              </div>
            );
          })}
        </div>

        <AnimatePresence>
          {(isPaused || isGameOver) && (
            <motion.div 
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              exit={{ opacity: 0 }}
              className="absolute inset-0 bg-glitch-bg/90 backdrop-blur-sm flex flex-col items-center justify-center z-10"
            >
              {isGameOver ? (
                <>
                  <Trophy className="text-magenta mb-4 animate-noise" size={48} />
                  <h2 className="text-4xl font-bold text-magenta mb-2 glitch-text" data-text="SYSTEM_CRASH">SYSTEM_CRASH</h2>
                  <p className="text-cyan mb-6">RECOVERED_DATA: {score}</p>
                  <button 
                    onClick={resetGame}
                    className="pixel-button flex items-center gap-2"
                  >
                    REBOOT_PROCESS
                  </button>
                </>
              ) : (
                <>
                  <h2 className="text-4xl font-bold text-cyan mb-6 glitch-text" data-text="HALTED">HALTED</h2>
                  <button 
                    onClick={() => setIsPaused(false)}
                    className="pixel-button flex items-center gap-2"
                  >
                    RESUME_EXECUTION
                  </button>
                  <p className="mt-4 text-magenta text-[10px] uppercase tracking-widest">WAITING_FOR_USER_INPUT...</p>
                </>
              )}
            </motion.div>
          )}
        </AnimatePresence>
      </div>

      <div className="flex gap-4 text-cyan/40 text-[10px] uppercase tracking-widest font-bold">
        <div className="flex items-center gap-1">
          <div className="w-2 h-2 bg-cyan shadow-[0_0_5px_#00ffff]" />
          <span>RUNNER</span>
        </div>
        <div className="flex items-center gap-1">
          <div className="w-2 h-2 bg-magenta shadow-[0_0_5px_#ff00ff]" />
          <span>NODE</span>
        </div>
      </div>
    </div>
  );
});
