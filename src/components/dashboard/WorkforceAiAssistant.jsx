import React, { useState, useRef, useEffect } from 'react';
import { Sparkles, X, Send, MessageSquare, RotateCcw } from 'lucide-react';
import {
  EMPLOYEE_PORTAL_DATA,
  DEPARTMENT_PERFORMANCE,
  TRAINING_RECOMMENDATIONS,
  EMPLOYEES_DIRECTORY,
} from '../../data/dashboardData';

const QUICK_QUESTIONS_BY_ROLE = {
  employee: [
    'Why is Security a gap?',
    'Explain my 88.2% score',
    'Which training comes first?',
    'Next level readiness?',
  ],
  admin: [
    'Which unit needs training?',
    'Top org skill gaps?',
    'Summarize Q4 performance',
    'High-risk employees?',
  ],
};

function generateRoleReply(query, user) {
  const q = query.toLowerCase();
  const isEmployee = user?.role === 'employee';
  const firstName = (user?.fullName || (isEmployee ? 'Rohan' : 'Priya')).split(' ')[0];

  if (!isEmployee) {
    // HR Admin Context-Aware Responses
    if (q.includes('unit') || q.includes('department') || q.includes('need') || q.includes('training')) {
      const sales = DEPARTMENT_PERFORMANCE.find((d) => d.name === 'Sales');
      const mkt = DEPARTMENT_PERFORMANCE.find((d) => d.name === 'Marketing');
      return `${sales.name} (${sales.avgPerformance}% score, ${sales.trainingCompletion}% training completion — Action Needed) and ${mkt.name} (${mkt.avgPerformance}% score, ${mkt.trainingCompletion}% completion — Moderate Gap) need priority L&D cohorts. Recommended tracks: "${TRAINING_RECOMMENDATIONS[0].topic}" and "${TRAINING_RECOMMENDATIONS[1].topic}".`;
    }

    if (q.includes('gap') || q.includes('skill') || q.includes('common')) {
      return `Across 1,248 employees, 184 (14.7%) have skill gaps (132 moderate, 52 critical). The most common gap is Applied AI & Data Workflow Fluency across Marketing (41%) and Sales (34%), impacting 112 employees.`;
    }

    if (q.includes('q4') || q.includes('trend') || q.includes('performance') || q.includes('score') || q.includes('summar')) {
      return `Organization average performance is 86.4% (+3.2% vs. last quarter), rising +6.0% since March (80.4% → 86.4%). IT leads at 89.4% (Low Risk), followed by Finance (88.1%) and HR (87.2%).`;
    }

    if (q.includes('employee') || q.includes('risk') || q.includes('who') || q.includes('critical')) {
      const priorityPeople = EMPLOYEES_DIRECTORY.filter(
        (e) => e.status === 'Action Needed' || e.status === 'Moderate Gap'
      )
        .slice(0, 3)
        .map((e) => `${e.name} (${e.department}: ${e.skillGap})`)
        .join('; ');
      return `Priority individual skill gaps flagged: ${priorityPeople}. Assigning their matched AI training tracks is projected to improve role alignment above 90%.`;
    }

    if (q.includes('hello') || q.includes('hi') || q.includes('hey')) {
      return `Hello ${firstName}! Ask me about department performance, organization-wide skill gaps, training ROI, or employees needing upskilling.`;
    }

    return `Org Overview: 1,248 employees at 86.4% avg performance, with 184 skill gaps and 32 active training recommendations. Sales (82.9%) and Marketing (83.6%) are the top priorities for Q4 upskilling.`;
  }

  // Normal Employee Context-Aware Responses
  const skills = EMPLOYEE_PORTAL_DATA.skillsBreakdown;
  const trainings = EMPLOYEE_PORTAL_DATA.myTrainings;

  if (q.includes('zero') || q.includes('security') || q.includes('gap') || q.includes('flag')) {
    const sec = skills.find((s) => s.skill.toLowerCase().includes('security'));
    const obs = skills.find((s) => s.skill.toLowerCase().includes('observability'));
    return `Hi ${firstName}, your ${sec.skill} is ${sec.current}% against an ${sec.target}% benchmark (-14% priority gap). Your secondary gap is ${obs.skill} (${obs.current}% vs. ${obs.target}%). Completing "${trainings[0].topic}" adds +14.0% skill readiness.`;
  }

  if (q.includes('score') || q.includes('88.2') || q.includes('performance') || q.includes('rating')) {
    return `Your performance score is 88.2% (+4.1% since your last review), ahead of the 85.5% peer benchmark. Cloud Architecture (92%) and Technical Documentation (88%) drove your steady rise from 81.0% in March.`;
  }

  if (q.includes('training') || q.includes('course') || q.includes('first') || q.includes('learn')) {
    const priorityCourse = trainings[0];
    return `Start with "${priorityCourse.topic}" (${priorityCourse.progress}% complete, ${priorityCourse.duration}). Finishing the remaining modules at ~2.5 hrs/week closes your priority Security gap before Q1.`;
  }

  if (q.includes('level') || q.includes('promot') || q.includes('career') || q.includes('next') || q.includes('readiness')) {
    return `To reach Staff-level readiness, keep Cloud Architecture at 92% while raising Zero-Trust Security (74% → 88%+) and Distributed Observability (79% → 86%). That brings all 5 core skills to target.`;
  }

  if (q.includes('hello') || q.includes('hi') || q.includes('hey')) {
    return `Hello ${firstName}! Ask me any doubt about your 88.2% score, your skill gaps, or your assigned training tracks.`;
  }

  return `Your profile (${user?.jobTitle || 'Senior Cloud Engineer'}): 88.2% performance, 84% role readiness, and 2 skill gaps. Priority next step: finish "${trainings[0].topic}" (currently ${trainings[0].progress}%).`;
}

function buildWelcomeMessage(user) {
  const isEmployee = user?.role === 'employee';
  const firstName = (user?.fullName || (isEmployee ? 'Rohan' : 'Priya')).split(' ')[0];
  return {
    id: `welcome-${user?.role || 'admin'}`,
    sender: 'ai',
    text: isEmployee
      ? `Hi ${firstName}, I’m your AI Career Assistant. Ask any doubt about your score, skill gaps, or trainings.`
      : `Hi ${firstName}, I’m your AI Workforce Assistant. Ask about department scores, org skill gaps, or training priorities.`,
  };
}

export function WorkforceAiAssistant({ currentUser }) {
  const isEmployee = currentUser?.role === 'employee';
  const roleKey = isEmployee ? 'employee' : 'admin';

  const [open, setOpen] = useState(false);
  const [input, setInput] = useState('');
  const [isTyping, setIsTyping] = useState(false);
  const [messages, setMessages] = useState(() => [buildWelcomeMessage(currentUser)]);

  const listRef = useRef(null);
  const timerRef = useRef(null);

  useEffect(() => {
    if (timerRef.current) {
      clearTimeout(timerRef.current);
      timerRef.current = null;
    }
    setIsTyping(false);
    setInput('');
    setMessages([buildWelcomeMessage(currentUser)]);
  }, [currentUser?.role, currentUser?.fullName]);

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

  const sendQuestion = (text) => {
    const trimmed = text.trim();
    if (!trimmed) return;

    if (timerRef.current) {
      clearTimeout(timerRef.current);
    }

    const userMsg = {
      id: `u-${Date.now()}-${Math.random().toString(36).slice(2, 6)}`,
      sender: 'user',
      text: trimmed,
    };

    setMessages((prev) => [...prev, userMsg]);
    setInput('');
    setIsTyping(true);

    timerRef.current = setTimeout(() => {
      const replyText = generateRoleReply(trimmed, currentUser);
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
    }, 280);
  };

  const handleReset = () => {
    if (timerRef.current) clearTimeout(timerRef.current);
    setIsTyping(false);
    setMessages([buildWelcomeMessage(currentUser)]);
  };

  const handleSubmit = (e) => {
    e.preventDefault();
    sendQuestion(input);
  };

  const quickQuestions = QUICK_QUESTIONS_BY_ROLE[roleKey];

  return (
    <div className="fixed bottom-5 right-5 z-40">
      {open ? (
        <div
          className="w-[360px] sm:w-[390px] max-w-[calc(100vw-2rem)] rounded-2xl bg-white dark:bg-[#0B1528] border border-slate-200 dark:border-slate-700 shadow-[0_20px_50px_-12px_rgba(11,27,59,0.28)] dark:shadow-[0_20px_50px_-12px_rgba(0,0,0,0.75)] overflow-hidden animate-fade-up flex flex-col"
          role="dialog"
          aria-label={isEmployee ? 'Employee AI Career Assistant' : 'HR Admin AI Workforce Assistant'}
        >
          {/* Header */}
          <div className="px-4 py-3 bg-[#0B1B3B] dark:bg-[#081020] border-b border-slate-800 flex items-center justify-between gap-2">
            <div className="flex items-center gap-2.5 min-w-0">
              <div className="w-7 h-7 rounded-lg bg-[#0D9488]/25 border border-[#14B8A6]/40 flex items-center justify-center text-[#2DD4BF] shrink-0">
                <Sparkles className="w-3.5 h-3.5" />
              </div>
              <div className="min-w-0">
                <p className="text-xs font-semibold text-white truncate">
                  {isEmployee ? 'AI Career Assistant' : 'AI Workforce Assistant'}
                </p>
                <p className="text-[10px] text-slate-300 truncate">
                  {isEmployee ? 'Personal skills & training help' : 'HR Admin insights & analytics'}
                </p>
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
            className="p-3.5 space-y-3 h-64 overflow-y-auto bg-[#F8FAFC]/70 dark:bg-[#070F1E]"
          >
            {messages.map((msg) => (
              <div
                key={msg.id}
                className={`flex ${msg.sender === 'user' ? 'justify-end' : 'justify-start'}`}
              >
                <div
                  className={`max-w-[85%] rounded-2xl px-3.5 py-2.5 text-xs leading-relaxed ${
                    msg.sender === 'user'
                      ? 'bg-[#0B1B3B] dark:bg-[#0D9488] text-white rounded-br-sm'
                      : 'bg-white dark:bg-[#0D1A30] text-slate-700 dark:text-slate-200 border border-slate-200/80 dark:border-slate-700/80 rounded-bl-sm shadow-2xs'
                  }`}
                >
                  {msg.text}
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

          {/* Quick Questions (Clean Wrapping Layout — No Horizontal Scrollbar) */}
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
              placeholder={isEmployee ? 'Ask a doubt...' : 'Ask about workforce metrics...'}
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
          aria-label="Open TalentMetric AI Assistant"
        >
          <MessageSquare className="w-4 h-4 text-[#2DD4BF] dark:text-white" />
          <span>{isEmployee ? 'Ask AI Doubt' : 'Ask AI Insights'}</span>
        </button>
      )}
    </div>
  );
}
