'use client';

import React, { useState } from 'react';
import { ListChecks, Search, Star, Plus, Check, Trash2, Download, Upload, Filter, Tv, Eye, CheckCircle2, Bookmark, Pause, AlertCircle } from 'lucide-react';
import { UserAnimeItem, WatchStatus, Anime } from '@/lib/types';
import { AnimeCard } from './AnimeCard';

interface MyListProps {
  userItems: Record<number, UserAnimeItem>;
  onSelectAnime: (anime: Anime) => void;
  onToggleFavorite: (anime: Anime, e: React.MouseEvent) => void;
  onQuickIncrementEpisode: (animeId: number, e: React.MouseEvent) => void;
  onOpenSettings: () => void;
}

const STATUS_TABS: { id: 'all' | WatchStatus; label: string; icon: any; color: string }[] = [
  { id: 'all', label: 'Все тайтлы', icon: ListChecks, color: 'text-purple-500' },
  { id: 'watching', label: 'Смотрю', icon: Eye, color: 'text-emerald-500' },
  { id: 'completed', label: 'Просмотрено', icon: CheckCircle2, color: 'text-blue-500' },
  { id: 'plan_to_watch', label: 'В планах', icon: Bookmark, color: 'text-purple-400' },
  { id: 'on_hold', label: 'На паузе', icon: Pause, color: 'text-amber-500' },
  { id: 'dropped', label: 'Брошено', icon: AlertCircle, color: 'text-rose-500' },
];

export const MyList: React.FC<MyListProps> = ({
  userItems,
  onSelectAnime,
  onToggleFavorite,
  onQuickIncrementEpisode,
  onOpenSettings,
}) => {
  const [activeStatus, setActiveStatus] = useState<'all' | WatchStatus>('all');
  const [filterSearch, setFilterSearch] = useState('');

  const itemList = Object.values(userItems);

  // Statistics
  const totalWatchedEpisodes = itemList.reduce((sum, item) => sum + item.watchedEpisodes, 0);
  const completedCount = itemList.filter(i => i.status === 'completed').length;
  const watchingCount = itemList.filter(i => i.status === 'watching').length;
  const scoredItems = itemList.filter(i => i.userScore > 0);
  const avgScore = scoredItems.length > 0
    ? (scoredItems.reduce((sum, i) => sum + i.userScore, 0) / scoredItems.length).toFixed(1)
    : '—';

  // Filter items
  const filteredItems = itemList.filter((item) => {
    if (activeStatus !== 'all' && item.status !== activeStatus) return false;
    if (filterSearch) {
      const q = filterSearch.toLowerCase();
      const title = item.anime.title_russian || item.anime.title;
      return title.toLowerCase().includes(q) || item.anime.genres.some(g => g.toLowerCase().includes(q));
    }
    return true;
  });

  return (
    <div className="space-y-6">
      
      {/* Header & Overall Stats Bar */}
      <div className="flex flex-col md:flex-row items-start md:items-center justify-between gap-4 p-6 rounded-3xl bg-slate-900 border border-slate-800 text-white shadow-xl">
        <div className="space-y-1">
          <div className="flex items-center gap-2">
            <ListChecks className="w-6 h-6 text-indigo-400" />
            <h2 className="text-2xl font-black tracking-tight">
              Мой Список Просмотра
            </h2>
          </div>
          <p className="text-xs text-slate-400">
            Всего в вашем списке {itemList.length} тайтлов. Все данные сохранены офлайн в браузере.
          </p>
        </div>

        {/* Stats Grid */}
        <div className="grid grid-cols-2 sm:grid-cols-4 gap-3 w-full md:w-auto">
          <div className="px-4 py-2.5 rounded-2xl bg-slate-800/80 border border-slate-700/60">
            <span className="text-[10px] uppercase font-bold text-slate-400 block">Смотрю</span>
            <span className="text-lg font-black text-emerald-400">{watchingCount}</span>
          </div>

          <div className="px-4 py-2.5 rounded-2xl bg-slate-800/80 border border-slate-700/60">
            <span className="text-[10px] uppercase font-bold text-slate-400 block">Завершено</span>
            <span className="text-lg font-black text-sky-400">{completedCount}</span>
          </div>

          <div className="px-4 py-2.5 rounded-2xl bg-slate-800/80 border border-slate-700/60">
            <span className="text-[10px] uppercase font-bold text-slate-400 block">Серий всего</span>
            <span className="text-lg font-black text-indigo-300">{totalWatchedEpisodes}</span>
          </div>

          <div className="px-4 py-2.5 rounded-2xl bg-slate-800/80 border border-slate-700/60">
            <span className="text-[10px] uppercase font-bold text-slate-400 block">Средний балл</span>
            <span className="text-lg font-black text-amber-300">⭐ {avgScore}</span>
          </div>
        </div>
      </div>

      {/* Filter Tabs & Local Search */}
      <div className="flex flex-col sm:flex-row items-center justify-between gap-4">
        
        {/* Tabs */}
        <div className="flex items-center gap-1.5 overflow-x-auto w-full sm:w-auto no-scrollbar py-1">
          {STATUS_TABS.map((tab) => {
            const count = tab.id === 'all'
              ? itemList.length
              : itemList.filter(i => i.status === tab.id).length;
            const Icon = tab.icon;
            const active = activeStatus === tab.id;

            return (
              <button
                key={tab.id}
                onClick={() => setActiveStatus(tab.id)}
                className={`flex items-center gap-2 px-3.5 py-2 rounded-xl text-xs font-bold whitespace-nowrap transition-all shadow-sm ${
                  active
                    ? 'bg-indigo-600 text-white'
                    : 'bg-white dark:bg-slate-900 text-slate-600 dark:text-slate-300 border border-slate-200 dark:border-slate-800 hover:bg-slate-100 dark:hover:bg-slate-800'
                }`}
              >
                <Icon className={`w-3.5 h-3.5 ${active ? 'text-white' : tab.color}`} />
                <span>{tab.label}</span>
                <span className={`px-1.5 py-0.2 rounded-full text-[10px] ${
                  active ? 'bg-indigo-700 text-white' : 'bg-slate-100 dark:bg-slate-800 text-slate-400'
                }`}>
                  {count}
                </span>
              </button>
            );
          })}
        </div>

        {/* Quick Search inside List & Backup Button */}
        <div className="flex items-center gap-2 w-full sm:w-auto">
          <div className="relative flex-1 sm:w-48">
            <Search className="absolute left-3 top-1/2 -translate-y-1/2 w-3.5 h-3.5 text-slate-400" />
            <input
              type="text"
              placeholder="Фильтр списка..."
              value={filterSearch}
              onChange={(e) => setFilterSearch(e.target.value)}
              className="w-full pl-9 pr-3 py-1.5 text-xs rounded-xl bg-white dark:bg-slate-900 border border-slate-200 dark:border-slate-800 text-slate-900 dark:text-slate-100 placeholder-slate-400 focus:outline-none focus:ring-2 focus:ring-purple-500"
            />
          </div>

          <button
            onClick={onOpenSettings}
            className="flex items-center gap-1.5 px-3 py-1.5 rounded-xl bg-slate-100 dark:bg-slate-800 text-slate-700 dark:text-slate-300 font-bold text-xs hover:bg-purple-50 dark:hover:bg-purple-950/40 border border-slate-200 dark:border-slate-700 transition-colors"
            title="Экспорт или импорт резервной копии"
          >
            <Download className="w-3.5 h-3.5 text-purple-500" />
            <span className="hidden sm:inline">Экспорт / Импорт</span>
          </button>
        </div>
      </div>

      {/* Grid of User Items */}
      {filteredItems.length === 0 ? (
        <div className="text-center py-16 px-4 bg-white dark:bg-slate-900/60 rounded-3xl border border-slate-200 dark:border-slate-800">
          <ListChecks className="w-12 h-12 text-slate-300 dark:text-slate-700 mx-auto mb-3" />
          <h3 className="text-base font-bold text-slate-800 dark:text-slate-200">
            В этой категории ничего не найдено
          </h3>
          <p className="text-xs text-slate-400 mt-1 max-w-sm mx-auto">
            {filterSearch ? 'Попробуйте изменить поисковый запрос.' : 'Перейдите в "Каталог" и добавьте интересующие аниме тайтлы.'}
          </p>
        </div>
      ) : (
        <div className="grid grid-cols-2 sm:grid-cols-3 md:grid-cols-4 lg:grid-cols-5 gap-4">
          {filteredItems.map((item) => (
            <AnimeCard
              key={item.animeId}
              anime={item.anime}
              userItem={item}
              onSelect={onSelectAnime}
              onToggleFavorite={onToggleFavorite}
              onQuickIncrementEpisode={onQuickIncrementEpisode}
            />
          ))}
        </div>
      )}

    </div>
  );
};
