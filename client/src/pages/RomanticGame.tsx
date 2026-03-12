import { useState, useEffect } from "react";
import { useLocation } from "wouter";
import { motion } from "framer-motion";
import { Button } from "@/components/ui/button";
import { Card, CardContent } from "@/components/ui/card";
import { Heart } from "lucide-react";
import confetti from "canvas-confetti";

const romanticMessages = [
  "I love you for all the things you are...",
  "You make my heart skip a beat ❤️",
  "Every moment with you is a treasure",
  "You're my favorite person to be with",
  "My heart chose you before my mind caught up"
];

export default function RomanticGame() {
  const [, setLocation] = useLocation();
  const [matched, setMatched] = useState<number[]>([]);
  const [gameComplete, setGameComplete] = useState(false);
  const [hearts, setHearts] = useState(
    romanticMessages.map((msg, i) => ({ id: i, message: msg }))
  );

  // Shuffle hearts
  useEffect(() => {
    setHearts(prev => [...prev].sort(() => Math.random() - 0.5));
  }, []);

  const toggleHeart = (id: number) => {
    if (matched.includes(id)) {
      setMatched(matched.filter(m => m !== id));
    } else {
      const newMatched = [...matched, id];
      setMatched(newMatched);

      if (newMatched.length === hearts.length) {
        setGameComplete(true);
        
        // Confetti explosion
        const duration = 3 * 1000;
        const animationEnd = Date.now() + duration;

        const frame: any = () => {
          confetti({
            particleCount: 8,
            angle: 60,
            spread: 55,
            origin: { x: Math.random(), y: Math.random() },
            colors: ['#ff85a2', '#ff69b4', '#ff1493', '#ff69b4']
          });

          if (Date.now() < animationEnd) {
            requestAnimationFrame(frame);
          }
        };
        frame();

        setTimeout(() => {
          setLocation("/wishes");
        }, 3500);
      }
    }
  };

  return (
    <div className="min-h-screen flex items-center justify-center p-4 relative overflow-hidden bg-gradient-to-br from-pink-50 via-white to-purple-50">
      <div className="w-full max-w-3xl z-10">
        <motion.div
          initial={{ opacity: 0, y: -30 }}
          animate={{ opacity: 1, y: 0 }}
          className="text-center mb-8"
        >
          <h1 className="text-4xl md:text-5xl font-black bg-gradient-to-r from-party-pink to-party-purple bg-clip-text text-transparent mb-3">
            Collect Hearts
          </h1>
          <p className="text-lg text-muted-foreground">
            Click all the hearts to reveal the romantic messages
          </p>
        </motion.div>

        <div className="grid grid-cols-2 md:grid-cols-3 lg:grid-cols-5 gap-4 mb-8">
          {hearts.map((heart, idx) => (
            <motion.button
              key={heart.id}
              onClick={() => toggleHeart(heart.id)}
              initial={{ opacity: 0, scale: 0 }}
              animate={{ opacity: 1, scale: 1 }}
              transition={{ delay: idx * 0.1 }}
              className="relative group"
              data-testid={`heart-${heart.id}`}
            >
              <motion.div
                animate={matched.includes(heart.id) ? { scale: 1.2, rotate: 360 } : { scale: 1, rotate: 0 }}
                transition={{ type: "spring", stiffness: 300 }}
                className="relative"
              >
                <div className={`w-20 h-20 rounded-full flex items-center justify-center cursor-pointer transition-all ${
                  matched.includes(heart.id)
                    ? 'bg-gradient-to-br from-party-pink to-party-purple shadow-lg'
                    : 'bg-white/70 shadow-md hover:shadow-lg border-2 border-party-pink/40 hover:border-party-pink'
                }`}>
                  <Heart
                    size={40}
                    className={`transition-all ${
                      matched.includes(heart.id)
                        ? 'text-white fill-white'
                        : 'text-party-pink/60 group-hover:text-party-pink'
                    }`}
                  />
                </div>
              </motion.div>

              {/* Tooltip with message */}
              <motion.div
                initial={{ opacity: 0, y: -10 }}
                animate={matched.includes(heart.id) ? { opacity: 1, y: -50 } : { opacity: 0, y: -10 }}
                transition={{ duration: 0.3 }}
                className="absolute -top-16 left-1/2 -translate-x-1/2 pointer-events-none"
              >
                <div className="bg-party-pink text-white px-4 py-2 rounded-lg whitespace-nowrap text-sm font-medium shadow-lg">
                  {heart.message}
                  <div className="absolute top-full left-1/2 -translate-x-1/2 w-2 h-2 bg-party-pink transform rotate-45" />
                </div>
              </motion.div>
            </motion.button>
          ))}
        </div>

        {!gameComplete && (
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            className="text-center text-muted-foreground font-medium"
          >
            Collected: {matched.length} / {hearts.length} hearts
          </motion.div>
        )}

        {gameComplete && (
          <motion.div
            initial={{ opacity: 0, scale: 0 }}
            animate={{ opacity: 1, scale: 1 }}
            className="fixed inset-0 flex items-center justify-center z-50 pointer-events-none"
          >
            <Card className="glass-card p-8 text-center max-w-md border-none bg-white/90 shadow-2xl">
              <motion.div
                animate={{ y: [0, -20, 0] }}
                transition={{ repeat: Infinity, duration: 2 }}
                className="text-6xl mb-4"
              >
                💕
              </motion.div>
              <h2 className="text-3xl font-bold bg-gradient-to-r from-party-pink to-party-purple bg-clip-text text-transparent">
                Perfect!
              </h2>
              <p className="text-muted-foreground mt-2">
                You collected all the hearts! Let's celebrate... 🎉
              </p>
            </Card>
          </motion.div>
        )}
      </div>
    </div>
  );
}
