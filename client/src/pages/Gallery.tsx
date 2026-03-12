import { useState, useEffect } from "react";
import { useLocation } from "wouter";
import { Card, CardContent } from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import { ChevronRight, Gift } from "lucide-react";
import { motion, AnimatePresence } from "framer-motion";

const galleryMessages = [
  {
    title: "Welcome",
    content: "Congratulations! 🎉\nYou successfully solved the entry puzzle.\n\nEither you are very smart…\nor you just know the story too well. 😄\n\nAnyway, welcome to this small corner of the internet."
  },
  {
    title: "A Curious Observation",
    content: "Scientists say humans forget most things with time.\n\nYet somehow school memories,\nrandom conversations,\nand a few specific people\nsurvive the longest.\n\nVery suspicious phenomenon."
  },
  {
    title: "A Small Reminder",
    content: "This page isn't about the past.\nIt's simply a reminder that\ngood people deserve good things in life.\n\nAnd today just happens to be\na good day to say that."
  },
  {
    title: "A Rare Kind of Friendship",
    content: "Some people come into our lives as classmates.\nSome become friends.\n\nBut once in a while, someone becomes that one person\nyou can talk to about anything — random thoughts,\nsmall problems, big dreams, or absolutely nothing.\n\nFor a long time, you were that person for me.\n\nAnd honestly, that kind of friendship is rare.\n\nGood friendships may change with time,\nbut the respect for them never really disappears."
  }
];

export default function Gallery() {
  const [, setLocation] = useLocation();
  const [currentIndex, setCurrentIndex] = useState(0);
  const [displayedText, setDisplayedText] = useState("");
  const [isTyping, setIsTyping] = useState(true);

  const currentMessage = galleryMessages[currentIndex];

  useEffect(() => {
    if (!isTyping) return;

    let charIndex = 0;
    const fullText = currentMessage.content;
    const timer = setInterval(() => {
      if (charIndex < fullText.length) {
        setDisplayedText(fullText.slice(0, charIndex + 1));
        charIndex++;
      } else {
        setIsTyping(false);
      }
    }, 30);

    return () => clearInterval(timer);
  }, [currentIndex, isTyping, currentMessage.content]);

  const handleNext = () => {
    if (currentIndex < galleryMessages.length - 1) {
      setCurrentIndex(currentIndex + 1);
      setDisplayedText("");
      setIsTyping(true);
    } else {
      setLocation("/game");
    }
  };

  const handleSkip = () => {
    if (isTyping) {
      setDisplayedText(currentMessage.content);
      setIsTyping(false);
    } else {
      handleNext();
    }
  };

  return (
    <div className="min-h-screen flex items-center justify-center p-4 relative overflow-hidden">
      <div className="absolute top-10 left-10 text-party-pink/30 animate-pulse">
        <Gift size={48} />
      </div>
      <div className="absolute bottom-10 right-10 text-party-blue/30 animate-bounce" style={{ animationDelay: '1s' }}>
        <Gift size={64} />
      </div>

      <motion.div
        initial={{ opacity: 0, y: 20 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.8 }}
        className="w-full max-w-2xl z-10"
      >
        <Card className="glass-card border-none overflow-hidden">
          <div className="bg-gradient-to-r from-party-pink/20 via-party-purple/20 to-party-blue/20 h-2 w-full" />

          <CardContent className="p-8 md:p-12 text-center space-y-6">
            <motion.h1 
              initial={{ opacity: 0, scale: 0.8 }}
              animate={{ opacity: 1, scale: 1 }}
              key={currentIndex}
              className="text-4xl font-bold bg-gradient-to-r from-party-pink to-party-purple bg-clip-text text-transparent"
            >
              {currentMessage.title}
            </motion.h1>

            <div className="bg-white/50 p-8 rounded-2xl shadow-inner border border-white/40 min-h-[300px] flex items-center justify-center">
              <p className="text-lg leading-relaxed text-foreground/85 whitespace-pre-line italic font-medium">
                {displayedText}
                {isTyping && <span className="animate-pulse">|</span>}
              </p>
            </div>

            <div className="flex gap-3">
              <Button 
                onClick={handleSkip}
                variant="outline"
                size="lg"
                className="flex-1 rounded-xl border-2 border-party-blue/30 hover:border-party-blue text-party-blue font-bold"
                data-testid="button-skip-message"
              >
                {isTyping ? "Skip" : "Next"}
              </Button>
            </div>

            <div className="text-sm text-muted-foreground">
              Message {currentIndex + 1} of {galleryMessages.length}
            </div>
          </CardContent>
        </Card>
      </motion.div>
    </div>
  );
}
