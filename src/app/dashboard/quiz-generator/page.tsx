"use client";

import { useState } from "react";
import { aiQuizGenerator, AiQuizGeneratorOutput } from "@/ai/flows/ai-quiz-generator-flow";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Card, CardContent, CardDescription, CardFooter, CardHeader, CardTitle } from "@/components/ui/card";
import { Loader2, PlayCircle, CheckCircle2, XCircle, BrainCircuit } from "lucide-react";
import { RadioGroup, RadioGroupItem } from "@/components/ui/radio-group";
import { Label } from "@/components/ui/label";

export default function QuizGeneratorPage() {
  const [topic, setTopic] = useState("");
  const [loading, setLoading] = useState(false);
  const [quiz, setQuiz] = useState<AiQuizGeneratorOutput | null>(null);
  const [currentStep, setCurrentStep] = useState<"setup" | "quiz" | "result">("setup");
  const [answers, setAnswers] = useState<Record<number, string>>({});
  const [showExplanation, setShowExplanation] = useState<Record<number, boolean>>({});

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

  if (currentStep === "setup") {
    return (
      <div className="max-w-2xl mx-auto space-y-8 py-12">
        <div className="text-center space-y-4">
          <h1 className="text-4xl font-headline font-bold">AI Quiz Master</h1>
          <p className="text-muted-foreground">Enter any topic to generate a personalized MCQ test.</p>
        </div>
        <Card className="border-primary/20">
          <CardHeader>
            <CardTitle>Quiz Setup</CardTitle>
            <CardDescription>What would you like to be tested on today?</CardDescription>
          </CardHeader>
          <CardContent className="space-y-4">
            <div className="space-y-2">
              <Label>Topic or Chapter Name</Label>
              <Input
                placeholder="e.g., Cellular Respiration, Indian Constitution, Calculus..."
                value={topic}
                onChange={(e) => setTopic(e.target.value)}
              />
            </div>
          </CardContent>
          <CardFooter>
            <Button className="w-full h-12 text-lg" onClick={generateQuiz} disabled={loading || !topic.trim()}>
              {loading ? (
                <>
                  <Loader2 className="h-5 w-5 mr-2 animate-spin" /> Generating Quiz...
                </>
              ) : (
                <>
                  <PlayCircle className="h-5 w-5 mr-2" /> Start Quiz
                </>
              )}
            </Button>
          </CardFooter>
        </Card>
      </div>
    );
  }

  if (currentStep === "quiz" && quiz) {
    return (
      <div className="max-w-3xl mx-auto space-y-8">
        <div className="flex items-center justify-between border-b pb-4">
          <h1 className="text-2xl font-headline font-bold text-primary">{topic} Quiz</h1>
          <span className="text-sm font-medium bg-muted px-3 py-1 rounded-full">5 Questions</span>
        </div>

        <div className="space-y-8">
          {quiz.map((q, idx) => (
            <Card key={idx} className="relative overflow-hidden">
              <CardHeader>
                <CardTitle className="text-lg flex gap-3">
                  <span className="text-primary font-bold">{idx + 1}.</span>
                  {q.question}
                </CardTitle>
              </CardHeader>
              <CardContent>
                <RadioGroup
                  value={answers[idx]}
                  onValueChange={(val) => setAnswers((prev) => ({ ...prev, [idx]: val }))}
                  className="space-y-3"
                >
                  {q.options.map((opt) => (
                    <div key={opt} className="flex items-center space-x-3 p-3 rounded-lg border hover:bg-muted/50 transition-colors">
                      <RadioGroupItem value={opt} id={`q${idx}-${opt}`} />
                      <Label htmlFor={`q${idx}-${opt}`} className="flex-1 cursor-pointer">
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
          <Button size="lg" className="px-12" onClick={() => setCurrentStep("result")}>
            Finish and See Results
          </Button>
        </div>
      </div>
    );
  }

  if (currentStep === "result" && quiz) {
    const score = calculateScore();
    return (
      <div className="max-w-3xl mx-auto space-y-8">
        <Card className="bg-primary text-primary-foreground text-center p-12">
          <CardHeader>
            <CardTitle className="text-4xl font-headline font-bold">Your Result</CardTitle>
            <div className="text-6xl font-bold my-6">
              {score} / {quiz.length}
            </div>
            <CardDescription className="text-primary-foreground/80 text-lg">
              {score === quiz.length ? "Perfect! You're a master of this topic." : "Good effort! Keep learning."}
            </CardDescription>
          </CardHeader>
          <CardFooter className="justify-center">
            <Button variant="secondary" onClick={() => { setQuiz(null); setCurrentStep("setup"); setAnswers({}); setTopic(""); }}>
              Retake Different Topic
            </Button>
          </CardFooter>
        </Card>

        <div className="space-y-6">
          <h2 className="text-2xl font-headline font-bold">Review Answers</h2>
          {quiz.map((q, idx) => {
            const isCorrect = answers[idx] === q.correctAnswer;
            return (
              <Card key={idx} className={isCorrect ? "border-green-200" : "border-red-200"}>
                <CardHeader>
                  <CardTitle className="text-lg flex items-center gap-2">
                    {isCorrect ? <CheckCircle2 className="text-green-500" /> : <XCircle className="text-red-500" />}
                    Question {idx + 1}
                  </CardTitle>
                  <p className="font-medium pt-2">{q.question}</p>
                </CardHeader>
                <CardContent className="space-y-4">
                  <div className="space-y-2">
                    <p className="text-sm text-muted-foreground">Your Answer:</p>
                    <p className={`p-2 rounded border ${isCorrect ? "bg-green-50 text-green-700" : "bg-red-50 text-red-700"}`}>
                      {answers[idx] || "Not answered"}
                    </p>
                  </div>
                  {!isCorrect && (
                    <div className="space-y-2">
                      <p className="text-sm text-muted-foreground">Correct Answer:</p>
                      <p className="p-2 rounded border bg-green-50 text-green-700">
                        {q.correctAnswer}
                      </p>
                    </div>
                  )}
                  <div className="p-4 bg-muted rounded-lg text-sm">
                    <p className="font-bold flex items-center gap-2 mb-1 text-primary">
                      <BrainCircuit className="h-4 w-4" /> Why this is correct:
                    </p>
                    {q.explanation}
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