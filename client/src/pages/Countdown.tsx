import { useEffect, useState } from "react";
import { useLocation } from "wouter";
import { Card, CardContent } from "@/components/ui/card";
import { Flame, Cake } from "lucide-react";
import { motion } from "framer-motion";

export default function Countdown() {
  const [, setLocation] = useLocation();
  const [countdown, setCountdown] = useState(5);

  useEffect(() => {
    if (countdown > 0) {
      const timer = setTimeout(() => {
        setCountdown(countdown - 1);
      }, 1000);
      return () => clearTimeout(timer);
    } else {
      setTimeout(() => {
        setLocation("/game");
      }, 500);
    }
  }, [countdown, setLocation]);

  return (
    <div className="min-h-screen flex items-center justify-center p-4 relative overflow-hidden bg-gradient-to-br from-orange-50 via-pink-50 to-red-50">
      <motion.div
        initial={{ opacity: 0 }}
        animate={{ opacity: 1 }}
        className="w-full max-w-2xl z-10"
      >
        <Card className="glass-card border-none overflow-hidden mx-auto max-w-md">
          <div className="bg-gradient-to-r from-orange-500/30 via-red-500/30 to-pink-500/30 h-3 w-full" />

          <CardContent className="p-12 text-center space-y-8">
            <motion.div
              animate={{ y: [0, -20, 0] }}
              transition={{ repeat: Infinity, duration: 2 }}
              className="text-6xl"
            >
              🎂
            </motion.div>

            <h1 className="text-3xl font-bold text-foreground/90">
              Get Ready!
            </h1>

            <motion.div
              initial={{ scale: 2, opacity: 0 }}
              animate={{ scale: 1, opacity: 1 }}
              transition={{ type: "spring", stiffness: 100 }}
              key={countdown}
              className="relative"
            >
              <motion.div
                animate={{ scale: [1, 1.5], opacity: [1, 0] }}
                transition={{ duration: 1 }}
                className="absolute inset-0 flex items-center justify-center"
              >
                <div className="w-32 h-32 border-4 border-party-pink rounded-full" />
              </motion.div>
              
              <div className="text-8xl font-black bg-gradient-to-r from-party-pink to-party-purple bg-clip-text text-transparent">
                {countdown > 0 ? countdown : "🎉"}
              </div>
            </motion.div>

            <p className="text-xl text-muted-foreground">
              {countdown > 0
                ? "Time to pop some balloons!"
                : "Let's celebrate!"}
            </p>
          </CardContent>
        </Card>
      </motion.div>
    </div>
  );
}
