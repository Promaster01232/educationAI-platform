
"use client";

import { useState } from "react";
import { smartNotesGenerator, SmartNotesGeneratorOutput } from "@/ai/flows/smart-notes-generator-flow";
import { voiceStudio } from "@/ai/flows/ai-voice-studio-flow";
import { Button } from "@/components/ui/button";
import { Textarea } from "@/components/ui/textarea";
import { Card, CardContent, CardHeader, CardTitle, CardDescription } from "@/components/ui/card";
import { Loader2, PenTool, FileText, Copy, Check, Volume2 } from "lucide-react";
import { useToast } from "@/hooks/use-toast";

export default function SmartNotesPage() {
  const { toast } = useToast();
  const [content, setContent] = useState("");
  const [loading, setLoading] = useState(false);
  const [voicing, setVoicing] = useState(false);
  const [result, setResult] = useState<SmartNotesGeneratorOutput | null>(null);
  const [copied, setCopied] = useState(false);

  const handleGenerate = async () => {
    if (!content.trim()) return;
    setLoading(true);
    setResult(null);
    try {
      const response = await smartNotesGenerator({ text_content: content });
      setResult(response);
    } catch (err) {
      console.error(err);
    } finally {
      setLoading(false);
    }
  };

  const handleReadAloud = async () => {
    if (!result) return;
    setVoicing(true);
    try {
      const response = await voiceStudio({ text: result.notes, mode: 'tts' });
      if (response.audioDataUri) {
        const audio = new Audio(response.audioDataUri);
        audio.play();
      }
    } catch (err) {
      toast({
        variant: "destructive",
        title: "Voice Error",
        description: "Could not generate voice for these notes.",
      });
    } finally {
      setVoicing(false);
    }
  };

  const copyToClipboard = () => {
    if (!result) return;
    navigator.clipboard.writeText(result.notes);
    setCopied(true);
    setTimeout(() => setCopied(false), 2000);
  };

  return (
    <div className="max-w-5xl mx-auto space-y-8">
      <section className="space-y-2">
        <h1 className="text-3xl font-headline font-bold">Smart Notes Generator</h1>
        <p className="text-muted-foreground">Paste chapter content or book text to generate concise revision notes instantly.</p>
      </section>

      <div className="grid lg:grid-cols-2 gap-8">
        <div className="space-y-4">
          <Card>
            <CardHeader>
              <CardTitle className="text-lg">Input Content</CardTitle>
              <CardDescription>Enter the text you want to summarize into smart notes.</CardDescription>
            </CardHeader>
            <CardContent>
              <Textarea
                placeholder="Paste book text, article, or lecture notes here..."
                className="min-h-[400px] leading-relaxed"
                value={content}
                onChange={(e) => setContent(e.target.value)}
              />
            </CardContent>
            <CardContent className="pt-0">
              <Button className="w-full h-12" onClick={handleGenerate} disabled={loading || !content.trim()}>
                {loading ? <Loader2 className="h-5 w-5 animate-spin mr-2" /> : <PenTool className="h-5 w-5 mr-2" />}
                Generate Smart Notes
              </Button>
            </CardContent>
          </Card>
        </div>

        <div className="space-y-4">
          {loading ? (
            <Card className="h-full border-dashed flex flex-col items-center justify-center p-12 text-center space-y-4">
              <div className="relative">
                <div className="h-16 w-16 border-4 border-primary/20 border-t-primary rounded-full animate-spin"></div>
                <PenTool className="absolute inset-0 m-auto h-6 w-6 text-primary" />
              </div>
              <div>
                <h3 className="font-bold text-lg">Generating Your Notes</h3>
                <p className="text-muted-foreground">Our AI is analyzing the text for key points...</p>
              </div>
            </Card>
          ) : result ? (
            <Card className="h-full border-primary/30 shadow-lg">
              <CardHeader className="flex flex-row items-center justify-between space-y-0">
                <div className="flex flex-col">
                  <CardTitle className="text-lg flex items-center gap-2">
                    <FileText className="h-5 w-5 text-primary" /> Revision Notes
                  </CardTitle>
                  <div className="flex items-center gap-2 mt-2">
                    <Button 
                      variant="outline" 
                      size="sm" 
                      className="gap-2 h-7 px-2 text-[10px] font-bold" 
                      onClick={handleReadAloud}
                      disabled={voicing}
                    >
                      {voicing ? <Loader2 className="h-3 w-3 animate-spin" /> : <Volume2 className="h-3 w-3" />}
                      Listen
                    </Button>
                  </div>
                </div>
                <Button variant="outline" size="sm" onClick={copyToClipboard}>
                  {copied ? <Check className="h-4 w-4 text-green-500 mr-2" /> : <Copy className="h-4 w-4 mr-2" />}
                  {copied ? "Copied" : "Copy"}
                </Button>
              </CardHeader>
              <CardContent className="prose prose-blue max-w-none">
                <div className="whitespace-pre-wrap text-sm leading-relaxed p-4 bg-muted/30 rounded-lg">
                  {result.notes}
                </div>
              </CardContent>
            </Card>
          ) : (
            <div className="h-full border-2 border-dashed rounded-xl flex flex-col items-center justify-center p-12 text-center space-y-4 text-muted-foreground opacity-50">
              <FileText size={64} />
              <div>
                <h3 className="font-bold text-lg">No Notes Yet</h3>
                <p>Generated notes will appear here once you process input text.</p>
              </div>
            </div>
          )}
        </div>
      </div>
    </div>
  );
}
