import { useState, useRef, useEffect } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import {
  MessageCircleQuestion,
  X,
  Send,
  Sparkles,
  Loader2,
} from 'lucide-react';
import { askMarketingAssistant } from '../services/chatbotService';

const QUICK_PROMPTS = [
  'How should I split my monthly budget?',
  'Why are coupon redemptions dropping?',
  'Give me a better Instagram Reel hook',
  'Which promo code fits morning rush?',
];

export default function ChatbotWidget({
  isOpen,
  onToggle,
  activeProfile,
  marketingPlan,
  simulateDropoff,
  engineMode,
}) {
  const [messages, setMessages] = useState([
    {
      id: 'welcome',
      role: 'assistant',
      text: `Hi! I'm your MarketMate AI assistant. Ask me anything about ${
        activeProfile?.businessName || 'your business'
      }'s budget, promo codes, social copy, or analytics!`,
    },
  ]);
  const [input, setInput] = useState('');
  const [isSending, setIsSending] = useState(false);
  const messagesEndRef = useRef(null);

  useEffect(() => {
    if (isOpen) {
      messagesEndRef.current?.scrollIntoView({ behavior: 'smooth' });
    }
  }, [messages, isOpen]);

  const handleSend = async (customText) => {
    const query = (customText ?? input).trim();
    if (!query || isSending) return;

    const userMsg = {
      id: `user-${Date.now()}`,
      role: 'user',
      text: query,
    };

    setMessages((prev) => [...prev, userMsg]);
    if (!customText) setInput('');
    setIsSending(true);

    const { reply } = await askMarketingAssistant({
      question: query,
      activeProfile,
      marketingPlan,
      simulateDropoff,
      engineMode,
    });

    setMessages((prev) => [
      ...prev,
      {
        id: `bot-${Date.now()}`,
        role: 'assistant',
        text: reply,
      },
    ]);
    setIsSending(false);
  };

  const handleSubmit = (e) => {
    e.preventDefault();
    handleSend();
  };

  return (
    <div className="fixed bottom-5 right-5 z-50 flex flex-col items-end">
      <AnimatePresence>
        {isOpen && (
          <motion.section
            initial={{ opacity: 0, y: 18, scale: 0.96 }}
            animate={{ opacity: 1, y: 0, scale: 1 }}
            exit={{ opacity: 0, y: 14, scale: 0.96 }}
            transition={{ duration: 0.22, ease: [0.22, 1, 0.36, 1] }}
            aria-label="MarketMate AI Query Chatbot"
            className="mb-3 flex h-[470px] w-[360px] max-w-[calc(100vw-24px)] flex-col overflow-hidden rounded-3xl border border-[#E2E8F0] bg-[#FAF9F6]/95 shadow-2xl backdrop-blur-xl"
          >
            {/* Dark Obsidian Header */}
            <div className="flex items-center justify-between border-b border-white/10 bg-[#121316] px-4 py-3.5 text-white">
              <div className="flex items-center gap-2.5">
                <div className="flex h-8 w-8 items-center justify-center rounded-xl border border-[#BAE6FD]/60 bg-[#E0F2FE]/15 text-[#BAE6FD] shadow-[0_0_14px_rgba(125,211,252,0.55)]">
                  <MessageCircleQuestion className="h-4 w-4" />
                </div>
                <div>
                  <h3 className="text-sm font-bold leading-tight">
                    MarketMate AI Help
                  </h3>
                  <p className="text-[11px] text-slate-300">
                    Solve marketing, budget & copy queries
                  </p>
                </div>
              </div>
              <button
                type="button"
                onClick={onToggle}
                aria-label="Close AI Chatbot"
                className="rounded-lg p-1 text-slate-300 transition hover:bg-white/10 hover:text-white"
              >
                <X className="h-4 w-4" />
              </button>
            </div>

            {/* Quick Suggestion Chips */}
            <div className="flex gap-1.5 overflow-x-auto border-b border-[#E2E8F0] bg-[#F3E8FF]/55 px-3 py-2">
              {QUICK_PROMPTS.map((prompt) => (
                <button
                  key={prompt}
                  type="button"
                  onClick={() => handleSend(prompt)}
                  disabled={isSending}
                  className="shrink-0 rounded-full border border-[#E2E8F0] bg-white/90 px-2.5 py-1 text-[11px] font-semibold text-[#121316] transition hover:bg-[#121316] hover:text-white disabled:opacity-50"
                >
                  {prompt}
                </button>
              ))}
            </div>

            {/* Messages Feed */}
            <div className="flex-1 space-y-3 overflow-y-auto p-3.5">
              {messages.map((msg) => {
                const isUser = msg.role === 'user';
                return (
                  <div
                    key={msg.id}
                    className={`flex ${isUser ? 'justify-end' : 'justify-start'}`}
                  >
                    <div
                      className={`max-w-[85%] whitespace-pre-line rounded-2xl px-3.5 py-2.5 text-xs leading-relaxed shadow-sm ${
                        isUser
                          ? 'rounded-br-sm border border-[#E9D5FF]/50 bg-[#121316] text-white'
                          : 'rounded-bl-sm border border-[#E2E8F0] bg-[#ECFDF5]/85 text-[#121316]'
                      }`}
                    >
                      {msg.text}
                    </div>
                  </div>
                );
              })}

              {isSending && (
                <div className="flex justify-start">
                  <div className="inline-flex items-center gap-2 rounded-2xl rounded-bl-sm border border-[#E2E8F0] bg-[#F3E8FF]/85 px-3.5 py-2 text-xs font-semibold text-[#121316]">
                    <Loader2 className="h-3.5 w-3.5 animate-spin" />
                    <span>Thinking...</span>
                  </div>
                </div>
              )}

              <div ref={messagesEndRef} />
            </div>

            {/* Input Form */}
            <form
              onSubmit={handleSubmit}
              className="flex items-center gap-2 border-t border-[#E2E8F0] bg-white/85 p-3"
            >
              <input
                type="text"
                value={input}
                onChange={(e) => setInput(e.target.value)}
                placeholder="Ask about offers, ROI, Reels..."
                className="flex-1 rounded-xl border border-[#E2E8F0] bg-[#FAF9F6] px-3 py-2 text-xs text-[#121316] placeholder-slate-400 focus:border-[#121316] focus:bg-white focus:outline-none"
              />
              <motion.button
                type="submit"
                disabled={isSending || !input.trim()}
                whileTap={{ scale: 0.95 }}
                aria-label="Send message"
                className="flex h-9 w-9 shrink-0 items-center justify-center rounded-xl border border-[#E9D5FF]/60 bg-[#121316] text-white transition hover:bg-[#1e2026] disabled:cursor-not-allowed disabled:opacity-50"
              >
                <Send className="h-3.5 w-3.5 text-[#F3E8FF]" />
              </motion.button>
            </form>
          </motion.section>
        )}
      </AnimatePresence>

      {/* Floating Visually Glowing Help Launcher Button */}
      <div className="relative">
        <motion.span
          aria-hidden="true"
          animate={{ opacity: [0.55, 0.95, 0.55], scale: [0.98, 1.05, 0.98] }}
          transition={{ duration: 2.6, repeat: Infinity, ease: 'easeInOut' }}
          className="pointer-events-none absolute -inset-1.5 rounded-2xl bg-gradient-to-r from-[#BAE6FD] via-[#7DD3FC] to-[#E0F2FE] blur-md"
        />
        <motion.button
          id="help-launcher-btn"
          type="button"
          onClick={onToggle}
          whileHover={{ y: -3 }}
          whileTap={{ scale: 0.96 }}
          aria-label={isOpen ? 'Close AI Help' : 'Open AI Help'}
          className={`relative z-10 flex items-center gap-2 rounded-2xl border bg-[#121316] px-4 py-3 text-xs font-bold text-white transition ${
            isOpen
              ? 'border-[#BAE6FD] shadow-[0_0_28px_rgba(125,211,252,0.9)]'
              : 'border-[#BAE6FD]/85 shadow-[0_0_22px_rgba(125,211,252,0.7)] hover:border-[#BAE6FD]'
          }`}
        >
          <span className="flex h-5 w-5 items-center justify-center rounded-full bg-[#BAE6FD]/20 text-[#BAE6FD]">
            <MessageCircleQuestion className="h-3.5 w-3.5" />
          </span>
          <span>{isOpen ? 'Close Help' : 'AI Help'}</span>
          <Sparkles className="h-3.5 w-3.5 text-[#BAE6FD]" />
        </motion.button>
      </div>
    </div>
  );
}
