'use client';

import React, { useState, useEffect } from 'react';
import { sendMentorMessage } from '@/lib/api';
import { CareerRole, MentorChatResponse, OERResource } from '@/types';
import {
  MessageSquare,
  Send,
  X,
  Sparkles,
  ExternalLink,
  Bot,
  User,
  BookOpen,
} from 'lucide-react';

interface MentorChatSheetProps {
  career: CareerRole;
  activeSkillId?: string;
  isOpen: boolean;
  onToggle: () => void;
}

interface ChatMessage {
  id: string;
  sender: 'mentor' | 'user';
  text: string;
  personaTitle?: string;
  freeResource?: OERResource;
}

export const MentorChatSheet: React.FC<MentorChatSheetProps> = ({
  career,
  activeSkillId,
  isOpen,
  onToggle,
}) => {
  const [messages, setMessages] = useState<ChatMessage[]>([]);
  const [inputValue, setInputValue] = useState<string>('');
  const [loading, setLoading] = useState<boolean>(false);

  // Initialize or reset mentor greeting when active career changes
  useEffect(() => {
    setMessages([
      {
        id: 'init-1',
        sender: 'mentor',
        text: `Hello! I'm your AI Trajectory Mentor for ${career.title}. Ask me anything about prerequisite subject choices, day-to-day responsibilities, or free course modules along your critical path.`,
        personaTitle: `${career.title.split(' ')[0]} Mentor`,
      },
    ]);
  }, [career.id, career.title]);

  const quickPrompts = [
    `Why is this skill critical for ${career.title.split(' ')[0]}?`,
    'What CBSE/ICSE electives do I need?',
    'Show me the best free beginner module',
  ];

  const handleSendMessage = async (customText?: string) => {
    const query = customText || inputValue;
    if (!query.trim() || loading) return;

    const userMsg: ChatMessage = {
      id: `user-${Date.now()}`,
      sender: 'user',
      text: query,
    };

    setMessages((prev) => [...prev, userMsg]);
    if (!customText) setInputValue('');
    setLoading(true);

    try {
      const response: MentorChatResponse = await sendMentorMessage(
        career.id,
        query,
        activeSkillId
      );

      const mentorMsg: ChatMessage = {
        id: `mentor-${Date.now()}`,
        sender: 'mentor',
        text: response.reply,
        personaTitle: response.persona_title,
        freeResource: response.free_resource_suggestion,
      };

      setMessages((prev) => [...prev, mentorMsg]);
    } catch (err) {
      console.error('Error in mentor chat:', err);
      setMessages((prev) => [
        ...prev,
        {
          id: `mentor-err-${Date.now()}`,
          sender: 'mentor',
          text: `I'm analyzing your path toward ${career.title}. Ensure your foundational high school mathematics and domain core are completed first!`,
          personaTitle: `${career.title.split(' ')[0]} Mentor`,
        },
      ]);
    } finally {
      setLoading(false);
    }
  };

  if (!isOpen) {
    return (
      <button
        onClick={onToggle}
        className="fixed bottom-5 right-5 z-40 px-4 py-3 rounded-2xl bg-indigo-600 hover:bg-indigo-700 text-white font-semibold text-xs flex items-center space-x-2 shadow-xl hover:shadow-2xl transition-all hover:scale-105 active:scale-95"
      >
        <Sparkles className="w-4 h-4 text-indigo-200" />
        <span>Ask AI Mentor ({career.title.split(' ')[0]})</span>
      </button>
    );
  }

  return (
    <div className="fixed bottom-5 right-5 z-50 w-96 max-w-[calc(100vw-2.5rem)] h-[540px] bg-white rounded-3xl border border-slate-200 shadow-2xl flex flex-col justify-between overflow-hidden text-left animate-in slide-in-from-bottom-5 duration-200">
      {/* Top Header (Extej Style) */}
      <div className="p-4 border-b border-slate-200 bg-slate-50/90 flex items-center justify-between">
        <div className="flex items-center space-x-2.5">
          <div className="w-8 h-8 rounded-xl bg-indigo-600 flex items-center justify-center text-white shadow-2xs">
            <Bot className="w-4 h-4" />
          </div>
          <div>
            <div className="text-xs font-bold text-slate-900 tracking-tight flex items-center space-x-1.5">
              <span>{career.title.split(' ')[0]} Mentor</span>
              <span className="w-2 h-2 rounded-full bg-emerald-500 animate-pulse" />
            </div>
            <div className="text-[10px] text-slate-500 font-mono truncate max-w-[180px]">
              Grounded in active DAG
            </div>
          </div>
        </div>

        <button
          onClick={onToggle}
          className="p-1.5 rounded-xl bg-white border border-slate-200 text-slate-400 hover:text-slate-700 hover:bg-slate-100 transition-colors"
          title="Close Mentor Chat"
        >
          <X className="w-4 h-4" />
        </button>
      </div>

      {/* Messages List */}
      <div className="flex-1 p-4 overflow-y-auto space-y-3.5 bg-slate-50/40 text-xs">
        {messages.map((m) => {
          const isMentor = m.sender === 'mentor';
          return (
            <div
              key={m.id}
              className={`flex flex-col ${isMentor ? 'items-start' : 'items-end'}`}
            >
              <div
                className={`p-3 rounded-2xl max-w-[85%] leading-relaxed ${
                  isMentor
                    ? 'bg-white border border-slate-200 text-slate-800 shadow-2xs'
                    : 'bg-indigo-600 text-white shadow-sm'
                }`}
              >
                {m.text}

                {/* Grounded Free Resource Attachment */}
                {m.freeResource && (
                  <a
                    href={m.freeResource.deep_link_url}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="mt-2.5 block p-2 rounded-xl bg-indigo-50/80 border border-indigo-200 hover:border-indigo-400 transition-colors"
                  >
                    <div className="flex items-center justify-between text-[10px] text-indigo-700 font-bold mb-0.5">
                      <span className="flex items-center space-x-1">
                        <BookOpen className="w-3 h-3 text-indigo-600 mr-1" />
                        {m.freeResource.provider.replace('_', ' ')}
                      </span>
                      <ExternalLink className="w-3 h-3" />
                    </div>
                    <div className="text-[11px] font-semibold text-slate-900 truncate">
                      {m.freeResource.title}
                    </div>
                  </a>
                )}
              </div>
              <span className="text-[9px] text-slate-400 font-mono mt-1 px-1">
                {isMentor ? m.personaTitle || 'AI Mentor' : 'You'}
              </span>
            </div>
          );
        })}

        {loading && (
          <div className="flex items-center space-x-2 text-[11px] text-slate-500 animate-pulse bg-white p-2 rounded-xl border border-slate-200 w-fit">
            <Bot className="w-3.5 h-3.5 text-indigo-600" />
            <span>Consulting trajectory graph...</span>
          </div>
        )}
      </div>

      {/* Quick Prompts */}
      <div className="px-3 py-2 bg-white border-t border-slate-200 flex space-x-1.5 overflow-x-auto no-scrollbar">
        {quickPrompts.map((p, idx) => (
          <button
            key={idx}
            onClick={() => handleSendMessage(p)}
            className="text-[10px] whitespace-nowrap px-2.5 py-1 rounded-lg bg-slate-50 hover:bg-slate-100 text-slate-700 border border-slate-200 transition-colors shrink-0 font-medium"
          >
            {p}
          </button>
        ))}
      </div>

      {/* Input Form */}
      <div className="p-3 border-t border-slate-200 bg-white flex items-center space-x-2">
        <input
          type="text"
          placeholder="Ask about prerequisites, careers..."
          value={inputValue}
          onChange={(e) => setInputValue(e.target.value)}
          onKeyDown={(e) => e.key === 'Enter' && handleSendMessage()}
          className="flex-1 bg-slate-50 border border-slate-200 rounded-xl px-3 py-2 text-xs text-slate-900 placeholder-slate-400 focus:outline-none focus:border-indigo-500 focus:bg-white transition-colors"
        />
        <button
          onClick={() => handleSendMessage()}
          disabled={loading || !inputValue.trim()}
          className="p-2 rounded-xl bg-indigo-600 hover:bg-indigo-700 disabled:opacity-40 text-white transition-all shadow-2xs"
          title="Send message"
        >
          <Send className="w-4 h-4" />
        </button>
      </div>
    </div>
  );
};
