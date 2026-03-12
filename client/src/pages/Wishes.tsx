import { useEffect, useState } from "react";
import { motion } from "framer-motion";
import confetti from "canvas-confetti";
import { Card, CardContent } from "@/components/ui/card";
import cakeImage from "@/assets/images/cake.png";
import bgImage from "@/assets/images/bg.png";

const BIRTHDAY_MESSAGE = `Happy Birthday!

I hope this year brings you
success, happiness, and peace.

May your goals get closer,
your days get brighter,
and your life keep moving toward great things.`;

export default function Wishes() {
  const [showMessage, setShowMessage] = useState(false);
  const [displayedText, setDisplayedText] = useState("");

  useEffect(() => {
    // Grand finale confetti
    const duration = 15 * 1000;
    const animationEnd = Date.now() + duration;
    const defaults = { startVelocity: 30, spread: 360, ticks: 60, zIndex: 0 };

    const randomInRange = (min: number, max: number) => Math.random() * (max - min) + min;

    const interval: any = setInterval(function() {
      const timeLeft = animationEnd - Date.now();

      if (timeLeft <= 0) {
        return clearInterval(interval);
      }

      const particleCount = 50 * (timeLeft / duration);
      confetti(Object.assign({}, defaults, { particleCount, origin: { x: randomInRange(0.1, 0.3), y: Math.random() - 0.2 } }));
      confetti(Object.assign({}, defaults, { particleCount, origin: { x: randomInRange(0.7, 0.9), y: Math.random() - 0.2 } }));
    }, 250);

    const timer = setTimeout(() => setShowMessage(true), 1500);

    return () => {
      clearInterval(interval);
      clearTimeout(timer);
    };
  }, []);

  // Typing animation for message
  useEffect(() => {
    if (!showMessage) return;

    let charIndex = 0;
    const timer = setInterval(() => {
      if (charIndex < BIRTHDAY_MESSAGE.length) {
        setDisplayedText(BIRTHDAY_MESSAGE.slice(0, charIndex + 1));
        charIndex++;
      } else {
        clearInterval(timer);
      }
    }, 30);

    return () => clearInterval(timer);
  }, [showMessage]);

  return (
    <div 
      className="min-h-screen flex items-center justify-center p-4 relative overflow-hidden"
      style={{
        backgroundImage: `url(${bgImage})`,
        backgroundSize: 'cover',
        backgroundPosition: 'center'
      }}
    >
      <div className="absolute inset-0 bg-white/30 backdrop-blur-[2px]" />

      <motion.div
        initial={{ opacity: 0, scale: 0.8 }}
        animate={{ opacity: 1, scale: 1 }}
        transition={{ duration: 1, type: "spring", bounce: 0.4 }}
        className="w-full max-w-3xl z-10"
      >
        <Card className="glass-card border-none overflow-hidden bg-white/80">
          <CardContent className="p-8 md:p-12 text-center space-y-8">
            {/* Constant Birthday Cake Section */}
            <motion.div
              animate={{ y: [0, -15, 0] }}
              transition={{ repeat: Infinity, duration: 4, ease: "easeInOut" }}
              className="relative w-48 h-48 md:w-64 md:h-64 mx-auto"
            >
              <div className="absolute inset-0 bg-party-pink/20 rounded-full blur-3xl animate-pulse" />
              <img 
                src={cakeImage} 
                alt="Birthday Cake" 
                className="w-full h-full object-contain relative z-10 drop-shadow-2xl"
              />
            </motion.div>

            {/* Constant Birthday Title */}
            <motion.h1 
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ delay: 0.5 }}
              className="text-5xl md:text-7xl font-black bg-gradient-to-r from-party-pink via-party-purple to-party-blue bg-clip-text text-transparent drop-shadow-sm"
            >
              Happy Birthday!
            </motion.h1>

            {/* Single Message with Typing Animation */}
            <motion.div
              initial={{ opacity: 0, height: 0 }}
              animate={{ opacity: showMessage ? 1 : 0, height: showMessage ? 'auto' : 0 }}
              transition={{ duration: 0.8 }}
              className="overflow-hidden"
            >
              <div className="bg-white/40 p-8 rounded-2xl border-t-2 border-party-pink/30 pt-8 min-h-[250px] flex items-center justify-center">
                <p className="text-lg md:text-xl text-foreground/85 font-medium leading-relaxed whitespace-pre-line max-w-2xl italic">
                  {displayedText}
                  {displayedText.length < BIRTHDAY_MESSAGE.length && (
                    <span className="animate-pulse">|</span>
                  )}
                </p>
              </div>
            </motion.div>
          </CardContent>
        </Card>
      </motion.div>
    </div>
  );
}