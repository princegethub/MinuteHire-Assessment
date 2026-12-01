'use client';

import React, { useState, useEffect, useRef } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import {
  Mic,
  MicOff,
  Send,
  Volume2,
  VolumeX,
  Sparkles,
  Clock,
  Cpu,
  RotateCcw,
  BookMarked,
} from 'lucide-react';
import {
  createSpeechRecognizer,
  isSpeechRecognitionSupported,
  speakText,
  stopSpeaking,
} from '@/lib/speech';
import { aiService } from '@/services/aiService';
import { ChatMessage, ContextRole, InputType } from '@/types/portal';

interface VoiceInterfaceProps {
  roleContext: ContextRole;
  title: string;
  description: string;
  suggestedPrompts: string[];
}

function buildWelcomeMessage(roleContext: ContextRole): ChatMessage {
  return {
    id: 'welcome',
    sender: 'ai',
    text:
      roleContext === 'TEACHER'
        ? 'Hello Professor! I am your AI Teaching Assistant. Tap Speak to dictate lesson plans, generate MCQ quizzes, or draft grading rubrics.'
        : 'Hi there! I am your AI Learning Companion. Tap Speak to ask any conceptual question, and I will explain it step-by-step.',
    inputType: 'TEXT',
    timestamp: new Date().toLocaleTimeString([], { hour: '2-digit', minute: '2-digit' }),
  };
}

export default function VoiceInterface({
  roleContext,
  title,
  description,
  suggestedPrompts,
}: VoiceInterfaceProps) {
  const [messages, setMessages] = useState<ChatMessage[]>(() => [
    buildWelcomeMessage(roleContext),
  ]);
  const [isRecording, setIsRecording] = useState(false);
  const [transcript, setTranscript] = useState('');
  const [textInput, setTextInput] = useState('');
  const [loading, setLoading] = useState(false);
  const [isSpeaking, setIsSpeaking] = useState(false);
  const [micSupported, setMicSupported] = useState(true);
  const [conversationId, setConversationId] = useState<string | null>(null);
  // eslint-disable-next-line @typescript-eslint/no-explicit-any
  const recognizerRef = useRef<any>(null);
  const chatEndRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    setMicSupported(isSpeechRecognitionSupported());
    return () => {
      if (recognizerRef.current) {
        recognizerRef.current.abort();
      }
      stopSpeaking();
    };
  }, []);

  useEffect(() => {
    chatEndRef.current?.scrollIntoView({ behavior: 'smooth' });
  }, [messages, transcript]);

  const handleResetConversation = () => {
    stopSpeaking();
    setIsSpeaking(false);
    setConversationId(null);
    setMessages([buildWelcomeMessage(roleContext)]);
  };

  const toggleRecording = () => {
    if (isRecording) {
      if (recognizerRef.current) {
        recognizerRef.current.stop();
      }
      setIsRecording(false);
      return;
    }

    stopSpeaking();
    setIsSpeaking(false);
    setTranscript('');

    const recognizer = createSpeechRecognizer(
      (text, isFinal) => {
        setTranscript(text);
        if (isFinal) {
          void handleSendMessage(text, 'VOICE');
          setIsRecording(false);
        }
      },
      (error) => {
        console.warn('Speech recognition warning:', error);
        setIsRecording(false);
      },
      () => {
        setIsRecording(false);
      }
    );

    if (recognizer) {
      recognizerRef.current = recognizer;
      try {
        recognizer.start();
        setIsRecording(true);
      } catch (err) {
        console.error('Failed to start speech recognition:', err);
        setIsRecording(false);
      }
    }
  };

  const handleSendMessage = async (
    promptToSend: string,
    inputType: InputType = 'TEXT'
  ) => {
    const cleanPrompt = promptToSend.trim();
    if (!cleanPrompt || loading) return;

    const userMsg: ChatMessage = {
      id: `usr_${Date.now()}`,
      sender: 'user',
      text: cleanPrompt,
      inputType,
      timestamp: new Date().toLocaleTimeString([], { hour: '2-digit', minute: '2-digit' }),
    };

    setMessages((prev) => [...prev, userMsg]);
    setTextInput('');
    setTranscript('');
    setLoading(true);

    const startTime = Date.now();
    const res = await aiService.sendChatPrompt({
      prompt: cleanPrompt,
      inputType,
      conversationId,
    });

    const latency = Date.now() - startTime;
    setLoading(false);

    if (res.success && res.data) {
      if (res.data.conversationId) {
        setConversationId(res.data.conversationId);
      }
      const aiReply = res.data.response;
      const aiMsg: ChatMessage = {
        id: `ai_${Date.now()}`,
        sender: 'ai',
        text: aiReply,
        inputType: 'TEXT',
        timestamp: new Date().toLocaleTimeString([], {
          hour: '2-digit',
          minute: '2-digit',
        }),
        model: res.data.model,
        latencyMs: res.data.latencyMs || latency,
        ragSources: res.data.ragSources,
      };

      setMessages((prev) => [...prev, aiMsg]);

      if (inputType === 'VOICE') {
        setIsSpeaking(true);
        speakText(aiReply, () => setIsSpeaking(false));
      }
    } else {
      const errorMsg: ChatMessage = {
        id: `err_${Date.now()}`,
        sender: 'ai',
        text: `Error: ${res.message || 'Could not reach AI service.'}`,
        inputType: 'TEXT',
        timestamp: new Date().toLocaleTimeString([], {
          hour: '2-digit',
          minute: '2-digit',
        }),
      };
      setMessages((prev) => [...prev, errorMsg]);
    }
  };

  return (
    <div className="flex flex-col h-[calc(100vh-4rem)] max-w-5xl mx-auto p-4 sm:p-6">
      {/* Header Banner */}
      <div className="mb-4 bg-white p-4 rounded-xl border border-neutral-200/90 shadow-2xs flex items-center justify-between gap-3">
        <div>
          <div className="flex items-center gap-2">
            <span
              className={`px-2 py-0.5 rounded-full text-xs font-semibold ${
                roleContext === 'TEACHER'
                  ? 'bg-blue-100 text-blue-800'
                  : 'bg-emerald-100 text-emerald-800'
              }`}
            >
              {roleContext} MODE
            </span>
            <h2 className="text-lg font-bold text-neutral-900">{title}</h2>
          </div>
          <p className="text-xs text-neutral-500 mt-0.5">{description}</p>
        </div>

        <div className="flex items-center gap-2 flex-shrink-0">
          {isSpeaking && (
            <button
              onClick={() => {
                stopSpeaking();
                setIsSpeaking(false);
              }}
              className="flex items-center gap-1.5 px-3 py-1.5 rounded-full bg-red-100 text-red-700 hover:bg-red-200 text-xs font-medium animate-pulse transition-colors"
            >
              <VolumeX className="w-3.5 h-3.5" />
              <span>Stop Audio</span>
            </button>
          )}

          <button
            onClick={handleResetConversation}
            className="inline-flex items-center gap-1.5 px-3 py-1.5 rounded-lg bg-neutral-100 hover:bg-neutral-200 text-neutral-700 text-xs font-medium transition-colors"
            title="Start a fresh conversation thread"
          >
            <RotateCcw className="w-3.5 h-3.5" />
            <span className="hidden sm:inline">New Chat</span>
          </button>
        </div>
      </div>

      {/* Suggested Voice Prompts */}
      <div className="mb-3 flex items-center gap-2 overflow-x-auto pb-1 text-xs">
        <span className="text-neutral-400 font-medium flex items-center gap-1 flex-shrink-0">
          <Sparkles className="w-3.5 h-3.5 text-amber-500" />
          Suggested:
        </span>
        {suggestedPrompts.map((p, i) => (
          <button
            key={i}
            onClick={() => void handleSendMessage(p, 'VOICE')}
            className="flex-shrink-0 px-3 py-1 rounded-full bg-white border border-neutral-200 text-neutral-700 hover:bg-neutral-100 hover:border-neutral-300 transition-colors"
          >
            &ldquo;{p}&rdquo;
          </button>
        ))}
      </div>

      {/* Chat Messages Transcript Area */}
      <div className="flex-1 overflow-y-auto bg-neutral-50/70 border border-neutral-200/90 rounded-2xl p-4 sm:p-6 space-y-4">
        {messages.map((m) => {
          const isUser = m.sender === 'user';
          return (
            <motion.div
              key={m.id}
              initial={{ opacity: 0, y: 10 }}
              animate={{ opacity: 1, y: 0 }}
              className={`flex flex-col ${isUser ? 'items-end' : 'items-start'}`}
            >
              <div
                className={`max-w-[85%] sm:max-w-[75%] rounded-2xl p-4 text-sm leading-relaxed ${
                  isUser
                    ? 'bg-neutral-900 text-white rounded-br-xs shadow-xs'
                    : 'bg-white text-neutral-900 border border-neutral-200/90 rounded-bl-xs shadow-xs'
                }`}
              >
                <div className="flex items-center justify-between gap-4 mb-1 text-[11px] opacity-75">
                  <span className="font-semibold">{isUser ? 'You' : 'AI Companion'}</span>
                  <div className="flex items-center gap-1.5">
                    {m.inputType === 'VOICE' && (
                      <span className="inline-flex items-center gap-0.5 text-emerald-600 bg-emerald-50 px-1.5 py-0.2 rounded font-mono">
                        <Mic className="w-2.5 h-2.5" /> VOICE
                      </span>
                    )}
                    <span>{m.timestamp}</span>
                  </div>
                </div>

                <div className="whitespace-pre-wrap">{m.text}</div>

                {!isUser && m.ragSources && m.ragSources.length > 0 && (
                  <div className="mt-2.5 flex flex-wrap items-center gap-1.5">
                    <span className="inline-flex items-center gap-1 text-[10px] font-semibold uppercase tracking-wider text-neutral-400">
                      <BookMarked className="w-3 h-3" /> RAG:
                    </span>
                    {m.ragSources.map((src) => (
                      <span
                        key={src}
                        className="px-2 py-0.5 rounded-md bg-emerald-50 text-emerald-700 border border-emerald-200/80 text-[10px] font-medium"
                      >
                        {src}
                      </span>
                    ))}
                  </div>
                )}

                {!isUser && m.id !== 'welcome' && (
                  <div className="mt-3 pt-2 border-t border-neutral-100 flex items-center justify-between text-[11px] text-neutral-400">
                    <div className="flex items-center gap-3">
                      {m.model && (
                        <span className="flex items-center gap-1">
                          <Cpu className="w-3 h-3 text-neutral-500" />
                          {m.model}
                        </span>
                      )}
                      {m.latencyMs && (
                        <span className="flex items-center gap-1">
                          <Clock className="w-3 h-3 text-neutral-500" />
                          {m.latencyMs}ms
                        </span>
                      )}
                    </div>
                    <button
                      onClick={() => {
                        setIsSpeaking(true);
                        speakText(m.text, () => setIsSpeaking(false));
                      }}
                      className="text-neutral-500 hover:text-neutral-900 flex items-center gap-1"
                      title="Play speech"
                    >
                      <Volume2 className="w-3.5 h-3.5" /> Listen
                    </button>
                  </div>
                )}
              </div>
            </motion.div>
          );
        })}

        {loading && (
          <div className="flex items-center gap-2 text-neutral-500 text-xs py-2">
            <div className="w-2 h-2 rounded-full bg-emerald-500 animate-bounce" />
            <div className="w-2 h-2 rounded-full bg-emerald-500 animate-bounce [animation-delay:0.2s]" />
            <div className="w-2 h-2 rounded-full bg-emerald-500 animate-bounce [animation-delay:0.4s]" />
            <span>AI is synthesizing response...</span>
          </div>
        )}

        <div ref={chatEndRef} />
      </div>

      {/* Voice Recording / Input Control Bar */}
      <div className="mt-4 bg-white p-3 sm:p-4 rounded-2xl border border-neutral-200/90 shadow-sm">
        <AnimatePresence>
          {isRecording && (
            <motion.div
              initial={{ opacity: 0, height: 0 }}
              animate={{ opacity: 1, height: 'auto' }}
              exit={{ opacity: 0, height: 0 }}
              className="mb-3 p-3 rounded-xl bg-emerald-50/80 border border-emerald-200/80 flex items-center justify-between"
            >
              <div className="flex items-center gap-3">
                <div className="flex items-center gap-1">
                  <span className="w-1.5 h-5 bg-emerald-500 rounded-full animate-pulse" />
                  <span className="w-1.5 h-8 bg-emerald-600 rounded-full animate-pulse [animation-delay:0.1s]" />
                  <span className="w-1.5 h-4 bg-emerald-400 rounded-full animate-pulse [animation-delay:0.2s]" />
                  <span className="w-1.5 h-7 bg-emerald-500 rounded-full animate-pulse [animation-delay:0.3s]" />
                </div>
                <div>
                  <div className="text-xs font-semibold text-emerald-900">
                    Listening to your voice... Speak now!
                  </div>
                  <div className="text-xs text-emerald-700 italic">
                    {transcript || 'Say your question or instruction clearly'}
                  </div>
                </div>
              </div>

              <button
                onClick={toggleRecording}
                className="px-3 py-1 rounded-full text-xs font-semibold bg-emerald-600 text-white hover:bg-emerald-700 shadow-2xs"
              >
                Done Speaking
              </button>
            </motion.div>
          )}
        </AnimatePresence>

        <form
          onSubmit={(e) => {
            e.preventDefault();
            void handleSendMessage(textInput, 'TEXT');
          }}
          className="flex items-center gap-2"
        >
          <button
            type="button"
            onClick={toggleRecording}
            className={`p-3 rounded-xl font-semibold transition-all flex items-center justify-center gap-2 shadow-sm ${
              isRecording
                ? 'bg-red-500 text-white animate-pulse'
                : 'bg-emerald-600 hover:bg-emerald-700 text-white'
            }`}
            title={isRecording ? 'Click to stop recording' : 'Click to Speak (Voice AI)'}
          >
            {isRecording ? <MicOff className="w-5 h-5" /> : <Mic className="w-5 h-5" />}
            <span className="hidden sm:inline text-xs">
              {isRecording ? 'Recording...' : 'Speak'}
            </span>
          </button>

          <input
            type="text"
            value={textInput}
            onChange={(e) => setTextInput(e.target.value)}
            placeholder={
              micSupported
                ? 'Type or click Speak for AI Voice interaction...'
                : 'Type your message (Speech recognition unsupported on this browser)...'
            }
            className="flex-1 px-4 py-2.5 text-sm bg-neutral-100/80 rounded-xl border border-neutral-200/80 focus:outline-none focus:ring-2 focus:ring-neutral-900 focus:bg-white transition-all text-neutral-900 placeholder:text-neutral-400"
          />

          <button
            type="submit"
            disabled={!textInput.trim() || loading}
            className="p-2.5 rounded-xl bg-neutral-900 text-white hover:bg-neutral-800 disabled:opacity-40 disabled:cursor-not-allowed transition-colors"
            title="Send text message"
          >
            <Send className="w-4 h-4" />
          </button>
        </form>
      </div>
    </div>
  );
}
