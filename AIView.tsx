import React, { useState } from 'react';
import { Bot, Send, User, Sparkles } from 'lucide-react';
import { GoogleGenAI } from '@google/genai';

// Initialize Gemini
// Note: In AI Studio, GEMINI_API_KEY is provided on process.env in the vite config
const apiKey = process.env.GEMINI_API_KEY;
let ai: GoogleGenAI | null = null;
if (apiKey) {
  ai = new GoogleGenAI({ apiKey });
}

interface Message {
  id: string;
  role: 'user' | 'model';
  content: string;
}

export default function AIView() {
  const [messages, setMessages] = useState<Message[]>([
    { id: '1', role: 'model', content: 'أهلاً بك أستاذي. أنا مساعدك القانوني الذكي. يمكنني مساعدتك في تحليل المستندات، التنبؤ بمسار القضايا، اقتراح الدفوع، أو البحث في القوانين والسوابق القضائية. كيف يمكنني خدمتك اليوم؟' }
  ]);
  const [input, setInput] = useState('');
  const [isLoading, setIsLoading] = useState(false);

  const handleSend = async () => {
    if (!input.trim() || !ai) return;

    const userMessage: Message = { id: Date.now().toString(), role: 'user', content: input };
    setMessages(prev => [...prev, userMessage]);
    setInput('');
    setIsLoading(true);

    try {
      // System instructions context for the AI
      const systemPrompt = `أنت مساعد قانوني ذكي متخصص في القانون اليمني والعربي. مهمتك مساعدة المحامي في تحليل القضايا، تقديم الدفوع، توقع الأحكام، والإجابة عن الاستفسارات القانونية بطريقة احترافية، دقيقة، وموجزة.`;
      
      const response = await ai.models.generateContent({
        model: 'gemini-2.5-flash',
        contents: `${systemPrompt}\n\nالسؤال/الطلب: ${userMessage.content}`,
      });

      if (response && response.text) {
        setMessages(prev => [...prev, { id: Date.now().toString(), role: 'model', content: response.text }]);
      }
    } catch (error) {
      console.error('Error with AI:', error);
      setMessages(prev => [...prev, { id: Date.now().toString(), role: 'model', content: 'عذراً، حدث خطأ أثناء الاتصال بالخادم. يرجى المحاولة مرة أخرى.' }]);
    } finally {
      setIsLoading(false);
    }
  };

  return (
    <div className="h-[calc(100vh-8rem)] flex flex-col bg-white rounded-xl border border-slate-200 shadow-sm overflow-hidden">
      <div className="p-4 border-b border-slate-200 bg-slate-50 flex flex-col sm:flex-row justify-between items-center">
        <div className="flex items-center gap-3">
          <div className="p-2 bg-accent-100 rounded-lg text-accent-700">
            <Sparkles className="w-6 h-6" />
          </div>
          <div>
            <h2 className="text-lg font-bold text-slate-800">المساعد القانوني الذكي</h2>
            <p className="text-xs text-slate-500">مدعوم بنماذج Gemini المتقدمة</p>
          </div>
        </div>
        <div className="mt-2 sm:mt-0 flex gap-2">
           <button className="text-xs px-3 py-1.5 bg-white border border-slate-200 rounded-md shadow-sm hover:bg-slate-50 font-medium">تحليل مستند</button>
           <button className="text-xs px-3 py-1.5 bg-white border border-slate-200 rounded-md shadow-sm hover:bg-slate-50 font-medium">توقع حكم</button>
        </div>
      </div>

      <div className="flex-1 overflow-y-auto p-4 space-y-6">
        {messages.map((msg) => (
          <div key={msg.id} className={`flex gap-4 max-w-3xl ${msg.role === 'user' ? 'mr-auto flex-row-reverse' : ''}`}>
            <div className={`w-10 h-10 rounded-full flex items-center justify-center shrink-0 ${msg.role === 'user' ? 'bg-primary-900 text-white' : 'bg-accent-100 text-accent-700'}`}>
              {msg.role === 'user' ? <User className="w-5 h-5" /> : <Bot className="w-6 h-6" />}
            </div>
            <div className={`p-4 rounded-2xl ${msg.role === 'user' ? 'bg-primary-900 text-white rounded-tl-sm' : 'bg-slate-100 text-slate-800 rounded-tr-sm'}`}>
              <div className="text-sm leading-relaxed whitespace-pre-wrap">{msg.content}</div>
            </div>
          </div>
        ))}
        {isLoading && (
          <div className="flex gap-4 max-w-3xl">
            <div className="w-10 h-10 rounded-full bg-accent-100 text-accent-700 flex items-center justify-center shrink-0">
               <Bot className="w-6 h-6 animate-pulse" />
            </div>
            <div className="p-4 rounded-2xl bg-slate-100 text-slate-800 rounded-tr-sm flex items-center gap-2">
              <div className="w-2 h-2 bg-slate-400 rounded-full animate-bounce"></div>
              <div className="w-2 h-2 bg-slate-400 rounded-full animate-bounce" style={{ animationDelay: '0.2s' }}></div>
              <div className="w-2 h-2 bg-slate-400 rounded-full animate-bounce" style={{ animationDelay: '0.4s' }}></div>
            </div>
          </div>
        )}
      </div>

      <div className="p-4 bg-white border-t border-slate-200">
        {!ai && (
          <div className="text-xs text-red-500 mb-2 font-medium">
            ملاحظة: تحتاج إلى مفتاح GEMINI_API_KEY للاستفادة من الذكاء الاصطناعي.
          </div>
        )}
        <div className="relative">
          <input
            type="text"
            className="w-full pl-12 pr-4 py-3 bg-slate-50 border border-slate-200 rounded-xl focus:ring-2 focus:ring-accent-500 focus:outline-none"
            placeholder="اكتب استشارتك القانونية، أو أرفق مستنداً للتحليل..."
            value={input}
            onChange={(e) => setInput(e.target.value)}
            onKeyDown={(e) => e.key === 'Enter' && handleSend()}
            disabled={!ai || isLoading}
          />
          <button 
            className="absolute left-2 top-2 p-2 bg-accent-600 text-white rounded-lg hover:bg-accent-700 transition disabled:opacity-50"
            onClick={handleSend}
            disabled={!ai || isLoading || !input.trim()}
          >
            <Send className="w-5 h-5 rtl:-scale-x-100" />
          </button>
        </div>
      </div>
    </div>
  );
}
