import React from 'react';
import { ChatAssistantShell } from './ChatAssistantShell';
import { generateLandingReply } from '../utils/chatbotResponder';

const QUICK_QUESTIONS = [
  'What is TalentMetric?',
  'Who uses this software?',
  'What is on this page?',
  'How do I get started?',
];

export function LandingAiAssistant() {
  return (
    <ChatAssistantShell
      title="TalentMetric Guide"
      subtitle="Platform, users & website help"
      triggerLabel="Ask AI Guide"
      ariaLabel="Open TalentMetric Landing Page AI Assistant"
      placeholder="Ask about TalentMetric..."
      welcomeMessage="Hi! I’m the TalentMetric Guide. Ask any question about this website, who uses it, or its main purpose—and choose Simple or Detailed."
      quickQuestions={QUICK_QUESTIONS}
      generateReply={(query, detailLevel) => generateLandingReply(query, detailLevel)}
      resetKey="landing"
    />
  );
}
