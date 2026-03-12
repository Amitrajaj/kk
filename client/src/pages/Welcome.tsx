import { useState } from "react";
import { useLocation } from "wouter";
import { Card, CardContent } from "@/components/ui/card";
import { Input } from "@/components/ui/input";
import { Button } from "@/components/ui/button";
import { Heart, LockKeyhole } from "lucide-react";
import { motion, AnimatePresence } from "framer-motion";

interface Question {
  id: number;
  question: string;
  answer: string;
  hint1: string;
  hint2: string;
  hint3?: string;
}

const questions: Question[] = [
  {
    id: 1,
    question: "I was not part of the syllabus,\nteachers never taught me,\nyet somehow I appeared during school days.\n\nI caused smiles, awkward moments,\nand sometimes unnecessary overthinking.\n\nWhat am I?",
    answer: "crush",
    hint1: "It's something that made you feel butterflies...",
    hint2: "School romance or infatuation...",
    hint3: "A romantic... c-r-u-s-h"
  },
  {
    id: 2,
    question: "What was our special number that means something to us?",
    answer: "22",
    hint1: "Think about the day we met or started dating...",
    hint2: "It's a two-digit number...",
    hint3: "Two twos..."
  }
];

export default function Welcome() {
  const [, setLocation] = useLocation();
  const [currentQuestionIndex, setCurrentQuestionIndex] = useState(0);
  const [answer, setAnswer] = useState("");
  const [hintLevel, setHintLevel] = useState(0);
  const [message, setMessage] = useState<string>("");

  const currentQuestion = questions[currentQuestionIndex];

  const checkAnswer = (e: React.FormEvent) => {
    e.preventDefault();
    
    // Check if currentQuestion is defined
    if (!currentQuestion) return;

    const cleanAnswer = answer.toLowerCase().trim();
    
    if (cleanAnswer === currentQuestion.answer.toLowerCase().trim()) {
      setMessage("Correct! ✨");
      
      if (currentQuestionIndex < questions.length - 1) {
        setTimeout(() => {
          setCurrentQuestionIndex(currentQuestionIndex + 1);
          setAnswer("");
          setHintLevel(0);
          setMessage("");
        }, 1500);
      } else {
        setTimeout(() => {
          setLocation("/gallery");
        }, 2000);
      }
    } else {
      if (hintLevel < 2) {
        setHintLevel(hintLevel + 1);
        if (hintLevel === 0) {
          setMessage(`💡 Hint: ${currentQuestion.hint1}`);
        } else if (hintLevel === 1) {
          setMessage(`💡 Hint: ${currentQuestion.hint2}`);
        }
      } else {
        setMessage("💡 Final hint: " + (currentQuestion.hint3 || currentQuestion.hint2));
      }
    }
  };

  const progress = ((currentQuestionIndex) / questions.length) * 100;

  return (
    <div className="min-h-screen flex items-center justify-center p-4 relative overflow-hidden">
      {/* Decorative elements */}
      <div className="absolute top-10 left-10 text-party-pink/30 animate-pulse">
        <Heart size={48} />
      </div>
      <div className="absolute bottom-10 right-10 text-party-blue/30 animate-bounce" style={{ animationDelay: '1s' }}>
        <Heart size={64} />
      </div>

      <motion.div
        initial={{ opacity: 0, y: 20 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.8, ease: "easeOut" }}
        className="w-full max-w-md z-10"
      >
        <Card className="glass-card border-none overflow-hidden">
          <div className="bg-gradient-to-r from-party-pink/20 via-party-purple/20 to-party-blue/20 h-2 w-full" />
          
          {/* Progress bar */}
          <div className="w-full h-1 bg-gray-200/50">
            <motion.div
              initial={{ width: 0 }}
              animate={{ width: `${progress}%` }}
              transition={{ duration: 0.5 }}
              className="h-full bg-gradient-to-r from-party-pink to-party-purple"
            />
          </div>

          <CardContent className="p-8 text-center space-y-6">
            <motion.div 
              initial={{ scale: 0 }}
              animate={{ scale: 1 }}
              transition={{ delay: 0.3, type: "spring", stiffness: 200 }}
              className="w-20 h-20 mx-auto bg-white rounded-full flex items-center justify-center shadow-lg"
            >
              <LockKeyhole className="w-10 h-10 text-party-pink" />
            </motion.div>

            <div className="space-y-2">
              <h1 className="text-3xl font-bold bg-gradient-to-r from-party-pink to-party-purple bg-clip-text text-transparent pb-2">
                Our Love Story
              </h1>
              <p className="text-muted-foreground text-sm">
                Question {currentQuestionIndex + 1} of {questions.length}
              </p>
            </div>

            <div className="bg-white/50 p-6 rounded-2xl shadow-inner border border-white/40 text-base text-foreground/80 min-h-[120px] flex items-center justify-center italic whitespace-pre-line leading-relaxed">
              {currentQuestion ? currentQuestion.question : "Loading..."}
            </div>

            <form onSubmit={checkAnswer} className="space-y-4 pt-4">
              <div className="relative">
                <Input
                  type="text"
                  placeholder="Your answer..."
                  value={answer}
                  onChange={(e) => setAnswer(e.target.value)}
                  className={`text-center text-lg py-6 rounded-xl border-2 transition-all ${
                    message.includes("Correct")
                      ? "border-green-400 bg-green-50/50"
                      : message.includes("Hint")
                      ? "border-yellow-400 bg-yellow-50/50"
                      : "border-party-blue/30 focus:border-party-blue bg-white/70"
                  }`}
                  data-testid={`input-question-${currentQuestionIndex + 1}`}
                />
                <AnimatePresence>
                  {message && (
                    <motion.p
                      initial={{ opacity: 0, y: -10 }}
                      animate={{ opacity: 1, y: 0 }}
                      exit={{ opacity: 0 }}
                      className={`text-sm absolute -bottom-6 left-0 right-0 ${
                        message.includes("Correct") ? "text-green-600 font-bold" : "text-yellow-600"
                      }`}
                    >
                      {message}
                    </motion.p>
                  )}
                </AnimatePresence>
              </div>
              
              <Button 
                type="submit"
                size="lg" 
                className="w-full rounded-xl bg-gradient-to-r from-party-blue to-party-purple hover:opacity-90 transition-opacity text-white font-bold text-lg h-14 shadow-lg hover:shadow-xl"
                data-testid="button-submit-answer"
              >
                Check Answer
              </Button>
            </form>

            <p className="text-xs text-muted-foreground">
              Get hints before moving to the next question
            </p>
          </CardContent>
        </Card>
      </motion.div>
    </div>
  );
}
