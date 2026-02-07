import { useState } from 'react';
import { useExperiment } from '@/context/ExperimentContext';
import { Button } from '@/components/ui/button';
import { ScenarioModal } from '@/components/ScenarioModal';
import { Sparkles, ChevronRight, Star, Shield, Clock, Info, ServerOff } from 'lucide-react';

export function LandingPage() {
  const { setStage } = useExperiment();
  // 新增：控制弹窗显示状态
  const [showIntro, setShowIntro] = useState(true);

  return (
    <div className="min-h-screen relative overflow-hidden">
      
      {/* --- 新增：项目介绍弹窗 --- */}
      <ScenarioModal
        isOpen={showIntro}
        onClose={() => setShowIntro(false)}
        title="Project Overview: Research Prototype"
        description="Welcome to the 'Aura' Hotel AI Experiment."
      >
        <div className="space-y-4 text-slate-700">
          {/* 学术背景提示 */}
          <div className="bg-blue-50 border border-blue-200 rounded-lg p-4 flex gap-3">
            <Info className="h-5 w-5 text-blue-600 shrink-0 mt-0.5" />
            <p className="text-sm text-blue-800">
              This application is a <strong>research instrument</strong> designed for a PhD project investigating Human-AI interaction in hospitality settings.
            </p>
          </div>

          {/* 无后端提示 */}
          <div className="space-y-3 text-sm">
            <h4 className="font-semibold text-[#0f172a]">Key Information for Testers:</h4>
            
            <div className="flex items-start gap-2">
              <ServerOff className="h-4 w-4 text-slate-500 mt-0.5 shrink-0" />
              <p>
                <strong>Frontend Simulation:</strong> This is a UI prototype. The "AI" (Aura) is <strong>not connected</strong> to a live LLM backend. All responses are simulated for demonstration purposes.
              </p>
            </div>
          </div>

        </div>
      </ScenarioModal>


      {/* --- 以下保持原有设计不变 --- */}
      {/* Background Image with Overlay */}
      <div 
        className="absolute inset-0 bg-cover bg-center bg-no-repeat"
        style={{
          backgroundImage: `url('https://images.unsplash.com/photo-1566073771259-6a8506099945?w=1920&q=80')`,
        }}
      >
        <div className="absolute inset-0 bg-gradient-to-b from-[#0f172a]/70 via-[#0f172a]/50 to-[#0f172a]/80" />
      </div>

      {/* Content */}
      <div className="relative z-10 min-h-screen flex flex-col">
        {/* Header */}
        <header className="w-full px-6 py-6 flex items-center justify-between">
          <div className="flex items-center gap-2">
            <div className="w-10 h-10 rounded-full bg-[#cca43b] flex items-center justify-center">
              <Sparkles className="h-5 w-5 text-[#0f172a]" />
            </div>
            <span className="text-white font-semibold text-lg tracking-wide">
              Grand Horizon
            </span>
          </div>
          <div className="flex items-center gap-4 text-white/80 text-sm">
            <div className="flex items-center gap-1">
              <Star className="h-4 w-4 text-[#cca43b] fill-[#cca43b]" />
              <span>5-Star Luxury</span>
            </div>
          </div>
        </header>

        {/* Main Content */}
        <main className="flex-1 flex items-center justify-center px-6 py-12">
          <div className="max-w-2xl text-center animate-in fade-in slide-in-from-bottom-8 duration-1000">
            {/* Frosted Glass Container */}
            <div className="bg-[#0f172a]/70 backdrop-blur-xl rounded-3xl px-8 py-12 border border-white/10 shadow-2xl">
              {/* Badge */}
              <div className="inline-flex items-center gap-2 px-4 py-2 rounded-full bg-white/10 backdrop-blur-sm border border-white/20 mb-8">
                <Sparkles className="h-4 w-4 text-[#cca43b]" />
                <span className="text-white/90 text-sm font-medium">
                  AI-Powered Concierge Experience
                </span>
              </div>

              {/* Title */}
              <h1 className="text-4xl md:text-5xl font-light text-white mb-6 tracking-tight">
                Welcome to{' '}
                <span className="font-semibold text-[#cca43b]">
                  Grand Horizon Hotel
                </span>
              </h1>

              {/* Description */}
              <p className="text-lg md:text-xl text-white/90 mb-4 leading-relaxed">
                Please imagine you are planning a holiday. You will use our AI assistant,{' '}
                <span className="text-[#cca43b] font-medium">Aura</span>, to manage your stay.
              </p>

              <p className="text-white/70 mb-10 max-w-lg mx-auto">
                This interactive demo will guide you through a complete hotel experience 
                — from booking to check-in to service requests.
              </p>

              {/* Features */}
              <div className="flex flex-wrap justify-center gap-6 mb-10">
                <div className="flex items-center gap-2 text-white/80">
                  <Shield className="h-5 w-5 text-[#cca43b]" />
                  <span className="text-sm">Secure Booking</span>
                </div>
                <div className="flex items-center gap-2 text-white/80">
                  <Clock className="h-5 w-5 text-[#cca43b]" />
                  <span className="text-sm">24/7 Concierge</span>
                </div>
                <div className="flex items-center gap-2 text-white/80">
                  <Star className="h-5 w-5 text-[#cca43b]" />
                  <span className="text-sm">Premium Service</span>
                </div>
              </div>

              {/* CTA Button */}
              <Button
                onClick={() => setStage('booking')}
                size="lg"
                className="bg-[#cca43b] hover:bg-[#b8942e] text-[#0f172a] font-semibold px-8 py-6 text-lg rounded-full transition-all duration-300 hover:scale-105 hover:shadow-lg hover:shadow-[#cca43b]/25"
              >
                Start Experience
                <ChevronRight className="h-5 w-5 ml-2" />
              </Button>
            </div>
          </div>
        </main>

        {/* Footer */}
        <footer className="w-full px-6 py-6 text-center">
          <p className="text-white/40 text-sm">
            Academic Experiment Demo • No data is stored
          </p>
        </footer>
      </div>
    </div>
  );
}