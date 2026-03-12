"use client";

import { useState } from "react";
import { aiQuizGenerator, AiQuizGeneratorOutput } from "@/ai/flows/ai-quiz-generator-flow";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Card, CardContent, CardDescription, CardFooter, CardHeader, CardTitle } from "@/components/ui/card";
import { Loader2, PlayCircle, CheckCircle2, XCircle, BrainCircuit, Trophy, ArrowRight, Brain } from "lucide-react";
import { RadioGroup, RadioGroupItem } from "@/components/ui/radio-group";
import { Label } from "@/components/ui/label";
import { useUser, useFirestore, addDocumentNonBlocking } from "@/firebase";
import { collection } from "firebase/firestore";

export default function QuizGeneratorPage() {
  const { user } = useUser();
  const db = useFirestore();
  const [topic, setTopic] = useState("");
  const [loading, setLoading] = useState(false);
  const [quiz, setQuiz] = useState<AiQuizGeneratorOutput | null>(null);
  const [currentStep, setCurrentStep] = useState<"setup" | "quiz" | "result">("setup");
  const [answers, setAnswers] = useState<Record<number, string>>({});

  const generateQuiz = async () => {
    if (!topic.trim()) return;
    setLoading(true);
    try {
      const response = await aiQuizGenerator({ topic, numQuestions: 5 });
      setQuiz(response);
      setCurrentStep("quiz");
    } catch (err) {
      console.error(err);
    } finally {
      setLoading(false);
    }
  };

  const calculateScore = () => {
    if (!quiz) return 0;
    return quiz.reduce((score, q, idx) => (answers[idx] === q.correctAnswer ? score + 1 : score), 0);
  };

  const handleFinish = async () => {
    const score = calculateScore();
    const total = quiz?.length || 0;
    
    // Save attempt to Firestore for the Achiever system
    if (db && user?.uid) {
      const attemptsRef = collection(db, "users", user.uid, "quizAttempts");
      addDocumentNonBlocking(attemptsRef, {
        topic,
        score,
        total,
        timestamp: new Date().toISOString(),
        accuracy: (score / total) * 100
      });

      // Also log as activity
      const activityRef = collection(db, "users", user.uid, "activity");
      addDocumentNonBlocking(activityRef, {
        type: 'quiz',
        title: `Quiz Completed: ${topic}`,
        description: `Scored ${score}/${total} on AI Generated Test.`,
        timestamp: new Date().toISOString(),
      });
    }

    setCurrentStep("result");
  };

  if (currentStep === "setup") {
    return (
      <div className="max-w-2xl mx-auto space-y-8 py-12 animate-page-in">
        <section className="text-center space-y-4">
          <div className="h-16 w-16 bg-primary/10 rounded-2xl flex items-center justify-center text-primary mx-auto shadow-inner">
            <Brain size={32} />
          </div>
          <h1 className="text-4xl font-headline font-bold">AI Quiz Master</h1>
          <p className="text-muted-foreground">Test your knowledge with dynamic AI-generated questions.</p>
        </section>
        
        <Card className="border-none shadow-2xl bg-white rounded-[2.5rem] overflow-hidden">
          <CardHeader className="p-10 pb-4">
            <CardTitle>Quiz Configuration</CardTitle>
            <CardDescription>Enter any subject or chapter to begin your evaluation.</CardDescription>
          </CardHeader>
          <CardContent className="p-10 pt-4 space-y-6">
            <div className="space-y-3">
              <Label className="text-[10px] uppercase font-bold tracking-widest text-slate-400">Target Topic</Label>
              <Input
                placeholder="e.g., Photosynthesis, Indian Constitution..."
                className="h-12 rounded-xl border-slate-100 bg-slate-50/50 text-lg focus:ring-primary"
                value={topic}
                onChange={(e) => setTopic(e.target.value)}
              />
            </div>
            <Button className="w-full h-14 text-lg font-bold rounded-xl shadow-xl shadow-primary/20 transition-all hover-lift" onClick={generateQuiz} disabled={loading || !topic.trim()}>
              {loading ? (
                <>
                  <Loader2 className="h-5 w-5 mr-2 animate-spin" /> Generating Test...
                </>
              ) : (
                <>
                  <PlayCircle className="h-5 w-5 mr-2" /> Start AI Test
                </>
              )}
            </Button>
          </CardContent>
        </Card>
      </div>
    );
  }

  if (currentStep === "quiz" && quiz) {
    return (
      <div className="max-w-3xl mx-auto space-y-8 animate-page-in">
        <div className="flex items-center justify-between border-b border-slate-100 pb-6">
          <div className="space-y-1">
            <h1 className="text-2xl font-headline font-bold text-slate-900">{topic}</h1>
            <Badge variant="outline" className="text-[10px] uppercase font-bold">AI Assessment</Badge>
          </div>
          <span className="text-xs font-bold bg-primary/10 text-primary px-4 py-1.5 rounded-full">
            {Object.keys(answers).length} / {quiz.length} Answered
          </span>
        </div>

        <div className="space-y-6">
          {quiz.map((q, idx) => (
            <Card key={idx} className="border-none shadow-md bg-white rounded-3xl overflow-hidden group hover:shadow-xl transition-all">
              <CardHeader className="bg-slate-50/50 p-6 md:p-8">
                <CardTitle className="text-lg flex gap-4">
                  <span className="h-8 w-8 rounded-lg bg-primary text-white flex items-center justify-center shrink-0 font-bold shadow-sm">{idx + 1}</span>
                  {q.question}
                </CardTitle>
              </CardHeader>
              <CardContent className="p-6 md:p-8 pt-4">
                <RadioGroup
                  value={answers[idx]}
                  onValueChange={(val) => setAnswers((prev) => ({ ...prev, [idx]: val }))}
                  className="space-y-3"
                >
                  {q.options.map((opt) => (
                    <div key={opt} className={`flex items-center space-x-3 p-4 rounded-2xl border transition-all cursor-pointer ${answers[idx] === opt ? 'bg-primary/5 border-primary shadow-sm' : 'border-slate-100 hover:bg-slate-50'}`}>
                      <RadioGroupItem value={opt} id={`q${idx}-${opt}`} className="text-primary" />
                      <Label htmlFor={`q${idx}-${opt}`} className="flex-1 cursor-pointer font-medium text-slate-700">
                        {opt}
                      </Label>
                    </div>
                  ))}
                </RadioGroup>
              </CardContent>
            </Card>
          ))}
        </div>

        <div className="flex justify-center pt-8">
          <Button size="lg" className="px-12 h-14 rounded-xl font-bold text-lg shadow-2xl shadow-primary/20 hover-lift" onClick={handleFinish}>
            Finish & Submit Results
          </Button>
        </div>
      </div>
    );
  }

  if (currentStep === "result" && quiz) {
    const score = calculateScore();
    return (
      <div className="max-w-3xl mx-auto space-y-8 animate-page-in">
        <Card className="bg-gradient-to-br from-primary to-blue-600 text-white text-center p-12 rounded-[3rem] shadow-2xl relative overflow-hidden">
          <div className="absolute top-0 right-0 p-12 opacity-10"><Trophy size={200} /></div>
          <CardHeader className="relative z-10">
            <CardTitle className="text-4xl font-headline font-bold">Your Result</CardTitle>
            <div className="text-7xl font-bold my-8">
              {score} / {quiz.length}
            </div>
            <CardDescription className="text-primary-foreground/90 text-lg font-medium max-w-sm mx-auto">
              {score === quiz.length ? "Incredible! You've mastered this topic." : score >= 3 ? "Great job! You have a solid grasp." : "Keep practicing to improve your score."}
            </CardDescription>
          </CardHeader>
          <CardFooter className="justify-center relative z-10">
            <Button variant="secondary" className="rounded-xl h-12 px-8 font-bold text-primary tap-scale" onClick={() => { setQuiz(null); setCurrentStep("setup"); setAnswers({}); setTopic(""); }}>
              Retake with Different Topic
            </Button>
          </CardFooter>
        </Card>

        <div className="space-y-6">
          <h2 className="text-2xl font-headline font-bold flex items-center gap-2">
            <CheckCircle2 className="text-emerald-500" /> Review Detailed Explanations
          </h2>
          {quiz.map((q, idx) => {
            const isCorrect = answers[idx] === q.correctAnswer;
            return (
              <Card key={idx} className={`border-none shadow-md rounded-[2rem] overflow-hidden ${isCorrect ? "bg-emerald-50/30" : "bg-rose-50/30"}`}>
                <CardHeader className="p-8 pb-4">
                  <CardTitle className="text-lg flex items-center gap-3 font-bold">
                    {isCorrect ? <CheckCircle2 className="text-emerald-500" /> : <XCircle className="text-rose-500" />}
                    Question {idx + 1}
                  </CardTitle>
                  <p className="font-bold text-slate-800 pt-4 text-lg leading-relaxed">{q.question}</p>
                </CardHeader>
                <CardContent className="p-8 pt-4 space-y-6">
                  <div className="grid gap-4">
                    <div className="space-y-2">
                      <p className="text-[10px] font-bold uppercase tracking-widest text-slate-400">Your Answer</p>
                      <p className={`p-4 rounded-2xl border font-bold ${isCorrect ? "bg-emerald-500 text-white border-emerald-500" : "bg-rose-500 text-white border-rose-500"}`}>
                        {answers[idx] || "Not answered"}
                      </p>
                    </div>
                    {!isCorrect && (
                      <div className="space-y-2">
                        <p className="text-[10px] font-bold uppercase tracking-widest text-slate-400">Correct Answer</p>
                        <p className="p-4 rounded-2xl border bg-emerald-50 border-emerald-200 text-emerald-700 font-bold">
                          {q.correctAnswer}
                        </p>
                      </div>
                    )}
                  </div>
                  <div className="p-6 bg-white border border-slate-100 rounded-[2rem] shadow-inner text-sm leading-relaxed">
                    <p className="font-bold flex items-center gap-2 mb-3 text-primary uppercase tracking-widest text-[10px]">
                      <BrainCircuit className="h-4 w-4" /> AI Tutor Insight
                    </p>
                    <span className="text-slate-600 font-medium italic">"{q.explanation}"</span>
                  </div>
                </CardContent>
              </Card>
            );
          })}
        </div>
      </div>
    );
  }

  return null;
}

function BrainCircuit(props: any) {
  return (
    <svg
      {...props}
      xmlns="http://www.w3.org/2000/svg"
      width="24"
      height="24"
      viewBox="0 0 24 24"
      fill="none"
      stroke="currentColor"
      strokeWidth="2"
      strokeLinecap="round"
      strokeLinejoin="round"
    >
      <path d="M12 5a3 3 0 1 0-5.997.125 4 4 0 0 0-2.526 5.77 4 4 0 0 0 .52 8.105 4 4 0 0 0 5.327 2.01 4 4 0 0 0 5.326-2.01 4 4 0 0 0 .52-8.105 4 4 0 0 0-2.527-5.77A3 3 0 0 0 12 5Z" />
      <path d="M9 13a4.5 4.5 0 0 0 3-4" />
      <path d="M6.003 5.125A3 3 0 0 0 12 5" />
      <path d="M12 5a3 3 0 0 1 5.997.125" />
      <path d="M15 13a4.5 4.5 0 0 1-3-4" />
      <path d="M12 5V2" />
    </svg>
  );
}
