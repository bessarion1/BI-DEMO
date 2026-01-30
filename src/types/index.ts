export interface ChatMessage {
  id: string;
  sender: 'user' | 'aura';
  text: string;
  timestamp: Date;
}

export interface RoomOption {
  id: string;
  name: string;
  price: number;
  description: string;
  features: string[];
  isRecommended?: boolean;
  image: string;
}

export interface SurveyQuestion {
  id: string;
  text: string;
  key: 'warmAndEmpathetic' | 'objectiveAndNeutral' | 'wouldUseAgain';
}
