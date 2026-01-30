import { useExperiment } from '@/context/ExperimentContext';
import { Button } from '@/components/ui/button';
import { Card, CardContent } from '@/components/ui/card';
import { Badge } from '@/components/ui/badge';
import { 
  CheckCircle2, 
  Sparkles, 
  RotateCcw, 
  Bed, 
  Heart, 
  Star,
  ClipboardList
} from 'lucide-react';

export function EndPage() {
  const { data, resetExperiment } = useExperiment();

  const getBookingLabel = () => {
    if (data.bookingChoice === 'upgrade') return 'Ocean View Suite (+$80)';
    if (data.bookingChoice === 'standard') return 'Standard King Room';
    return 'Not selected';
  };

  const getRatingLabel = () => {
    const labels = ['', 'Very Dissatisfied', 'Dissatisfied', 'Neutral', 'Satisfied', 'Very Satisfied'];
    return labels[data.satisfactionScore] || 'Not rated';
  };

  return (
    <div className="min-h-screen bg-slate-50 flex items-center justify-center p-6">
      <div className="w-full max-w-3xl">
        {/* Success Header */}
        <div className="text-center mb-8">
          <div className="inline-flex items-center justify-center w-20 h-20 rounded-full bg-green-100 mb-6">
            <CheckCircle2 className="h-10 w-10 text-green-600" />
          </div>
          <h1 className="text-4xl font-semibold text-[#0f172a] mb-2">
            Thank You for Participating
          </h1>
          <p className="text-slate-500 text-lg">
            Your responses have been recorded for the experiment
          </p>
        </div>

        {/* Data Log Card */}
        <Card className="border-2 border-[#cca43b]/30 shadow-lg mb-8">
          <CardContent className="p-8">
            <div className="flex items-center gap-3 mb-6">
              <div className="w-10 h-10 rounded-full bg-[#cca43b]/10 flex items-center justify-center">
                <ClipboardList className="h-5 w-5 text-[#cca43b]" />
              </div>
              <div>
                <h2 className="text-xl font-semibold text-[#0f172a]">
                  Experiment Data Log
                </h2>
                <p className="text-sm text-slate-500">
                  Your choices throughout the simulation
                </p>
              </div>
            </div>

            {/* Summary Grid */}
            <div className="grid md:grid-cols-3 gap-4 mb-6">
              {/* Booking Choice */}
              <div className="bg-slate-50 rounded-lg p-4 border border-slate-200">
                <div className="flex items-center gap-2 mb-2">
                  <Bed className="h-4 w-4 text-[#cca43b]" />
                  <span className="text-sm text-slate-500">Booking Choice</span>
                </div>
                <p className="font-semibold text-[#0f172a]">
                  {getBookingLabel()}
                </p>
              </div>

              {/* Tip Amount */}
              <div className="bg-slate-50 rounded-lg p-4 border border-slate-200">
                <div className="flex items-center gap-2 mb-2">
                  <Heart className="h-4 w-4 text-[#cca43b]" />
                  <span className="text-sm text-slate-500">Gratuity</span>
                </div>
                <p className="font-semibold text-[#0f172a]">
                  ${data.tipAmount.toFixed(2)}
                </p>
              </div>

              {/* Satisfaction Rating */}
              <div className="bg-slate-50 rounded-lg p-4 border border-slate-200">
                <div className="flex items-center gap-2 mb-2">
                  <Star className="h-4 w-4 text-[#cca43b]" />
                  <span className="text-sm text-slate-500">Service Rating</span>
                </div>
                <p className="font-semibold text-[#0f172a]">
                  {data.satisfactionScore > 0 ? `${data.satisfactionScore}/5 - ${getRatingLabel()}` : 'Not rated'}
                </p>
              </div>
            </div>

            {/* JSON Code Block */}
            <div className="bg-[#0f172a] rounded-lg p-4 overflow-x-auto">
              <div className="flex items-center justify-between mb-2">
                <span className="text-xs text-slate-400">Raw Data (JSON)</span>
                <Badge variant="outline" className="text-xs border-slate-600 text-slate-400">
                  State Management Verified
                </Badge>
              </div>
              <pre className="text-sm text-green-400 font-mono">
                {JSON.stringify({
                  upgrade: data.bookingChoice === 'upgrade',
                  tip: data.tipAmount,
                  rating: data.satisfactionScore,
                  survey: data.surveyResponses,
                }, null, 2)}
              </pre>
            </div>
          </CardContent>
        </Card>

        {/* Survey Responses */}
        <Card className="border border-slate-200 mb-8">
          <CardContent className="p-6">
            <h3 className="font-semibold text-[#0f172a] mb-4">
              Post-Experiment Survey Responses
            </h3>
            <div className="space-y-3">
              <div className="flex justify-between items-center py-2 border-b border-slate-100">
                <span className="text-slate-600">Aura felt warm and empathetic</span>
                <Badge className="bg-[#cca43b]/10 text-[#cca43b]">
                  {data.surveyResponses.warmAndEmpathetic}/7
                </Badge>
              </div>
              <div className="flex justify-between items-center py-2 border-b border-slate-100">
                <span className="text-slate-600">Aura was objective and neutral</span>
                <Badge className="bg-[#cca43b]/10 text-[#cca43b]">
                  {data.surveyResponses.objectiveAndNeutral}/7
                </Badge>
              </div>
              <div className="flex justify-between items-center py-2">
                <span className="text-slate-600">Would use this AI assistant again</span>
                <Badge className="bg-[#cca43b]/10 text-[#cca43b]">
                  {data.surveyResponses.wouldUseAgain}/7
                </Badge>
              </div>
            </div>
          </CardContent>
        </Card>

        {/* Actions */}
        <div className="flex flex-col sm:flex-row gap-4 justify-center">
          <Button
            onClick={resetExperiment}
            variant="outline"
            size="lg"
            className="gap-2 border-[#0f172a] text-[#0f172a] hover:bg-[#0f172a] hover:text-white"
          >
            <RotateCcw className="h-4 w-4" />
            Restart Experience
          </Button>
        </div>

        {/* Footer */}
        <div className="text-center mt-12">
          <div className="flex items-center justify-center gap-2 mb-2">
            <Sparkles className="h-5 w-5 text-[#cca43b]" />
            <span className="font-semibold text-[#0f172a]">Grand Horizon Hotel</span>
          </div>
          <p className="text-slate-400 text-sm">
            Academic Experiment Demo
          </p>
        </div>
      </div>
    </div>
  );
}
