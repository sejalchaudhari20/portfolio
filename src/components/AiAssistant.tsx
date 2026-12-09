/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

import { useState, useRef, useEffect } from 'react';
import { Send, MessageSquare, X, RefreshCw, Sparkles, Terminal } from 'lucide-react';
import { ChatMessage } from '../types';
import { motion, AnimatePresence } from 'motion/react';

export default function AiAssistant() {
  const [isOpen, setIsOpen] = useState(false);
  const [messages, setMessages] = useState<ChatMessage[]>([
    {
      id: 'init',
      role: 'model',
      text: "Hello! I'm Sejal's AI Career Assistant, powered by Gemini. You can ask me anything about her 7+ years of experience in Angular/TypeScript, custom component integrations (Kendo UI, PrimeNG), or her availability for contract positions. What can I help you find?",
      timestamp: new Date().toISOString()
    }
  ]);
  const [input, setInput] = useState('');
  const [loading, setLoading] = useState(false);
  const chatEndRef = useRef<HTMLDivElement>(null);

  // Auto-scroll to bottom
  useEffect(() => {
    if (isOpen) {
      chatEndRef.current?.scrollIntoView({ behavior: 'smooth' });
    }
  }, [messages, isOpen]);

  const handleSend = async (textToSend?: string) => {
    const query = textToSend || input.trim();
    if (!query) return;

    if (!textToSend) setInput('');

    const userMessage: ChatMessage = {
      id: `user-${Date.now()}`,
      role: 'user',
      text: query,
      timestamp: new Date().toISOString()
    };

    setMessages(prev => [...prev, userMessage]);
    setLoading(true);

    try {
      const requestPayload = {
        messages: [...messages, userMessage].map(m => ({
          role: m.role,
          text: m.text
        }))
      };

      const response = await fetch('/api/chat', {
        method: 'POST',
        headers: {
          'Content-Type': 'application/json'
        },
        body: JSON.stringify(requestPayload)
      });

      const result = await response.json();

      if (response.ok) {
        setMessages(prev => [
          ...prev,
          {
            id: `model-${Date.now()}`,
            role: 'model',
            text: result.reply,
            timestamp: new Date().toISOString()
          }
        ]);
      } else {
        setMessages(prev => [
          ...prev,
          {
            id: `err-${Date.now()}`,
            role: 'model',
            text: `[Error: ${result.error || 'The career network is temporarily unavailable.'}]`,
            timestamp: new Date().toISOString()
          }
        ]);
      }
    } catch (err) {
      setMessages(prev => [
        ...prev,
        {
          id: `err-net-${Date.now()}`,
          role: 'model',
          text: "[Network Error: Could not connect to the Express server API. Please ensure the dev server is active.]",
          timestamp: new Date().toISOString()
        }
      ]);
    } finally {
      setLoading(false);
    }
  };

  const sampleQueries = [
    "Tell me about her Angular expertise.",
    "Which component libraries does she use?",
    "Is she available for remote roles?",
    "Review her 7+ years of work history."
  ];

  const handleResetChat = () => {
    setMessages([
      {
        id: 'init',
        role: 'model',
        text: "Session refreshed! Ask me anything about Sejal's professional experience, custom CSS structures, or contract specifications.",
        timestamp: new Date().toISOString()
      }
    ]);
  };

  return (
    <div className="fixed bottom-6 right-6 z-50 font-sans">
      <AnimatePresence>
        
        {/* Floating Chat Bubble Button */}
        {!isOpen && (
          <motion.button
            key="chat-bubble"
            initial={{ scale: 0.8, opacity: 0 }}
            animate={{ scale: 1, opacity: 1 }}
            exit={{ scale: 0.8, opacity: 0 }}
            whileHover={{ scale: 1.08 }}
            whileTap={{ scale: 0.92 }}
            onClick={() => setIsOpen(true)}
            className="flex h-14 w-14 items-center justify-center rounded-full bg-gradient-to-tr from-primary to-purple-600 text-white   cursor-pointer relative group"
          >
            {/* Pulsing ring feedback */}
            <span className="absolute inset-0 rounded-full bg-primary/20 animate-ping" />
            <MessageSquare className="h-6 w-6 relative z-10" />
            
            {/* Floating popover tooltip */}
            <span className="absolute right-16 bg-surface-slate border border-border-chrome px-3.5 py-1.5 rounded-xl text-[10px] uppercase tracking-wider font-semibold text-text-platinum whitespace-nowrap opacity-0 group-hover:opacity-100 transition-opacity duration-300 pointer-events-none ">
              Talk to Sejal's AI
            </span>
          </motion.button>
        )}

        {/* Floating Chat Container Window */}
        {isOpen && (
          <motion.div
            key="chat-window"
            initial={{ opacity: 0, y: 50, scale: 0.95 }}
            animate={{ opacity: 1, y: 0, scale: 1 }}
            exit={{ opacity: 0, y: 50, scale: 0.95 }}
            transition={{ type: 'spring', stiffness: 260, damping: 25 }}
            className="w-[320px] sm:w-[380px] h-[520px] rounded-[24px] border border-border-chrome bg-surface-slate  flex flex-col overflow-hidden"
          >
            
            {/* Header section with diagnostics info */}
            <div className="bg-gradient-to-r from-primary/10 to-purple-500/10 px-5 py-4 border-b border-border-chrome flex items-center justify-between">
              <div className="flex items-center space-x-2.5">
                <div className="h-2 w-2 rounded-full bg-emerald-500 animate-pulse" />
                <div>
                  <h4 className="text-xs font-bold text-text-platinum tracking-wide">Sejal's AI Assistant</h4>
                  <p className="font-mono text-[8px] uppercase tracking-wider text-text-pewter/60 mt-0.5 flex items-center">
                    <Sparkles className="h-2.5 w-2.5 text-primary mr-1" /> gemini-2.5-flash_node
                  </p>
                </div>
              </div>

              {/* Header Controls */}
              <div className="flex items-center space-x-2">
                <button
                  onClick={handleResetChat}
                  title="Reset Session"
                  className="h-7 w-7 rounded-full bg-white/5 hover:bg-white/10 text-text-pewter hover:text-white flex items-center justify-center transition-colors cursor-pointer"
                >
                  <RefreshCw className="h-3.5 w-3.5" />
                </button>
                <button
                  onClick={() => setIsOpen(false)}
                  title="Close Window"
                  className="h-7 w-7 rounded-full bg-white/5 hover:bg-white/10 text-text-pewter hover:text-white flex items-center justify-center transition-colors cursor-pointer"
                >
                  <X className="h-3.5 w-3.5" />
                </button>
              </div>
            </div>

            {/* Conversation Messages Viewport */}
            <div className="flex-1 overflow-y-auto p-4 space-y-4 bg-bg-obsidian/30 scroll-smooth">
              {messages.map((msg) => {
                const isModel = msg.role === 'model';
                return (
                  <div
                    key={msg.id}
                    className={`flex ${isModel ? 'justify-start' : 'justify-end'} animate-fadeIn`}
                  >
                    <div
                      className={`max-w-[85%] rounded-[18px] px-3.5 py-3 text-xs leading-relaxed ${
                        isModel
                          ? 'bg-surface-slate border border-border-chrome text-text-platinum/90'
                          : 'bg-primary text-white  font-semibold'
                      }`}
                    >
                      <p className="whitespace-pre-line font-sans">{msg.text}</p>
                      
                      {/* Meta date */}
                      <span className={`text-[8px] font-mono block text-right mt-1.5 ${
                        isModel ? 'text-text-pewter/45' : 'text-white/70'
                      }`}>
                        {new Date(msg.timestamp).toLocaleTimeString([], { hour: '2-digit', minute: '2-digit' })}
                      </span>
                    </div>
                  </div>
                );
              })}

              {/* Typing state */}
              {loading && (
                <div className="flex justify-start">
                  <div className="rounded-[18px] bg-surface-slate border border-border-chrome px-4 py-3 flex items-center space-x-2.5">
                    <span className="font-mono text-[8px] text-primary uppercase tracking-widest font-semibold">Processing Query</span>
                    <span className="flex space-x-1">
                      <span className="h-1 w-1 bg-primary rounded-full animate-bounce [animation-delay:-0.3s]" />
                      <span className="h-1 w-1 bg-primary rounded-full animate-bounce [animation-delay:-0.15s]" />
                      <span className="h-1 w-1 bg-primary rounded-full animate-bounce" />
                    </span>
                  </div>
                </div>
              )}
              <div ref={chatEndRef} />
            </div>

            {/* Quick Suggestion chips */}
            <div className="px-4 py-2 bg-bg-obsidian/50 border-t border-border-chrome flex gap-1.5 overflow-x-auto scrollbar-none py-2 shrink-0">
              {sampleQueries.map((query) => (
                <button
                  key={query}
                  onClick={() => handleSend(query)}
                  disabled={loading}
                  className="rounded-full border border-border-chrome/80 bg-surface-slate px-3.5 py-1.5 text-[9px] font-semibold text-text-pewter hover:border-primary/50 hover:text-primary whitespace-nowrap transition-colors duration-200 cursor-pointer disabled:opacity-40 font-mono"
                >
                  {query.split(' ').slice(0, 3).join(' ')}...
                </button>
              ))}
            </div>

            {/* Input send controllers */}
            <form
              onSubmit={(e) => { e.preventDefault(); handleSend(); }}
              className="border-t border-border-chrome px-4 py-3.5 bg-surface-slate flex items-center space-x-2 shrink-0"
            >
              <input
                type="text"
                value={input}
                onChange={(e) => setInput(e.target.value)}
                disabled={loading}
                placeholder="Ask e.g. 'What is her experience?'"
                className="flex-1 bg-bg-obsidian border border-border-chrome rounded-xl px-4 py-2.5 text-xs text-white placeholder-text-pewter/30 focus:border-primary focus:outline-none transition-colors"
              />
              <button
                type="submit"
                disabled={loading || !input.trim()}
                className="rounded-xl bg-primary hover:bg-hover-gold text-white p-2.5 disabled:opacity-40 transition-colors cursor-pointer shrink-0"
              >
                <Send className="h-4.5 w-4.5" />
              </button>
            </form>

          </motion.div>
        )}

      </AnimatePresence>
    </div>
  );
}
