'use client';

import React, { useState, useEffect, useCallback } from 'react';
import {
  Compass, Search, Filter, Star, Heart, Sparkles, SlidersHorizontal, RefreshCw,
  Flame, Award, Layers, CheckCircle2, ListFilter, AlertCircle
} from 'lucide-react';

import { Anime, UserAnimeItem, Review, NotificationItem, AppSettings, WatchStatus } from '@/lib/types';
import { GENRES_LIST, fetchAnimeList } from '@/lib/jikan';
import {
  getStoredUserItems, saveUserItem, removeUserItem,
  getStoredReviews, saveReview, toggleReviewLike,
  getStoredNotifications, markNotificationAsRead, markAllNotificationsAsRead, addNotification,
  getStoredSettings, saveSettings
} from '@/lib/storage';

import { Navbar } from '@/components/Navbar';
import { AnimeCard } from '@/components/AnimeCard';
import { AnimeModal } from '@/components/AnimeModal';
import { MyList } from '@/components/MyList';
import { Schedule } from '@/components/Schedule';
import { AiAssistant } from '@/components/AiAssistant';
import { NotificationCenter } from '@/components/NotificationCenter';
import { SettingsModal } from '@/components/SettingsModal';

export default function HomePage() {
  // Navigation & UI States
  const [activeTab, setActiveTab] = useState<string>('catalog');
  const [searchQuery, setSearchQuery] = useState<string>('');
  const [selectedGenre, setSelectedGenre] = useState<string>('Все');
  const [minScore, setMinScore] = useState<number>(0);
  const [statusFilter, setStatusFilter] = useState<string>('all');
  const [typeFilter, setTypeFilter] = useState<string>('all');
  const [sortBy, setSortBy] = useState<'popularity' | 'score' | 'title'>('popularity');

  // Modal States
  const [selectedAnime, setSelectedAnime] = useState<Anime | null>(null);
  const [isNotifOpen, setIsNotifOpen] = useState(false);
  const [isSettingsOpen, setIsSettingsOpen] = useState(false);

  // Data States initialized with consistent SSR-safe defaults
  const [animeList, setAnimeList] = useState<Anime[]>([]);
  const [loading, setLoading] = useState<boolean>(true);
  const [userItems, setUserItems] = useState<Record<number, UserAnimeItem>>({});
  const [reviews, setReviews] = useState<Review[]>([]);
  const [notifications, setNotifications] = useState<NotificationItem[]>([]);
  const [settings, setSettings] = useState<AppSettings>({
    theme: 'dark',
    enableBrowserNotifications: true,
    autoSyncCloud: true,
    cloudSyncStatus: 'synced'
  });

  // Load local stored data after mount on client
  useEffect(() => {
    const timer = setTimeout(() => {
      setUserItems(getStoredUserItems());
      setReviews(getStoredReviews());
      setNotifications(getStoredNotifications());
      const initialSettings = getStoredSettings();
      setSettings(initialSettings);

      // Apply dark/light theme class to document element
      if (initialSettings.theme === 'dark') {
        document.documentElement.classList.add('dark');
      } else {
        document.documentElement.classList.remove('dark');
      }
    }, 0);

    // Custom sync/reload event listeners
    const handleSyncUpdate = () => setSettings(getStoredSettings());
    const handleDataReload = () => {
      setUserItems(getStoredUserItems());
      setReviews(getStoredReviews());
      setNotifications(getStoredNotifications());
      setSettings(getStoredSettings());
    };

    window.addEventListener('aniverse_sync_updated', handleSyncUpdate);
    window.addEventListener('aniverse_data_reloaded', handleDataReload);

    return () => {
      clearTimeout(timer);
      window.removeEventListener('aniverse_sync_updated', handleSyncUpdate);
      window.removeEventListener('aniverse_data_reloaded', handleDataReload);
    };
  }, []);

  // Fetch Anime list based on search/genre/filters with debounce
  const loadCatalog = useCallback(async () => {
    setLoading(true);
    const results = await fetchAnimeList({
      q: searchQuery,
      genre: selectedGenre,
      minScore: minScore,
      status: statusFilter,
      type: typeFilter
    });

    // Client sorting
    results.sort((a, b) => {
      if (sortBy === 'score') return b.score - a.score;
      if (sortBy === 'title') {
        const titleA = a.title_russian || a.title;
        const titleB = b.title_russian || b.title;
        return titleA.localeCompare(titleB);
      }
      return (a.rank || 999) - (b.rank || 999);
    });

    setAnimeList(results);
    setLoading(false);
  }, [searchQuery, selectedGenre, minScore, statusFilter, typeFilter, sortBy]);

  useEffect(() => {
    const timer = setTimeout(() => {
      loadCatalog();
    }, 300);
    return () => clearTimeout(timer);
  }, [loadCatalog]);

  // Handle User Item Update (Save watchlist item)
  const handleSaveUserItem = (item: UserAnimeItem) => {
    saveUserItem(item);
    setUserItems(getStoredUserItems());
  };

  // Handle Remove User Item
  const handleRemoveUserItem = (animeId: number) => {
    removeUserItem(animeId);
    setUserItems(getStoredUserItems());
  };

  // Quick Toggle Favorite
  const handleToggleFavorite = (anime: Anime, e: React.MouseEvent) => {
    e.stopPropagation();
    const existing = userItems[anime.id];
    const nextFav = !existing?.isFavorite;

    handleSaveUserItem({
      animeId: anime.id,
      anime,
      status: existing?.status || 'plan_to_watch',
      watchedEpisodes: existing?.watchedEpisodes || 0,
      totalEpisodes: anime.episodes,
      userScore: existing?.userScore || 0,
      notes: existing?.notes || '',
      updatedAt: new Date().toISOString(),
      isFavorite: nextFav,
      subscribedNotifications: existing?.subscribedNotifications || false
    });
  };

  // Quick +1 episode increment
  const handleQuickIncrementEpisode = (animeId: number, e: React.MouseEvent) => {
    e.stopPropagation();
    const item = userItems[animeId];
    if (!item) return;

    const max = item.anime.episodes || 999;
    const nextCount = Math.min(max, item.watchedEpisodes + 1);
    const isCompleted = item.anime.episodes ? nextCount >= item.anime.episodes : false;

    handleSaveUserItem({
      ...item,
      watchedEpisodes: nextCount,
      status: isCompleted ? 'completed' : item.status,
      updatedAt: new Date().toISOString()
    });
  };

  // Subscribe to episode releases
  const handleToggleNotification = (anime: Anime) => {
    const existing = userItems[anime.id];
    const nextSub = !existing?.subscribedNotifications;

    handleSaveUserItem({
      animeId: anime.id,
      anime,
      status: existing?.status || 'watching',
      watchedEpisodes: existing?.watchedEpisodes || 0,
      totalEpisodes: anime.episodes,
      userScore: existing?.userScore || 0,
      notes: existing?.notes || '',
      updatedAt: new Date().toISOString(),
      isFavorite: existing?.isFavorite || false,
      subscribedNotifications: nextSub
    });

    if (nextSub) {
      addNotification({
        animeId: anime.id,
        animeTitle: anime.title_russian || anime.title,
        animeImage: anime.image_url,
        episodeNumber: (existing?.watchedEpisodes || 0) + 1,
        message: 'Вы подписались на уведомления о выходе новых серий!',
        type: 'system'
      });
      setNotifications(getStoredNotifications());
    }
  };

  // Toggle Dark/Light Theme
  const handleToggleTheme = () => {
    const nextTheme = settings.theme === 'dark' ? 'light' : 'dark';
    const updated = { ...settings, theme: nextTheme as 'dark' | 'light' };
    setSettings(updated);
    saveSettings(updated);

    if (nextTheme === 'dark') {
      document.documentElement.classList.add('dark');
    } else {
      document.documentElement.classList.remove('dark');
    }
  };

  // Save Settings
  const handleSaveSettings = (newSettings: AppSettings) => {
    setSettings(newSettings);
    saveSettings(newSettings);
  };

  // Reset Data
  const handleResetData = () => {
    localStorage.clear();
    setUserItems({});
    setReviews([]);
    setNotifications([]);
    window.location.reload();
  };

  // Add Review
  const handleAddReview = (review: Omit<Review, 'id' | 'createdAt' | 'likesCount'>) => {
    saveReview(review);
    setReviews(getStoredReviews());
  };

  // Toggle Review Like
  const handleToggleReviewLike = (reviewId: string) => {
    const updated = toggleReviewLike(reviewId);
    setReviews(updated);
  };

  // Filter Favorites list
  const favoriteItems = Object.values(userItems).filter((item) => item.isFavorite);

  const unreadNotifCount = notifications.filter((n) => !n.isRead).length;

  return (
    <div className="min-h-screen bg-slate-50 dark:bg-[#0b0f19] text-slate-900 dark:text-slate-100 transition-colors">
      
      {/* Top Navbar */}
      <Navbar
        activeTab={activeTab}
        setActiveTab={setActiveTab}
        searchQuery={searchQuery}
        setSearchQuery={setSearchQuery}
        unreadNotifCount={unreadNotifCount}
        onOpenNotifs={() => setIsNotifOpen(true)}
        onOpenSettings={() => setIsSettingsOpen(true)}
        settings={settings}
        onToggleTheme={handleToggleTheme}
      />

      {/* Main App Container */}
      <main className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-6">
        
        {/* TAB 1: CATALOG / HOME */}
        {activeTab === 'catalog' && (
          <div className="space-y-6">
            
            {/* Hero Spotlight Banner */}
            <div className="relative rounded-3xl overflow-hidden bg-slate-900 border border-slate-800 text-white p-6 sm:p-10 shadow-xl">
              <div className="absolute inset-0 bg-[url('https://images.unsplash.com/photo-1578632767115-351597cf2477?q=80&w=1200&auto=format&fit=crop')] bg-cover bg-center opacity-15" />
              <div className="absolute inset-0 bg-slate-950/80" />

              <div className="relative z-10 max-w-2xl space-y-3">
                <div className="inline-flex items-center gap-2 px-3 py-1 rounded-full bg-indigo-500/10 border border-indigo-500/30 text-indigo-400 text-xs font-bold">
                  <Flame className="w-3.5 h-3.5 text-amber-400" />
                  <span>Популярный сезон 2026</span>
                </div>

                <h1 className="text-3xl sm:text-5xl font-extrabold tracking-tight leading-tight">
                  Открывайте Лучшее <span className="text-indigo-400">Аниме</span>
                </h1>

                <p className="text-sm text-slate-300 leading-relaxed">
                  Ищите среди тысяч тайтлов, отслеживайте прогресс просмотра серий, делитесь рекомендациями в соцсетях и используйте возможности AI.
                </p>

                <div className="flex flex-wrap items-center gap-3 pt-2">
                  <button
                    onClick={() => setActiveTab('ai')}
                    className="flex items-center gap-2 px-5 py-2.5 rounded-2xl bg-indigo-600 hover:bg-indigo-500 text-white font-bold text-xs shadow-md transition-transform active:scale-95"
                  >
                    <Sparkles className="w-4 h-4" />
                    <span>Подобрать через AI</span>
                  </button>

                  <button
                    onClick={() => setActiveTab('schedule')}
                    className="flex items-center gap-2 px-5 py-2.5 rounded-2xl bg-slate-800 hover:bg-slate-700 border border-slate-700 text-white font-bold text-xs transition-colors"
                  >
                    <span>Календарь серий</span>
                  </button>
                </div>
              </div>
            </div>

            {/* Filter & Genre Controls Bar */}
            <div className="p-4 sm:p-5 rounded-3xl bg-white dark:bg-slate-900 border border-slate-200 dark:border-slate-800 shadow-sm space-y-4">
              
              {/* Genre Pills */}
              <div className="flex items-center gap-1.5 overflow-x-auto pb-2 no-scrollbar">
                <button
                  onClick={() => setSelectedGenre('Все')}
                  className={`px-3.5 py-1.5 rounded-full text-xs font-bold whitespace-nowrap transition-all ${
                    selectedGenre === 'Все'
                      ? 'bg-purple-600 text-white shadow-md'
                      : 'bg-slate-100 dark:bg-slate-800 text-slate-700 dark:text-slate-300 hover:bg-slate-200'
                  }`}
                >
                  Все жанры
                </button>
                {GENRES_LIST.map((genre) => (
                  <button
                    key={genre}
                    onClick={() => setSelectedGenre(genre)}
                    className={`px-3.5 py-1.5 rounded-full text-xs font-bold whitespace-nowrap transition-all ${
                      selectedGenre === genre
                        ? 'bg-purple-600 text-white shadow-md'
                        : 'bg-slate-100 dark:bg-slate-800 text-slate-700 dark:text-slate-300 hover:bg-slate-200 dark:hover:bg-slate-700'
                    }`}
                  >
                    {genre}
                  </button>
                ))}
              </div>

              {/* Advanced Filter Controls Row */}
              <div className="grid grid-cols-2 sm:grid-cols-4 gap-3 pt-2 border-t border-slate-100 dark:border-slate-800 text-xs">
                
                {/* Min Score Filter */}
                <div>
                  <label className="text-slate-400 font-semibold block mb-1">Оценка критиков</label>
                  <select
                    value={minScore}
                    onChange={(e) => setMinScore(Number(e.target.value))}
                    className="w-full px-3 py-1.5 rounded-xl bg-slate-100 dark:bg-slate-800 text-slate-800 dark:text-slate-200 border border-transparent dark:border-slate-700 font-medium"
                  >
                    <option value={0}>Любая оценка</option>
                    <option value={9}>Выше 9.0 ⭐ (Шедевры)</option>
                    <option value={8}>Выше 8.0 ⭐ (Отличные)</option>
                    <option value={7}>Выше 7.0 ⭐ (Хорошие)</option>
                  </select>
                </div>

                {/* Status Filter */}
                <div>
                  <label className="text-slate-400 font-semibold block mb-1">Статус показа</label>
                  <select
                    value={statusFilter}
                    onChange={(e) => setStatusFilter(e.target.value)}
                    className="w-full px-3 py-1.5 rounded-xl bg-slate-100 dark:bg-slate-800 text-slate-800 dark:text-slate-200 border border-transparent dark:border-slate-700 font-medium"
                  >
                    <option value="all">Все статусы</option>
                    <option value="airing">Выходит сейчас</option>
                    <option value="completed">Завершен</option>
                  </select>
                </div>

                {/* Type Filter */}
                <div>
                  <label className="text-slate-400 font-semibold block mb-1">Формат</label>
                  <select
                    value={typeFilter}
                    onChange={(e) => setTypeFilter(e.target.value)}
                    className="w-full px-3 py-1.5 rounded-xl bg-slate-100 dark:bg-slate-800 text-slate-800 dark:text-slate-200 border border-transparent dark:border-slate-700 font-medium"
                  >
                    <option value="all">Все форматы</option>
                    <option value="TV">TV Сериал</option>
                    <option value="Movie">Фильм</option>
                    <option value="OVA">OVA / Спешл</option>
                  </select>
                </div>

                {/* Sort Order */}
                <div>
                  <label className="text-slate-400 font-semibold block mb-1">Сортировка</label>
                  <select
                    value={sortBy}
                    onChange={(e) => setSortBy(e.target.value as any)}
                    className="w-full px-3 py-1.5 rounded-xl bg-slate-100 dark:bg-slate-800 text-slate-800 dark:text-slate-200 border border-transparent dark:border-slate-700 font-medium"
                  >
                    <option value="popularity">По популярности</option>
                    <option value="score">По рейтингу MAL</option>
                    <option value="title">По алфавиту</option>
                  </select>
                </div>

              </div>
            </div>

            {/* Catalog Grid */}
            <div>
              <div className="flex items-center justify-between mb-4">
                <h2 className="text-lg font-bold text-slate-900 dark:text-white flex items-center gap-2">
                  <Compass className="w-5 h-5 text-purple-500" />
                  <span>
                    {searchQuery ? `Результаты поиска: "${searchQuery}"` : selectedGenre !== 'Все' ? `Жанр: ${selectedGenre}` : 'Каталог Аниме'}
                  </span>
                </h2>
                <span className="text-xs text-slate-400 font-medium">
                  {animeList.length} тайтлов
                </span>
              </div>

              {loading ? (
                <div className="grid grid-cols-2 sm:grid-cols-3 md:grid-cols-4 lg:grid-cols-6 gap-4">
                  {[1, 2, 3, 4, 5, 6, 7, 8, 9, 10, 11, 12].map((i) => (
                    <div key={i} className="aspect-[3/4] rounded-2xl bg-slate-200 dark:bg-slate-800 animate-pulse" />
                  ))}
                </div>
              ) : animeList.length === 0 ? (
                <div className="text-center py-16 bg-white dark:bg-slate-900 rounded-3xl border border-slate-200 dark:border-slate-800">
                  <p className="text-slate-400 text-sm">
                    По вашему запросу ничего не найдено. Попробуйте смягчить фильтры.
                  </p>
                </div>
              ) : (
                <div className="grid grid-cols-2 sm:grid-cols-3 md:grid-cols-4 lg:grid-cols-6 gap-4">
                  {animeList.map((anime) => (
                    <AnimeCard
                      key={anime.id}
                      anime={anime}
                      userItem={userItems[anime.id]}
                      onSelect={(a) => setSelectedAnime(a)}
                      onToggleFavorite={handleToggleFavorite}
                      onQuickIncrementEpisode={handleQuickIncrementEpisode}
                    />
                  ))}
                </div>
              )}
            </div>

          </div>
        )}

        {/* TAB 2: MY LIST */}
        {activeTab === 'mylist' && (
          <MyList
            userItems={userItems}
            onSelectAnime={(a) => setSelectedAnime(a)}
            onToggleFavorite={handleToggleFavorite}
            onQuickIncrementEpisode={handleQuickIncrementEpisode}
            onOpenSettings={() => setIsSettingsOpen(true)}
          />
        )}

        {/* TAB 3: FAVORITES */}
        {activeTab === 'favorites' && (
          <div className="space-y-6">
            <div className="p-6 rounded-3xl bg-slate-900 border border-slate-800 text-white shadow-xl flex items-center gap-3">
              <Heart className="w-8 h-8 text-rose-500 fill-rose-500 shrink-0" />
              <div>
                <h2 className="text-2xl font-black">Избранные Тайтлы</h2>
                <p className="text-xs text-slate-400 mt-0.5">
                  Ваши самые любимые сериалы и фильмы ({favoriteItems.length})
                </p>
              </div>
            </div>

            {favoriteItems.length === 0 ? (
              <div className="text-center py-16 bg-white dark:bg-slate-900 rounded-3xl border border-slate-200 dark:border-slate-800">
                <Heart className="w-12 h-12 text-slate-300 dark:text-slate-700 mx-auto mb-3" />
                <h3 className="font-bold text-base text-slate-800 dark:text-slate-200">
                  Список избранного пока пуст
                </h3>
                <p className="text-xs text-slate-400 mt-1">
                  Нажмите на иконку сердечка на карточке любого аниме, чтобы добавить его сюда.
                </p>
              </div>
            ) : (
              <div className="grid grid-cols-2 sm:grid-cols-3 md:grid-cols-4 lg:grid-cols-6 gap-4">
                {favoriteItems.map((item) => (
                  <AnimeCard
                    key={item.animeId}
                    anime={item.anime}
                    userItem={item}
                    onSelect={(a) => setSelectedAnime(a)}
                    onToggleFavorite={handleToggleFavorite}
                    onQuickIncrementEpisode={handleQuickIncrementEpisode}
                  />
                ))}
              </div>
            )}
          </div>
        )}

        {/* TAB 4: SCHEDULE */}
        {activeTab === 'schedule' && (
          <Schedule
            userItems={userItems}
            onSelectAnime={(a) => setSelectedAnime(a)}
            onToggleNotification={handleToggleNotification}
          />
        )}

        {/* TAB 5: AI ASSISTANT */}
        {activeTab === 'ai' && (
          <AiAssistant userItems={userItems} />
        )}

      </main>

      {/* Anime Details Modal */}
      <AnimeModal
        anime={selectedAnime}
        userItem={selectedAnime ? userItems[selectedAnime.id] : undefined}
        reviews={reviews}
        isOpen={!!selectedAnime}
        onClose={() => setSelectedAnime(null)}
        onSaveUserItem={handleSaveUserItem}
        onRemoveUserItem={handleRemoveUserItem}
        onAddReview={handleAddReview}
        onToggleReviewLike={handleToggleReviewLike}
      />

      {/* Notifications Drawer */}
      <NotificationCenter
        notifications={notifications}
        isOpen={isNotifOpen}
        onClose={() => setIsNotifOpen(false)}
        onMarkAsRead={(id) => {
          markNotificationAsRead(id);
          setNotifications(getStoredNotifications());
        }}
        onMarkAllAsRead={() => {
          markAllNotificationsAsRead();
          setNotifications(getStoredNotifications());
        }}
        onSelectAnimeById={(id) => {
          setIsNotifOpen(false);
          // find anime
          const found = animeList.find(a => a.id === id) || userItems[id]?.anime;
          if (found) setSelectedAnime(found);
        }}
      />

      {/* Settings & Backup Modal */}
      <SettingsModal
        settings={settings}
        isOpen={isSettingsOpen}
        onClose={() => setIsSettingsOpen(false)}
        onSaveSettings={handleSaveSettings}
        onResetData={handleResetData}
      />

    </div>
  );
}
