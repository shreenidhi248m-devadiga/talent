import React from 'react';
import { ChatAssistantShell } from '../ChatAssistantShell';
import { generateAdminReply, generateEmployeeReply } from '../../utils/chatbotResponder';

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

export function WorkforceAiAssistant({ currentUser }) {
  const isEmployee = currentUser?.role === 'employee';
  const roleKey = isEmployee ? 'employee' : 'admin';
  const firstName = (currentUser?.fullName || (isEmployee ? 'Rohan' : 'Priya')).split(' ')[0];

  const welcomeMessage = isEmployee
    ? `Hi ${firstName}, I’m your AI Career Assistant. Ask any question about your score, skill gaps, or trainings and choose Simple or Detailed.`
    : `Hi ${firstName}, I’m your AI Workforce Assistant. Ask about HR Admin metrics, departments, skill gaps, or trainings and choose Simple or Detailed.`;

  return (
    <ChatAssistantShell
      title={isEmployee ? 'AI Career Assistant' : 'AI Workforce Assistant'}
      subtitle={isEmployee ? 'Personal skills & training help' : 'HR Admin insights & analytics'}
      triggerLabel={isEmployee ? 'Ask AI Doubt' : 'Ask AI Insights'}
      ariaLabel={
        isEmployee ? 'Employee AI Career Assistant' : 'HR Admin AI Workforce Assistant'
      }
      placeholder={isEmployee ? 'Ask a doubt...' : 'Ask about workforce metrics...'}
      welcomeMessage={welcomeMessage}
      quickQuestions={QUICK_QUESTIONS_BY_ROLE[roleKey]}
      generateReply={(query, detailLevel) =>
        isEmployee
          ? generateEmployeeReply(query, currentUser, detailLevel)
          : generateAdminReply(query, currentUser, detailLevel)
      }
      resetKey={`${roleKey}-${currentUser?.fullName || ''}`}
    />
  );
}
