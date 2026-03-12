import { useState } from "react";
import { useLocation } from "wouter";
import { Card, CardContent } from "@/components/ui/card";
import { Input } from "@/components/ui/input";
import { Button } from "@/components/ui/button";
import { Heart, Sparkles } from "lucide-react";
import { motion, AnimatePresence } from "framer-motion";

export default function Sweetheart() {
  const [, setLocation] = useLocation();
  const [answer, setAnswer] = useState("");
  const [showSuccess, setShowSuccess] = useState(false);

  const checkAnswer = (e: React.FormEvent) => {
    e.preventDefault();
    const cleanAnswer = answer.toLowerCase().trim();
    
    if (cleanAnswer === "you" || cleanAnswer === "me" || cleanAnswer === "you!") {
      setShowSuccess(true);
      setTimeout(() => {
        setLocation("/romantic");
      }, 3000);
    } else {
      // Still move forward with encouragement
      setTimeout(() => {
        setLocation("/romantic");
      }, 2000);
    }
  };

  return (
    <div className="min-h-screen flex items-center justify-center p-4 relative overflow-hidden">
      {/* Falling hearts */}
      <div className="absolute inset-0 pointer-events-none overflow-hidden">
        {[...Array(5)].map((_, i) => (
          <motion.div
            key={i}
            initial={{ y: -100, x: Math.random() * window.innerWidth, opacity: 0 }}
            animate={{ y: window.innerHeight + 100, opacity: [0, 1, 0] }}
            transition={{ duration: 3 + i, delay: i * 0.5, repeat: Infinity }}
            className="absolute"
          >
            <Heart className="text-party-pink/40" size={32} />
          </motion.div>
        ))}
      </div>

      <motion.div
        initial={{ opacity: 0, scale: 0.8 }}
        animate={{ opacity: 1, scale: 1 }}
        transition={{ duration: 0.8, type: "spring", bounce: 0.4 }}
        className="w-full max-w-2xl z-10"
      >
        <Card className="glass-card border-none overflow-hidden">
          <div className="bg-gradient-to-r from-party-pink/30 via-party-purple/30 to-party-pink/30 h-3 w-full" />
          
          <CardContent className="p-8 md:p-12 text-center space-y-8">
            <motion.div
              animate={{ scale: [1, 1.2, 1] }}
              transition={{ repeat: Infinity, duration: 2 }}
              className="w-24 h-24 mx-auto bg-gradient-to-br from-party-pink/20 to-party-purple/20 rounded-full flex items-center justify-center shadow-lg border-2 border-party-pink/40"
            >
              <Heart className="w-12 h-12 text-party-pink fill-party-pink" />
            </motion.div>

            <div className="space-y-4">
              <h1 className="text-4xl md:text-5xl font-black bg-gradient-to-r from-party-pink to-party-purple bg-clip-text text-transparent">
                One More Question...
              </h1>
              <p className="text-lg text-muted-foreground">
                This is the most important one
              </p>
            </div>

            <div className="bg-white/60 p-8 rounded-2xl shadow-inner border border-party-pink/30 text-2xl md:text-3xl font-bold text-foreground/90">
              Who's the sweetheart?
            </div>

            <form onSubmit={checkAnswer} className="space-y-4 pt-4">
              <div className="relative">
                <Input
                  type="text"
                  placeholder="Type your answer..."
                  value={answer}
                  onChange={(e) => setAnswer(e.target.value)}
                  className="text-center text-xl py-6 rounded-xl border-2 border-party-pink/40 focus:border-party-pink bg-white/70"
                  data-testid="input-sweetheart"
                />
              </div>
              
              <Button 
                type="submit"
                size="lg" 
                className="w-full rounded-xl bg-gradient-to-r from-party-pink to-party-purple hover:opacity-90 transition-opacity text-white font-bold text-lg h-14 shadow-lg hover:shadow-xl"
                data-testid="button-submit-sweetheart"
              >
                Submit
              </Button>
            </form>

            <AnimatePresence>
              {showSuccess && (
                <motion.div
                  initial={{ opacity: 0, scale: 0 }}
                  animate={{ opacity: 1, scale: 1 }}
                  exit={{ opacity: 0 }}
                  className="fixed inset-0 flex items-center justify-center z-50 pointer-events-none"
                >
                  <motion.div
                    animate={{ y: [0, -50, 0] }}
                    transition={{ repeat: Infinity, duration: 1.5 }}
                    className="text-6xl"
                  >
                    ❤️
                  </motion.div>
                </motion.div>
              )}
            </AnimatePresence>
          </CardContent>
        </Card>
      </motion.div>
    </div>
  );
}
