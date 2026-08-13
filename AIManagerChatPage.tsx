import React, { useState, useRef, useEffect } from 'react';
import { 
  Bot, Send, Sparkles, User, Check, ArrowRight, CornerDownLeft, 
  HelpCircle, Zap, ShieldCheck, ShoppingBag, AlertTriangle 
} from 'lucide-react';
import { ChatMessage, Product } from '../types';
import { api } from '../services/api';

interface AIManagerChatPageProps {
  onExecuteAction: (actionType: string, productId: string, payload: any) => void;
  onSelectProduct?: (productId: string) => void;
  onNavigateTab?: (tab: string) => void;
}

export const AIManagerChatPage: React.FC<AIManagerChatPageProps> = ({
  onExecuteAction,
  onSelectProduct,
  onNavigateTab,
}) => {
  const [messages, setMessages] = useState<ChatMessage[]>([
    {
      id: 'msg_welcome',
      role: 'assistant',
      content: "Hello Rahul! I'm your **AI Store Manager**. I've analyzed your 28 catalog SKUs, customer reviews, inventory runout forecasts, and competitor pricing benchmark data.\n\nHow can I help you optimize your store today?",
      timestamp: 'Just now',
      suggested_actions: [
        { label: "Give me today's priorities", action_type: "CHAT_PROMPT", prompt: "Give me today's priorities." },
        { label: "Why did my sales drop?", action_type: "CHAT_PROMPT", prompt: "Why did my sales drop this week?" },
        { label: "Which products should I promote?", action_type: "CHAT_PROMPT", prompt: "Which products should I promote?" }
      ]
    }
  ]);
  const [inputMessage, setInputMessage] = useState('');
  const [loading, setLoading] = useState(false);
  const messagesEndRef = useRef<HTMLDivElement>(null);

  const presetQueries = [
    "Why did my sales drop this week?",
    "Which products should I promote?",
    "Which products are at risk of running out?",
    "What are customers complaining about?",
    "Should I reduce the price of my running shoes?",
    "Give me today's priorities."
  ];

  const scrollToBottom = () => {
    messagesEndRef.current?.scrollIntoView({ behavior: 'smooth' });
  };

  useEffect(() => {
    scrollToBottom();
  }, [messages, loading]);

  const handleSendMessage = async (textToSend?: string) => {
    const query = textToSend || inputMessage;
    if (!query.trim() || loading) return;

    const userMsg: ChatMessage = {
      id: `user_${Date.now()}`,
      role: 'user',
      content: query,
      timestamp: new Date().toLocaleTimeString([], { hour: '2-digit', minute: '2-digit' })
    };

    setMessages((prev) => [...prev, userMsg]);
    setInputMessage('');
    setLoading(true);

    try {
      const res = await api.sendChatMessage(query, messages);
      const assistantMsg: ChatMessage = {
        id: `ai_${Date.now()}`,
        role: 'assistant',
        content: res.reply,
        timestamp: new Date().toLocaleTimeString([], { hour: '2-digit', minute: '2-digit' }),
        suggested_actions: res.suggested_actions,
        referenced_products: res.referenced_products
      };
      setMessages((prev) => [...prev, assistantMsg]);
    } catch (err) {
      console.error(err);
      const errorMsg: ChatMessage = {
        id: `err_${Date.now()}`,
        role: 'assistant',
        content: "I'm having trouble connecting to the live analysis engine. Please try asking again in a moment.",
        timestamp: 'Just now'
      };
      setMessages((prev) => [...prev, errorMsg]);
    } finally {
      setLoading(false);
    }
  };

  const handleActionClick = (action: any) => {
    if (action.action_type === 'CHAT_PROMPT') {
      handleSendMessage(action.prompt);
    } else if (action.action_type === 'NAVIGATE' && onNavigateTab && action.path) {
      const tab = action.path.replace('/', '');
      onNavigateTab(tab);
    } else if (action.action_type === 'UPDATE_PRICE') {
      onExecuteAction('UPDATE_PRICE', action.product_id || 'prod_run_01', action.payload || { price: 2199.0 });
    } else if (action.action_type === 'RESTOCK_ORDER') {
      onExecuteAction('RESTOCK_ORDER', action.product_id || 'prod_buds_03', action.payload || { units: 100 });
    } else if (action.action_type === 'ADD_SIZE_GUIDE') {
      onExecuteAction('ADD_SIZE_GUIDE', action.product_id || 'prod_run_01', { note: 'Size guide added' });
    } else if (action.action_type === 'GENERATE_CAMPAIGN') {
      onExecuteAction('PROMOTE_PRODUCT', action.product_id || 'prod_watch_02', {});
    } else if (action.action_type === 'PROMOTE_PRODUCT') {
      onExecuteAction('PROMOTE_PRODUCT', action.product_id || 'prod_watch_02', {});
    }
  };

  return (
    <div className="flex h-[calc(100vh-6.5rem)] flex-col rounded-3xl border border-slate-200/80 bg-white shadow-card overflow-hidden animate-fade-in">
      {/* Chat Header */}
      <div className="flex items-center justify-between border-b border-slate-100 bg-slate-50/70 px-6 py-3.5 backdrop-blur-sm">
        <div className="flex items-center gap-3">
          <div className="flex h-9 w-9 items-center justify-center rounded-xl bg-gradient-to-tr from-brand-600 to-indigo-600 text-white shadow-sm">
            <Bot className="h-5 w-5" />
          </div>
          <div>
            <div className="flex items-center gap-2">
              <h1 className="text-sm font-bold text-slate-900">Ask Your AI Store Manager</h1>
              <span className="flex items-center gap-1 rounded-full bg-emerald-50 px-2 py-0.5 text-[10px] font-bold text-emerald-700 border border-emerald-200">
                <span className="h-1.5 w-1.5 rounded-full bg-emerald-500 animate-pulse" />
                Live Context Ready
              </span>
            </div>
            <p className="text-[11px] text-slate-500">
              Direct access to multi-agent store reasoning (Pricing, Inventory, Sentiment, Marketing)
            </p>
          </div>
        </div>
      </div>

      {/* Messages Scroll Area */}
      <div className="flex-1 overflow-y-auto p-6 space-y-5">
        {messages.map((msg) => (
          <div
            key={msg.id}
            className={`flex items-start gap-3 ${
              msg.role === 'user' ? 'flex-row-reverse' : 'flex-row'
            }`}
          >
            {/* Avatar */}
            <div
              className={`flex h-8 w-8 shrink-0 items-center justify-center rounded-xl text-xs font-bold ${
                msg.role === 'user'
                  ? 'bg-slate-900 text-white shadow-sm'
                  : 'bg-gradient-to-tr from-brand-600 to-indigo-600 text-white shadow-sm'
              }`}
            >
              {msg.role === 'user' ? <User className="h-4 w-4" /> : <Bot className="h-4 w-4" />}
            </div>

            {/* Bubble */}
            <div
              className={`max-w-2xl rounded-2xl p-4 text-xs leading-relaxed ${
                msg.role === 'user'
                  ? 'bg-slate-900 text-white shadow-sm rounded-tr-none'
                  : 'border border-slate-200/90 bg-slate-50/70 text-slate-800 shadow-subtle rounded-tl-none'
              }`}
            >
              {/* Content text (supports simple markdown bold/bullets) */}
              <div className="space-y-2 whitespace-pre-wrap">
                {msg.content.split('\n\n').map((paragraph, i) => (
                  <p key={i}>
                    {paragraph.split('**').map((chunk, j) =>
                      j % 2 === 1 ? <strong key={j} className="font-bold">{chunk}</strong> : chunk
                    )}
                  </p>
                ))}
              </div>

              {/* Referenced Products Chips */}
              {msg.referenced_products && msg.referenced_products.length > 0 && (
                <div className="mt-3 pt-3 border-t border-slate-200/60 flex flex-wrap items-center gap-2">
                  <span className="text-[10px] font-bold uppercase tracking-wider text-slate-400">
                    Referenced Item:
                  </span>
                  {msg.referenced_products.map((p, idx) => (
                    <button
                      key={idx}
                      onClick={() => onSelectProduct && onSelectProduct(p.id)}
                      className="inline-flex items-center gap-1.5 rounded-lg border border-slate-200 bg-white px-2.5 py-1 text-[11px] font-bold text-brand-700 shadow-subtle hover:bg-brand-50"
                    >
                      <ShoppingBag className="h-3 w-3" />
                      <span>{p.title}</span>
                    </button>
                  ))}
                </div>
              )}

              {/* Suggested Action Buttons */}
              {msg.suggested_actions && msg.suggested_actions.length > 0 && (
                <div className="mt-3 pt-3 border-t border-slate-200/60 flex flex-wrap items-center gap-2">
                  {msg.suggested_actions.map((act, idx) => (
                    <button
                      key={idx}
                      onClick={() => handleActionClick(act)}
                      className="inline-flex items-center gap-1.5 rounded-xl bg-brand-600 px-3 py-1.5 text-[11px] font-bold text-white shadow-sm hover:bg-brand-700 transition-colors"
                    >
                      <Zap className="h-3 w-3" />
                      <span>{act.label}</span>
                    </button>
                  ))}
                </div>
              )}

              <div className="mt-1 text-right text-[9px] opacity-60">
                {msg.timestamp}
              </div>
            </div>
          </div>
        ))}

        {loading && (
          <div className="flex items-start gap-3">
            <div className="flex h-8 w-8 shrink-0 items-center justify-center rounded-xl bg-brand-600 text-white shadow-sm">
              <Bot className="h-4 w-4" />
            </div>
            <div className="rounded-2xl rounded-tl-none border border-slate-200 bg-slate-50 p-4 text-xs shadow-subtle">
              <div className="flex items-center gap-2 text-slate-500">
                <span className="h-2 w-2 rounded-full bg-brand-600 animate-ping" />
                <span className="font-semibold">AI Manager synthesizing store metrics & root causes...</span>
              </div>
            </div>
          </div>
        )}

        <div ref={messagesEndRef} />
      </div>

      {/* Preset Suggestions & Input Bar */}
      <div className="border-t border-slate-100 bg-white p-4 space-y-3">
        {/* Preset Query Chips */}
        <div className="flex items-center gap-1.5 overflow-x-auto pb-1 no-scrollbar">
          <span className="text-[10px] font-bold uppercase tracking-wider text-slate-400 shrink-0">
            Suggested:
          </span>
          {presetQueries.map((q, idx) => (
            <button
              key={idx}
              onClick={() => handleSendMessage(q)}
              className="shrink-0 rounded-full border border-slate-200 bg-slate-50 px-3 py-1 text-[11px] font-medium text-slate-700 hover:bg-brand-50 hover:border-brand-300 hover:text-brand-700 transition-colors"
            >
              {q}
            </button>
          ))}
        </div>

        {/* Input Box */}
        <form
          onSubmit={(e) => {
            e.preventDefault();
            handleSendMessage();
          }}
          className="flex items-center gap-2"
        >
          <input
            type="text"
            placeholder="Ask your AI Manager anything (e.g. 'Why did sales drop?', 'What should I restock?')..."
            value={inputMessage}
            onChange={(e) => setInputMessage(e.target.value)}
            className="flex-1 rounded-2xl border border-slate-200 bg-slate-50/70 px-4 py-2.5 text-xs text-slate-800 placeholder-slate-400 focus:border-brand-500 focus:bg-white focus:outline-none transition-all shadow-subtle"
          />
          <button
            type="submit"
            disabled={!inputMessage.trim() || loading}
            className="flex h-10 w-10 items-center justify-center rounded-2xl bg-brand-600 text-white shadow-sm hover:bg-brand-700 disabled:opacity-50 transition-colors"
          >
            <Send className="h-4 w-4" />
          </button>
        </form>
      </div>
    </div>
  );
};
