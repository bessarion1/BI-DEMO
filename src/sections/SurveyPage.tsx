import { useState } from 'react';
import { useExperiment } from '@/context/ExperimentContext';
import { Button } from '@/components/ui/button';
import { Card, CardContent } from '@/components/ui/card';
import { Progress } from '@/components/ui/progress';
import { Sparkles, ChevronRight, CheckCircle2 } from 'lucide-react';

const surveyQuestions = [
  {
    id: 'warmAndEmpathetic',
    text: 'Aura felt warm and empathetic.',
    key: 'warmAndEmpathetic' as const,
  },
  {
    id: 'objectiveAndNeutral',
    text: 'I felt Aura was objective and neutral.',
    key: 'objectiveAndNeutral' as const,
  },
  {
    id: 'wouldUseAgain',
    text: 'I would use this AI assistant again.',
    key: 'wouldUseAgain' as const,
  },
];

export function SurveyPage() {
  const { setStage, setSurveyResponse } = useExperiment();
  const [currentQuestion, setCurrentQuestion] = useState(0);
  const [responses, setResponses] = useState<Record<string, number>>({
    warmAndEmpathetic: 4,
    objectiveAndNeutral: 4,
    wouldUseAgain: 4,
  });

  const handleResponse = (value: number) => {
    const questionKey = surveyQuestions[currentQuestion].key;
    setResponses((prev) => ({ ...prev, [questionKey]: value }));
    setSurveyResponse(questionKey, value);
  };

  const handleNext = () => {
    if (currentQuestion < surveyQuestions.length - 1) {
      setCurrentQuestion((prev) => prev + 1);
    } else {
      setStage('end');
    }
  };

  const progress = ((currentQuestion + 1) / surveyQuestions.length) * 100;
  const currentQ = surveyQuestions[currentQuestion];

  return (
    <div className="min-h-screen bg-slate-50 flex items-center justify-center p-6">
      <div className="w-full max-w-2xl">
        {/* Header */}
        <div className="text-center mb-8">
          <div className="inline-flex items-center gap-2 px-4 py-2 rounded-full bg-[#0f172a] text-white mb-4">
            <Sparkles className="h-4 w-4 text-[#cca43b]" />
            <span className="text-sm font-medium">Final Evaluation</span>
          </div>
          <h1 className="text-3xl font-semibold text-[#0f172a]">
            Share Your Experience
          </h1>
          <p className="text-slate-500 mt-2">
            Your feedback helps us improve Aura
          </p>
        </div>

        {/* Progress */}
        <div className="mb-8">
          <div className="flex justify-between text-sm text-slate-500 mb-2">
            <span>Question {currentQuestion + 1} of {surveyQuestions.length}</span>
            <span>{Math.round(progress)}% Complete</span>
          </div>
          <Progress value={progress} className="h-2" />
        </div>

        {/* Question Card */}
        <Card className="border-2 border-slate-200 shadow-lg">
          <CardContent className="p-8">
            <h2 className="text-xl text-[#0f172a] mb-8 text-center">
              {currentQ.text}
            </h2>

            {/* Likert Scale */}
            <div className="space-y-4">
              <div className="flex justify-between text-xs text-slate-400 px-2">
                <span>Strongly Disagree</span>
                <span>Neutral</span>
                <span>Strongly Agree</span>
              </div>
              
              <div className="flex justify-center gap-2">
                {[1, 2, 3, 4, 5, 6, 7].map((value) => (
                  <button
                    key={value}
                    onClick={() => handleResponse(value)}
                    className={`w-12 h-12 rounded-full font-semibold text-lg transition-all duration-200 ${
                      responses[currentQ.key] === value
                        ? 'bg-[#cca43b] text-[#0f172a] scale-110 shadow-lg'
                        : 'bg-slate-100 text-slate-600 hover:bg-slate-200 hover:scale-105'
                    }`}
                  >
                    {value}
                  </button>
                ))}
              </div>

              <div className="text-center mt-4">
                <span className="inline-block px-4 py-2 bg-[#cca43b]/10 rounded-full text-[#cca43b] font-medium">
                  {responses[currentQ.key] <= 2 && 'Strongly Disagree'}
                  {responses[currentQ.key] === 3 && 'Disagree'}
                  {responses[currentQ.key] === 4 && 'Neutral'}
                  {responses[currentQ.key] === 5 && 'Agree'}
                  {responses[currentQ.key] >= 6 && 'Strongly Agree'}
                </span>
              </div>
            </div>

            {/* Navigation */}
            <div className="mt-8 flex justify-end">
              <Button
                onClick={handleNext}
                className="bg-[#0f172a] hover:bg-[#1e293b] text-white px-6"
              >
                {currentQuestion < surveyQuestions.length - 1 ? (
                  <>
                    Next Question
                    <ChevronRight className="h-4 w-4 ml-2" />
                  </>
                ) : (
                  <>
                    Submit Data
                    <CheckCircle2 className="h-4 w-4 ml-2" />
                  </>
                )}
              </Button>
            </div>
          </CardContent>
        </Card>

        {/* Footer */}
        <p className="text-center text-slate-400 text-sm mt-8">
          All responses are collected for research purposes only
        </p>
      </div>
    </div>
  );
}
