'use client';

import React, { useState, useEffect } from 'react';
import Image from 'next/image';
import { Calendar, Bell, BellOff, Clock, Tv, Play, ChevronRight } from 'lucide-react';
import { Anime, UserAnimeItem } from '@/lib/types';
import { fetchSchedule } from '@/lib/jikan';

interface ScheduleProps {
  userItems: Record<number, UserAnimeItem>;
  onSelectAnime: (anime: Anime) => void;
  onToggleNotification: (anime: Anime) => void;
}

const DAYS_OF_WEEK = [
  { id: 'monday', label: 'Понедельник', short: 'Пн' },
  { id: 'tuesday', label: 'Вторник', short: 'Вт' },
  { id: 'wednesday', label: 'Среда', short: 'Ср' },
  { id: 'thursday', label: 'Четверг', short: 'Чт' },
  { id: 'friday', label: 'Пятница', short: 'Пт' },
  { id: 'saturday', label: 'Суббота', short: 'Сб' },
  { id: 'sunday', label: 'Воскресенье', short: 'Вс' },
];

export const Schedule: React.FC<ScheduleProps> = ({
  userItems,
  onSelectAnime,
  onToggleNotification,
}) => {
  const [selectedDay, setSelectedDay] = useState('saturday');
  const [scheduleData, setScheduleData] = useState<Anime[]>([]);
  const [loading, setLoading] = useState(true);

  const handleDaySelect = (dayId: string) => {
    setSelectedDay(dayId);
    setLoading(true);
  };

  useEffect(() => {
    let isMounted = true;

    fetchSchedule(selectedDay).then((data) => {
      if (isMounted) {
        setScheduleData(data);
        setLoading(false);
      }
    });

    return () => {
      isMounted = false;
    };
  }, [selectedDay]);

  return (
    <div className="space-y-6">
      
      {/* Header Banner */}
      <div className="p-6 rounded-3xl bg-slate-900 border border-slate-800 text-white shadow-xl flex flex-col md:flex-row items-start md:items-center justify-between gap-4">
        <div>
          <div className="flex items-center gap-2">
            <Calendar className="w-6 h-6 text-indigo-400" />
            <h2 className="text-2xl font-black">Календарь Выхода Серий</h2>
          </div>
          <p className="text-xs text-slate-400 mt-1">
            Отслеживайте расписание онгоингов и подписывайтесь на уведомления о выходе новых серий!
          </p>
        </div>

        <div className="flex items-center gap-2 bg-slate-800/80 px-3.5 py-2 rounded-2xl border border-slate-700/60 text-xs font-semibold">
          <Clock className="w-4 h-4 text-amber-400" />
          <span>Часовой пояс: UTC+3 (Москва)</span>
        </div>
      </div>

      {/* Days of Week Tabs */}
      <div className="flex items-center gap-1.5 overflow-x-auto pb-2 no-scrollbar">
        {DAYS_OF_WEEK.map((day) => {
          const active = selectedDay === day.id;
          return (
            <button
              key={day.id}
              onClick={() => handleDaySelect(day.id)}
              className={`flex-1 min-w-[100px] py-3 px-4 rounded-2xl text-xs font-bold transition-all text-center border shadow-sm ${
                active
                  ? 'bg-indigo-600 text-white border-indigo-500 scale-105'
                  : 'bg-white dark:bg-slate-900 text-slate-700 dark:text-slate-300 border-slate-200 dark:border-slate-800 hover:bg-slate-100 dark:hover:bg-slate-800'
              }`}
            >
              <span className="block text-[10px] opacity-75 uppercase">{day.short}</span>
              <span className="text-sm block">{day.label}</span>
            </button>
          );
        })}
      </div>

      {/* Airing List */}
      {loading ? (
        <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
          {[1, 2, 3, 4].map((i) => (
            <div key={i} className="h-28 rounded-2xl bg-slate-200 dark:bg-slate-800 animate-pulse" />
          ))}
        </div>
      ) : scheduleData.length === 0 ? (
        <div className="text-center py-12 bg-white dark:bg-slate-900 rounded-3xl border border-slate-200 dark:border-slate-800">
          <p className="text-sm text-slate-500">
            В этот день нет зарегистрированных релизов.
          </p>
        </div>
      ) : (
        <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
          {scheduleData.map((anime) => {
            const displayTitle = anime.title_russian || anime.title;
            const userState = userItems[anime.id];
            const isSubbed = userState?.subscribedNotifications;

            return (
              <div
                key={anime.id}
                className="group p-4 rounded-2xl bg-white dark:bg-slate-900 border border-slate-200 dark:border-slate-800 hover:border-indigo-500 transition-all shadow-sm flex items-center gap-4 cursor-pointer"
                onClick={() => onSelectAnime(anime)}
              >
                <div className="relative w-16 h-22 rounded-xl overflow-hidden shadow-md shrink-0 bg-slate-800">
                  <Image
                    src={anime.image_url}
                    alt={displayTitle}
                    fill
                    unoptimized
                    className="object-cover group-hover:scale-105 transition-transform"
                  />
                </div>

                <div className="flex-1 min-w-0">
                  <div className="flex items-center gap-2 mb-1">
                    <span className="px-2 py-0.5 rounded-md bg-indigo-100 dark:bg-indigo-950 text-indigo-600 dark:text-indigo-300 font-bold text-[10px]">
                      ⭐ {anime.score || '8.0'}
                    </span>
                    <span className="text-[11px] text-slate-400 font-medium">
                      {anime.studio || 'Студия'}
                    </span>
                  </div>

                  <h3 className="font-bold text-sm text-slate-900 dark:text-slate-100 truncate group-hover:text-purple-500 transition-colors">
                    {displayTitle}
                  </h3>

                  <div className="flex items-center gap-2 mt-2 text-xs text-slate-500 dark:text-slate-400">
                    <Tv className="w-3.5 h-3.5 text-purple-400" />
                    <span>{anime.episodes ? `До ${anime.episodes} серий` : 'Новая серия сегодня'}</span>
                  </div>
                </div>

                {/* Subscription Toggle */}
                <button
                  onClick={(e) => {
                    e.stopPropagation();
                    onToggleNotification(anime);
                  }}
                  className={`p-3 rounded-2xl transition-all shadow-sm shrink-0 ${
                    isSubbed
                      ? 'bg-purple-600 text-white'
                      : 'bg-slate-100 dark:bg-slate-800 text-slate-400 hover:text-purple-500'
                  }`}
                  title={isSubbed ? 'Отписаться от серий' : 'Получать уведомления о новых сериях'}
                >
                  <Bell className={`w-5 h-5 ${isSubbed ? 'fill-white' : ''}`} />
                </button>
              </div>
            );
          })}
        </div>
      )}

    </div>
  );
};
