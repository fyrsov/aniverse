'use client';

import React, { useState } from 'react';
import Image from 'next/image';
import {
  X, Star, Heart, Bell, BellOff, Play, Check, Plus, Minus, Share2, MessageSquare,
  ThumbsUp, AlertTriangle, Tv, Award, Calendar, Film, ShieldCheck
} from 'lucide-react';
import { Anime, UserAnimeItem, WatchStatus, Review } from '@/lib/types';
import { SocialShareModal } from './SocialShareModal';

interface AnimeModalProps {
  anime: Anime | null;
  userItem?: UserAnimeItem;
  reviews: Review[];
  isOpen: boolean;
  onClose: () => void;
  onSaveUserItem: (item: UserAnimeItem) => void;
  onRemoveUserItem: (animeId: number) => void;
  onAddReview: (review: Omit<Review, 'id' | 'createdAt' | 'likesCount'>) => void;
  onToggleReviewLike: (reviewId: string) => void;
}

const WATCH_STATUS_OPTIONS: { status: WatchStatus; label: string; color: string }[] = [
  { status: 'watching', label: 'Смотрю', color: 'bg-emerald-600 hover:bg-emerald-500' },
  { status: 'completed', label: 'Просмотрено', color: 'bg-blue-600 hover:bg-blue-500' },
  { status: 'plan_to_watch', label: 'В планах', color: 'bg-purple-600 hover:bg-purple-500' },
  { status: 'on_hold', label: 'На паузе', color: 'bg-amber-600 hover:bg-amber-500' },
  { status: 'dropped', label: 'Брошено', color: 'bg-rose-600 hover:bg-rose-500' },
];

export const AnimeModal: React.FC<AnimeModalProps> = ({
  anime,
  userItem,
  reviews,
  isOpen,
  onClose,
  onSaveUserItem,
  onRemoveUserItem,
  onAddReview,
  onToggleReviewLike,
}) => {
  const [activeTab, setActiveTab] = useState<'overview' | 'reviews' | 'trailer'>('overview');
  const [isShareOpen, setIsShareOpen] = useState(false);

  // Review form state
  const [showReviewForm, setShowReviewForm] = useState(false);
  const [newReviewRating, setNewReviewRating] = useState(9);
  const [newReviewText, setNewReviewText] = useState('');
  const [newReviewAuthor, setNewReviewAuthor] = useState('Анимеман');
  const [newReviewPro, setNewReviewPro] = useState('');
  const [newReviewCon, setNewReviewCon] = useState('');
  const [newReviewSpoiler, setNewReviewSpoiler] = useState(false);

  if (!isOpen || !anime) return null;

  const displayTitle = anime.title_russian || anime.title;
  const animeReviews = reviews.filter((r) => r.animeId === anime.id);

  // Handle watch status change
  const handleStatusChange = (status: WatchStatus) => {
    const total = anime.episodes || 12;
    const initialWatched = status === 'completed' ? total : (userItem?.watchedEpisodes || 0);
    
    onSaveUserItem({
      animeId: anime.id,
      anime,
      status,
      watchedEpisodes: initialWatched,
      totalEpisodes: anime.episodes,
      userScore: userItem?.userScore || 0,
      notes: userItem?.notes || '',
      updatedAt: new Date().toISOString(),
      isFavorite: userItem?.isFavorite || false,
      subscribedNotifications: userItem?.subscribedNotifications || false
    });
  };

  // Handle episode change
  const handleEpisodeChange = (delta: number) => {
    const current = userItem?.watchedEpisodes || 0;
    const max = anime.episodes || 999;
    const nextWatched = Math.max(0, Math.min(max, current + delta));
    const isCompleted = anime.episodes ? nextWatched >= anime.episodes : false;

    onSaveUserItem({
      animeId: anime.id,
      anime,
      status: isCompleted ? 'completed' : (userItem?.status || 'watching'),
      watchedEpisodes: nextWatched,
      totalEpisodes: anime.episodes,
      userScore: userItem?.userScore || 0,
      notes: userItem?.notes || '',
      updatedAt: new Date().toISOString(),
      isFavorite: userItem?.isFavorite || false,
      subscribedNotifications: userItem?.subscribedNotifications || false
    });
  };

  // Handle Rating Score change
  const handleScoreChange = (score: number) => {
    if (!userItem) {
      handleStatusChange('watching');
    }
    onSaveUserItem({
      animeId: anime.id,
      anime,
      status: userItem?.status || 'watching',
      watchedEpisodes: userItem?.watchedEpisodes || 0,
      totalEpisodes: anime.episodes,
      userScore: score,
      notes: userItem?.notes || '',
      updatedAt: new Date().toISOString(),
      isFavorite: userItem?.isFavorite || false,
      subscribedNotifications: userItem?.subscribedNotifications || false
    });
  };

  // Handle Favorite toggle
  const handleToggleFav = () => {
    const nextFav = !userItem?.isFavorite;
    onSaveUserItem({
      animeId: anime.id,
      anime,
      status: userItem?.status || 'plan_to_watch',
      watchedEpisodes: userItem?.watchedEpisodes || 0,
      totalEpisodes: anime.episodes,
      userScore: userItem?.userScore || 0,
      notes: userItem?.notes || '',
      updatedAt: new Date().toISOString(),
      isFavorite: nextFav,
      subscribedNotifications: userItem?.subscribedNotifications || false
    });
  };

  // Handle Notification toggle
  const handleToggleNotif = () => {
    const nextNotif = !userItem?.subscribedNotifications;
    onSaveUserItem({
      animeId: anime.id,
      anime,
      status: userItem?.status || 'watching',
      watchedEpisodes: userItem?.watchedEpisodes || 0,
      totalEpisodes: anime.episodes,
      userScore: userItem?.userScore || 0,
      notes: userItem?.notes || '',
      updatedAt: new Date().toISOString(),
      isFavorite: userItem?.isFavorite || false,
      subscribedNotifications: nextNotif
    });
  };

  // Submit custom review
  const handleSubmitReview = (e: React.FormEvent) => {
    e.preventDefault();
    if (!newReviewText.trim()) return;

    onAddReview({
      animeId: anime.id,
      animeTitle: displayTitle,
      authorName: newReviewAuthor.trim() || 'Пользователь',
      authorAvatar: 'https://images.unsplash.com/photo-1535713875002-d1d0cf377fde?q=80&w=120&auto=format&fit=crop',
      rating: newReviewRating,
      content: newReviewText,
      pros: newReviewPro ? [newReviewPro] : undefined,
      cons: newReviewCon ? [newReviewCon] : undefined,
      isSpoiler: newReviewSpoiler,
    });

    setNewReviewText('');
    setNewReviewPro('');
    setNewReviewCon('');
    setShowReviewForm(false);
  };

  return (
    <>
      <div className="fixed inset-0 z-50 flex items-center justify-center p-2 sm:p-4 bg-slate-950/80 backdrop-blur-md overflow-y-auto animate-fade-in">
        <div className="relative w-full max-w-4xl bg-white dark:bg-slate-900 rounded-3xl border border-slate-200 dark:border-slate-800 shadow-2xl overflow-hidden my-6">
          
          {/* Header Banner */}
          <div className="relative h-48 sm:h-64 w-full bg-slate-950 overflow-hidden">
            <Image
              src={anime.banner_url || anime.image_url}
              alt={displayTitle}
              fill
              unoptimized
              className="object-cover opacity-40 blur-sm scale-105"
            />
            <div className="absolute inset-0 bg-gradient-to-t from-white dark:from-slate-900 via-transparent to-black/60" />

            {/* Close Button */}
            <button
              onClick={onClose}
              className="absolute top-4 right-4 z-20 p-2 rounded-full bg-slate-950/60 text-white hover:bg-slate-900 transition-colors"
            >
              <X className="w-6 h-6" />
            </button>

            {/* Top Quick Actions */}
            <div className="absolute top-4 left-4 z-20 flex items-center gap-2">
              <button
                onClick={handleToggleFav}
                className={`flex items-center gap-1.5 px-3 py-1.5 rounded-full text-xs font-bold transition-all ${
                  userItem?.isFavorite
                    ? 'bg-rose-600 text-white'
                    : 'bg-slate-950/60 text-slate-200 hover:bg-slate-900'
                }`}
              >
                <Heart className={`w-4 h-4 ${userItem?.isFavorite ? 'fill-white' : ''}`} />
                <span>{userItem?.isFavorite ? 'В избранном' : 'В избранное'}</span>
              </button>

              <button
                onClick={handleToggleNotif}
                className={`flex items-center gap-1.5 px-3 py-1.5 rounded-full text-xs font-bold transition-all ${
                  userItem?.subscribedNotifications
                    ? 'bg-indigo-600 text-white'
                    : 'bg-slate-950/60 text-slate-200 hover:bg-slate-900'
                }`}
                title="Уведомлять о выходе новых серий"
              >
                {userItem?.subscribedNotifications ? <Bell className="w-4 h-4 fill-white" /> : <BellOff className="w-4 h-4" />}
                <span className="hidden sm:inline">
                  {userItem?.subscribedNotifications ? 'Уведомления ВКЛ' : 'Уведомления'}
                </span>
              </button>

              <button
                onClick={() => setIsShareOpen(true)}
                className="flex items-center gap-1.5 px-3 py-1.5 rounded-full bg-slate-950/60 text-slate-200 hover:bg-slate-900 text-xs font-bold transition-all"
              >
                <Share2 className="w-4 h-4" />
                <span className="hidden sm:inline">Поделиться</span>
              </button>
            </div>
          </div>

          {/* Modal Main Content Container */}
          <div className="px-4 sm:px-8 -mt-20 relative z-10 pb-8">
            
            {/* Top Hero Info Row */}
            <div className="flex flex-col sm:flex-row items-center sm:items-end gap-6 pb-6 border-b border-slate-200 dark:border-slate-800">
              {/* Poster Image */}
              <div className="relative w-36 h-52 sm:w-44 sm:h-64 shrink-0 rounded-2xl overflow-hidden border-4 border-white dark:border-slate-900 shadow-xl bg-slate-800">
                <Image
                  src={anime.image_url}
                  alt={displayTitle}
                  fill
                  unoptimized
                  className="object-cover"
                />
              </div>

              {/* Title & Metadata */}
              <div className="flex-1 text-center sm:text-left space-y-2">
                <h1 className="text-2xl sm:text-3xl font-extrabold text-slate-900 dark:text-white leading-tight">
                  {displayTitle}
                </h1>
                {anime.title && anime.title !== displayTitle && (
                  <p className="text-sm font-medium text-slate-500 dark:text-slate-400">
                    {anime.title} {anime.title_japanese ? `· ${anime.title_japanese}` : ''}
                  </p>
                )}

                {/* Score & Badges */}
                <div className="flex flex-wrap items-center justify-center sm:justify-start gap-2 pt-1">
                  <div className="flex items-center gap-1 px-3 py-1 rounded-xl bg-amber-500/10 border border-amber-500/30 text-amber-500 font-bold text-sm">
                    <Star className="w-4 h-4 fill-amber-500" />
                    <span>{anime.score || 'N/A'}</span>
                    <span className="text-xs text-slate-400 font-normal">
                      ({anime.scored_by ? anime.scored_by.toLocaleString() : 'MAL'})
                    </span>
                  </div>

                  <div className="px-3 py-1 rounded-xl bg-indigo-500/10 border border-indigo-500/30 text-indigo-600 dark:text-indigo-400 font-semibold text-xs flex items-center gap-1">
                    <Tv className="w-3.5 h-3.5" />
                    <span>{anime.type || 'TV'} · {anime.episodes ? `${anime.episodes} серий` : 'Онгоинг'}</span>
                  </div>

                  {anime.studio && (
                    <div className="px-3 py-1 rounded-xl bg-slate-100 dark:bg-slate-800 text-slate-700 dark:text-slate-300 font-semibold text-xs">
                      Студия: {anime.studio}
                    </div>
                  )}

                  {anime.status && (
                    <div className="px-3 py-1 rounded-xl bg-emerald-500/10 border border-emerald-500/30 text-emerald-600 dark:text-emerald-400 font-semibold text-xs">
                      {anime.status === 'Currently Airing' ? 'Выходит' : 'Завершен'}
                    </div>
                  )}
                </div>
              </div>
            </div>

            {/* Interactive User Watch Tracker Panel */}
            <div className="my-6 p-4 sm:p-5 rounded-2xl bg-slate-50 dark:bg-slate-800/60 border border-slate-200 dark:border-slate-700/80 space-y-4">
              <h3 className="text-xs font-bold uppercase tracking-wider text-slate-500 dark:text-slate-400 flex items-center gap-2">
                <ShieldCheck className="w-4 h-4 text-indigo-500" />
                <span>Отслеживание просмотра</span>
              </h3>

              {/* Status Select Buttons */}
              <div className="flex flex-wrap gap-2">
                {WATCH_STATUS_OPTIONS.map((opt) => {
                  const active = userItem?.status === opt.status;
                  return (
                    <button
                      key={opt.status}
                      onClick={() => handleStatusChange(opt.status)}
                      className={`flex items-center gap-1.5 px-3.5 py-2 rounded-xl text-xs font-bold transition-all shadow-sm ${
                        active
                          ? `${opt.color} text-white ring-2 ring-indigo-400`
                          : 'bg-white dark:bg-slate-900 text-slate-700 dark:text-slate-300 border border-slate-200 dark:border-slate-700 hover:bg-slate-100 dark:hover:bg-slate-800'
                      }`}
                    >
                      {active && <Check className="w-3.5 h-3.5" />}
                      <span>{opt.label}</span>
                    </button>
                  );
                })}

                {userItem && (
                  <button
                    onClick={() => onRemoveUserItem(anime.id)}
                    className="px-3 py-2 rounded-xl text-xs font-medium text-rose-500 hover:bg-rose-50 dark:hover:bg-rose-950/30 transition-colors ml-auto"
                  >
                    Удалить из списка
                  </button>
                )}
              </div>

              {/* Episodes Stepper & Personal Score */}
              <div className="grid grid-cols-1 md:grid-cols-2 gap-4 pt-2 border-t border-slate-200/60 dark:border-slate-700/60">
                
                {/* Episode Stepper */}
                <div className="flex flex-col gap-1.5">
                  <label className="text-xs font-medium text-slate-600 dark:text-slate-400 flex justify-between">
                    <span>Просмотрено серий:</span>
                    <span className="font-bold text-indigo-600 dark:text-indigo-400">
                      {userItem?.watchedEpisodes || 0} / {anime.episodes || '?'}
                    </span>
                  </label>

                  <div className="flex items-center gap-3">
                    <button
                      onClick={() => handleEpisodeChange(-1)}
                      className="p-2 rounded-xl bg-white dark:bg-slate-900 border border-slate-300 dark:border-slate-700 hover:bg-slate-100 dark:hover:bg-slate-800 text-slate-800 dark:text-slate-200 font-bold transition-colors"
                    >
                      <Minus className="w-4 h-4" />
                    </button>

                    {/* Progress Bar */}
                    <div className="flex-1 h-3 bg-slate-200 dark:bg-slate-700 rounded-full overflow-hidden">
                      <div
                        className="h-full bg-indigo-600 transition-all duration-300"
                        style={{
                          width: `${
                            anime.episodes
                              ? Math.min(100, ((userItem?.watchedEpisodes || 0) / anime.episodes) * 100)
                              : 50
                          }%`
                        }}
                      />
                    </div>

                    <button
                      onClick={() => handleEpisodeChange(1)}
                      className="p-2 rounded-xl bg-indigo-600 hover:bg-indigo-500 text-white font-bold transition-colors shadow-md"
                    >
                      <Plus className="w-4 h-4" />
                    </button>
                  </div>
                </div>

                {/* Personal Rating Score */}
                <div className="flex flex-col gap-1.5">
                  <label className="text-xs font-medium text-slate-600 dark:text-slate-400">
                    Ваша личная оценка:
                  </label>
                  <div className="flex items-center gap-1">
                    {[1, 2, 3, 4, 5, 6, 7, 8, 9, 10].map((star) => (
                      <button
                        key={star}
                        onClick={() => handleScoreChange(star)}
                        className={`p-1 rounded-md transition-transform hover:scale-110 ${
                          (userItem?.userScore || 0) >= star
                            ? 'text-amber-400'
                            : 'text-slate-300 dark:text-slate-700'
                        }`}
                        title={`Оценка ${star}/10`}
                      >
                        <Star className={`w-5 h-5 ${(userItem?.userScore || 0) >= star ? 'fill-amber-400' : ''}`} />
                      </button>
                    ))}
                    <span className="ml-2 font-bold text-sm text-amber-500">
                      {userItem?.userScore ? `${userItem.userScore}/10` : '—'}
                    </span>
                  </div>
                </div>

              </div>
            </div>

            {/* Navigation Tabs (Overview, Reviews, Trailer) */}
            <div className="flex border-b border-slate-200 dark:border-slate-800 my-4">
              <button
                onClick={() => setActiveTab('overview')}
                className={`py-3 px-5 text-sm font-bold border-b-2 transition-colors ${
                  activeTab === 'overview'
                    ? 'border-indigo-600 text-indigo-600 dark:text-indigo-400'
                    : 'border-transparent text-slate-500 hover:text-slate-800 dark:hover:text-slate-200'
                }`}
              >
                Обзор и Описание
              </button>

              <button
                onClick={() => setActiveTab('reviews')}
                className={`py-3 px-5 text-sm font-bold border-b-2 transition-colors flex items-center gap-2 ${
                  activeTab === 'reviews'
                    ? 'border-indigo-600 text-indigo-600 dark:text-indigo-400'
                    : 'border-transparent text-slate-500 hover:text-slate-800 dark:hover:text-slate-200'
                }`}
              >
                <MessageSquare className="w-4 h-4" />
                <span>Отзывы ({animeReviews.length})</span>
              </button>

              {anime.youtube_trailer_id && (
                <button
                  onClick={() => setActiveTab('trailer')}
                  className={`py-3 px-5 text-sm font-bold border-b-2 transition-colors flex items-center gap-2 ${
                    activeTab === 'trailer'
                      ? 'border-indigo-600 text-indigo-600 dark:text-indigo-400'
                      : 'border-transparent text-slate-500 hover:text-slate-800 dark:hover:text-slate-200'
                  }`}
                >
                  <Play className="w-4 h-4 fill-current text-rose-500" />
                  <span>Трейлер</span>
                </button>
              )}
            </div>

            {/* TAB 1: OVERVIEW */}
            {activeTab === 'overview' && (
              <div className="space-y-6 animate-fade-in">
                {/* Synopsis */}
                <div>
                  <h3 className="text-base font-bold text-slate-900 dark:text-white mb-2">
                    Сюжет
                  </h3>
                  <p className="text-sm text-slate-700 dark:text-slate-300 leading-relaxed whitespace-pre-line">
                    {anime.synopsis}
                  </p>
                </div>

                {/* Genre Tags */}
                <div>
                  <h4 className="text-xs font-bold uppercase tracking-wider text-slate-500 dark:text-slate-400 mb-2">
                    Жанры и теги
                  </h4>
                  <div className="flex flex-wrap gap-2">
                    {anime.genres.map((g) => (
                      <span
                        key={g}
                        className="px-3 py-1 rounded-xl text-xs font-semibold bg-indigo-100 dark:bg-indigo-950/60 text-indigo-700 dark:text-indigo-300 border border-indigo-200 dark:border-indigo-800"
                      >
                        {g}
                      </span>
                    ))}
                  </div>
                </div>

                {/* Information Grid */}
                <div className="grid grid-cols-2 sm:grid-cols-4 gap-4 p-4 rounded-2xl bg-slate-50 dark:bg-slate-800/40 text-xs">
                  <div>
                    <span className="text-slate-400 block">Период показа</span>
                    <span className="font-semibold text-slate-900 dark:text-slate-100">
                      {anime.aired_string || 'Неизвестно'}
                    </span>
                  </div>
                  <div>
                    <span className="text-slate-400 block">Сезон</span>
                    <span className="font-semibold text-slate-900 dark:text-slate-100 capitalize">
                      {anime.season} {anime.year}
                    </span>
                  </div>
                  <div>
                    <span className="text-slate-400 block">Возрастной рейтинг</span>
                    <span className="font-semibold text-slate-900 dark:text-slate-100">
                      {anime.rating || 'PG-13'}
                    </span>
                  </div>
                  <div>
                    <span className="text-slate-400 block">Ранг популярности</span>
                    <span className="font-semibold text-slate-900 dark:text-slate-100">
                      #{anime.rank || 'N/A'}
                    </span>
                  </div>
                </div>
              </div>
            )}

            {/* TAB 2: REVIEWS */}
            {activeTab === 'reviews' && (
              <div className="space-y-6 animate-fade-in">
                
                {/* Header & Write Review Button */}
                <div className="flex items-center justify-between">
                  <h3 className="text-base font-bold text-slate-900 dark:text-white">
                    Отзывы зрителей и рецензии
                  </h3>
                  <button
                    onClick={() => setShowReviewForm(!showReviewForm)}
                    className="px-4 py-2 rounded-xl bg-indigo-600 hover:bg-indigo-500 text-white font-bold text-xs shadow-md transition-colors"
                  >
                    {showReviewForm ? 'Отмена' : 'Написать отзыв'}
                  </button>
                </div>

                {/* Write Review Form */}
                {showReviewForm && (
                  <form onSubmit={handleSubmitReview} className="p-4 rounded-2xl bg-slate-50 dark:bg-slate-800/80 border border-slate-200 dark:border-slate-700 space-y-4">
                    <h4 className="font-bold text-sm text-slate-900 dark:text-white">
                      Ваша рецензия на &quot;{displayTitle}&quot;
                    </h4>

                    <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                      <div>
                        <label className="text-xs text-slate-500 block mb-1">Ваше имя</label>
                        <input
                          type="text"
                          value={newReviewAuthor}
                          onChange={(e) => setNewReviewAuthor(e.target.value)}
                          className="w-full px-3 py-1.5 text-xs rounded-xl bg-white dark:bg-slate-900 border border-slate-300 dark:border-slate-700 text-slate-900 dark:text-slate-100"
                        />
                      </div>

                      <div>
                        <label className="text-xs text-slate-500 block mb-1">Оценка (1-10)</label>
                        <select
                          value={newReviewRating}
                          onChange={(e) => setNewReviewRating(Number(e.target.value))}
                          className="w-full px-3 py-1.5 text-xs rounded-xl bg-white dark:bg-slate-900 border border-slate-300 dark:border-slate-700 text-slate-900 dark:text-slate-100"
                        >
                          {[10, 9, 8, 7, 6, 5, 4, 3, 2, 1].map((num) => (
                            <option key={num} value={num}>
                              {num} / 10 ⭐
                            </option>
                          ))}
                        </select>
                      </div>
                    </div>

                    <div>
                      <label className="text-xs text-slate-500 block mb-1">Текст рецензии</label>
                      <textarea
                        rows={3}
                        required
                        value={newReviewText}
                        onChange={(e) => setNewReviewText(e.target.value)}
                        placeholder="Поделитесь впечатлениями о сюжете, рисовке, персонажах..."
                        className="w-full px-3 py-2 text-xs rounded-xl bg-white dark:bg-slate-900 border border-slate-300 dark:border-slate-700 text-slate-900 dark:text-slate-100"
                      />
                    </div>

                    <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                      <div>
                        <label className="text-xs text-emerald-600 dark:text-emerald-400 block mb-1">Главный плюс (+)</label>
                        <input
                          type="text"
                          value={newReviewPro}
                          onChange={(e) => setNewReviewPro(e.target.value)}
                          placeholder="Например: Невероятная анимация"
                          className="w-full px-3 py-1.5 text-xs rounded-xl bg-white dark:bg-slate-900 border border-slate-300 dark:border-slate-700 text-slate-900 dark:text-slate-100"
                        />
                      </div>
                      <div>
                        <label className="text-xs text-rose-600 dark:text-rose-400 block mb-1">Главный минус (-)</label>
                        <input
                          type="text"
                          value={newReviewCon}
                          onChange={(e) => setNewReviewCon(e.target.value)}
                          placeholder="Например: Затянутые диалоги"
                          className="w-full px-3 py-1.5 text-xs rounded-xl bg-white dark:bg-slate-900 border border-slate-300 dark:border-slate-700 text-slate-900 dark:text-slate-100"
                        />
                      </div>
                    </div>

                    <div className="flex items-center gap-2">
                      <input
                        type="checkbox"
                        id="spoilerCheck"
                        checked={newReviewSpoiler}
                        onChange={(e) => setNewReviewSpoiler(e.target.checked)}
                        className="rounded text-purple-600"
                      />
                      <label htmlFor="spoilerCheck" className="text-xs text-slate-600 dark:text-slate-400">
                        Содержит спойлеры к сюжету
                      </label>
                    </div>

                    <button
                      type="submit"
                      className="w-full py-2.5 rounded-xl bg-emerald-600 hover:bg-emerald-500 text-white font-bold text-xs shadow-md transition-colors"
                    >
                      Опубликовать рецензию
                    </button>
                  </form>
                )}

                {/* Review List */}
                {animeReviews.length === 0 ? (
                  <div className="text-center py-8 text-slate-400 text-xs">
                    Пока нет рецензий на этот тайтл. Будьте первым, кто оставит отзыв!
                  </div>
                ) : (
                  <div className="space-y-4">
                    {animeReviews.map((rev) => (
                      <div
                        key={rev.id}
                        className="p-4 rounded-2xl bg-slate-50 dark:bg-slate-800/40 border border-slate-200/80 dark:border-slate-800 space-y-2"
                      >
                        <div className="flex items-center justify-between">
                          <div className="flex items-center gap-2.5">
                            <div className="relative w-8 h-8 rounded-full overflow-hidden shrink-0">
                              <Image
                                src={rev.authorAvatar}
                                alt={rev.authorName}
                                fill
                                unoptimized
                                className="object-cover"
                              />
                            </div>
                            <div>
                              <span className="font-bold text-xs text-slate-900 dark:text-slate-100 block">
                                {rev.authorName}
                              </span>
                              <span className="text-[10px] text-slate-400">
                                {rev.createdAt}
                              </span>
                            </div>
                          </div>

                          <div className="flex items-center gap-1 font-bold text-xs text-amber-500 bg-amber-500/10 px-2.5 py-1 rounded-full">
                            <Star className="w-3.5 h-3.5 fill-amber-500" />
                            <span>{rev.rating}/10</span>
                          </div>
                        </div>

                        {rev.isSpoiler && (
                          <div className="px-3 py-1 rounded-lg bg-rose-500/10 text-rose-500 text-[11px] font-semibold flex items-center gap-1">
                            <AlertTriangle className="w-3.5 h-3.5" />
                            <span>Внимание! Сообщение содержит спойлеры</span>
                          </div>
                        )}

                        <p className="text-xs text-slate-700 dark:text-slate-300 leading-relaxed">
                          {rev.content}
                        </p>

                        {(rev.pros || rev.cons) && (
                          <div className="grid grid-cols-1 sm:grid-cols-2 gap-2 text-[11px] pt-1">
                            {rev.pros?.map((p, idx) => (
                              <span key={idx} className="text-emerald-600 dark:text-emerald-400 font-medium">
                                👍 + {p}
                              </span>
                            ))}
                            {rev.cons?.map((c, idx) => (
                              <span key={idx} className="text-rose-600 dark:text-rose-400 font-medium">
                                👎 - {c}
                              </span>
                            ))}
                          </div>
                        )}

                        <div className="flex justify-end pt-1">
                          <button
                            onClick={() => onToggleReviewLike(rev.id)}
                            className={`flex items-center gap-1.5 px-3 py-1 rounded-full text-[11px] font-semibold transition-colors ${
                              rev.userLiked
                                ? 'bg-purple-600 text-white'
                                : 'bg-slate-200 dark:bg-slate-700 text-slate-700 dark:text-slate-300 hover:bg-purple-100'
                            }`}
                          >
                            <ThumbsUp className="w-3 h-3" />
                            <span>{rev.likesCount}</span>
                          </button>
                        </div>
                      </div>
                    ))}
                  </div>
                )}
              </div>
            )}

            {/* TAB 3: TRAILER */}
            {activeTab === 'trailer' && anime.youtube_trailer_id && (
              <div className="animate-fade-in space-y-4">
                <div className="aspect-video w-full rounded-2xl overflow-hidden shadow-lg bg-black">
                  <iframe
                    src={`https://www.youtube-nocookie.com/embed/${anime.youtube_trailer_id}?autoplay=0`}
                    title="Anime Trailer"
                    allow="accelerometer; autoplay; clipboard-write; encrypted-media; gyroscope; picture-in-picture"
                    allowFullScreen
                    className="w-full h-full border-0"
                  />
                </div>
              </div>
            )}

          </div>
        </div>
      </div>

      {/* Share Modal Trigger */}
      <SocialShareModal
        anime={anime}
        userItem={userItem}
        isOpen={isShareOpen}
        onClose={() => setIsShareOpen(false)}
      />
    </>
  );
};
