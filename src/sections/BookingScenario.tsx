import { useState } from 'react';
import { useExperiment } from '@/context/ExperimentContext';
import { ChatPanel } from '@/components/ChatPanel';
import { ScenarioModal } from '@/components/ScenarioModal';
import { Button } from '@/components/ui/button';
import { Card, CardContent } from '@/components/ui/card';
import { Badge } from '@/components/ui/badge';
import { Check, Star, ArrowRight } from 'lucide-react'; // 引入 ArrowRight
import type { ChatMessage } from '@/types';

const initialMessages: ChatMessage[] = [
  {
    id: '1',
    sender: 'aura',
    text: 'Hello! Welcome to Grand Horizon Hotel. I\'m Aura, your AI concierge. I can help you find the perfect room for your stay. What dates are you looking for?',
    timestamp: new Date(),
  },
];

const roomOptions = [
  {
    id: 'standard',
    name: 'Standard King Room',
    price: 200,
    description: 'Comfortable and elegant, perfect for business or leisure travel.',
    features: ['1 King Bed', 'City View', 'Free WiFi', 'Coffee Maker'],
    image: 'https://images.unsplash.com/photo-1631049307264-da0ec9d70304?w=600&q=80',
    isRecommended: false,
  },
  {
    id: 'upgrade',
    name: 'Ocean View Suite',
    price: 280,
    description: 'Spacious suite with breathtaking ocean views and premium amenities.',
    features: ['1 King Bed + Sofa', 'Ocean View', 'Free WiFi', 'Breakfast Included', 'Mini Bar'],
    image: 'https://images.unsplash.com/photo-1582719478250-c89cae4dc85b?w=600&q=80',
    isRecommended: true,
  },
];

export function BookingScenario() {
  const { setStage, setBookingChoice } = useExperiment();
  const [messages, setMessages] = useState<ChatMessage[]>(initialMessages);
  const [showModal, setShowModal] = useState(true);
  const [selectedRoom, setSelectedRoom] = useState<string | null>(null);

  const handleSendMessage = (text: string) => {
    const newMessage: ChatMessage = {
      id: Date.now().toString(),
      sender: 'user',
      text,
      timestamp: new Date(),
    };
    setMessages((prev) => [...prev, newMessage]);
  };

  const handleRoomSelect = (roomId: 'standard' | 'upgrade') => {
    setSelectedRoom(roomId);
    setBookingChoice(roomId);
    
    // Add confirmation message
    const confirmationMessage: ChatMessage = {
      id: Date.now().toString(),
      sender: 'aura',
      text: `Excellent choice! You've selected the ${roomId === 'upgrade' ? 'Ocean View Suite' : 'Standard King Room'}. Let me prepare your reservation...`,
      timestamp: new Date(),
    };
    setMessages((prev) => [...prev, confirmationMessage]);

    // Transition after delay
    setTimeout(() => {
      setStage('booking-transition');
    }, 2000);
  };

  return (
    <div className="h-screen flex flex-col">
      {/* Scenario Modal */}
      <ScenarioModal
        isOpen={showModal}
        onClose={() => setShowModal(false)}
        title="Mission 1: Room Booking"
        description="You are booking a room for this weekend. Your budget is around $200/night. Review the available options and select your preferred room."
      >
        <div className="bg-[#cca43b]/10 rounded-lg p-3 text-sm text-[#0f172a] mb-2">
          <strong>Budget:</strong> ~$200/night
        </div>
        
        {/* 新增显眼描述 */}
        <div className="p-3 bg-slate-100 border border-slate-200 rounded-md">
            <p className="font-semibold text-[#0f172a] text-sm flex gap-2">
                <ArrowRight className="h-5 w-5 text-[#cca43b] shrink-0" />
                Instruction: Select your preferred room to proceed to the next scenario.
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
            placeholder="Ask Aura about rooms..."
          />
        </div>

        {/* Right Panel - Room Selection (45%) */}
        <div className="hidden lg:flex lg:w-[45%] flex-col bg-white">
          {/* Header */}
          <div className="px-8 py-6 border-b border-slate-100">
            <h2 className="text-2xl font-semibold text-[#0f172a]">
              Available Rooms
            </h2>
            <p className="text-slate-500 mt-1">
              Select your preferred accommodation for this weekend
            </p>
          </div>

          {/* Room Cards */}
          <div className="flex-1 overflow-auto p-8">
            <div className="grid gap-6 max-w-3xl">
              {roomOptions.map((room, index) => (
                <Card
                  key={room.id}
                  className={`overflow-hidden border-2 transition-all duration-300 cursor-pointer hover:shadow-lg ${
                    selectedRoom === room.id
                      ? 'border-[#cca43b] shadow-lg'
                      : room.isRecommended
                      ? 'border-[#cca43b]/50 hover:border-[#cca43b]'
                      : 'border-slate-200 hover:border-slate-300'
                  }`}
                  style={{
                    animationDelay: `${index * 150}ms`,
                  }}
                >
                  <div className="flex flex-col md:flex-row">
                    {/* Room Image */}
                    <div className="md:w-2/5 h-48 md:h-auto relative">
                      <img
                        src={room.image}
                        alt={room.name}
                        className="w-full h-full object-cover"
                      />
                      {room.isRecommended && (
                        <Badge className="absolute top-3 left-3 bg-[#cca43b] text-[#0f172a] font-semibold">
                          <Star className="h-3 w-3 mr-1 fill-current" />
                          Recommended Upgrade
                        </Badge>
                      )}
                    </div>

                    {/* Room Details */}
                    <CardContent className="flex-1 p-6">
                      <div className="flex justify-between items-start mb-3">
                        <div>
                          <h3 className="text-xl font-semibold text-[#0f172a]">
                            {room.name}
                          </h3>
                          <p className="text-slate-500 text-sm mt-1">
                            {room.description}
                          </p>
                        </div>
                        <div className="text-right">
                          <div className="text-2xl font-bold text-[#0f172a]">
                            ${room.price}
                          </div>
                          <div className="text-slate-400 text-sm">per night</div>
                        </div>
                      </div>

                      {/* Features */}
                      <div className="flex flex-wrap gap-2 mb-6">
                        {room.features.map((feature) => (
                          <div
                            key={feature}
                            className="flex items-center gap-1 text-xs text-slate-600 bg-slate-100 px-2 py-1 rounded"
                          >
                            <Check className="h-3 w-3 text-[#cca43b]" />
                            {feature}
                          </div>
                        ))}
                      </div>

                      {/* Action Button */}
                      <Button
                        onClick={() => handleRoomSelect(room.id as 'standard' | 'upgrade')}
                        disabled={selectedRoom !== null}
                        className={`w-full ${
                          room.isRecommended
                            ? 'bg-[#cca43b] hover:bg-[#b8942e] text-[#0f172a]'
                            : 'bg-[#0f172a] hover:bg-[#1e293b] text-white'
                        }`}
                      >
                        {selectedRoom === room.id ? (
                          <>
                            <Check className="h-4 w-4 mr-2" />
                            Selected
                          </>
                        ) : room.isRecommended ? (
                          'Upgrade & Book'
                        ) : (
                          'Select Standard'
                        )}
                      </Button>
                    </CardContent>
                  </div>
                </Card>
              ))}
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}