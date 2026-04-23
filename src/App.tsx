/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

import { useState, useRef, useEffect } from 'react';
import { GoogleGenAI } from "@google/genai";
import { 
  Send, 
  Bot, 
  User, 
  Sparkles, 
  Briefcase, 
  Cpu, 
  ChevronRight,
  MessageSquare
} from 'lucide-react';
import { motion, AnimatePresence } from 'motion/react';
import ReactMarkdown from 'react-markdown';
import remarkGfm from 'remark-gfm';

// Initialize Gemini AI
const ai = new GoogleGenAI({ 
  apiKey: process.env.GEMINI_API_KEY || '' 
});

interface Message {
  role: 'user' | 'model';
  content: string;
}

export default function App() {
  const [messages, setMessages] = useState<Message[]>([
    { 
      role: 'model', 
      content: 'Baga nagaan dhufte! Ani Amoo AI dha, gorsituu kee kan teeknooloojii fi daldalaa. Maal siin gargaaruu danda\'a?' 
    }
  ]);
  const [input, setInput] = useState('');
  const [isLoading, setIsLoading] = useState(false);
  const scrollRef = useRef<HTMLDivElement>(null);

  // Auto-scroll to bottom
  useEffect(() => {
    if (scrollRef.current) {
      scrollRef.current.scrollTop = scrollRef.current.scrollHeight;
    }
  }, [messages, isLoading]);

  const handleSend = async () => {
    if (!input.trim() || isLoading) return;

    const userMessage = input.trim();
    setInput('');
    setMessages(prev => [...prev, { role: 'user', content: userMessage }]);
    setIsLoading(true);

    try {
      const response = await ai.models.generateContent({
        model: "gemini-3-flash-preview",
        config: {
          systemInstruction: "You are Amoo AI, a professional Tech and Business consultant. You primarily communicate in Afaan Oromo, but can use English for technical terms when necessary. You are helpful, insightful, and encourage entrepreneurship in East Africa. Keep your responses structured and easy to read.",
        },
        contents: [
          ...messages.map(m => ({ role: m.role, parts: [{ text: m.content }] })),
          { role: 'user', parts: [{ text: userMessage }] }
        ]
      });

      const aiResponse = response.text || "Dhiifama, ammas yaali.";
      setMessages(prev => [...prev, { role: 'model', content: aiResponse }]);
    } catch (error) {
      console.error("Gemini Error:", error);
      setMessages(prev => [...prev, { 
        role: 'model', 
        content: "Rakkoon teeknikaa uumameera. Maaloo intarneetii kee mirkaneeffadhuu lammata yaali." 
      }]);
    } finally {
      setIsLoading(false);
    }
  };

  const clearChat = () => {
    setMessages([{ 
      role: 'model', 
      content: 'Baga nagaan dhufte! Ani Amoo AI dha, gorsituu kee kan teeknooloojii fi daldalaa. Maal siin gargaaruu danda\'a?' 
    }]);
  };

  return (
    <div className="flex h-screen bg-[#F8FAFC] text-slate-900 font-sans selection:bg-blue-100">
      {/* Sidebar - Desktop Only */}
      <aside className="hidden md:flex flex-col w-72 bg-white border-r border-slate-200">
        <div className="p-6 border-b border-slate-100">
          <div className="flex items-center gap-3">
            <div className="p-2 bg-blue-600 rounded-xl">
              <Cpu className="w-6 h-6 text-white" />
            </div>
            <h1 className="text-xl font-bold tracking-tight text-slate-800">Amoo AI</h1>
          </div>
          <p className="mt-2 text-xs font-medium uppercase tracking-widest text-slate-400">Tech & Business</p>
        </div>

        <div className="flex-1 p-4 flex flex-col gap-2 overflow-y-auto">
          <button 
            onClick={clearChat}
            className="flex items-center gap-2 w-full p-3 text-sm font-medium text-slate-600 hover:bg-slate-50 rounded-lg transition-colors border border-transparent hover:border-slate-200"
          >
            <Sparkles className="w-4 h-4 text-blue-500" />
            Haaraa Jalqabi
          </button>
          
          <div className="mt-6 px-2">
            <h2 className="text-[10px] font-bold uppercase tracking-widest text-slate-400 mb-3">Tajaajila</h2>
            <ul className="space-y-1">
              <li className="flex items-center gap-3 p-2 text-sm text-slate-600 hover:text-blue-600 cursor-pointer transition-colors group">
                <Briefcase className="w-4 h-4" />
                <span>Karoora Daldalaa</span>
                <ChevronRight className="w-3 h-3 ml-auto opacity-0 group-hover:opacity-100 transition-opacity" />
              </li>
              <li className="flex items-center gap-3 p-2 text-sm text-slate-600 hover:text-blue-600 cursor-pointer transition-colors group">
                <Cpu className="w-4 h-4" />
                <span>Gorsa Teeknooloojii</span>
                <ChevronRight className="w-3 h-3 ml-auto opacity-0 group-hover:opacity-100 transition-opacity" />
              </li>
              <li className="flex items-center gap-3 p-2 text-sm text-slate-600 hover:text-blue-600 cursor-pointer transition-colors group">
                <MessageSquare className="w-4 h-4" />
                <span>Qorannoo Gabaa</span>
                <ChevronRight className="w-3 h-3 ml-auto opacity-0 group-hover:opacity-100 transition-opacity" />
              </li>
            </ul>
          </div>
        </div>

        <div className="p-6 border-t border-slate-100">
          <div className="flex items-center gap-3">
            <div className="w-10 h-10 rounded-full bg-slate-100 flex items-center justify-center border border-slate-200">
              <User className="w-5 h-5 text-slate-600" />
            </div>
            <div className="flex-1 min-w-0">
              <p className="text-sm font-semibold truncate text-slate-800">Abba Daldalaa</p>
              <p className="text-xs text-slate-400 truncate">Itti fayyadamaa</p>
            </div>
          </div>
        </div>
      </aside>

      {/* Main Chat Area */}
      <main className="flex-1 flex flex-col h-full bg-white md:bg-transparent overflow-hidden relative">
        {/* Mobile Header */}
        <header className="md:hidden flex items-center justify-between p-4 bg-white border-b border-slate-200 sticky top-0 z-10">
          <div className="flex items-center gap-2">
            <div className="p-1.5 bg-blue-600 rounded-lg">
              <Cpu className="w-5 h-5 text-white" />
            </div>
            <span className="font-bold text-slate-800">Amoo AI</span>
          </div>
          <button 
            onClick={clearChat}
            className="p-2 text-slate-400 hover:text-slate-600"
          >
            <Sparkles className="w-5 h-5" />
          </button>
        </header>

        {/* Chat Content */}
        <div 
          ref={scrollRef}
          className="flex-1 overflow-y-auto px-4 py-8 md:px-12 lg:px-24 xl:px-48 space-y-8 scroll-smooth"
        >
          <AnimatePresence mode="popLayout">
            {messages.map((msg, idx) => (
              <motion.div
                key={idx}
                initial={{ opacity: 0, y: 10 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ duration: 0.3, ease: "easeOut" }}
                className={`flex gap-4 ${msg.role === 'user' ? 'flex-row-reverse' : ''}`}
              >
                <div className={`flex-shrink-0 w-8 h-8 rounded-lg flex items-center justify-center ${
                  msg.role === 'user' 
                    ? 'bg-slate-100 border border-slate-200' 
                    : 'bg-blue-600 text-white shadow-lg shadow-blue-200'
                }`}>
                  {msg.role === 'user' ? <User className="w-4 h-4" /> : <Bot className="w-4 h-4" />}
                </div>

                <div className={`max-w-[85%] flex flex-col gap-1 ${msg.role === 'user' ? 'items-end' : ''}`}>
                  <span className="text-[10px] font-bold uppercase tracking-wider text-slate-400 px-1">
                    {msg.role === 'user' ? 'Si' : 'Amoo AI'}
                  </span>
                  <div className={`rounded-2xl px-6 py-4 text-sm leading-relaxed shadow-sm ${
                    msg.role === 'user' 
                      ? 'bg-slate-800 text-slate-50 rounded-tr-none' 
                      : 'bg-white border border-slate-200 text-slate-800 rounded-tl-none'
                  }`}>
                    <div className="markdown-body prose prose-sm max-w-none">
                      <ReactMarkdown remarkPlugins={[remarkGfm]}>
                        {msg.content}
                      </ReactMarkdown>
                    </div>
                  </div>
                </div>
              </motion.div>
            ))}
          </AnimatePresence>

          {isLoading && (
            <motion.div 
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              className="flex gap-4"
            >
              <div className="flex-shrink-0 w-8 h-8 rounded-lg bg-blue-600 text-white flex items-center justify-center animate-pulse">
                <Bot className="w-4 h-4" />
              </div>
              <div className="flex items-center gap-1 h-8">
                <span className="w-1.5 h-1.5 bg-blue-300 rounded-full animate-bounce [animation-delay:-0.3s]"></span>
                <span className="w-1.5 h-1.5 bg-blue-400 rounded-full animate-bounce [animation-delay:-0.15s]"></span>
                <span className="w-1.5 h-1.5 bg-blue-600 rounded-full animate-bounce"></span>
              </div>
            </motion.div>
          )}
        </div>

        {/* Input Area */}
        <div className="p-4 md:p-8 md:px-12 lg:px-24 xl:px-48 bg-gradient-to-t from-white via-white to-transparent">
          <div className="max-w-4xl mx-auto relative group">
            <div className="absolute -inset-0.5 bg-gradient-to-r from-blue-500 to-indigo-500 rounded-2xl blur opacity-15 group-focus-within:opacity-30 transition duration-500"></div>
            <div className="relative flex items-center gap-2 p-2 bg-white border border-slate-200 rounded-2xl shadow-xl shadow-slate-100">
              <input 
                type="text" 
                value={input}
                onChange={(e) => setInput(e.target.value)}
                onKeyDown={(e) => e.key === 'Enter' && handleSend()}
                placeholder="Gaaffii kee asitti barreessi..."
                className="flex-1 bg-transparent px-4 py-3 text-sm focus:outline-none placeholder:text-slate-400"
              />
              <button 
                onClick={handleSend}
                disabled={!input.trim() || isLoading}
                className={`p-3 rounded-xl transition-all ${
                  input.trim() && !isLoading
                    ? 'bg-blue-600 text-white hover:bg-blue-700 active:scale-95 shadow-md shadow-blue-100'
                    : 'bg-slate-100 text-slate-300'
                }`}
              >
                <Send className="w-5 h-5" />
              </button>
            </div>
            <p className="mt-3 text-[10px] text-center text-slate-400 font-medium uppercase tracking-widest">
              Amoo AI: Powering Tech & Business with Intelligence
            </p>
          </div>
        </div>
      </main>
    </div>
  );
}
