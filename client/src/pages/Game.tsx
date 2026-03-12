import { useState, useEffect } from "react";
import { useLocation } from "wouter";
import { motion, AnimatePresence } from "framer-motion";
import { Button } from "@/components/ui/button";
import confetti from "canvas-confetti";

// Generate random balloons
const generateBalloons = (count: number) => {
  const colors = [
    "bg-party-pink", "bg-party-blue", "bg-party-yellow", "bg-party-purple",
    "bg-red-400", "bg-green-400", "bg-orange-400", "bg-teal-400"
  ];
  
  return Array.from({ length: count }).map((_, i) => ({
    id: i,
    color: colors[Math.floor(Math.random() * colors.length)],
    x: Math.random() * 80 + 10, // 10% to 90% width
    speed: Math.random() * 10 + 10, // 10 to 20 seconds
    delay: Math.random() * 5, // 0 to 5 seconds delay
    size: Math.random() * 40 + 60, // 60px to 100px
    popped: false
  }));
};

export default function Game() {
  const [, setLocation] = useLocation();
  const [balloons, setBalloons] = useState(generateBalloons(15));
  const [score, setScore] = useState(0);
  const targetScore = 10;

  useEffect(() => {
    if (score >= targetScore) {
      // Trigger confetti and navigate after a brief delay
      const duration = 3000;
      const end = Date.now() + duration;

      const frame = () => {
        confetti({
          particleCount: 5,
          angle: 60,
          spread: 55,
          origin: { x: 0 },
          colors: ['#ff85a2', '#ffdc5e', '#66ccff']
        });
        confetti({
          particleCount: 5,
          angle: 120,
          spread: 55,
          origin: { x: 1 },
          colors: ['#ff85a2', '#ffdc5e', '#66ccff']
        });

        if (Date.now() < end) {
          requestAnimationFrame(frame);
        }
      };
      
      frame();
      
      const timer = setTimeout(() => {
        setLocation("/wishes");
      }, 2500);
      
      return () => clearTimeout(timer);
    }
  }, [score, setLocation]);

  const popBalloon = (id: number) => {
    setBalloons(prev => prev.map(b => b.id === id ? { ...b, popped: true } : b));
    setScore(s => s + 1);
    
    // Tiny confetti burst on pop
    confetti({
      particleCount: 15,
      spread: 40,
      origin: { y: 0.8 }, // Approximate, as we can't easily get exact cursor position in this simple setup
      colors: ['#ffffff']
    });
  };

  return (
    <div className="min-h-screen relative overflow-hidden bg-gradient-to-b from-blue-50 to-white pt-10">
      <div className="absolute top-6 left-1/2 -translate-x-1/2 z-20 text-center glass-card px-8 py-3 rounded-full shadow-lg border border-white/50 backdrop-blur-md">
        <h2 className="text-2xl font-bold text-party-purple">
          Pop {targetScore} Balloons!
        </h2>
        <div className="text-xl font-black mt-1 bg-gradient-to-r from-party-pink to-party-blue bg-clip-text text-transparent">
          {score} / {targetScore}
        </div>
      </div>

      <div className="absolute inset-0 z-10 pointer-events-none">
        {score >= targetScore && (
          <div className="absolute inset-0 bg-white/40 backdrop-blur-sm flex items-center justify-center transition-all duration-1000">
            <h1 className="text-6xl md:text-8xl font-black text-party-pink animate-bounce drop-shadow-xl">
              GREAT JOB!
            </h1>
          </div>
        )}
      </div>

      <div className="relative w-full h-full min-h-[80vh]">
        <AnimatePresence>
          {balloons.map((balloon) => (
            !balloon.popped && (
              <motion.div
                key={balloon.id}
                initial={{ y: "100vh", x: `${balloon.x}vw` }}
                animate={{ y: "-20vh" }}
                transition={{ 
                  duration: balloon.speed, 
                  delay: balloon.delay,
                  repeat: Infinity,
                  ease: "linear"
                }}
                className="absolute cursor-pointer"
                onClick={() => popBalloon(balloon.id)}
                data-testid={`balloon-${balloon.id}`}
              >
                <div 
                  className={`relative rounded-full ${balloon.color} shadow-inner before:content-[''] before:absolute before:top-[15%] before:left-[15%] before:w-[20%] before:h-[20%] before:bg-white/40 before:rounded-full`}
                  style={{ 
                    width: `${balloon.size}px`, 
                    height: `${balloon.size * 1.2}px`,
                    borderRadius: "50% 50% 50% 50% / 40% 40% 60% 60%"
                  }}
                >
                  {/* Balloon string */}
                  <div className="absolute -bottom-6 left-1/2 w-[2px] h-8 bg-gray-300/50 -translate-x-1/2" />
                  {/* Balloon knot */}
                  <div className={`absolute -bottom-1 left-1/2 w-3 h-3 ${balloon.color} -translate-x-1/2 clip-path-polygon-[50%_0%,_0%_100%,_100%_100%]`} />
                </div>
              </motion.div>
            )
          ))}
        </AnimatePresence>
      </div>
    </div>
  );
}
