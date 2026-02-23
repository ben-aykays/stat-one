import React, { useState, useEffect, useRef } from 'react';
import { motion, AnimatePresence } from 'motion/react';
import { 
  MessageSquare, 
  X, 
  Send, 
  Bot, 
  User, 
  AlertCircle, 
  CheckCircle2, 
  ShieldCheck, 
  Calendar,
  Loader2,
  ChevronRight,
  Stethoscope,
  Activity
} from 'lucide-react';

type Message = {
  id: string;
  type: 'bot' | 'user';
  text: string;
  options?: string[];
  action?: string;
};

type ChatState = 'initial' | 'triage' | 'insurance' | 'scheduling' | 'emergency' | 'complete';

export default function Chatbot() {
  const [isOpen, setIsOpen] = useState(false);
  const [messages, setMessages] = useState<Message[]>([]);
  const [chatState, setChatState] = useState<ChatState>('initial');
  const [inputValue, setInputValue] = useState('');
  const [isTyping, setIsTyping] = useState(false);
  const scrollRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    if (isOpen && messages.length === 0) {
      addBotMessage("Hello! I'm Stat-Bot, your clinical assistant. How can I help you today?", ["I need medical care", "Insurance question", "Check wait times"]);
    }
  }, [isOpen]);

  useEffect(() => {
    if (scrollRef.current) {
      scrollRef.current.scrollTop = scrollRef.current.scrollHeight;
    }
  }, [messages, isTyping]);

  const addBotMessage = (text: string, options?: string[], action?: string) => {
    setIsTyping(true);
    setTimeout(() => {
      const newMessage: Message = {
        id: Math.random().toString(36).substr(2, 9),
        type: 'bot',
        text,
        options,
        action
      };
      setMessages(prev => [...prev, newMessage]);
      setIsTyping(false);
    }, 1000);
  };

  const handleOptionClick = (option: string) => {
    const userMsg: Message = {
      id: Math.random().toString(36).substr(2, 9),
      type: 'user',
      text: option
    };
    setMessages(prev => [...prev, userMsg]);
    processLogic(option);
  };

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (!inputValue.trim()) return;
    
    const userMsg: Message = {
      id: Math.random().toString(36).substr(2, 9),
      type: 'user',
      text: inputValue
    };
    setMessages(prev => [...prev, userMsg]);
    processLogic(inputValue);
    setInputValue('');
  };

  const processLogic = (input: string) => {
    const lowerInput = input.toLowerCase();

    if (chatState === 'initial') {
      if (lowerInput.includes('medical') || lowerInput.includes('care')) {
        setChatState('triage');
        addBotMessage("I understand. To provide the best guidance, are you experiencing any life-threatening symptoms like chest pain, severe difficulty breathing, or major trauma?", ["Yes, it's an emergency", "No, it's non-urgent"]);
      } else if (lowerInput.includes('insurance')) {
        setChatState('insurance');
        addBotMessage("We accept most major insurance providers. Which provider do you have?", ["Blue Cross", "Aetna", "United", "Cigna", "Other/Self-Pay"]);
      } else {
        addBotMessage("I'm here to help with medical triage, insurance verification, or scheduling. What would you like to do?", ["I need medical care", "Insurance question"]);
      }
    } else if (chatState === 'triage') {
      if (lowerInput.includes('yes') || lowerInput.includes('emergency')) {
        setChatState('emergency');
        addBotMessage("CRITICAL: Please stop using this chat and dial 911 immediately or head to the nearest Emergency Room. Your symptoms require emergency intervention.", ["I understand"]);
      } else {
        setChatState('scheduling');
        addBotMessage("Thank you for clarifying. For non-life-threatening issues, Stat One is the perfect choice. Would you like to check in online now to save your spot?", ["Yes, schedule now", "Tell me more about services"]);
      }
    } else if (chatState === 'insurance') {
      addBotMessage(`Great news! We are in-network with ${input}. Your visit will likely be covered under your standard urgent care co-pay. Would you like to proceed with a check-in?`, ["Yes, schedule now", "Back to main menu"]);
      setChatState('initial');
    } else if (chatState === 'scheduling') {
      if (lowerInput.includes('schedule')) {
        addBotMessage("Excellent. I'm initiating the Auto-Schedule bridge. One moment...", undefined, "redirect_booking");
        setTimeout(() => {
          setIsOpen(false);
          window.location.href = '/appointment';
        }, 2000);
      } else {
        setChatState('initial');
        addBotMessage("How else can I assist you today?", ["I need medical care", "Insurance question"]);
      }
    } else if (chatState === 'emergency') {
      setIsOpen(false);
      setMessages([]);
      setChatState('initial');
    }
  };

  return (
    <>
      {/* Trigger Button */}
      <button 
        onClick={() => setIsOpen(true)}
        className="fixed bottom-8 right-8 w-16 h-16 bg-medical-blue text-white rounded-2xl shadow-2xl shadow-medical-blue/40 flex items-center justify-center hover:scale-110 active:scale-95 transition-all z-50 group"
      >
        <div className="absolute -top-1 -right-1 w-4 h-4 bg-red-500 rounded-full border-2 border-white animate-pulse" />
        <MessageSquare className="w-8 h-8 group-hover:rotate-12 transition-transform" />
      </button>

      {/* Chat Window */}
      <AnimatePresence>
        {isOpen && (
          <motion.div 
            initial={{ opacity: 0, y: 100, scale: 0.9 }}
            animate={{ opacity: 1, y: 0, scale: 1 }}
            exit={{ opacity: 0, y: 100, scale: 0.9 }}
            className="fixed bottom-28 right-8 w-[400px] h-[600px] glass-dark rounded-5xl shadow-2xl border border-white/10 flex flex-col z-50 overflow-hidden"
          >
            {/* Header */}
            <div className="p-6 border-b border-white/10 flex items-center justify-between bg-white/5">
              <div className="flex items-center space-x-4">
                <div className="relative">
                  <div className="w-12 h-12 bg-medical-blue rounded-2xl flex items-center justify-center shadow-lg shadow-medical-blue/20">
                    <Bot className="text-white w-6 h-6" />
                  </div>
                  <div className="absolute -bottom-1 -right-1 w-4 h-4 bg-green-500 rounded-full border-2 border-navy" />
                </div>
                <div>
                  <h3 className="text-white font-bold">Stat-Bot</h3>
                  <p className="text-white/40 text-xs font-bold uppercase tracking-widest">Neural Assistant</p>
                </div>
              </div>
              <button onClick={() => setIsOpen(false)} className="text-white/40 hover:text-white transition-colors">
                <X className="w-6 h-6" />
              </button>
            </div>

            {/* Messages Area */}
            <div 
              ref={scrollRef}
              className="flex-grow overflow-y-auto p-6 space-y-6 no-scrollbar"
            >
              {messages.map((msg) => (
                <div key={msg.id} className={`flex ${msg.type === 'user' ? 'justify-end' : 'justify-start'}`}>
                  <div className={`max-w-[85%] space-y-3 ${msg.type === 'user' ? 'items-end' : 'items-start'}`}>
                    <div className={`p-4 rounded-3xl text-sm font-medium leading-relaxed ${msg.type === 'user' ? 'bg-medical-blue text-white rounded-tr-none' : 'bg-white/10 text-white rounded-tl-none border border-white/5'}`}>
                      {msg.text}
                    </div>
                    {msg.options && (
                      <div className="flex flex-wrap gap-2">
                        {msg.options.map((opt, i) => (
                          <button 
                            key={i}
                            onClick={() => handleOptionClick(opt)}
                            className="px-4 py-2 rounded-xl bg-white/5 border border-white/10 text-white/80 text-xs font-bold hover:bg-medical-blue hover:text-white hover:border-medical-blue transition-all"
                          >
                            {opt}
                          </button>
                        ))}
                      </div>
                    )}
                  </div>
                </div>
              ))}
              {isTyping && (
                <div className="flex justify-start">
                  <div className="bg-white/10 p-4 rounded-3xl rounded-tl-none border border-white/5 flex space-x-1">
                    <div className="w-1.5 h-1.5 bg-white/40 rounded-full animate-bounce" />
                    <div className="w-1.5 h-1.5 bg-white/40 rounded-full animate-bounce [animation-delay:0.2s]" />
                    <div className="w-1.5 h-1.5 bg-white/40 rounded-full animate-bounce [animation-delay:0.4s]" />
                  </div>
                </div>
              )}
            </div>

            {/* Input Area */}
            <form onSubmit={handleSubmit} className="p-6 bg-white/5 border-t border-white/10">
              <div className="relative">
                <input 
                  type="text" 
                  value={inputValue}
                  onChange={(e) => setInputValue(e.target.value)}
                  placeholder="Type your message..."
                  className="w-full bg-white/5 border border-white/10 rounded-2xl px-6 py-4 text-white placeholder:text-white/20 focus:outline-none focus:ring-2 focus:ring-medical-blue/50 transition-all"
                />
                <button 
                  type="submit"
                  className="absolute right-2 top-1/2 -translate-y-1/2 w-10 h-10 bg-medical-blue text-white rounded-xl flex items-center justify-center hover:scale-105 active:scale-95 transition-all"
                >
                  <Send className="w-5 h-5" />
                </button>
              </div>
              <p className="text-[10px] text-white/20 text-center mt-4 font-bold uppercase tracking-widest">
                <ShieldCheck className="w-3 h-3 inline mr-1" />
                Secure HIPAA-Compliant Channel
              </p>
            </form>
          </motion.div>
        )}
      </AnimatePresence>
    </>
  );
}
