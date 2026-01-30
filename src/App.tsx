import { ExperimentProvider, useExperiment } from '@/context/ExperimentContext';
import { LandingPage } from '@/sections/LandingPage';
import { BookingScenario } from '@/sections/BookingScenario';
import { CheckinScenario } from '@/sections/CheckinScenario';
import { ComplaintScenario } from '@/sections/ComplaintScenario';
import { SurveyPage } from '@/sections/SurveyPage';
import { EndPage } from '@/sections/EndPage';
import { TransitionScreen } from '@/components/TransitionScreen';
import { Toaster } from '@/components/ui/sonner';

function AppContent() {
  const { stage } = useExperiment();

  return (
    <div className="min-h-screen bg-white font-sans">
      {stage === 'landing' && <LandingPage />}
      {stage === 'booking' && <BookingScenario />}
      {stage === 'booking-transition' && (
        <TransitionScreen 
          text="Arrival Day: You enter the hotel lobby..." 
          nextStage="checkin" 
        />
      )}
      {stage === 'checkin' && <CheckinScenario />}
      {stage === 'checkin-transition' && (
        <TransitionScreen 
          text="That Evening..." 
          nextStage="complaint" 
        />
      )}
      {stage === 'complaint' && <ComplaintScenario />}
      {stage === 'survey' && <SurveyPage />}
      {stage === 'end' && <EndPage />}
      <Toaster toastOptions={{ style: { zIndex: 99999 } }} />
    </div>
  );
}

function App() {
  return (
    <ExperimentProvider>
      <AppContent />
    </ExperimentProvider>
  );
}

export default App;
