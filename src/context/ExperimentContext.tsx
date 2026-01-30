import { createContext, useContext, useState, type ReactNode } from 'react';

export type ExperimentStage = 
  | 'landing' 
  | 'booking' 
  | 'booking-transition' 
  | 'checkin' 
  | 'checkin-transition' 
  | 'complaint' 
  | 'survey' 
  | 'end';

export interface ExperimentData {
  bookingChoice: 'standard' | 'upgrade' | null;
  tipAmount: number;
  satisfactionScore: number;
  surveyResponses: {
    warmAndEmpathetic: number;
    objectiveAndNeutral: number;
    wouldUseAgain: number;
  };
}

interface ExperimentContextType {
  stage: ExperimentStage;
  setStage: (stage: ExperimentStage) => void;
  data: ExperimentData;
  setBookingChoice: (choice: 'standard' | 'upgrade') => void;
  setTipAmount: (amount: number) => void;
  setSatisfactionScore: (score: number) => void;
  setSurveyResponse: (key: keyof ExperimentData['surveyResponses'], value: number) => void;
  resetExperiment: () => void;
}

const defaultData: ExperimentData = {
  bookingChoice: null,
  tipAmount: 0,
  satisfactionScore: 0,
  surveyResponses: {
    warmAndEmpathetic: 4,
    objectiveAndNeutral: 4,
    wouldUseAgain: 4,
  },
};

const ExperimentContext = createContext<ExperimentContextType | undefined>(undefined);

export function ExperimentProvider({ children }: { children: ReactNode }) {
  const [stage, setStage] = useState<ExperimentStage>('landing');
  const [data, setData] = useState<ExperimentData>(defaultData);

  const setBookingChoice = (choice: 'standard' | 'upgrade') => {
    setData(prev => ({ ...prev, bookingChoice: choice }));
    console.log('Booking Choice Recorded:', choice);
  };

  const setTipAmount = (amount: number) => {
    setData(prev => ({ ...prev, tipAmount: amount }));
    console.log('Tip Amount Recorded:', amount);
  };

  const setSatisfactionScore = (score: number) => {
    setData(prev => ({ ...prev, satisfactionScore: score }));
    console.log('Satisfaction Score Recorded:', score);
  };

  const setSurveyResponse = (key: keyof ExperimentData['surveyResponses'], value: number) => {
    setData(prev => ({
      ...prev,
      surveyResponses: { ...prev.surveyResponses, [key]: value }
    }));
  };

  const resetExperiment = () => {
    setStage('landing');
    setData(defaultData);
  };

  return (
    <ExperimentContext.Provider
      value={{
        stage,
        setStage,
        data,
        setBookingChoice,
        setTipAmount,
        setSatisfactionScore,
        setSurveyResponse,
        resetExperiment,
      }}
    >
      {children}
    </ExperimentContext.Provider>
  );
}

export function useExperiment() {
  const context = useContext(ExperimentContext);
  if (context === undefined) {
    throw new Error('useExperiment must be used within an ExperimentProvider');
  }
  return context;
}
