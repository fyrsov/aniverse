'use client';

import React, { useState } from 'react';
import { Sparkles, Send, Bot, User, Compass, Zap, Heart, MessageSquare } from 'lucide-react';
import { UserAnimeItem } from '@/lib/types';

interface AiAssistantProps {
  userItems: Record<number, UserAnimeItem>;
}

const SUGGESTED_PROMPTS = [
  'Посоветуй атмосферное фэнтези как "Фрирен"',
  'Аниме с динамичными боями и отличной рисовкой',
  'Короткое закрученное аниме на выходные (12 серий)',
  'Топ расслабляющих аниме в жанре "кусочек жизни"',
  'Психологический триллер в духе "Тетради Смерти"'
];

export const AiAssistant: React.FC<AiAssistantProps> = ({ userItems }) => {
  const [prompt, setPrompt] = useState('');
  const [mood, setMood] = useState('Эпичное и захватывающее');
  const [messages, setMessages] = useState<Array<{ sender: 'user' | 'ai'; text: string }>>([
    {
      sender: 'ai',
      text: 'Привет! Я твой персональный AI-Отаку ассистент. Напиши, какое настроение у тебя сегодня или укажи любимый жанр, и я подберу идеальное аниме!'
    }
  ]);
  const [loading, setLoading] = useState(false);

  const favoriteTitles = Object.values(userItems)
    .filter(i => i.isFavorite)
    .map(i => i.anime.title_russian || i.anime.title);

  const watchedTitles = Object.values(userItems)
    .map(i => i.anime.title_russian || i.anime.title);

  const handleSend = async (textToSend?: string) => {
    const query = textToSend || prompt;
    if (!query.trim() || loading) return;

    const userMsg = query.trim();
    setPrompt('');
    setMessages(prev => [...prev, { sender: 'user', text: userMsg }]);
    setLoading(true);

    try {
      const res = await fetch('/api/gemini/recommend', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({
          prompt: userMsg,
          userMood: mood,
          userFavorites: favoriteTitles,
          watchHistory: watchedTitles
        })
      });

      const data = await res.json();
      if (data.recommendation) {
        setMessages(prev => [...prev, { sender: 'ai', text: data.recommendation }]);
      } else {
        setMessages(prev => [
          ...prev,
          { sender: 'ai', text: 'К сожалению, не удалось сгенерировать рекомендацию. Попробуйте сформулировать запрос иначе.' }
        ]);
      }
    } catch (e) {
      setMessages(prev => [
        ...prev,
        { sender: 'ai', text: 'Произошла ошибка при подключении к AI. Проверьте соединение.' }
      ]);
    } finally {
      setLoading(false);
    }
  };

  return (
    <div className="max-w-4xl mx-auto space-y-6">
      
      {/* Banner */}
      <div className="p-6 rounded-3xl bg-slate-900 border border-slate-800 text-white shadow-xl flex items-center gap-4">
        <div className="p-3 bg-slate-800 rounded-2xl border border-slate-700/60 shrink-0">
          <Sparkles className="w-8 h-8 text-indigo-400" />
        </div>
        <div>
          <h2 className="text-2xl font-black">AI Советник по Аниме</h2>
          <p className="text-xs text-slate-400 mt-1">
            Персональные умные рекомендации на основе вашего списка и предпочтений
          </p>
        </div>
      </div>

      {/* Mood Selector Pills */}
      <div className="flex items-center gap-2 overflow-x-auto pb-1 no-scrollbar">
        <span className="text-xs font-bold text-slate-400 shrink-0">Настроение:</span>
        {['Эпичное и захватывающее', 'Уютное и милое', 'Тёмное и мрачное', 'Смешное', 'Заставляющее думать'].map((m) => (
          <button
            key={m}
            onClick={() => setMood(m)}
            className={`px-3 py-1.5 rounded-full text-xs font-semibold whitespace-nowrap transition-colors ${
              mood === m
                ? 'bg-indigo-600 text-white'
                : 'bg-white dark:bg-slate-900 text-slate-600 dark:text-slate-300 border border-slate-200 dark:border-slate-800 hover:bg-slate-100'
            }`}
          >
            {m}
          </button>
        ))}
      </div>

      {/* Suggested Quick Prompts */}
      <div className="flex flex-wrap gap-2">
        {SUGGESTED_PROMPTS.map((sp) => (
          <button
            key={sp}
            onClick={() => handleSend(sp)}
            className="text-xs px-3 py-1.5 rounded-xl bg-slate-100 dark:bg-slate-800/80 text-slate-700 dark:text-slate-300 hover:bg-slate-200 dark:hover:bg-slate-800 border border-slate-200 dark:border-slate-700 transition-colors flex items-center gap-1.5"
          >
            <Zap className="w-3 h-3 text-indigo-500" />
            <span>{sp}</span>
          </button>
        ))}
      </div>

      {/* Chat Messages Log */}
      <div className="p-4 sm:p-6 rounded-3xl bg-white dark:bg-slate-900 border border-slate-200 dark:border-slate-800 min-h-[380px] max-h-[500px] overflow-y-auto space-y-4 shadow-sm">
        {messages.map((msg, idx) => (
          <div
            key={idx}
            className={`flex items-start gap-3 ${
              msg.sender === 'user' ? 'flex-row-reverse' : ''
            }`}
          >
            <div
              className={`w-9 h-9 rounded-2xl flex items-center justify-center shrink-0 ${
                msg.sender === 'user'
                  ? 'bg-indigo-600 text-white'
                  : 'bg-slate-800 text-indigo-400 border border-slate-700'
              }`}
            >
              {msg.sender === 'user' ? <User className="w-5 h-5" /> : <Bot className="w-5 h-5" />}
            </div>

            <div
              className={`max-w-[85%] p-4 rounded-2xl text-xs sm:text-sm leading-relaxed whitespace-pre-line shadow-sm ${
                msg.sender === 'user'
                  ? 'bg-indigo-600 text-white rounded-tr-none'
                  : 'bg-slate-100 dark:bg-slate-800 text-slate-800 dark:text-slate-100 rounded-tl-none border border-slate-200/60 dark:border-slate-700/60'
              }`}
            >
              {msg.text}
            </div>
          </div>
        ))}

        {loading && (
          <div className="flex items-center gap-3 text-slate-400 text-xs italic">
            <div className="w-8 h-8 rounded-2xl bg-indigo-600/20 flex items-center justify-center animate-pulse">
              <Bot className="w-4 h-4 text-indigo-500" />
            </div>
            <span>AI анализирует библиотеку и подбирает аниме...</span>
          </div>
        )}
      </div>

      {/* Prompt Input Form */}
      <form
        onSubmit={(e) => {
          e.preventDefault();
          handleSend();
        }}
        className="flex items-center gap-2"
      >
        <input
          type="text"
          value={prompt}
          onChange={(e) => setPrompt(e.target.value)}
          placeholder="Спроси у AI советника (например: Посоветуй топовый комедийный исекай)..."
          className="flex-1 px-4 py-3 text-sm rounded-2xl bg-white dark:bg-slate-900 border border-slate-200 dark:border-slate-800 text-slate-900 dark:text-slate-100 placeholder-slate-400 focus:outline-none focus:ring-2 focus:ring-indigo-500 shadow-sm"
        />
        <button
          type="submit"
          disabled={loading || !prompt.trim()}
          className="px-5 py-3 rounded-2xl bg-indigo-600 hover:bg-indigo-500 disabled:opacity-50 text-white font-bold text-sm shadow-md flex items-center gap-2 transition-all active:scale-95"
        >
          <span>Отправить</span>
          <Send className="w-4 h-4" />
        </button>
      </form>

    </div>
  );
};
