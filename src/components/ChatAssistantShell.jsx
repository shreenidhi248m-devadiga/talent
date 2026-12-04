import React, { useState, useRef, useEffect } from 'react';
import { Sparkles, X, Send, MessageSquare, RotateCcw } from 'lucide-react';
import {
  parseAnswerPreference,
  isConversationalFiller,
} from '../utils/chatbotResponder';

export function ChatAssistantShell({
  title,
  subtitle,
  triggerLabel,
  ariaLabel,
  placeholder,
  welcomeMessage,
  quickQuestions,
  generateReply,
  resetKey = 'default',
}) {
  const [open, setOpen] = useState(false);
  const [input, setInput] = useState('');
  const [isTyping, setIsTyping] = useState(false);
  const [pendingQuestion, setPendingQuestion] = useState(null);
  const [messages, setMessages] = useState(() => [
    { id: `welcome-${resetKey}`, sender: 'ai', text: welcomeMessage },
  ]);

  const listRef = useRef(null);
  const timerRef = useRef(null);

  useEffect(() => {
    if (timerRef.current) {
      clearTimeout(timerRef.current);
      timerRef.current = null;
    }
    setIsTyping(false);
    setInput('');
    setPendingQuestion(null);
    setMessages([{ id: `welcome-${resetKey}`, sender: 'ai', text: welcomeMessage }]);
  }, [resetKey, welcomeMessage]);

  useEffect(() => {
    return () => {
      if (timerRef.current) clearTimeout(timerRef.current);
    };
  }, []);

  useEffect(() => {
    if (open && listRef.current) {
      listRef.current.scrollTop = listRef.current.scrollHeight;
    }
  }, [messages, isTyping, open]);

  const deliverReply = (
    question,
    detailLevel,
    choiceMessageId = null,
    addChoiceUserBubble = false,
    upgradeMessageId = null
  ) => {
    if (timerRef.current) {
      clearTimeout(timerRef.current);
    }

    setMessages((prev) => {
      const updated = prev.map((m) =>
        choiceMessageId && m.id === choiceMessageId ? { ...m, selected: detailLevel } : m
      );
      if (addChoiceUserBubble) {
        updated.push({
          id: `u-${Date.now()}-${Math.random().toString(36).slice(2, 6)}`,
          sender: 'user',
          text: detailLevel === 'detailed' ? 'Detailed Answer' : 'Simple Answer',
        });
      }
      return updated;
    });

    setPendingQuestion(null);
    setIsTyping(true);

    timerRef.current = setTimeout(() => {
      const replyText = generateReply(question, detailLevel);
      setMessages((prev) => {
        if (upgradeMessageId) {
          return prev.map((m) =>
            m.id === upgradeMessageId
              ? { ...m, text: replyText, detailLevel: 'detailed' }
              : m
          );
        }
        return [
          ...prev,
          {
            id: `a-${Date.now()}-${Math.random().toString(36).slice(2, 6)}`,
            sender: 'ai',
            text: replyText,
            question,
            detailLevel,
          },
        ];
      });
      setIsTyping(false);
      timerRef.current = null;
    }, 220);
  };

  const sendQuestion = (text) => {
    const trimmed = text.trim();
    if (!trimmed) return;

    // If a question is awaiting Simple vs. Detailed and the user typed their choice
    const typedPref = parseAnswerPreference(trimmed);
    if (pendingQuestion && typedPref) {
      setInput('');
      deliverReply(pendingQuestion.question, typedPref, pendingQuestion.choiceId, true);
      return;
    }

    if (timerRef.current) {
      clearTimeout(timerRef.current);
      timerRef.current = null;
    }

    const userMsg = {
      id: `u-${Date.now()}-${Math.random().toString(36).slice(2, 6)}`,
      sender: 'user',
      text: trimmed,
    };

    setInput('');

    // Conversational greetings/thanks don't need a Simple/Detailed prompt
    if (isConversationalFiller(trimmed)) {
      setMessages((prev) => [...prev, userMsg]);
      setIsTyping(true);
      timerRef.current = setTimeout(() => {
        const replyText = generateReply(trimmed, 'simple');
        setMessages((prev) => [
          ...prev,
          {
            id: `a-${Date.now()}-${Math.random().toString(36).slice(2, 6)}`,
            sender: 'ai',
            text: replyText,
          },
        ]);
        setIsTyping(false);
        timerRef.current = null;
      }, 200);
      return;
    }

    // Ask user whether they want a Simple Answer or a Detailed Answer first
    const choiceId = `choice-${Date.now()}-${Math.random().toString(36).slice(2, 6)}`;
    const choiceMsg = {
      id: choiceId,
      sender: 'ai',
      type: 'choice',
      question: trimmed,
      selected: null,
      text: 'Would you like a Simple Answer or a Detailed Answer?',
    };

    setMessages((prev) => [
      ...prev.map((m) =>
        m.type === 'choice' && !m.selected ? { ...m, selected: 'skipped' } : m
      ),
      userMsg,
      choiceMsg,
    ]);
    setPendingQuestion({ question: trimmed, choiceId });
  };

  const handleReset = () => {
    if (timerRef.current) clearTimeout(timerRef.current);
    setIsTyping(false);
    setPendingQuestion(null);
    setMessages([{ id: `welcome-${resetKey}`, sender: 'ai', text: welcomeMessage }]);
  };

  const handleSubmit = (e) => {
    e.preventDefault();
    sendQuestion(input);
  };

  return (
    <div className="fixed bottom-5 right-5 z-40">
      {open ? (
        <div
          className="w-[360px] sm:w-[400px] max-w-[calc(100vw-2rem)] rounded-2xl bg-white dark:bg-[#0B1528] border border-slate-200 dark:border-slate-700 shadow-[0_20px_50px_-12px_rgba(11,27,59,0.28)] dark:shadow-[0_20px_50px_-12px_rgba(0,0,0,0.75)] overflow-hidden animate-fade-up flex flex-col"
          role="dialog"
          aria-label={ariaLabel}
        >
          {/* Header */}
          <div className="px-4 py-3 bg-[#0B1B3B] dark:bg-[#081020] border-b border-slate-800 flex items-center justify-between gap-2">
            <div className="flex items-center gap-2.5 min-w-0">
              <div className="w-7 h-7 rounded-lg bg-[#0D9488]/25 border border-[#14B8A6]/40 flex items-center justify-center text-[#2DD4BF] shrink-0">
                <Sparkles className="w-3.5 h-3.5" />
              </div>
              <div className="min-w-0">
                <p className="text-xs font-semibold text-white truncate">{title}</p>
                <p className="text-[10px] text-slate-300 truncate">{subtitle}</p>
              </div>
            </div>
            <div className="flex items-center gap-1">
              {messages.length > 1 && (
                <button
                  type="button"
                  onClick={handleReset}
                  className="p-1.5 rounded-lg text-slate-300 hover:text-white hover:bg-white/10 transition-colors cursor-pointer"
                  aria-label="Reset conversation"
                  title="Reset chat"
                >
                  <RotateCcw className="w-3.5 h-3.5" />
                </button>
              )}
              <button
                type="button"
                onClick={() => setOpen(false)}
                className="p-1.5 rounded-lg text-slate-300 hover:text-white hover:bg-white/10 transition-colors cursor-pointer"
                aria-label="Close AI assistant"
              >
                <X className="w-4 h-4" />
              </button>
            </div>
          </div>

          {/* Messages */}
          <div
            ref={listRef}
            className="p-3.5 space-y-3 h-72 overflow-y-auto bg-[#F8FAFC]/70 dark:bg-[#070F1E]"
          >
            {messages.map((msg) => (
              <div
                key={msg.id}
                className={`flex ${msg.sender === 'user' ? 'justify-end' : 'justify-start'}`}
              >
                <div
                  className={`max-w-[88%] rounded-2xl px-3.5 py-2.5 text-xs leading-relaxed whitespace-pre-line ${
                    msg.sender === 'user'
                      ? 'bg-[#0B1B3B] dark:bg-[#0D9488] text-white rounded-br-sm'
                      : 'bg-white dark:bg-[#0D1A30] text-slate-700 dark:text-slate-200 border border-slate-200/80 dark:border-slate-700/80 rounded-bl-sm shadow-2xs'
                  }`}
                >
                  <p>{msg.text}</p>

                  {/* Simple vs Detailed Option Buttons */}
                  {msg.type === 'choice' && (
                    <div className="mt-2.5 flex flex-wrap gap-2">
                      {(['simple', 'detailed']).map((level) => {
                        const isSelected = msg.selected === level;
                        const isDisabled = Boolean(msg.selected);
                        return (
                          <button
                            key={level}
                            type="button"
                            disabled={isDisabled}
                            onClick={() =>
                              deliverReply(msg.question, level, msg.id, true)
                            }
                            className={`px-3 py-1.5 rounded-lg text-[11px] font-semibold border transition-colors ${
                              isSelected
                                ? 'bg-[#0B1B3B] dark:bg-[#0D9488] text-white border-[#0B1B3B] dark:border-[#0D9488]'
                                : isDisabled
                                ? 'bg-slate-100 dark:bg-slate-800 text-slate-400 border-slate-200 dark:border-slate-700 cursor-default'
                                : 'bg-[#F0FDFA] dark:bg-[#0D9488]/15 text-[#0F766E] dark:text-[#2DD4BF] border-[#99F6E4] dark:border-[#0D9488]/40 hover:bg-[#CCFBF1] dark:hover:bg-[#0D9488]/30 cursor-pointer'
                            }`}
                          >
                            {level === 'simple' ? 'Simple Answer' : 'Detailed Answer'}
                          </button>
                        );
                      })}
                    </div>
                  )}

                  {/* One-way option on Simple Answer to switch to Detailed Answer (never shows Simple again on Detailed) */}
                  {msg.sender === 'ai' && msg.question && msg.detailLevel === 'simple' && (
                    <button
                      type="button"
                      onClick={() =>
                        deliverReply(msg.question, 'detailed', null, false, msg.id)
                      }
                      className="mt-2 block text-[11px] font-semibold text-[#0D9488] dark:text-[#2DD4BF] hover:underline cursor-pointer"
                    >
                      Get Detailed Answer →
                    </button>
                  )}
                </div>
              </div>
            ))}

            {isTyping && (
              <div className="flex justify-start">
                <div className="rounded-2xl rounded-bl-sm px-3.5 py-2 text-xs bg-white dark:bg-[#0D1A30] border border-slate-200/80 dark:border-slate-700/80 text-slate-400">
                  Thinking...
                </div>
              </div>
            )}
          </div>

          {/* Quick Questions */}
          <div className="px-3.5 py-2.5 border-t border-slate-100 dark:border-slate-800 bg-white dark:bg-[#0B1528] flex flex-wrap gap-1.5">
            {quickQuestions.map((q) => (
              <button
                key={q}
                type="button"
                onClick={() => sendQuestion(q)}
                className="px-2.5 py-1 rounded-lg text-[11px] font-medium bg-[#F0FDFA] dark:bg-[#0D9488]/15 text-[#0F766E] dark:text-[#2DD4BF] border border-[#CCFBF1] dark:border-[#0D9488]/30 hover:bg-[#CCFBF1] dark:hover:bg-[#0D9488]/30 transition-colors cursor-pointer"
              >
                {q}
              </button>
            ))}
          </div>

          {/* Input */}
          <form
            onSubmit={handleSubmit}
            className="p-3 border-t border-slate-100 dark:border-slate-800 bg-white dark:bg-[#0B1528] flex items-center gap-2"
          >
            <input
              type="text"
              value={input}
              onChange={(e) => setInput(e.target.value)}
              placeholder={
                pendingQuestion
                  ? 'Type "simple" or "detailed", or ask another question...'
                  : placeholder
              }
              className="flex-1 px-3 py-2 text-xs bg-slate-50 dark:bg-[#081020] text-[#0F172A] dark:text-white placeholder:text-slate-400 border border-slate-200 dark:border-slate-700 rounded-xl focus:outline-none focus:ring-2 focus:ring-[#0D9488]/25 focus:border-[#0D9488]"
            />
            <button
              type="submit"
              disabled={!input.trim()}
              className="p-2 rounded-xl bg-[#0B1B3B] hover:bg-[#132852] dark:bg-[#0D9488] dark:hover:bg-[#0F766E] text-white disabled:opacity-40 transition-colors cursor-pointer"
              aria-label="Send question"
            >
              <Send className="w-3.5 h-3.5" />
            </button>
          </form>
        </div>
      ) : (
        <button
          type="button"
          onClick={() => setOpen(true)}
          className="inline-flex items-center gap-2 px-4 py-2.5 rounded-full bg-[#0B1B3B] hover:bg-[#132852] dark:bg-[#0D9488] dark:hover:bg-[#0F766E] text-white text-xs font-semibold shadow-lg border border-white/10 transition-all cursor-pointer group"
          aria-label={ariaLabel}
        >
          <MessageSquare className="w-4 h-4 text-[#2DD4BF] dark:text-white" />
          <span>{triggerLabel}</span>
        </button>
      )}
    </div>
  );
}
