import React, { useState, useEffect, useCallback, useRef } from 'react';
import { motion, AnimatePresence } from 'motion/react';
import { Direction, Point } from '../types';
import { GRID_SIZE, INITIAL_SNAKE, INITIAL_DIRECTION, GAME_SPEED } from '../constants';

interface SnakeGameProps {
  onScoreUpdate: (score: number) => void;
}

const SnakeGame: React.FC<SnakeGameProps> = ({ onScoreUpdate }) => {
  // Game State Refs (The Source of Truth for physics)
  const snakeRef = useRef<Point[]>(INITIAL_SNAKE);
  const foodRef = useRef<Point>({ x: 15, y: 5 });
  const directionRef = useRef<Direction>(INITIAL_DIRECTION);
  const lastDirRef = useRef<Direction>(INITIAL_DIRECTION);
  const scoreRef = useRef(0);

  // UI State (for rendering only)
  const [snake, setSnake] = useState<Point[]>(INITIAL_SNAKE);
  const [food, setFood] = useState<Point>({ x: 15, y: 5 });
  const [score, setScore] = useState(0);
  const [isGameOver, setIsGameOver] = useState(false);
  const [isPaused, setIsPaused] = useState(true);

  const generateFood = useCallback((currentSnake: Point[]): Point => {
    let newFood;
    while (true) {
      newFood = {
        x: Math.floor(Math.random() * GRID_SIZE),
        y: Math.floor(Math.random() * GRID_SIZE),
      };
      const isOnSnake = currentSnake.some(p => p.x === newFood.x && p.y === newFood.y);
      if (!isOnSnake) break;
    }
    return newFood;
  }, []);

  const moveSnake = useCallback(() => {
    if (isPaused || isGameOver) return;

    const currentSnake = [...snakeRef.current];
    const head = { ...currentSnake[0] };
    const currentDir = directionRef.current;
    lastDirRef.current = currentDir;

    switch (currentDir) {
      case 'UP': head.y -= 1; break;
      case 'DOWN': head.y += 1; break;
      case 'LEFT': head.x -= 1; break;
      case 'RIGHT': head.x += 1; break;
    }

    // 1. Wall Collision
    if (head.x < 0 || head.x >= GRID_SIZE || head.y < 0 || head.y >= GRID_SIZE) {
      setIsGameOver(true);
      return;
    }

    // 2. Self Collision
    if (currentSnake.some(p => p.x === head.x && p.y === head.y)) {
      setIsGameOver(true);
      return;
    }

    const newSnake = [head, ...currentSnake];

    // 3. Food Collision check
    if (head.x === foodRef.current.x && head.y === foodRef.current.y) {
      scoreRef.current += 10;
      setScore(scoreRef.current);
      onScoreUpdate(scoreRef.current);
      
      const nextFood = generateFood(newSnake);
      foodRef.current = nextFood;
      setFood(nextFood);
      // Snake grows (don't pop tail)
    } else {
      newSnake.pop(); // Remove tail
    }

    // Update refs and state
    snakeRef.current = newSnake;
    setSnake(newSnake);
  }, [isPaused, isGameOver, generateFood, onScoreUpdate]);

  useEffect(() => {
    const handleKeyDown = (e: KeyboardEvent) => {
      const dir = lastDirRef.current;
      switch (e.key) {
        case 'ArrowUp': case 'w': if (dir !== 'DOWN') directionRef.current = 'UP'; break;
        case 'ArrowDown': case 's': if (dir !== 'UP') directionRef.current = 'DOWN'; break;
        case 'ArrowLeft': case 'a': if (dir !== 'RIGHT') directionRef.current = 'LEFT'; break;
        case 'ArrowRight': case 'd': if (dir !== 'LEFT') directionRef.current = 'RIGHT'; break;
        case ' ': setIsPaused(p => !p); break;
      }
    };
    window.addEventListener('keydown', handleKeyDown);
    return () => window.removeEventListener('keydown', handleKeyDown);
  }, []);

  useEffect(() => {
    const interval = setInterval(moveSnake, GAME_SPEED);
    return () => clearInterval(interval);
  }, [moveSnake]);

  const resetGame = () => {
    snakeRef.current = [...INITIAL_SNAKE];
    directionRef.current = INITIAL_DIRECTION;
    lastDirRef.current = INITIAL_DIRECTION;
    scoreRef.current = 0;
    
    const initialFood = generateFood(INITIAL_SNAKE);
    foodRef.current = initialFood;
    
    setSnake(INITIAL_SNAKE);
    setFood(initialFood);
    setScore(0);
    onScoreUpdate(0);
    setIsGameOver(false);
    setIsPaused(false);
  };

  return (
    <div className="flex-1 flex flex-col items-center justify-center p-4">
      <div 
        className="relative bg-[#020617] rounded-3xl border-4 border-slate-800 w-[450px] h-[450px] shadow-[inset_0_0_60px_rgba(0,0,0,0.9)] overflow-hidden"
      >
        {/* Grid Background */}
        <div className="absolute inset-0 opacity-5" style={{ backgroundImage: 'radial-gradient(#334155 1.5px, transparent 1.5px)', backgroundSize: '22.5px 22.5px' }} />
        
        {/* Snake Body */}
        {snake.map((p, i) => (
          <div
            key={`snake-${i}`}
            className="absolute bg-brand-cyan rounded-sm transition-all duration-100"
            style={{
              left: `${(p.x / GRID_SIZE) * 100}%`,
              top: `${(p.y / GRID_SIZE) * 100}%`,
              width: `${100 / GRID_SIZE}%`,
              height: `${100 / GRID_SIZE}%`,
              boxShadow: i === 0 ? '0 0 15px #06b6d4' : 'none',
              zIndex: 10,
              opacity: 1 - (i / snake.length) * 0.4
            }}
          />
        ))}

        {/* Food - STABLE POSITION ANIMATION */}
        <div
          className="absolute z-5"
          style={{
            left: `${(food.x / GRID_SIZE) * 100}%`,
            top: `${(food.y / GRID_SIZE) * 100}%`,
            width: `${100 / GRID_SIZE}%`,
            height: `${100 / GRID_SIZE}%`,
          }}
        >
          <motion.div
            className="w-full h-full bg-brand-fuchsia rounded-full shadow-[0_0_20px_#d946ef]"
            animate={{ scale: [1, 1.2, 1] }}
            transition={{ repeat: Infinity, duration: 1 }}
          />
        </div>


        {/* Overlay Screens */}
        <AnimatePresence>
          {(isGameOver || isPaused) && (
            <motion.div
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              exit={{ opacity: 0 }}
              className="absolute inset-0 bg-slate-950/80 backdrop-blur-md flex flex-col items-center justify-center z-20 p-8 text-center"
            >
              <h2 className={`font-black text-4xl mb-6 tracking-tighter italic uppercase ${isGameOver ? 'text-brand-fuchsia' : 'text-brand-cyan'}`}>
                {isGameOver ? 'System failure' : 'Process suspended'}
              </h2>
              
              <button
                onClick={isGameOver ? resetGame : () => setIsPaused(false)}
                className="group relative px-8 py-3 bg-white text-black font-bold uppercase tracking-widest rounded-full shadow-[0_0_20px_rgba(255,255,255,0.3)] hover:scale-105 transition-transform"
              >
                {isGameOver ? 'Reboot core' : 'Resume sequence'}
              </button>

              {isGameOver && (
                <div className="mt-8 flex flex-col gap-1 items-center">
                   <p className="text-xs uppercase tracking-widest text-slate-500 font-bold">Final Data Yield</p>
                   <p className="font-mono text-3xl text-brand-fuchsia font-bold">{score.toString().padStart(6, '0')}</p>
                </div>
              )}
            </motion.div>
          )}
        </AnimatePresence>
      </div>

      <div className="mt-6 flex w-full max-w-[500px] justify-between items-end">
        <div className="flex flex-col">
           <span className="text-[10px] uppercase font-black text-brand-cyan tracking-[0.2em]">Data stream</span>
           <div className="flex gap-1">
             <div className="w-8 h-1 bg-brand-cyan animate-pulse"></div>
             <div className="w-4 h-1 bg-brand-cyan opacity-50"></div>
             <div className="w-2 h-1 bg-brand-cyan opacity-25"></div>
           </div>
        </div>
        <div className="text-right">
          <span className="text-[10px] uppercase font-black text-slate-500 tracking-[0.2em]">Instruction</span>
          <p className="text-[10px] text-slate-400 font-mono">WASD / ARROWS TO NAVIGATE • SPACE TO HALT</p>
        </div>
      </div>
    </div>
  );
};

export default SnakeGame;
