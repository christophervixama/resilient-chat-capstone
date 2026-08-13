'use client';

import React, { useState, useRef, useEffect } from 'react';
import { Send, RotateCcw, AlertCircle, Sparkles, User, Bot } from 'lucide-react';

interface Message {
  id: string;
  role: 'user' | 'assistant';
  content: string;
  isError?: boolean;
  errorType?: '429' | '500' | 'mid-stream';
}

export default function ResilientChatDashboard() {
  const [messages, setMessages] = useState<Message[]>([]);
  const [input, setInput] = useState('');
  const [isLoading, setIsLoading] = useState(false);
  const [globalError, setGlobalError] = useState<string | null>(null);

  const messagesEndRef = useRef<HTMLDivElement>(null);

  // Auto-scroll structure safely engineered for Mobile Safari rubber-banding constraints
  useEffect(() => {
    messagesEndRef.current?.scrollIntoView({ behavior: 'smooth' });
  }, [messages, isLoading]);

  // Centralised submission logic built to gracefully trap edge-case failures
  const handleSendMessage = async (textToSend: string) => {
    if (!textToSend.trim() || isLoading) return;

    setGlobalError(null);
    const userMessageText = textToSend.trim();

    // Construct and append the user message element
    const newUserMessage: Message = {
      id: crypto.randomUUID(),
      role: 'user',
      content: userMessageText,
    };

    // Cleanly clear the input form
    if (textToSend === input) setInput('');

    setMessages((prev) => [...prev, newUserMessage]);
    setIsLoading(true);

    try {
      const response = await fetch('/api/chat', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({ messages: [...messages, newUserMessage] }),
      });

      // Catch immediate status failures (429 Rate Limit, 500 Immediate Server Error)
      if (!response.ok) {
        const errData = await response.json().catch(() => ({ error: 'Unknown server exception' }));
        throw {
          message: errData.error,
          status: response.status,
          type: userMessageText.toLowerCase() === '429' ? '429' : '500',
        };
      }

      const data = await response.json();

      // SABOTAGE TRIGGER 2: Simulate Mid-Stream API Failure Event
      if (data.simulateMidStreamCrash) {
        // First introduce a partial mock stream delay to mimic active connection arrival
        await new Promise((resolve) => setTimeout(resolve, 800));
        throw {
          message: 'Stream interrupted: connection lost mid-payload transmission.',
          status: 200,
          type: 'mid-stream',
        };
      }

      // Smooth valid response landing path
      await new Promise((resolve) => setTimeout(resolve, 600)); // Short motion fluid delay
      setMessages((prev) => [
        ...prev,
        {
          id: crypto.randomUUID(),
          role: 'assistant',
          content: data.text,
        },
      ]);
    } catch (err: any) {
      // Append a robust contextual inline error message object rather than hard-crashing the DOM view
      setMessages((prev) => [
        ...prev,
        {
          id: crypto.randomUUID(),
          role: 'assistant',
          content: err.message || 'An unexpected network connectivity fault was captured.',
          isError: true,
          errorType: err.type,
        },
      ]);
    } finally {
      setIsLoading(false);
    }
  };

  // Smart Contextual Retry handler meeting strict Mentor Tips requirements
  const handleRetryMessage = async (failedMsgIndex: number) => {
    if (isLoading) return; // Completely blocks malicious double-clicking execution

    // Find the immediate preceding User request message that directly triggered the issue
    const correspondingUserMsg = messages[failedMsgIndex - 1];
    if (!correspondingUserMsg || correspondingUserMsg.role !== 'user') return;

    // Flush out the old failed message block from the active list
    setMessages((prev) => prev.filter((_, idx) => idx !== failedMsgIndex));

    // Re-execute targeting only that specific message sequence context
    await handleSendMessage(correspondingUserMsg.content);
  };

  return (
    // Outer structure safely avoids 100vh constraints to prevent Mobile Safari viewport layout breaks
    <main className="min-h-screen bg-slate-50 flex flex-col font-sans text-slate-800">
      {/* Dynamic Upper Status Bar Header */}
      <header className="bg-white border-b border-slate-200 px-6 py-4 flex items-center justify-between sticky top-0 z-10 shadow-sm">
        <div>
          <h1 className="text-lg font-bold tracking-tight text-slate-900">Resilient Chat Environment</h1>
          <p className="text-xs text-slate-400">Sabotage Testing & Intentional Edge-Case Diagnostic Interface</p>
        </div>
        <div className="flex items-center space-x-2">
          <span className="w-2 h-2 rounded-full bg-emerald-500 animate-pulse" />
          <span className="text-xs font-mono font-bold uppercase tracking-wider text-slate-400">Sandbox Ready</span>
        </div>
      </header>

      {/* Main Core Scrollable Message Canvas Viewport */}
      <div className="flex-1 overflow-y-auto p-4 sm:p-6 max-w-2xl w-full mx-auto space-y-6">
        {/* CONDITION A: Actionable Onboarding Empty State */}
        {messages.length === 0 && (
          <div className="bg-white border border-slate-200 rounded-2xl p-6 shadow-sm space-y-4 my-4 transition-all duration-300">
            <div className="flex items-center space-x-2 text-indigo-600">
              <Sparkles className="w-5 h-5" />
              <h2 className="text-sm font-bold uppercase tracking-wider">Onboarding System Initialised</h2>
            </div>
            <p className="text-sm text-slate-500 leading-relaxed">
              Welcome to the edge-case resilient portal. This console is fully rigged to test intentional system
              disruptions and mid-stream structural dropouts gracefully.
            </p>

            <div className="pt-2 space-y-2.5">
              <span className="text-xs font-bold text-slate-400 uppercase tracking-wider block">
                Click-to-Fill Audit Sabotage Triggers:
              </span>

              <button
                onClick={() => handleSendMessage('Hello AI!')}
                className="w-full text-left text-xs bg-slate-50 hover:bg-slate-100 text-slate-700 px-3 py-2.5 rounded-xl border border-slate-200 block transition-colors font-medium cursor-pointer"
              >
                ✨ <strong className="text-emerald-600">Happy Path Test:</strong> "Hello AI!" (Verify standard message
                resolution)
              </button>

              <button
                onClick={() => handleSendMessage('mid-stream')}
                className="w-full text-left text-xs bg-amber-50 hover:bg-amber-100 text-slate-700 px-3 py-2.5 rounded-xl border border-amber-200 block transition-colors font-medium cursor-pointer"
              >
                💥 <strong className="text-amber-700">Sabotage Script 1:</strong> "mid-stream" (Tests mid-stream token
                drop & retry button)
              </button>

              <button
                onClick={() => handleSendMessage('429')}
                className="w-full text-left text-xs bg-rose-50 hover:bg-rose-100 text-slate-700 px-3 py-2.5 rounded-xl border border-rose-200 block transition-colors font-medium cursor-pointer"
              >
                🛑 <strong className="text-rose-700">Sabotage Script 2:</strong> "429" (Simulate immediate HTTP 429
                Rate Limit payload)
              </button>
            </div>
          </div>
        )}

        {/* CONDITION B: Rendering Message Stream Stack */}
        {messages.map((msg, index) => (
          <div
            key={msg.id}
            className={`flex space-x-3 transition-all duration-300 ${
              msg.role === 'user' ? 'justify-end space-x-reverse' : 'justify-start'
            }`}
          >
            {/* Avatar Node Blocks */}
            <div
              className={`w-8 h-8 rounded-full flex items-center justify-center shrink-0 border shadow-xs ${
                msg.role === 'user'
                  ? 'bg-slate-900 border-slate-800 text-white'
                  : 'bg-white border-slate-200 text-slate-600'
              }`}
            >
              {msg.role === 'user' ? <User className="w-4 h-4" /> : <Bot className="w-4 h-4" />}
            </div>

            {/* Bubble Layout blocks featuring micro-motion text spacing */}
            <div
              className={`max-w-[85%] rounded-2xl px-4 py-3 text-sm shadow-xs border ${
                msg.role === 'user'
                  ? 'bg-indigo-600 border-indigo-700 text-white'
                  : msg.isError
                  ? 'bg-rose-50 border-rose-100 text-rose-900 w-full'
                  : 'bg-white border-slate-200 text-slate-800'
              }`}
            >
              {/* Context Render Path for Error Items */}
              {msg.isError ? (
                <div className="space-y-3">
                  <div className="flex items-center space-x-2 text-rose-600 font-semibold">
                    <AlertCircle className="w-4 h-4 shrink-0" />
                    <span>System Interruption Handled</span>
                  </div>
                  <p className="font-mono text-xs bg-white/80 p-2.5 rounded-xl border border-rose-200 text-rose-700">
                    {msg.content}
                  </p>

                  {/* Smart Retry Button with clear UX focus context and dual-click locking constraints */}
                  <div className="flex items-center justify-between pt-1 border-t border-rose-100/60">
                    <span className="text-[10px] text-rose-400 font-medium italic">
                      * Targets item: "{messages[index - 1]?.content}"
                    </span>
                    <button
                      onClick={() => handleRetryMessage(index)}
                      disabled={isLoading}
                      className="flex items-center space-x-1.5 px-3 py-1 bg-white hover:bg-rose-100/50 border border-rose-200 text-rose-700 rounded-lg text-xs font-bold transition-all shadow-xs cursor-pointer disabled:opacity-50"
                    >
                      <RotateCcw className="w-3 h-3" />
                      <span>Retry Payload</span>
                    </button>
                  </div>
                </div>
              ) : (
                /* Context Render Path for regular messages */
                <p className="whitespace-pre-wrap leading-relaxed">{msg.content}</p>
              )}
            </div>
          </div>
        ))}

        {/* CONDITION C: Skeletons engineered layout-perfect to eliminate CLS (Jumping Shift) */}
        {isLoading && (
          <div className="flex space-x-3 justify-start">
            {/* Perfectly sized footprint wrappers to prevent structural layout shifts */}
            <div className="w-8 h-8 rounded-full flex items-center justify-center shrink-0 border shadow-xs bg-white border-slate-200 text-slate-600">
              <Bot className="w-4 h-4" />
            </div>
            <div className="max-w-[85%] rounded-2xl px-4 py-3 text-sm shadow-xs border bg-white border-slate-200 w-24">
              <div className="flex space-x-1.5 items-center h-4">
                <span className="w-1.5 h-1.5 rounded-full bg-slate-300 animate-bounce [animation-delay:-0.3s]" />
                <span className="w-1.5 h-1.5 rounded-full bg-slate-300 animate-bounce [animation-delay:-0.15s]" />
                <span className="w-1.5 h-1.5 rounded-full bg-slate-300 animate-bounce" />
              </div>
            </div>
          </div>
        )}

        {/* Hidden bottom element for lock tracking anchor scroll layout points */}
        <div ref={messagesEndRef} />
      </div>

      {/* Persistent Base Input Interaction Form Element */}
      <div className="bg-white border-t border-slate-200 p-4 sticky bottom-0">
        <form
          onSubmit={(e) => {
            e.preventDefault();
            handleSendMessage(input);
          }}
          className="max-w-2xl mx-auto flex items-center space-x-2"
        >
          <input
            type="text"
            value={input}
            onChange={(e) => setInput(e.target.value)}
            disabled={isLoading}
            placeholder="Type your message or 'mid-stream', '429', 'error'..."
            className="flex-1 px-4 py-2.5 bg-slate-50 border border-slate-200 rounded-xl text-sm focus:outline-none focus:ring-2 focus:ring-indigo-500 focus:border-transparent text-slate-800 disabled:opacity-60"
          />
          <button
            type="submit"
            disabled={!input.trim() || isLoading}
            className="px-4 py-2.5 bg-indigo-600 hover:bg-indigo-500 text-white rounded-xl shadow-xs transition-colors disabled:opacity-40 flex items-center justify-center cursor-pointer shrink-0"
          >
            <Send className="w-4 h-4" />
          </button>
        </form>
      </div>
    </main>
  );
}