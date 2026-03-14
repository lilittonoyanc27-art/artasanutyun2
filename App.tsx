import React, { useState } from 'react';
import { motion, AnimatePresence } from 'motion/react';
import { 
  CheckCircle2, 
  XCircle, 
  Trophy, 
  RotateCcw, 
  ArrowRight,
  Book,
  Gamepad2,
  Info
} from 'lucide-react';

// --- Types ---

interface QuizQuestion {
  id: number;
  word: string;
  options: string[];
  correct: string;
  rule: string;
}

// --- Data ---

const QUIZ_DATA: QuizQuestion[] = [
  { id: 1, word: "Guiso", options: ["Գուիսո", "Գիսո", "Խիսո"], correct: "Գիսո", rule: "GUI = ԳԻ" },
  { id: 2, word: "Querer", options: ["Քուերեր", "Կերեր", "Կուերեր"], correct: "Կերեր", rule: "QUE = ԿԵ" },
  { id: 3, word: "Agüero", options: ["Ագերո", "Ագուերո", "Ագվերո"], correct: "Ագուերո", rule: "GÜE = ԳՈՒԵ" },
  { id: 4, word: "Guerrero", options: ["Գեռերո", "Ժեռերո", "Գուեռերո"], correct: "Գեռերո", rule: "GUE = ԳԵ" },
  { id: 5, word: "Quitar", options: ["Քուիտար", "Կիտար", "Կուիտար"], correct: "Կիտար", rule: "QUI = ԿԻ" },
  { id: 6, word: "Ambigüedad", options: ["Ամբիգեդադ", "Ամբիգուեդադ", "Ամբիգվեդադ"], correct: "Ամբիգուեդադ", rule: "GÜE = ԳՈՒԵ" },
  { id: 7, word: "Guinda", options: ["Գինդա", "Գուինդա", "Խինդա"], correct: "Գինդա", rule: "GUI = ԳԻ" },
  { id: 8, word: "Quemadura", options: ["Կեմադուրա", "Պաքուեմադուրա", "Կուեմադուրա"], correct: "Կեմադուրա", rule: "QUE = ԿԵ" },
  { id: 9, word: "Bilingüismo", options: ["Բիլինգիսմո", "Բիլինգուիսմո", "Բիլինգվիսմո"], correct: "Բիլինգուիսմո", rule: "GÜI = ԳՈՒԻ" },
  { id: 10, word: "Gueto", options: ["Գետո", "Գուետո", "Խետո"], correct: "Գետո", rule: "GUE = ԳԵ" },
  { id: 11, word: "Quijote", options: ["Կիխոտե", "Քուիխոտե", "Կուիխոտե"], correct: "Կիխոտե", rule: "QUI = ԿԻ" },
  { id: 12, word: "Desagüe", options: ["Դեսագե", "Դեսագուե", "Դեսագվե"], correct: "Դեսագուե", rule: "GÜE = ԳՈՒԵ" },
  { id: 13, word: "Guillotina", options: ["Գիյոտինա", "Գուիյոտինա", "Խիյոտինա"], correct: "Գիյոտինա", rule: "GUI = ԳԻ" },
  { id: 14, word: "Queja", options: ["Կեխա", "Քուեխա", "Կուեխա"], correct: "Կեխա", rule: "QUE = ԿԵ" },
  { id: 15, word: "Lingüística", options: ["Լինգիստիկա", "Լինգուիստիկա", "Լինգվիստիկա"], correct: "Լինգուիստիկա", rule: "GÜI = ԳՈՒԻ" },
  { id: 16, word: "Guisante", options: ["Գիսանտե", "Գուիսանտե", "Խիսանտե"], correct: "Գիսանտե", rule: "GUI = ԳԻ" },
  { id: 17, word: "Quisquilloso", options: ["Կիսկիյոսո", "Քուիսկիյոսո", "Կուիսկիյոսո"], correct: "Կիսկիյոսո", rule: "QUI = ԿԻ" },
  { id: 18, word: "Zarigüeya", options: ["Սարիգեյա", "Սարիգուեյա", "Սարիգվեյա"], correct: "Սարիգուեյա", rule: "GÜE = ԳՈՒԵ" },
  { id: 19, word: "Guerrilla", options: ["Գեռիյա", "Գուեռիյա", "Խեռիյա"], correct: "Գեռիյա", rule: "GUE = ԳԵ" },
  { id: 20, word: "Querido", options: ["Կերիդո", "Քուերիդո", "Կուերիդո"], correct: "Կերիդո", rule: "QUE = ԿԵ" },
  { id: 21, word: "Piragüismo", options: ["Պիրագիսմո", "Պիրագուիսմո", "Պիրագվիսմո"], correct: "Պիրագուիսմո", rule: "GÜI = ԳՈՒԻ" },
  { id: 22, word: "Guion", options: ["Գիոն", "Գուիոն", "Խիոն"], correct: "Գիոն", rule: "GUI = ԳԻ" },
  { id: 23, word: "Quinta", options: ["Կինտա", "Քուինտա", "Կուինտա"], correct: "Կինտա", rule: "QUI = ԿԻ" },
  { id: 24, word: "Halagüeño", options: ["Ալագենյո", "Ալագուենյո", "Ալագվենյո"], correct: "Ալագուենյո", rule: "GÜE = ԳՈՒԵ" },
  { id: 25, word: "Seguimiento", options: ["Սեգիմիենտո", "Սեգուիմիենտո", "Սեխիմիենտո"], correct: "Սեգիմիենտո", rule: "GUI = ԳԻ" },
  { id: 26, word: "Quiebra", options: ["Կիեբրա", "Քուիեբրա", "Կուիեբրա"], correct: "Կիեբրա", rule: "QUE = ԿԵ" },
  { id: 27, word: "Vergüenza", options: ["Վերգենսա", "Վերգուենսա", "Վերգվենսա"], correct: "Վերգուենսա", rule: "GÜE = ԳՈՒԵ" },
  { id: 28, word: "Guijarro", options: ["Գիխառո", "Գուիխառո", "Խիխառո"], correct: "Գիխառո", rule: "GUI = ԳԻ" },
  { id: 29, word: "Quemar", options: ["Կեմար", "Քուեմար", "Կուեմար"], correct: "Կեմար", rule: "QUE = ԿԵ" },
  { id: 30, word: "Nicaragüense", options: ["Նիկարագենսե", "Նիկարագուենսե", "Նիկարագվենսե"], correct: "Նիկարագուենսե", rule: "GÜE = ԳՈՒԵ" }
];

const THEORY_DATA = [
  { 
    title: "GUI / GUE", 
    description: "U-ն չի կարդացվում, այն միայն օգնում է, որ G-ն կարդացվի «գ», ոչ թե «խ»։", 
    examples: ["Guitarra (Գիտառա)", "Guerra (Գեռա)"],
    color: "bg-blue-400"
  },
  { 
    title: "QUI / QUE", 
    description: "U-ն չի կարդացվում, այն միայն պահում է K հնչյունը։", 
    examples: ["Quince (Կինսե)", "Queso (Կեսո)"],
    color: "bg-blue-500"
  },
  { 
    title: "GÜI / GÜE", 
    description: "Այստեղ U-ն կարդացվում է, որովհետև ունի երկու կետ (¨)։", 
    examples: ["Pingüino (Պինգուինո)", "Cigüeña (Սիգուենյա)"],
    color: "bg-blue-600"
  }
];

export default function App() {
  const [gameState, setGameState] = useState<'theory' | 'quiz' | 'results'>('theory');
  const [currentIdx, setCurrentIdx] = useState(0);
  const [score, setScore] = useState(0);
  const [selectedOption, setSelectedOption] = useState<string | null>(null);
  const [showFeedback, setShowFeedback] = useState(false);
  const [isCorrect, setIsCorrect] = useState<boolean | null>(null);

  const currentQuestion = QUIZ_DATA[currentIdx];
  const progress = ((currentIdx + 1) / QUIZ_DATA.length) * 100;

  const handleOptionClick = (option: string) => {
    if (showFeedback) return;
    setSelectedOption(option);
  };

  const handleCheck = () => {
    if (!selectedOption) return;
    const correct = selectedOption === currentQuestion.correct;
    setIsCorrect(correct);
    if (correct) setScore(prev => prev + 1);
    setShowFeedback(true);
  };

  const nextQuestion = () => {
    setShowFeedback(false);
    setSelectedOption(null);
    setIsCorrect(null);
    if (currentIdx < QUIZ_DATA.length - 1) {
      setCurrentIdx(prev => prev + 1);
    } else {
      setGameState('results');
    }
  };

  const resetGame = () => {
    setCurrentIdx(0);
    setScore(0);
    setSelectedOption(null);
    setIsCorrect(null);
    setShowFeedback(false);
    setGameState('theory');
  };

  return (
    <div className="min-h-screen bg-[#0ea5e9] bg-gradient-to-b from-[#0ea5e9] to-[#1e3a8a] flex flex-col font-sans text-white overflow-hidden relative">
      <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-[800px] h-[800px] bg-blue-400/20 blur-[150px] rounded-full -z-10" />

      {/* Header */}
      <header className="p-6 max-w-2xl mx-auto w-full z-10">
        <div className="flex items-center justify-between mb-2">
          <div className="flex items-center gap-2">
            <div className="p-2 bg-white/20 rounded-xl backdrop-blur-md">
              <Gamepad2 className="w-6 h-6 text-white" />
            </div>
            <h1 className="text-xl font-black uppercase tracking-tighter text-white">Spanish Rules</h1>
          </div>
          <div className="flex flex-col items-end">
             <span className="text-yellow-300 font-black text-2xl drop-shadow-md">ԳԱՅԱՆԵԻ ՀԱՄԱՐ</span>
          </div>
        </div>
        {gameState === 'quiz' && (
          <div className="w-full bg-white/10 h-2 rounded-full overflow-hidden mt-4">
            <motion.div 
              className="h-full bg-yellow-400"
              initial={{ width: 0 }}
              animate={{ width: `${progress}%` }}
            />
          </div>
        )}
      </header>

      {/* Main Content */}
      <main className="flex-1 flex items-center justify-center p-6 z-10 overflow-y-auto">
        <div className="w-full max-w-2xl">
          <AnimatePresence mode="wait">
            {gameState === 'theory' ? (
              <motion.div
                key="theory"
                initial={{ opacity: 0, y: 20 }}
                animate={{ opacity: 1, y: 0 }}
                exit={{ opacity: 0, y: -20 }}
                className="space-y-6"
              >
                <div className="bg-white/10 backdrop-blur-xl rounded-[40px] p-8 border border-white/20 shadow-2xl">
                  <div className="flex items-center gap-3 mb-6">
                    <Book className="w-8 h-8 text-blue-200" />
                    <h2 className="text-3xl font-black text-white">Իսպաներենի Կանոններ</h2>
                  </div>
                  
                  <div className="grid grid-cols-1 gap-4">
                    {THEORY_DATA.map((item, idx) => (
                      <div key={idx} className={`${item.color} p-6 rounded-3xl shadow-lg border border-white/10`}>
                        <h3 className="text-2xl font-black mb-1">{item.title}</h3>
                        <p className="text-white/90 font-bold text-sm mb-3">{item.description}</p>
                        <div className="flex flex-wrap gap-2">
                          {item.examples.map((ex, i) => (
                            <span key={i} className="bg-black/20 px-3 py-1 rounded-full text-xs font-medium">
                              {ex}
                            </span>
                          ))}
                        </div>
                      </div>
                    ))}
                  </div>

                  <button
                    onClick={() => setGameState('quiz')}
                    className="w-full mt-8 py-5 bg-yellow-400 hover:bg-yellow-300 text-blue-900 rounded-3xl font-black text-xl shadow-xl transition-all active:scale-95 flex items-center justify-center gap-3"
                  >
                    Սկսել Խաղը
                    <ArrowRight className="w-6 h-6" />
                  </button>
                </div>
              </motion.div>
            ) : gameState === 'quiz' ? (
              <motion.div
                key="quiz"
                initial={{ opacity: 0, x: 20 }}
                animate={{ opacity: 1, x: 0 }}
                exit={{ opacity: 0, x: -20 }}
                className="space-y-8"
              >
                <div className="text-center space-y-4">
                  <div className="inline-flex items-center gap-2 bg-white/10 px-4 py-1 rounded-full text-xs font-bold uppercase tracking-widest text-blue-100">
                    <Info className="w-3 h-3" />
                    Հարց {currentIdx + 1} / {QUIZ_DATA.length}
                  </div>
                  <div className="bg-white/10 backdrop-blur-md rounded-[40px] p-10 border-2 border-white/20 shadow-inner inline-block min-w-[280px]">
                    <h2 className="text-6xl font-black text-white tracking-tight">
                      {currentQuestion.word}
                    </h2>
                  </div>
                  <h3 className="text-blue-100 text-sm font-bold uppercase tracking-[0.2em]">Ինչպե՞ս է կարդացվում:</h3>
                </div>

                <div className="grid grid-cols-1 gap-4">
                  {currentQuestion.options.map((option, i) => {
                    const isSelected = selectedOption === option;
                    const isCorrectOption = option === currentQuestion.correct;
                    
                    let btnClass = "bg-white/10 hover:bg-white/20 border-white/10 text-white";
                    if (showFeedback) {
                      if (isCorrectOption) btnClass = "bg-green-500/60 border-green-400 text-white";
                      else if (isSelected) btnClass = "bg-red-500/60 border-red-400 text-white";
                      else btnClass = "bg-white/5 border-white/5 opacity-30";
                    } else if (isSelected) {
                      btnClass = "bg-blue-400/60 border-blue-300 text-white scale-[1.02]";
                    }
                    
                    return (
                      <button
                        key={i}
                        onClick={() => handleOptionClick(option)}
                        disabled={showFeedback}
                        className={`p-6 rounded-3xl border-2 font-black text-2xl transition-all active:scale-95 flex items-center justify-between shadow-lg ${btnClass}`}
                      >
                        {option}
                        {showFeedback && isCorrectOption && <CheckCircle2 className="w-7 h-7" />}
                        {showFeedback && isSelected && !isCorrectOption && <XCircle className="w-7 h-7" />}
                      </button>
                    );
                  })}
                </div>

                <div className="h-20 flex items-center justify-center">
                  {!showFeedback ? (
                    <button
                      onClick={handleCheck}
                      disabled={!selectedOption}
                      className={`px-12 py-4 rounded-full font-black text-lg transition-all ${
                        selectedOption 
                        ? "bg-yellow-400 text-blue-900 shadow-xl hover:scale-105" 
                        : "bg-white/10 text-white/30 cursor-not-allowed"
                      }`}
                    >
                      Ստուգել
                    </button>
                  ) : (
                    <motion.div 
                      initial={{ opacity: 0, scale: 0.9 }}
                      animate={{ opacity: 1, scale: 1 }}
                      className="flex flex-col items-center gap-4 w-full"
                    >
                      <div className="text-center">
                        <p className={`text-xl font-black ${isCorrect ? "text-green-300" : "text-red-300"}`}>
                          {isCorrect ? "Ճիշտ է!" : "Սխալ է..."}
                        </p>
                        <p className="text-sm font-bold text-white/60">{currentQuestion.rule}</p>
                      </div>
                      <button
                        onClick={nextQuestion}
                        className="bg-white text-blue-900 px-10 py-3 rounded-full font-black flex items-center gap-2 hover:bg-blue-50 transition-all"
                      >
                        Հաջորդը
                        <ArrowRight className="w-5 h-5" />
                      </button>
                    </motion.div>
                  )}
                </div>
              </motion.div>
            ) : (
              <motion.div
                key="results"
                initial={{ opacity: 0, scale: 0.9 }}
                animate={{ opacity: 1, scale: 1 }}
                className="text-center space-y-8"
              >
                <div className="bg-white/10 backdrop-blur-xl rounded-[50px] p-12 border border-white/20 shadow-2xl relative overflow-hidden">
                  <div className="absolute top-0 left-0 w-full h-2 bg-yellow-400" />
                  <Trophy className="w-24 h-24 text-yellow-400 mx-auto mb-6 drop-shadow-[0_0_20px_rgba(250,204,21,0.5)]" />
                  <h2 className="text-4xl font-black mb-2">Խաղն ավարտվեց!</h2>
                  <p className="text-blue-200 font-bold uppercase tracking-widest mb-8">Արդյունքները</p>
                  
                  <div className="flex justify-center gap-8 mb-10">
                    <div className="text-center">
                      <p className="text-5xl font-black">{score}</p>
                      <p className="text-xs font-bold text-blue-300 uppercase mt-1">Ճիշտ</p>
                    </div>
                    <div className="w-px h-16 bg-white/10" />
                    <div className="text-center">
                      <p className="text-5xl font-black">{QUIZ_DATA.length - score}</p>
                      <p className="text-xs font-bold text-blue-300 uppercase mt-1">Սխալ</p>
                    </div>
                  </div>

                  {score >= 20 && (
                    <div className="bg-white/5 rounded-3xl p-6 mb-10 border border-white/10">
                      <p className="text-2xl font-black text-yellow-300">
                        Ապրե՛ս, դու հիանալի ես!
                      </p>
                    </div>
                  )}

                  <button
                    onClick={resetGame}
                    className="w-full py-5 bg-white text-blue-900 rounded-3xl font-black text-xl shadow-xl hover:scale-[1.02] active:scale-95 transition-all flex items-center justify-center gap-3"
                  >
                    <RotateCcw className="w-6 h-6" />
                    Կրկնել
                  </button>
                </div>
              </motion.div>
            )}
          </AnimatePresence>
        </div>
      </main>

      {/* Footer */}
      <footer className="p-6 text-center text-white/40 text-[10px] font-bold uppercase tracking-widest">
        Spanish Pronunciation Master • 2026
      </footer>
    </div>
  );
}
