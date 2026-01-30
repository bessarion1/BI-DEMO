import { useState, useRef, useEffect } from 'react';
import { Send, User, Sparkles, Zap } from 'lucide-react';
import { Button } from '@/components/ui/button';
import { Input } from '@/components/ui/input';
import { ScrollArea } from '@/components/ui/scroll-area';
import { Avatar, AvatarFallback } from '@/components/ui/avatar';
// import { toast } from 'sonner'; // 注释掉，避免不需要的弹窗引用
import type { ChatMessage } from '@/types';

interface ChatPanelProps {
  messages: ChatMessage[];
  onSendMessage: (text: string) => void;
  showQuickFill?: boolean;
  onQuickFill?: () => void;
  quickFillLabel?: string;
  placeholder?: string;
  disabled?: boolean;
  // 新增：允许传入默认文字
  defaultInput?: string; 
}

export function ChatPanel({
  messages,
  onSendMessage,
  showQuickFill = false,
  onQuickFill,
  quickFillLabel = 'Quick Fill',
  placeholder = 'Type a message...',
  disabled = false,
  defaultInput = '', // 默认值为空
}: ChatPanelProps) {
  // 修改：使用传入的 defaultInput 作为初始值
  const [inputValue, setInputValue] = useState(defaultInput);
  const scrollRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    if (scrollRef.current) {
      scrollRef.current.scrollTop = scrollRef.current.scrollHeight;
    }
  }, [messages]);

  const handleSend = () => {
    if (!inputValue.trim() || disabled) return;
    
    // 修改：注释掉这个弹窗，避免干扰
    /* 
    toast.info('Demo Mode: AI response not connected', {
      duration: 2000,
      position: 'top-center',
    });
    */
    
    onSendMessage(inputValue.trim());
    setInputValue(''); // 发送后清空，或者你可以保留它
  };

  const handleKeyDown = (e: React.KeyboardEvent) => {
    if (e.key === 'Enter' && !e.shiftKey) {
      e.preventDefault();
      handleSend();
    }
  };

  return (
    <div className="flex flex-col h-full bg-slate-50 border-r border-slate-200">
      {/* Chat Header */}
      <div className="flex items-center gap-3 px-6 py-4 bg-[#0f172a] text-white">
        <div className="relative">
          <Avatar className="h-10 w-10 bg-[#cca43b]">
            <AvatarFallback className="bg-[#cca43b] text-[#0f172a] font-semibold">
              <Sparkles className="h-5 w-5" />
            </AvatarFallback>
          </Avatar>
          <div className="absolute -bottom-0.5 -right-0.5 w-3 h-3 bg-green-500 rounded-full border-2 border-[#0f172a]" />
        </div>
        <div>
          <h3 className="font-semibold text-white">Aura</h3>
          <p className="text-xs text-slate-300">AI Concierge</p>
        </div>
      </div>

      {/* Messages Area */}
      <ScrollArea className="flex-1 px-4 py-4" ref={scrollRef}>
        <div className="space-y-4">
          {messages.map((message) => (
            <div
              key={message.id}
              className={`flex gap-3 ${
                message.sender === 'user' ? 'flex-row-reverse' : ''
              }`}
            >
              <Avatar className={`h-8 w-8 shrink-0 ${
                message.sender === 'user' 
                  ? 'bg-[#cca43b]' 
                  : 'bg-[#0f172a]'
              }`}>
                <AvatarFallback className={
                  message.sender === 'user'
                    ? 'bg-[#cca43b] text-[#0f172a]'
                    : 'bg-[#0f172a] text-white'
                }>
                  {message.sender === 'user' ? (
                    <User className="h-4 w-4" />
                  ) : (
                    <Sparkles className="h-4 w-4" />
                  )}
                </AvatarFallback>
              </Avatar>
              <div
                className={`max-w-[75%] rounded-2xl px-4 py-3 text-sm ${
                  message.sender === 'user'
                    ? 'bg-[#cca43b] text-[#0f172a] rounded-br-md'
                    : 'bg-white border border-slate-200 text-slate-700 rounded-bl-md shadow-sm'
                }`}
              >
                {message.text}
              </div>
            </div>
          ))}
        </div>
      </ScrollArea>

      {/* Quick Fill Button */}
      {showQuickFill && onQuickFill && (
        <div className="px-4 py-2 border-t border-slate-200">
          <Button
            variant="outline"
            size="sm"
            onClick={onQuickFill}
            className="w-full gap-2 border-[#cca43b] text-[#cca43b] hover:bg-[#cca43b]/10"
            disabled={disabled}
          >
            <Zap className="h-4 w-4" />
            {quickFillLabel}
          </Button>
        </div>
      )}

      {/* Input Area */}
      <div className="p-4 border-t border-slate-200 bg-white">
        <div className="flex gap-2">
          <Input
            value={inputValue}
            onChange={(e) => setInputValue(e.target.value)}
            onKeyDown={handleKeyDown}
            placeholder={placeholder}
            disabled={disabled}
            className="flex-1 border-slate-300 focus-visible:ring-[#cca43b] focus-visible:border-[#cca43b]"
          />
          <Button
            onClick={handleSend}
            disabled={!inputValue.trim() || disabled}
            className="bg-[#0f172a] hover:bg-[#1e293b] text-white disabled:opacity-50"
          >
            <Send className="h-4 w-4" />
          </Button>
        </div>
      </div>
    </div>
  );
}