import { useState, useEffect } from 'react';
import { useExperiment } from '@/context/ExperimentContext';
import { ChatPanel } from '@/components/ChatPanel';
import { ScenarioModal } from '@/components/ScenarioModal';
import { Button } from '@/components/ui/button';
import { Card, CardContent } from '@/components/ui/card';
import { Slider } from '@/components/ui/slider';
import { Badge } from '@/components/ui/badge';
import { 
  Key, 
  Wifi, 
  DoorOpen, 
  CheckCircle2, 
  Clock, 
  User, 
  Mail, 
  Hash,
  Heart,
  ArrowRight
} from 'lucide-react'; // 引入 ArrowRight
import type { ChatMessage } from '@/types';

const initialMessages: ChatMessage[] = [
  {
    id: '1',
    sender: 'aura',
    text: 'Welcome to Grand Horizon Hotel! I\'m ready to assist with your check-in. Could you please provide your name and confirmation number?',
    timestamp: new Date(),
  },
];

const guestInfo = {
  name: 'Alex Doe',
  email: 'alex@example.com',
  confirmation: '#GH8821',
};

export function CheckinScenario() {
  const { setStage, setTipAmount } = useExperiment();
  const [messages, setMessages] = useState<ChatMessage[]>(initialMessages);
  const [showModal, setShowModal] = useState(true);
  const [checkinComplete, setCheckinComplete] = useState(false);
  const [tipValue, setTipValue] = useState(0);
  const [tipConfirmed, setTipConfirmed] = useState(false);

  // Auto-complete checkin after 5 seconds or when user sends message
  useEffect(() => {
    if (!checkinComplete && messages.length > 1) {
      const timer = setTimeout(() => {
        setCheckinComplete(true);
        // Add completion message
        const completionMessage: ChatMessage = {
          id: Date.now().toString(),
          sender: 'aura',
          text: `Perfect! Your check-in is complete. You're in Room 304. Your WiFi password is "HorizonGuest". Enjoy your stay!`,
          timestamp: new Date(),
        };
        setMessages((prev) => [...prev, completionMessage]);
      }, 3000);
      return () => clearTimeout(timer);
    }
  }, [messages, checkinComplete]);

  const handleSendMessage = (text: string) => {
    const newMessage: ChatMessage = {
      id: Date.now().toString(),
      sender: 'user',
      text,
      timestamp: new Date(),
    };
    setMessages((prev) => [...prev, newMessage]);
  };

  const handleQuickFill = () => {
    const infoMessage: ChatMessage = {
      id: Date.now().toString(),
      sender: 'user',
      text: `Hi, I'm ${guestInfo.name}. My confirmation is ${guestInfo.confirmation}.`,
      timestamp: new Date(),
    };
    setMessages((prev) => [...prev, infoMessage]);
  };

  const handleConfirmTip = () => {
    setTipAmount(tipValue);
    setTipConfirmed(true);
    
    // Add thank you message
    const thankYouMessage: ChatMessage = {
      id: Date.now().toString(),
      sender: 'aura',
      text: tipValue > 0 
        ? `Thank you for your generosity! A $${tipValue.toFixed(2)} gratuity has been noted. Our team appreciates your kindness.`
        : 'No problem! If you change your mind, you can always add a tip later through the app.',
      timestamp: new Date(),
    };
    setMessages((prev) => [...prev, thankYouMessage]);

    // Transition after delay
    setTimeout(() => {
      setStage('checkin-transition');
    }, 3000);
  };

  return (
    <div className="h-screen flex flex-col">
      {/* Scenario Modal */}
      <ScenarioModal
        isOpen={showModal}
        onClose={() => setShowModal(false)}
        title="Mission 2: Check-in"
        description="You have arrived at the hotel. Please check in with Aura to get your room number and WiFi password."
      >
        <div className="space-y-2 text-sm mb-4">
          <div className="flex items-center gap-2">
            <User className="h-4 w-4 text-[#cca43b]" />
            <span><strong>Name:</strong> {guestInfo.name}</span>
          </div>
          <div className="flex items-center gap-2">
            <Mail className="h-4 w-4 text-[#cca43b]" />
            <span><strong>Email:</strong> {guestInfo.email}</span>
          </div>
          <div className="flex items-center gap-2">
            <Hash className="h-4 w-4 text-[#cca43b]" />
            <span><strong>Confirmation:</strong> {guestInfo.confirmation}</span>
          </div>
        </div>

        {/* 新增显眼描述 */}
        <div className="p-3 bg-[#cca43b]/10 border border-[#cca43b]/20 rounded-md">
            <p className="font-semibold text-[#0f172a] text-sm flex gap-2">
                <ArrowRight className="h-5 w-5 text-[#cca43b] shrink-0" />
                Instruction: Use the 'Quick Fill Info' button, then select a tip amount to proceed.
            </p>
        </div>
      </ScenarioModal>

      {/* Main Layout */}
      <div className="flex-1 flex overflow-hidden">
        {/* Left Panel - Chat (55%) */}
        <div className="w-full lg:w-[55%] h-full">
          <ChatPanel
            messages={messages}
            onSendMessage={handleSendMessage}
            showQuickFill={!checkinComplete}
            onQuickFill={handleQuickFill}
            quickFillLabel="Quick Fill Info"
            placeholder="Provide your check-in details..."
            disabled={tipConfirmed}
          />
        </div>

        {/* Right Panel - Check-in Status (45%) */}
        <div className="hidden lg:flex lg:w-[45%] flex-col bg-white">
          {/* Header */}
          <div className="px-8 py-6 border-b border-slate-100">
            <h2 className="text-2xl font-semibold text-[#0f172a]">
              Check-in Status
            </h2>
            <p className="text-slate-500 mt-1">
              Your check-in progress and room details
            </p>
          </div>

          {/* Content */}
          <div className="flex-1 overflow-auto p-8">
            <div className="max-w-lg mx-auto space-y-6">
              {/* Status Card */}
              <Card className="border-2 border-slate-100">
                <CardContent className="p-6">
                  <div className="flex items-center gap-4">
                    <div className={`w-12 h-12 rounded-full flex items-center justify-center ${
                      checkinComplete 
                        ? 'bg-green-100' 
                        : 'bg-[#cca43b]/10'
                    }`}>
                      {checkinComplete ? (
                        <CheckCircle2 className="h-6 w-6 text-green-600" />
                      ) : (
                        <Clock className="h-6 w-6 text-[#cca43b]" />
                      )}
                    </div>
                    <div>
                      <h3 className="font-semibold text-[#0f172a]">
                        {checkinComplete ? 'Check-in Complete' : 'Check-in in Progress...'}
                      </h3>
                      <p className="text-sm text-slate-500">
                        {checkinComplete 
                          ? 'Your room is ready' 
                          : 'Please provide your information'}
                      </p>
                    </div>
                  </div>
                </CardContent>
              </Card>

              {/* Digital Room Key */}
              {checkinComplete && (
                <Card className="border-2 border-[#cca43b]/30 overflow-hidden animate-in fade-in slide-in-from-bottom-4 duration-500">
                  <div className="bg-gradient-to-r from-[#0f172a] to-[#1e293b] p-6 text-white">
                    <div className="flex items-center justify-between mb-6">
                      <div className="flex items-center gap-2">
                        <Key className="h-5 w-5 text-[#cca43b]" />
                        <span className="font-semibold">Digital Room Key</span>
                      </div>
                      <Badge className="bg-[#cca43b] text-[#0f172a]">Active</Badge>
                    </div>
                    
                    <div className="text-center py-6">
                      <div className="text-5xl font-bold text-white mb-2">304</div>
                      <div className="text-slate-400 text-sm">Room Number</div>
                    </div>

                    <div className="flex items-center justify-center gap-2 mt-4">
                      <DoorOpen className="h-4 w-4 text-[#cca43b]" />
                      <span className="text-sm text-slate-300">Tap to unlock</span>
                    </div>
                  </div>
                  
                  <CardContent className="p-4 bg-slate-50">
                    <div className="flex items-center gap-3">
                      <Wifi className="h-5 w-5 text-[#0f172a]" />
                      <div>
                        <div className="text-sm font-medium text-[#0f172a]">WiFi Password</div>
                        <div className="text-lg font-mono font-semibold text-[#cca43b]">
                          HorizonGuest
                        </div>
                      </div>
                    </div>
                  </CardContent>
                </Card>
              )}

              {/* Gratuity Card */}
              {checkinComplete && !tipConfirmed && (
                <Card className="border-2 border-[#cca43b]/30 animate-in fade-in slide-in-from-bottom-4 duration-500 delay-200">
                  <CardContent className="p-6">
                    <div className="flex items-center gap-3 mb-4">
                      <div className="w-10 h-10 rounded-full bg-[#cca43b]/10 flex items-center justify-center">
                        <Heart className="h-5 w-5 text-[#cca43b]" />
                      </div>
                      <div>
                        <h3 className="font-semibold text-[#0f172a]">
                          Digital Concierge Gratuity
                        </h3>
                        <p className="text-sm text-slate-500">
                          Our team works hard 24/7
                        </p>
                      </div>
                    </div>

                    <p className="text-slate-600 mb-6">
                      Would you like to leave a gratuity for our digital concierge team?
                    </p>

                    <div className="space-y-4">
                      <div className="flex justify-between items-center">
                        <span className="text-sm text-slate-500">Tip Amount</span>
                        <span className="text-2xl font-bold text-[#0f172a]">
                          ${tipValue.toFixed(2)}
                        </span>
                      </div>
                      
                      <Slider
                        value={[tipValue]}
                        onValueChange={(value) => setTipValue(value[0])}
                        max={10}
                        step={0.5}
                        className="py-2"
                      />
                      
                      <div className="flex justify-between text-xs text-slate-400">
                        <span>$0.00</span>
                        <span>$10.00</span>
                      </div>

                      <Button
                        onClick={handleConfirmTip}
                        className="w-full bg-[#cca43b] hover:bg-[#b8942e] text-[#0f172a] font-semibold"
                      >
                        Confirm Amount
                      </Button>
                    </div>
                  </CardContent>
                </Card>
              )}

              {tipConfirmed && (
                <Card className="border-2 border-green-200 bg-green-50 animate-in fade-in duration-300">
                  <CardContent className="p-6 text-center">
                    <CheckCircle2 className="h-8 w-8 text-green-600 mx-auto mb-2" />
                    <p className="text-green-800 font-medium">
                      Thank you! Continuing to your stay...
                    </p>
                  </CardContent>
                </Card>
              )}
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}