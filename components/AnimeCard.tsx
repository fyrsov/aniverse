'use client';

import React, { useState } from 'react';
import Image from 'next/image';
import { Star, Heart, Plus, Check, Play, Tv } from 'lucide-react';
import { Anime, UserAnimeItem, WatchStatus } from '@/lib/types';

interface AnimeCardProps {
  anime: Anime;
  userItem?: UserAnimeItem;
  onSelect: (anime: Anime) => void;
  onToggleFavorite: (anime: Anime, e: React.MouseEvent) => void;
  onQuickIncrementEpisode?: (animeId: number, e: React.MouseEvent) => void;
  onQuickStatusChange?: (anime: Anime, status: WatchStatus, e: React.MouseEvent) => void;
}

const WATCH_STATUS_LABEL: Record<WatchStatus, { label: string; color: string }> = {
  watching: { label: 'Смотрю', color: 'bg-emerald-500' },
  completed: { label: 'Просмотрено', color: 'bg-blue-500' },
  plan_to_watch: { label: 'В планах', color: 'bg-indigo-500' },
  on_hold: { label: 'На паузе', color: 'bg-amber-500' },
  dropped: { label: 'Брошено', color: 'bg-rose-500' }
};

export const AnimeCard: React.FC<AnimeCardProps> = ({
  anime,
  userItem,
  onSelect,
  onToggleFavorite,
  onQuickIncrementEpisode,
}) => {
  const isFav = userItem?.isFavorite;
  const isWatching = userItem?.status === 'watching';
  const displayTitle = anime.title_russian || anime.title;

  const [imgSrc, setImgSrc] = useState(anime.image_url);

  return (
    <div
      onClick={() => onSelect(anime)}
      className="group relative flex flex-col bg-white dark:bg-slate-900 rounded-2xl border border-slate-200 dark:border-slate-800 overflow-hidden shadow-sm hover:shadow-xl hover:border-indigo-500/60 transition-all duration-300 cursor-pointer anime-card-glow"
    >
      {/* Poster Image Container */}
      <div className="relative aspect-[3/4] w-full overflow-hidden bg-slate-200 dark:bg-slate-800">
        <Image
          src={imgSrc}
          alt={displayTitle}
          fill
          unoptimized
          className="object-cover group-hover:scale-105 transition-transform duration-500"
          onError={() => {
            setImgSrc('https://picsum.photos/seed/animefallback/400/600');
          }}
        />

        {/* Gradient Overlay */}
        <div className="absolute inset-0 bg-gradient-to-t from-slate-950/90 via-slate-950/20 to-transparent opacity-80 group-hover:opacity-90 transition-opacity" />

        {/* Top Badges */}
        <div className="absolute top-3 left-3 right-3 flex items-center justify-between gap-2 z-10">
          {/* Score */}
          <div className="flex items-center gap-1 px-2.5 py-1 rounded-full bg-slate-950/80 backdrop-blur-md border border-amber-500/30 text-amber-400 text-xs font-bold shadow-md">
            <Star className="w-3.5 h-3.5 fill-amber-400 text-amber-400" />
            <span>{anime.score ? anime.score.toFixed(1) : 'N/A'}</span>
          </div>

          {/* Favorite Button */}
          <button
            onClick={(e) => onToggleFavorite(anime, e)}
            className={`p-2 rounded-full backdrop-blur-md transition-all shadow-md ${
              isFav
                ? 'bg-rose-600 text-white scale-105'
                : 'bg-slate-950/60 hover:bg-slate-900 text-slate-300 hover:text-rose-400'
            }`}
            title={isFav ? 'Убрать из избранного' : 'Добавить в избранное'}
          >
            <Heart className={`w-4 h-4 ${isFav ? 'fill-white' : ''}`} />
          </button>
        </div>

        {/* User Watch Status Badge */}
        {userItem && (
          <div className="absolute top-12 left-3 z-10">
            <span className={`px-2.5 py-0.5 rounded-md text-[10px] font-bold text-white shadow-md ${WATCH_STATUS_LABEL[userItem.status].color}`}>
              {WATCH_STATUS_LABEL[userItem.status].label}
            </span>
          </div>
        )}

        {/* Bottom Poster Info (Quick Episode Stepper & Type) */}
        <div className="absolute bottom-3 left-3 right-3 flex items-center justify-between z-10 text-white">
          <div className="flex items-center gap-1.5 text-xs font-semibold text-slate-200 bg-slate-950/60 px-2 py-0.5 rounded-md backdrop-blur-sm">
            <Tv className="w-3.5 h-3.5 text-indigo-400" />
            <span>
              {anime.type || 'TV'} {anime.episodes ? `· ${anime.episodes} эп` : ''}
            </span>
          </div>

          {/* Quick +1 Episode Increment if Watching */}
          {userItem && isWatching && onQuickIncrementEpisode && (
            <button
              onClick={(e) => onQuickIncrementEpisode(anime.id, e)}
              className="flex items-center gap-1 px-2.5 py-1 rounded-lg bg-emerald-600 hover:bg-emerald-500 text-white text-xs font-bold shadow-lg transition-transform active:scale-95"
              title="Отметить еще 1 серию"
            >
              <Plus className="w-3.5 h-3.5" />
              <span>{userItem.watchedEpisodes} / {anime.episodes || '?'}</span>
            </button>
          )}
        </div>
      </div>

      {/* Content Section */}
      <div className="p-3.5 flex flex-col flex-1 justify-between gap-2">
        <div>
          <h3 className="font-bold text-sm text-slate-900 dark:text-slate-100 line-clamp-2 leading-snug group-hover:text-purple-600 dark:group-hover:text-purple-400 transition-colors">
            {displayTitle}
          </h3>
          {anime.title && anime.title !== displayTitle && (
            <p className="text-xs text-slate-500 dark:text-slate-400 line-clamp-1 mt-0.5">
              {anime.title}
            </p>
          )}
        </div>

        {/* Genre Tags */}
        <div className="flex flex-wrap gap-1 mt-1">
          {anime.genres.slice(0, 3).map((genre) => (
            <span
              key={genre}
              className="px-2 py-0.5 text-[10px] font-medium rounded-md bg-slate-100 dark:bg-slate-800 text-slate-600 dark:text-slate-300"
            >
              {genre}
            </span>
          ))}
        </div>
      </div>
    </div>
  );
};
