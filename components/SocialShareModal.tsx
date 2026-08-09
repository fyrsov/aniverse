'use client';

import React, { useState } from 'react';
import Image from 'next/image';
import { X, Send, Copy, Check, Share2, MessageCircle } from 'lucide-react';
import { Anime, UserAnimeItem } from '@/lib/types';

interface SocialShareModalProps {
  anime: Anime;
  userItem?: UserAnimeItem;
  isOpen: boolean;
  onClose: () => void;
}

export const SocialShareModal: React.FC<SocialShareModalProps> = ({
  anime,
  userItem,
  isOpen,
  onClose,
}) => {
  const [copied, setCopied] = useState(false);
  const [customComment, setCustomComment] = useState('Рекомендую посмотреть это потрясающее аниме!');

  if (!isOpen) return null;

  const displayTitle = anime.title_russian || anime.title;
  const pageUrl = typeof window !== 'undefined' ? window.location.href : 'https://aniverse.app';
  
  const shareText = `🔥 Смотрю "${displayTitle}" (${anime.score}★) в AniVerse!
${customComment}
Жанры: ${anime.genres.join(', ')}
${userItem?.userScore ? `Моя оценка: ${userItem.userScore}/10` : ''}

Смотри подробнее: ${pageUrl}`;

  const encodedText = encodeURIComponent(shareText);
  const encodedUrl = encodeURIComponent(pageUrl);
  const encodedTitle = encodeURIComponent(`Аниме: ${displayTitle}`);

  // Social URLs
  const socialLinks = [
    {
      name: 'Telegram',
      color: 'bg-sky-500 hover:bg-sky-600',
      icon: '✈️',
      url: `https://t.me/share/url?url=${encodedUrl}&text=${encodedText}`
    },
    {
      name: 'ВКонтакте',
      color: 'bg-blue-600 hover:bg-blue-700',
      icon: 'VK',
      url: `https://vk.com/share.php?url=${encodedUrl}&title=${encodedTitle}&comment=${encodedText}`
    },
    {
      name: 'WhatsApp',
      color: 'bg-emerald-500 hover:bg-emerald-600',
      icon: '💬',
      url: `https://api.whatsapp.com/send?text=${encodedText}`
    },
    {
      name: 'X (Twitter)',
      color: 'bg-slate-900 hover:bg-slate-800 dark:bg-slate-700',
      icon: '𝕏',
      url: `https://twitter.com/intent/tweet?text=${encodedText}`
    },
    {
      name: 'Reddit',
      color: 'bg-orange-600 hover:bg-orange-700',
      icon: '🤖',
      url: `https://reddit.com/submit?url=${encodedUrl}&title=${encodedTitle}`
    }
  ];

  const handleCopy = () => {
    navigator.clipboard.writeText(shareText);
    setCopied(true);
    setTimeout(() => setCopied(false), 2000);
  };

  const handleNativeShare = async () => {
    if (navigator.share) {
      try {
        await navigator.share({
          title: displayTitle,
          text: shareText,
          url: pageUrl
        });
      } catch (e) {
        console.log('Share canceled');
      }
    } else {
      handleCopy();
    }
  };

  return (
    <div className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-slate-950/80 backdrop-blur-sm animate-fade-in">
      <div className="relative w-full max-w-lg bg-white dark:bg-slate-900 rounded-3xl border border-slate-200 dark:border-slate-800 p-6 shadow-2xl overflow-hidden">
        
        {/* Header */}
        <div className="flex items-center justify-between pb-4 border-b border-slate-100 dark:border-slate-800">
          <div className="flex items-center gap-2">
            <Share2 className="w-5 h-5 text-indigo-500" />
            <h3 className="text-lg font-bold text-slate-900 dark:text-white">
              Поделиться с друзьями
            </h3>
          </div>
          <button
            onClick={onClose}
            className="p-1.5 rounded-full text-slate-400 hover:text-slate-600 dark:hover:text-slate-200 hover:bg-slate-100 dark:hover:bg-slate-800"
          >
            <X className="w-5 h-5" />
          </button>
        </div>

        {/* Anime Card Preview */}
        <div className="my-4 p-4 rounded-2xl bg-slate-50 dark:bg-slate-800/60 border border-slate-200/80 dark:border-slate-700/60 flex items-center gap-4">
          <div className="relative w-16 h-22 rounded-xl overflow-hidden shadow-md shrink-0 bg-slate-800">
            <Image
              src={anime.image_url}
              alt={displayTitle}
              fill
              unoptimized
              className="object-cover"
            />
          </div>
          <div className="flex-1 min-w-0">
            <h4 className="font-bold text-sm text-slate-900 dark:text-slate-100 truncate">
              {displayTitle}
            </h4>
            <p className="text-xs text-slate-500 dark:text-slate-400">
              ⭐ {anime.score} · {anime.genres.slice(0, 2).join(', ')}
            </p>

            {/* Custom Comment Input */}
            <div className="mt-2">
              <input
                type="text"
                value={customComment}
                onChange={(e) => setCustomComment(e.target.value)}
                placeholder="Добавьте ваш комментарий..."
                className="w-full px-2.5 py-1 text-xs rounded-lg bg-white dark:bg-slate-900 border border-slate-300 dark:border-slate-700 text-slate-800 dark:text-slate-200 focus:outline-none focus:ring-1 focus:ring-indigo-500"
              />
            </div>
          </div>
        </div>

        {/* Social Network Buttons Grid */}
        <div className="grid grid-cols-2 sm:grid-cols-3 gap-2.5 my-4">
          {socialLinks.map((s) => (
            <a
              key={s.name}
              href={s.url}
              target="_blank"
              rel="noopener noreferrer"
              className={`flex items-center justify-center gap-2 py-2.5 px-3 rounded-xl text-white font-semibold text-xs transition-transform active:scale-95 shadow-md ${s.color}`}
            >
              <span className="text-sm font-bold">{s.icon}</span>
              <span>{s.name}</span>
            </a>
          ))}
        </div>

        {/* Bottom Actions */}
        <div className="flex items-center gap-2 pt-3 border-t border-slate-100 dark:border-slate-800">
          <button
            onClick={handleCopy}
            className="flex-1 flex items-center justify-center gap-2 py-2.5 rounded-xl border border-slate-300 dark:border-slate-700 font-semibold text-xs text-slate-800 dark:text-slate-200 hover:bg-slate-100 dark:hover:bg-slate-800 transition-colors"
          >
            {copied ? (
              <>
                <Check className="w-4 h-4 text-emerald-500" />
                <span className="text-emerald-500">Скопировано!</span>
              </>
            ) : (
              <>
                <Copy className="w-4 h-4" />
                <span>Скопировать текст</span>
              </>
            )}
          </button>

          {typeof navigator !== 'undefined' && 'share' in navigator && (
            <button
              onClick={handleNativeShare}
              className="flex-1 flex items-center justify-center gap-2 py-2.5 rounded-xl bg-indigo-600 hover:bg-indigo-500 text-white font-semibold text-xs shadow-md transition-colors"
            >
              <Share2 className="w-4 h-4" />
              <span>Системное меню</span>
            </button>
          )}
        </div>

      </div>
    </div>
  );
};
