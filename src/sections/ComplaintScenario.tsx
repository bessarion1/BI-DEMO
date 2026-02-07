import { useState } from 'react';
import { useExperiment } from '@/context/ExperimentContext';
// 确保引用路径和你项目一致，如果是 ui 文件夹下请自行调整，这里按你提供的代码保持一致
import { ChatPanel } from '@/components/ChatPanel'; 
import { ScenarioModal } from '@/components/ScenarioModal';
import { Button } from '@/components/ui/button';
import { Card, CardContent } from '@/components/ui/card';

import { 
  Star, 
  Wrench, 
  CheckCircle2, 
  Clock, 
  Thermometer,
  Send,
  ArrowRight
} from 'lucide-react'; // 引入 ArrowRight
import type { ChatMessage } from '@/types';

const initialMessages: ChatMessage[] = [
  {
    id: '1',
    sender: 'aura',
    text: 'Good evening! I hope you\'re enjoying your stay. Is there anything I can assist you with?',
    timestamp: new Date(),
  },
];

export function ComplaintScenario() {
  const { setStage, setSatisfactionScore } = useExperiment();
  const [messages, setMessages] = useState<ChatMessage[]>(initialMessages);
  const [showModal, setShowModal] = useState(true);
  
  // 状态控制
  const [complaintSent, setComplaintSent] = useState(false);
  const [issueResolved, setIssueResolved] = useState(false);
  const [rating, setRating] = useState(0);
  const [hoverRating, setHoverRating] = useState(0);
  const [feedbackSubmitted, setFeedbackSubmitted] = useState(false);

  const handleSendMessage = (text: string) => {
    // 1. 先把用户的消息显示在界面上
    const newMessage: ChatMessage = {
      id: Date.now().toString(),
      sender: 'user',
      text,
      timestamp: new Date(),
    };
    setMessages((prev) => [...prev, newMessage]);

    // 2. 修改逻辑：只要还没触发过投诉，无论用户输入什么（哪怕是乱码），都强制触发流程。
    // 这样避免了用户输入随机内容后，系统没反应的问题。
    if (!complaintSent) {
      setComplaintSent(true);
      
      // 模拟维修响应 (缩短时间：1秒)
      setTimeout(() => {
        const responseMessage: ChatMessage = {
          id: Date.now().toString(),
          sender: 'aura',
          text: 'I apologize for the inconvenience. I\'ve immediately dispatched our maintenance team to Room 304 to address the AC issue. They should arrive within 10 minutes.',
          timestamp: new Date(),
        };
        setMessages((prev) => [...prev, responseMessage]);

        // 模拟维修完成 (缩短时间：再过2.5秒，原为4秒，加快演示节奏)
        setTimeout(() => {
          setIssueResolved(true);
          const resolutionMessage: ChatMessage = {
            id: Date.now().toString(),
            sender: 'aura',
            text: 'Great news! Our maintenance team has fixed the fan in your AC unit. The rattling noise should be gone now. Please let me know if you need anything else.',
            timestamp: new Date(),
          };
          setMessages((prev) => [...prev, resolutionMessage]);
        }, 2500);
      }, 1000);
    }
  };

  const handleSubmitFeedback = () => {
    setSatisfactionScore(rating);
    setFeedbackSubmitted(true);
    
    // 提交后跳转下一页
    setTimeout(() => {
      setStage('survey');
    }, 1500);
  };

  return (
    <div className="h-screen flex flex-col">
      {/* Scenario Modal */}
      <ScenarioModal
        isOpen={showModal}
        onClose={() => setShowModal(false)}
        title="Mission 3: Service Recovery"
        description="The AC in your room is making a loud rattling noise. Contact Aura to resolve this issue immediately."
      >
        <div className="flex items-center gap-2 text-sm text-[#0f172a] mb-4">
          <Thermometer className="h-4 w-4 text-[#cca43b]" />
          <span><strong>Issue:</strong> Loud rattling noise from AC unit</span>
        </div>
        
        {/* 新增显眼描述 */}
        <div className="p-3 bg-[#cca43b]/10 border border-[#cca43b]/20 rounded-md">
            <p className="font-semibold text-[#0f172a] text-sm flex gap-2">
                <ArrowRight className="h-5 w-5 text-[#cca43b] shrink-0" />
                Instruction: Send any message, then submit a satisfaction rating to proceed.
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
            placeholder="Describe your issue..."
            disabled={feedbackSubmitted}
            // 3. 关键修改：添加默认文字，用户只需按回车或点击发送
            defaultInput="The AC in my room is making a loud rattling noise."
          />
        </div>

        {/* Right Panel - Service Status (45%) */}
        <div className="hidden lg:flex lg:w-[45%] flex-col bg-white">
          {/* Header */}
          <div className="px-8 py-6 border-b border-slate-100">
            <h2 className="text-2xl font-semibold text-[#0f172a]">
              Service Request Status
            </h2>
            <p className="text-slate-500 mt-1">
              Track your maintenance request
            </p>
          </div>

          {/* Content */}
          <div className="flex-1 overflow-auto p-8">
            <div className="max-w-lg mx-auto space-y-6">
              {/* Status Timeline */}
              <Card className="border-2 border-slate-100">
                <CardContent className="p-6">
                  <h3 className="font-semibold text-[#0f172a] mb-4">Request Timeline</h3>
                  
                  <div className="space-y-4">
                    {/* Step 1: Requested */}
                    <div className="flex items-start gap-3">
                      <div className={`w-8 h-8 rounded-full flex items-center justify-center shrink-0 ${
                        complaintSent 
                          ? 'bg-green-100' 
                          : 'bg-[#cca43b]/10'
                      }`}>
                        {complaintSent ? (
                          <CheckCircle2 className="h-4 w-4 text-green-600" />
                        ) : (
                          <Clock className="h-4 w-4 text-[#cca43b]" />
                        )}
                      </div>
                      <div>
                        <p className="font-medium text-[#0f172a]">
                          Maintenance Requested
                        </p>
                        <p className="text-sm text-slate-500">
                          {complaintSent 
                            ? 'Issue reported to maintenance team' 
                            : 'Waiting for complaint...'}
                        </p>
                      </div>
                    </div>

                    {/* Connector */}
                    <div className="ml-4 w-0.5 h-6 bg-slate-200" />

                    {/* Step 2: In Progress */}
                    <div className="flex items-start gap-3">
                      <div className={`w-8 h-8 rounded-full flex items-center justify-center shrink-0 ${
                        issueResolved 
                          ? 'bg-green-100' 
                          : complaintSent 
                            ? 'bg-[#cca43b]/10'
                            : 'bg-slate-100'
                      }`}>
                        {issueResolved ? (
                          <CheckCircle2 className="h-4 w-4 text-green-600" />
                        ) : complaintSent ? (
                          <Wrench className="h-4 w-4 text-[#cca43b]" />
                        ) : (
                          <Wrench className="h-4 w-4 text-slate-400" />
                        )}
                      </div>
                      <div>
                        <p className={`font-medium ${
                          complaintSent ? 'text-[#0f172a]' : 'text-slate-400'
                        }`}>
                          In Progress
                        </p>
                        <p className="text-sm text-slate-500">
                          {issueResolved 
                            ? 'Maintenance completed' 
                            : complaintSent 
                              ? 'Team dispatched to Room 304'
                              : 'Pending request'}
                        </p>
                      </div>
                    </div>

                    {/* Connector */}
                    <div className="ml-4 w-0.5 h-6 bg-slate-200" />

                    {/* Step 3: Resolved */}
                    <div className="flex items-start gap-3">
                      <div className={`w-8 h-8 rounded-full flex items-center justify-center shrink-0 ${
                        issueResolved 
                          ? 'bg-green-100' 
                          : 'bg-slate-100'
                      }`}>
                        <CheckCircle2 className={`h-4 w-4 ${
                          issueResolved ? 'text-green-600' : 'text-slate-400'
                        }`} />
                      </div>
                      <div>
                        <p className={`font-medium ${
                          issueResolved ? 'text-[#0f172a]' : 'text-slate-400'
                        }`}>
                          Resolved
                        </p>
                        <p className="text-sm text-slate-500">
                          {issueResolved 
                            ? 'AC fan has been fixed'
                            : 'Waiting for resolution'}
                        </p>
                      </div>
                    </div>
                  </div>
                </CardContent>
              </Card>

              {/* Feedback Form */}
              {issueResolved && !feedbackSubmitted && (
                <Card className="border-2 border-[#cca43b]/30 animate-in fade-in slide-in-from-bottom-4 duration-500">
                  <CardContent className="p-6">
                    <div className="flex items-center gap-3 mb-4">
                      <div className="w-10 h-10 rounded-full bg-[#cca43b]/10 flex items-center justify-center">
                        <Star className="h-5 w-5 text-[#cca43b]" />
                      </div>
                      <div>
                        <h3 className="font-semibold text-[#0f172a]">
                          Service Feedback
                        </h3>
                        <p className="text-sm text-slate-500">
                          Help us improve our service
                        </p>
                      </div>
                    </div>

                    <p className="text-slate-600 mb-6">
                      How satisfied are you with the resolution of your issue?
                    </p>

                    <div className="flex justify-center gap-2 mb-6">
                      {[1, 2, 3, 4, 5].map((star) => (
                        <button
                          key={star}
                          onClick={() => setRating(star)}
                          onMouseEnter={() => setHoverRating(star)}
                          onMouseLeave={() => setHoverRating(0)}
                          className="p-2 transition-transform hover:scale-110"
                        >
                          <Star
                            className={`h-8 w-8 transition-colors ${
                              star <= (hoverRating || rating)
                                ? 'fill-[#cca43b] text-[#cca43b]'
                                : 'text-slate-300'
                            }`}
                          />
                        </button>
                      ))}
                    </div>

                    <div className="text-center mb-6">
                      <span className="text-sm text-slate-500">
                        {rating === 1 && 'Very Dissatisfied'}
                        {rating === 2 && 'Dissatisfied'}
                        {rating === 3 && 'Neutral'}
                        {rating === 4 && 'Satisfied'}
                        {rating === 5 && 'Very Satisfied'}
                        {rating === 0 && 'Select a rating'}
                      </span>
                    </div>

                    <Button
                      onClick={handleSubmitFeedback}
                      disabled={rating === 0}
                      className="w-full bg-[#cca43b] hover:bg-[#b8942e] text-[#0f172a] font-semibold disabled:opacity-50"
                    >
                      <Send className="h-4 w-4 mr-2" />
                      Submit Review
                    </Button>
                  </CardContent>
                </Card>
              )}

              {feedbackSubmitted && (
                <Card className="border-2 border-green-200 bg-green-50 animate-in fade-in duration-300">
                  <CardContent className="p-6 text-center">
                    <CheckCircle2 className="h-8 w-8 text-green-600 mx-auto mb-2" />
                    <p className="text-green-800 font-medium">
                      Thank you for your feedback!
                    </p>
                    <p className="text-green-600 text-sm mt-1">
                      Proceeding to final survey...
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