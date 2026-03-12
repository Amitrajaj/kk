import { useState, useEffect } from "react";
import { useLocation } from "wouter";
import { Card, CardContent } from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import { Laugh } from "lucide-react";
import { motion } from "framer-motion";

const jokes = [
  {
    setup: "Why did the teddy bear say no to dessert?",
    punchline: "Because she was already stuffed!"
  },
  {
    setup: "I told my girlfriend she was drawing her eyebrows too high.",
    punchline: "She looked surprised."
  },
  {
    setup: "Why did the couple go to the baseball game?",
    punchline: "Someone had stolen their hearts!"
  },
  {
    setup: "What did the ocean say to the beach?",
    punchline: "Nothing, it just waved... just like how I wave at you every morning! 😄"
  },
  {
    setup: "Why do couples make terrible thieves?",
    punchline: "Because they always get caught red-handed holding hands!"
  }
];

export default function Jokes() {
  const [, setLocation] = useLocation();
  const [currentIndex, setCurrentIndex] = useState(0);
  const [showPunchline, setShowPunchline] = useState(false);
  const [laughCount, setLaughCount] = useState(0);

  const currentJoke = jokes[currentIndex];
  const targetLaughs = jokes.length;

  const handleLaugh = () => {
    setLaughCount(laughCount + 1);
    if (laughCount + 1 >= targetLaughs) {
      setTimeout(() => {
        setLocation("/countdown");
      }, 1500);
    } else if (currentIndex < jokes.length - 1) {
      setTimeout(() => {
        setCurrentIndex(currentIndex + 1);
        setShowPunchline(false);
      }, 1000);
    }
  };

  const handleNextJoke = () => {
    if (currentIndex < jokes.length - 1) {
      setCurrentIndex(currentIndex + 1);
      setShowPunchline(false);
    } else {
      handleLaugh();
    }
  };

  return (
    <div className="min-h-screen flex items-center justify-center p-4 relative overflow-hidden bg-gradient-to-br from-yellow-50 via-pink-50 to-purple-50">
      <div className="absolute top-10 left-10 text-party-yellow/40 animate-bounce">
        <Laugh size={48} />
      </div>
      <div className="absolute bottom-10 right-10 text-party-pink/40 animate-pulse">
        <Laugh size={64} />
      </div>

      <motion.div
        initial={{ opacity: 0, y: 20 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.8 }}
        className="w-full max-w-2xl z-10"
      >
        <Card className="glass-card border-none overflow-hidden">
          <div className="bg-gradient-to-r from-party-yellow/20 via-party-pink/20 to-party-purple/20 h-3 w-full" />

          <CardContent className="p-8 md:p-12 text-center space-y-8">
            <motion.div
              initial={{ scale: 0 }}
              animate={{ scale: 1 }}
              transition={{ type: "spring", stiffness: 200 }}
              className="w-20 h-20 mx-auto bg-white rounded-full flex items-center justify-center shadow-lg border-2 border-party-yellow/30"
            >
              <Laugh className="w-10 h-10 text-party-yellow" />
            </motion.div>

            <h1 className="text-3xl md:text-4xl font-bold bg-gradient-to-r from-party-yellow to-party-pink bg-clip-text text-transparent">
              Time for Some Laughs! 😄
            </h1>

            <div className="bg-white/50 p-8 rounded-2xl shadow-inner border border-white/40 min-h-[200px] flex items-center justify-center">
              <div className="space-y-4">
                <p className="text-2xl font-bold text-foreground/90">
                  {currentJoke.setup}
                </p>
                <motion.div
                  initial={{ opacity: 0, height: 0 }}
                  animate={{ opacity: showPunchline ? 1 : 0, height: showPunchline ? 'auto' : 0 }}
                  className="overflow-hidden"
                >
                  <p className="text-xl font-semibold text-party-pink italic pt-4 border-t-2 border-party-pink/20">
                    {currentJoke.punchline}
                  </p>
                </motion.div>
              </div>
            </div>

            <div className="flex gap-3">
              {!showPunchline ? (
                <Button 
                  onClick={() => setShowPunchline(true)}
                  size="lg"
                  className="flex-1 rounded-xl bg-gradient-to-r from-party-yellow to-party-orange hover:opacity-90 text-white font-bold text-lg"
                  data-testid="button-show-punchline"
                >
                  Show Punchline
                </Button>
              ) : (
                <Button 
                  onClick={currentIndex < jokes.length - 1 ? handleNextJoke : handleLaugh}
                  size="lg"
                  className="flex-1 rounded-xl bg-gradient-to-r from-party-pink to-party-purple hover:opacity-90 text-white font-bold text-lg"
                  data-testid="button-laugh"
                >
                  {currentIndex < jokes.length - 1 ? "Next Joke" : "That Made Me Laugh! 😄"}
                </Button>
              )}
            </div>

            <div className="text-sm text-muted-foreground">
              Joke {currentIndex + 1} of {jokes.length} • Laughs: {laughCount}/{targetLaughs}
            </div>
          </CardContent>
        </Card>
      </motion.div>
    </div>
  );
}
