import { useState, useEffect, useRef } from 'react';
import { motion, AnimatePresence } from 'motion/react';
import { Button } from './ui/button';
import { Card } from './ui/card';
import { Trophy, ArrowRight, Heart } from 'lucide-react';

interface IntroGameProps {
  onComplete: () => void;
}

interface Position {
  x: number;
  y: number;
}

interface Enemy {
  x: number;
  y: number;
  direction: number;
  defeated: boolean;
}

export function IntroGame({ onComplete }: IntroGameProps) {
  const [gameState, setGameState] = useState<'intro' | 'playing' | 'result'>('intro');
  const canvasRef = useRef<HTMLCanvasElement>(null);
  const [player, setPlayer] = useState<Position>({ x: 50, y: 300 });
  const [velocity, setVelocity] = useState({ x: 0, y: 0 });
  const [isJumping, setIsJumping] = useState(false);
  const [enemies, setEnemies] = useState<Enemy[]>([
    { x: 300, y: 340, direction: 1, defeated: false },
    { x: 500, y: 340, direction: -1, defeated: false },
    { x: 700, y: 340, direction: 1, defeated: false },
  ]);
  const [score, setScore] = useState(0);
  const [health, setHealth] = useState(3);
  const [keys, setKeys] = useState<{ [key: string]: boolean }>({});
  const [gameTime, setGameTime] = useState(0);
  const [isAttacking, setIsAttacking] = useState(false);

  const CANVAS_WIDTH = 800;
  const CANVAS_HEIGHT = 400;
  const PLAYER_SIZE = 30;
  const ENEMY_SIZE = 25;
  const GRAVITY = 0.5;
  const JUMP_FORCE = -12;
  const MOVE_SPEED = 5;
  const GROUND_Y = 340;

  useEffect(() => {
    if (gameState !== 'playing') return;

    const handleKeyDown = (e: KeyboardEvent) => {
      setKeys(prev => ({ ...prev, [e.key.toLowerCase()]: true }));
      
      if (e.key === ' ' && !isJumping) {
        setVelocity(v => ({ ...v, y: JUMP_FORCE }));
        setIsJumping(true);
      }
      
      if (e.key.toLowerCase() === 'x' || e.key.toLowerCase() === 'z') {
        setIsAttacking(true);
        setTimeout(() => setIsAttacking(false), 300);
      }
    };

    const handleKeyUp = (e: KeyboardEvent) => {
      setKeys(prev => ({ ...prev, [e.key.toLowerCase()]: false }));
    };

    window.addEventListener('keydown', handleKeyDown);
    window.addEventListener('keyup', handleKeyUp);

    return () => {
      window.removeEventListener('keydown', handleKeyDown);
      window.removeEventListener('keyup', handleKeyUp);
    };
  }, [gameState, isJumping]);

  useEffect(() => {
    if (gameState !== 'playing') return;

    const gameLoop = setInterval(() => {
      setGameTime(prev => prev + 1);

      // Update player position
      setPlayer(prev => {
        let newX = prev.x;
        let newY = prev.y;

        // Horizontal movement
        if (keys['arrowright'] || keys['d']) {
          newX = Math.min(prev.x + MOVE_SPEED, CANVAS_WIDTH - PLAYER_SIZE);
        }
        if (keys['arrowleft'] || keys['a']) {
          newX = Math.max(prev.x - MOVE_SPEED, 0);
        }

        return { x: newX, y: newY };
      });

      // Update velocity and position (gravity)
      setVelocity(prev => {
        let newVelY = prev.y + GRAVITY;
        return { x: prev.x, y: newVelY };
      });

      setPlayer(prev => {
        let newY = prev.y + velocity.y;
        
        // Ground collision
        if (newY >= GROUND_Y) {
          newY = GROUND_Y;
          setVelocity(v => ({ ...v, y: 0 }));
          setIsJumping(false);
        }

        return { x: prev.x, y: newY };
      });

      // Update enemies
      setEnemies(prevEnemies => 
        prevEnemies.map(enemy => {
          if (enemy.defeated) return enemy;

          let newX = enemy.x + enemy.direction * 2;
          let newDirection = enemy.direction;

          // Bounce off walls
          if (newX <= 0 || newX >= CANVAS_WIDTH - ENEMY_SIZE) {
            newDirection = -enemy.direction;
            newX = enemy.x + newDirection * 2;
          }

          return { ...enemy, x: newX, direction: newDirection };
        })
      );

      // Check attack collisions
      if (isAttacking) {
        setEnemies(prevEnemies => 
          prevEnemies.map(enemy => {
            if (enemy.defeated) return enemy;

            const distance = Math.sqrt(
              Math.pow(player.x - enemy.x, 2) + 
              Math.pow(player.y - enemy.y, 2)
            );

            if (distance < PLAYER_SIZE + ENEMY_SIZE + 10) {
              setScore(s => s + 100);
              return { ...enemy, defeated: true };
            }

            return enemy;
          })
        );
      }

      // Check enemy collisions with player
      enemies.forEach(enemy => {
        if (enemy.defeated) return;

        const distance = Math.sqrt(
          Math.pow(player.x - enemy.x, 2) + 
          Math.pow(player.y - enemy.y, 2)
        );

        if (distance < PLAYER_SIZE + ENEMY_SIZE - 5) {
          // Jump on enemy
          if (player.y < enemy.y - 10 && velocity.y > 0) {
            setEnemies(prev => 
              prev.map(e => e === enemy ? { ...e, defeated: true } : e)
            );
            setScore(s => s + 100);
            setVelocity(v => ({ ...v, y: -8 }));
          } else if (!enemy.defeated) {
            setHealth(h => Math.max(0, h - 1));
            // Knockback
            setPlayer(p => ({ ...p, x: p.x < enemy.x ? p.x - 30 : p.x + 30 }));
          }
        }
      });

      // Check win/lose conditions
      const allEnemiesDefeated = enemies.every(e => e.defeated);
      if (allEnemiesDefeated && gameTime > 30) {
        setGameState('result');
      }
      
      if (health <= 0) {
        setGameState('result');
      }
    }, 1000 / 60); // 60 FPS

    return () => clearInterval(gameLoop);
  }, [gameState, keys, velocity, isJumping, enemies, player, gameTime, health, isAttacking]);

  // Draw game
  useEffect(() => {
    if (gameState !== 'playing' || !canvasRef.current) return;

    const canvas = canvasRef.current;
    const ctx = canvas.getContext('2d');
    if (!ctx) return;

    // Clear canvas
    ctx.fillStyle = '#0a0a0a';
    ctx.fillRect(0, 0, CANVAS_WIDTH, CANVAS_HEIGHT);

    // Draw sky gradient
    const gradient = ctx.createLinearGradient(0, 0, 0, CANVAS_HEIGHT);
    gradient.addColorStop(0, '#1a1a2e');
    gradient.addColorStop(1, '#0f3460');
    ctx.fillStyle = gradient;
    ctx.fillRect(0, 0, CANVAS_WIDTH, GROUND_Y);

    // Draw ground
    ctx.fillStyle = '#00DC82';
    ctx.fillRect(0, GROUND_Y + PLAYER_SIZE, CANVAS_WIDTH, CANVAS_HEIGHT - GROUND_Y - PLAYER_SIZE);

    // Draw grass pattern
    ctx.fillStyle = '#00b86b';
    for (let i = 0; i < CANVAS_WIDTH; i += 20) {
      ctx.fillRect(i, GROUND_Y + PLAYER_SIZE, 10, 5);
    }

    // Draw clouds
    ctx.fillStyle = 'rgba(255, 255, 255, 0.1)';
    ctx.beginPath();
    ctx.arc(100, 80, 30, 0, Math.PI * 2);
    ctx.arc(130, 80, 40, 0, Math.PI * 2);
    ctx.arc(160, 80, 30, 0, Math.PI * 2);
    ctx.fill();

    ctx.beginPath();
    ctx.arc(500, 50, 25, 0, Math.PI * 2);
    ctx.arc(525, 50, 35, 0, Math.PI * 2);
    ctx.arc(550, 50, 25, 0, Math.PI * 2);
    ctx.fill();

    // Draw player
    if (isAttacking) {
      ctx.fillStyle = '#ffd700';
      ctx.shadowBlur = 15;
      ctx.shadowColor = '#ffd700';
    } else {
      ctx.fillStyle = '#00DC82';
      ctx.shadowBlur = 0;
    }
    ctx.fillRect(player.x, player.y, PLAYER_SIZE, PLAYER_SIZE);
    ctx.shadowBlur = 0;

    // Draw player eyes
    ctx.fillStyle = '#000';
    ctx.fillRect(player.x + 8, player.y + 10, 5, 5);
    ctx.fillRect(player.x + 17, player.y + 10, 5, 5);

    // Draw attack indicator
    if (isAttacking) {
      ctx.strokeStyle = '#ffd700';
      ctx.lineWidth = 3;
      ctx.beginPath();
      ctx.arc(player.x + PLAYER_SIZE / 2, player.y + PLAYER_SIZE / 2, PLAYER_SIZE + 15, 0, Math.PI * 2);
      ctx.stroke();
    }

    // Draw enemies
    enemies.forEach(enemy => {
      if (enemy.defeated) {
        // Draw defeated enemy (X mark)
        ctx.fillStyle = 'rgba(255, 0, 0, 0.3)';
        ctx.fillRect(enemy.x, enemy.y, ENEMY_SIZE, ENEMY_SIZE);
        ctx.strokeStyle = '#ff0000';
        ctx.lineWidth = 3;
        ctx.beginPath();
        ctx.moveTo(enemy.x + 5, enemy.y + 5);
        ctx.lineTo(enemy.x + ENEMY_SIZE - 5, enemy.y + ENEMY_SIZE - 5);
        ctx.moveTo(enemy.x + ENEMY_SIZE - 5, enemy.y + 5);
        ctx.lineTo(enemy.x + 5, enemy.y + ENEMY_SIZE - 5);
        ctx.stroke();
      } else {
        // Draw active enemy
        ctx.fillStyle = '#ff4444';
        ctx.fillRect(enemy.x, enemy.y, ENEMY_SIZE, ENEMY_SIZE);
        
        // Enemy eyes
        ctx.fillStyle = '#fff';
        ctx.fillRect(enemy.x + 5, enemy.y + 8, 4, 4);
        ctx.fillRect(enemy.x + 14, enemy.y + 8, 4, 4);
        
        // Enemy teeth
        ctx.fillStyle = '#fff';
        for (let i = 0; i < 3; i++) {
          ctx.fillRect(enemy.x + 5 + i * 5, enemy.y + 18, 3, 4);
        }
      }
    });

  }, [gameState, player, enemies, isAttacking]);

  if (gameState === 'intro') {
    return (
      <div className="fixed inset-0 bg-background z-50 flex items-center justify-center p-4">
        <motion.div
          initial={{ opacity: 0, scale: 0.9 }}
          animate={{ opacity: 1, scale: 1 }}
          className="max-w-2xl w-full"
        >
          <Card className="p-8 md:p-12 text-center bg-gradient-to-br from-card to-muted/50 border-primary/20">
            <motion.div
              initial={{ scale: 0 }}
              animate={{ scale: 1 }}
              transition={{ delay: 0.2, type: 'spring' }}
              className="text-6xl mb-6"
            >
              🎮
            </motion.div>

            <motion.h1
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ delay: 0.3 }}
              className="text-3xl md:text-4xl mb-4"
            >
              Selamat Datang di Portfolio Saya!
            </motion.h1>

            <motion.p
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ delay: 0.4 }}
              className="text-lg text-muted-foreground mb-8"
            >
              Sebelum masuk, yuk main mini game dulu! Kalahkan semua musuh untuk masuk ke portfolio.
            </motion.p>

            <motion.div
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ delay: 0.5 }}
              className="bg-muted/50 rounded-lg p-6 mb-8 text-left"
            >
              <h3 className="mb-4">🎯 Kontrol:</h3>
              <div className="grid sm:grid-cols-2 gap-3 text-sm">
                <div className="flex items-center gap-2">
                  <kbd className="px-2 py-1 bg-primary/20 rounded text-primary">←→</kbd> atau <kbd className="px-2 py-1 bg-primary/20 rounded text-primary">A/D</kbd>
                  <span className="text-muted-foreground">Bergerak</span>
                </div>
                <div className="flex items-center gap-2">
                  <kbd className="px-2 py-1 bg-primary/20 rounded text-primary">Space</kbd>
                  <span className="text-muted-foreground">Lompat</span>
                </div>
                <div className="flex items-center gap-2">
                  <kbd className="px-2 py-1 bg-primary/20 rounded text-primary">X/Z</kbd>
                  <span className="text-muted-foreground">Serang</span>
                </div>
                <div className="flex items-center gap-2">
                  <span className="text-muted-foreground">Atau lompat ke kepala musuh!</span>
                </div>
              </div>
            </motion.div>

            <motion.div
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ delay: 0.6 }}
              className="flex flex-col sm:flex-row gap-4 justify-center"
            >
              <Button
                size="lg"
                onClick={() => setGameState('playing')}
                className="bg-primary hover:bg-primary/90 text-primary-foreground"
              >
                🎮 Mulai
              </Button>
              <Button
                size="lg"
                variant="outline"
                onClick={onComplete}
              >
                Lewati Game
                <ArrowRight className="ml-2 h-5 w-5" />
              </Button>
            </motion.div>
          </Card>
        </motion.div>
      </div>
    );
  }

  if (gameState === 'playing') {
    return (
      <div className="fixed inset-0 bg-background z-50 flex items-center justify-center p-4">
        <div className="max-w-4xl w-full">
          {/* Game Stats */}
          <div className="mb-4 flex justify-between items-center bg-card/50 backdrop-blur p-4 rounded-lg">
            <div className="flex items-center gap-6">
              <div className="flex items-center gap-2">
                <span className="text-sm text-muted-foreground">Skor:</span>
                <span className="text-2xl bg-gradient-to-r from-primary to-accent bg-clip-text text-transparent">
                  {score}
                </span>
              </div>
              <div className="flex items-center gap-2">
                <span className="text-sm text-muted-foreground">HP:</span>
                <div className="flex gap-1">
                  {Array.from({ length: 3 }).map((_, i) => (
                    <Heart
                      key={i}
                      className={`h-5 w-5 ${
                        i < health ? 'fill-red-500 text-red-500' : 'text-muted'
                      }`}
                    />
                  ))}
                </div>
              </div>
            </div>
            <div className="text-sm text-muted-foreground">
              Musuh tersisa: {enemies.filter(e => !e.defeated).length}
            </div>
          </div>

          {/* Game Canvas */}
          <canvas
            ref={canvasRef}
            width={CANVAS_WIDTH}
            height={CANVAS_HEIGHT}
            className="w-full border-2 border-primary/20 rounded-lg shadow-2xl"
            style={{ imageRendering: 'pixelated' }}
          />

          {/* Controls reminder */}
          <div className="mt-4 text-center text-sm text-muted-foreground">
            Gunakan ← → atau A/D untuk bergerak, Space untuk lompat, X/Z untuk serang
          </div>
        </div>
      </div>
    );
  }

  // Result screen
  const allEnemiesDefeated = enemies.every(e => e.defeated);
  const won = allEnemiesDefeated && health > 0;

  return (
    <div className="fixed inset-0 bg-background z-50 flex items-center justify-center p-4">
      <motion.div
        initial={{ opacity: 0, scale: 0.9 }}
        animate={{ opacity: 1, scale: 1 }}
        className="max-w-2xl w-full"
      >
        <Card className="p-8 md:p-12 text-center bg-gradient-to-br from-card to-muted/50 border-primary/20">
          <motion.div
            initial={{ scale: 0 }}
            animate={{ scale: 1, rotate: won ? [0, -10, 10, -10, 0] : 0 }}
            transition={{ delay: 0.2, type: 'spring' }}
            className="w-24 h-24 mx-auto mb-6 bg-gradient-to-br from-primary to-accent rounded-full flex items-center justify-center text-5xl"
          >
            {won ? '🏆' : '💪'}
          </motion.div>

          <motion.h2
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: 0.3 }}
            className="text-3xl md:text-4xl mb-4"
          >
            {won ? 'Hebat! Kamu Menang! 🎉' : 'Good Try! 💪'}
          </motion.h2>

          <motion.p
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: 0.4 }}
            className="text-xl text-muted-foreground mb-6"
          >
            {won 
              ? 'Skill gaming kamu keren! Mari lihat portfolio saya.'
              : 'Tidak apa-apa! Yang penting sudah berusaha. Yuk lanjut ke portfolio!'}
          </motion.p>

          <motion.div
            initial={{ opacity: 0, scale: 0.8 }}
            animate={{ opacity: 1, scale: 1 }}
            transition={{ delay: 0.5 }}
            className="text-5xl mb-6 bg-gradient-to-r from-primary to-accent bg-clip-text text-transparent"
          >
            Skor: {score}
          </motion.div>

          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: 0.6 }}
            className="flex flex-col sm:flex-row gap-4 justify-center"
          >
            <Button
              size="lg"
              onClick={onComplete}
              className="bg-primary hover:bg-primary/90 text-primary-foreground"
            >
              Lanjut ke Portfolio
              <ArrowRight className="ml-2 h-5 w-5" />
            </Button>
            <Button
              size="lg"
              variant="outline"
              onClick={() => {
                setGameState('playing');
                setPlayer({ x: 50, y: 300 });
                setVelocity({ x: 0, y: 0 });
                setIsJumping(false);
                setEnemies([
                  { x: 300, y: 340, direction: 1, defeated: false },
                  { x: 500, y: 340, direction: -1, defeated: false },
                  { x: 700, y: 340, direction: 1, defeated: false },
                ]);
                setScore(0);
                setHealth(3);
                setGameTime(0);
              }}
            >
              🔄 Main Lagi
            </Button>
          </motion.div>
        </Card>
      </motion.div>
    </div>
  );
}
