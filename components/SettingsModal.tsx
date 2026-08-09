'use client';

import React, { useState, useRef } from 'react';
import { X, Settings, Moon, Sun, Download, Upload, Cloud, RefreshCw, Bell, Shield, Trash2, CheckCircle, AlertTriangle } from 'lucide-react';
import { AppSettings } from '@/lib/types';
import { exportDataToJSON, importDataFromJSON, triggerCloudSync } from '@/lib/storage';

interface SettingsModalProps {
  settings: AppSettings;
  isOpen: boolean;
  onClose: () => void;
  onSaveSettings: (settings: AppSettings) => void;
  onResetData: () => void;
}

export const SettingsModal: React.FC<SettingsModalProps> = ({
  settings,
  isOpen,
  onClose,
  onSaveSettings,
  onResetData,
}) => {
  const [importStatus, setImportStatus] = useState<{ success?: boolean; message?: string }>({});
  const [showConfirmReset, setShowConfirmReset] = useState(false);
  const fileInputRef = useRef<HTMLInputElement>(null);

  if (!isOpen) return null;

  // Handle Download JSON Export
  const handleExport = () => {
    const jsonStr = exportDataToJSON();
    const blob = new Blob([jsonStr], { type: 'application/json' });
    const url = URL.createObjectURL(blob);
    const link = document.createElement('a');
    link.href = url;
    link.download = `aniverse_backup_${new Date().toISOString().split('T')[0]}.json`;
    document.body.appendChild(link);
    link.click();
    document.body.removeChild(link);
    URL.revokeObjectURL(url);
  };

  // Handle File Upload JSON Import
  const handleFileChange = (e: React.ChangeEvent<HTMLInputElement>) => {
    const file = e.target.files?.[0];
    if (!file) return;

    const reader = new FileReader();
    reader.onload = (event) => {
      const content = event.target?.result as string;
      if (content) {
        const result = importDataFromJSON(content);
        setImportStatus(result);
        setTimeout(() => setImportStatus({}), 5000);
      }
    };
    reader.readAsText(file);
  };

  // Request browser notification permission
  const handleRequestNotifications = async () => {
    if ('Notification' in window) {
      const perm = await Notification.requestPermission();
      if (perm === 'granted') {
        onSaveSettings({ ...settings, enableBrowserNotifications: true });
        new Notification('AniVerse', { body: 'Уведомления о выходах серий успешно включены!' });
      } else {
        onSaveSettings({ ...settings, enableBrowserNotifications: false });
      }
    }
  };

  return (
    <div className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-slate-950/80 backdrop-blur-md animate-fade-in">
      <div className="relative w-full max-w-xl bg-white dark:bg-slate-900 rounded-3xl border border-slate-200 dark:border-slate-800 p-6 shadow-2xl overflow-hidden my-6">
        
        {/* Header */}
        <div className="flex items-center justify-between pb-4 border-b border-slate-100 dark:border-slate-800">
          <div className="flex items-center gap-2">
            <Settings className="w-5 h-5 text-indigo-500" />
            <h3 className="font-bold text-lg text-slate-900 dark:text-white">
              Настройки и Резервное копирование
            </h3>
          </div>
          <button
            onClick={onClose}
            className="p-1.5 rounded-full text-slate-400 hover:text-slate-600 dark:hover:text-slate-200 hover:bg-slate-100 dark:hover:bg-slate-800"
          >
            <X className="w-5 h-5" />
          </button>
        </div>

        <div className="py-4 space-y-6 max-h-[70vh] overflow-y-auto">
          
          {/* SECTION 1: Theme & Visuals */}
          <div className="space-y-3">
            <h4 className="text-xs font-bold uppercase tracking-wider text-slate-400">
              Тема оформления
            </h4>
            <div className="grid grid-cols-2 gap-3">
              <button
                onClick={() => onSaveSettings({ ...settings, theme: 'dark' })}
                className={`flex items-center justify-center gap-2 p-3 rounded-2xl border text-xs font-bold transition-all ${
                  settings.theme === 'dark'
                    ? 'bg-indigo-600 text-white border-indigo-500'
                    : 'bg-slate-100 dark:bg-slate-800 text-slate-700 dark:text-slate-300 border-slate-200 dark:border-slate-700'
                }`}
              >
                <Moon className="w-4 h-4" />
                <span>Тёмная тема</span>
              </button>

              <button
                onClick={() => onSaveSettings({ ...settings, theme: 'light' })}
                className={`flex items-center justify-center gap-2 p-3 rounded-2xl border text-xs font-bold transition-all ${
                  settings.theme === 'light'
                    ? 'bg-indigo-600 text-white border-indigo-500'
                    : 'bg-slate-100 dark:bg-slate-800 text-slate-700 dark:text-slate-300 border-slate-200 dark:border-slate-700'
                }`}
              >
                <Sun className="w-4 h-4" />
                <span>Светлая тема</span>
              </button>
            </div>
          </div>

          {/* SECTION 2: Cloud Sync */}
          <div className="space-y-3 p-4 rounded-2xl bg-slate-50 dark:bg-slate-800/40 border border-slate-200 dark:border-slate-800">
            <div className="flex items-center justify-between">
              <div className="flex items-center gap-2">
                <Cloud className="w-5 h-5 text-sky-500" />
                <div>
                  <h4 className="text-xs font-bold text-slate-900 dark:text-white">
                    Синхронизация через Облако
                  </h4>
                  <p className="text-[11px] text-slate-400">
                    Автоматически сохраняет прогресс просмотра в зашифрованное хранилище
                  </p>
                </div>
              </div>

              <button
                onClick={() => {
                  triggerCloudSync();
                  onSaveSettings({ ...settings, cloudSyncStatus: 'pending' });
                }}
                className="px-3 py-1.5 rounded-xl bg-indigo-600 hover:bg-indigo-500 text-white font-bold text-xs flex items-center gap-1.5 shadow-sm"
              >
                <RefreshCw className="w-3.5 h-3.5" />
                <span>Синхронизировать</span>
              </button>
            </div>
          </div>

          {/* SECTION 3: Export & Import JSON Backup */}
          <div className="space-y-3">
            <h4 className="text-xs font-bold uppercase tracking-wider text-slate-400">
              Резервное копирование и Импорт
            </h4>

            {importStatus.message && (
              <div className={`p-3 rounded-xl text-xs font-semibold flex items-center gap-2 ${
                importStatus.success
                  ? 'bg-emerald-500/10 text-emerald-600 border border-emerald-500/30'
                  : 'bg-rose-500/10 text-rose-600 border border-rose-500/30'
              }`}>
                {importStatus.success ? <CheckCircle className="w-4 h-4" /> : <AlertTriangle className="w-4 h-4" />}
                <span>{importStatus.message}</span>
              </div>
            )}

            <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
              <button
                onClick={handleExport}
                className="flex items-center justify-center gap-2 py-3 px-4 rounded-2xl bg-slate-100 dark:bg-slate-800 hover:bg-indigo-50 dark:hover:bg-indigo-950/40 text-slate-800 dark:text-slate-200 font-bold text-xs border border-slate-200 dark:border-slate-700 transition-colors"
              >
                <Download className="w-4 h-4 text-indigo-500" />
                <span>Экспорт списка (JSON)</span>
              </button>

              <button
                onClick={() => fileInputRef.current?.click()}
                className="flex items-center justify-center gap-2 py-3 px-4 rounded-2xl bg-slate-100 dark:bg-slate-800 hover:bg-indigo-50 dark:hover:bg-indigo-950/40 text-slate-800 dark:text-slate-200 font-bold text-xs border border-slate-200 dark:border-slate-700 transition-colors"
              >
                <Upload className="w-4 h-4 text-emerald-500" />
                <span>Импорт из бэкапа</span>
              </button>
              <input
                type="file"
                ref={fileInputRef}
                onChange={handleFileChange}
                accept=".json"
                className="hidden"
              />
            </div>
          </div>

          {/* SECTION 4: Push Notifications */}
          <div className="space-y-3 p-4 rounded-2xl bg-slate-50 dark:bg-slate-800/40 border border-slate-200 dark:border-slate-800">
            <div className="flex items-center justify-between">
              <div className="flex items-center gap-2">
                <Bell className="w-5 h-5 text-pink-500" />
                <div>
                  <h4 className="text-xs font-bold text-slate-900 dark:text-white">
                    Браузерные push-уведомления
                  </h4>
                  <p className="text-[11px] text-slate-400">
                    Получать оповещения о выходе новых серий прямо на ПК/телефон
                  </p>
                </div>
              </div>

              <button
                onClick={handleRequestNotifications}
                className="px-3 py-1.5 rounded-xl bg-slate-200 dark:bg-slate-700 text-slate-800 dark:text-slate-200 font-bold text-xs hover:bg-purple-600 hover:text-white transition-colors"
              >
                {settings.enableBrowserNotifications ? 'Включены' : 'Включить'}
              </button>
            </div>
          </div>

          {/* SECTION 5: Danger Zone - Reset Data */}
          <div className="pt-4 border-t border-slate-100 dark:border-slate-800">
            {!showConfirmReset ? (
              <button
                onClick={() => setShowConfirmReset(true)}
                className="text-xs text-rose-500 font-semibold hover:underline flex items-center gap-1.5"
              >
                <Trash2 className="w-4 h-4" />
                <span>Сбросить данные приложения</span>
              </button>
            ) : (
              <div className="p-3 rounded-2xl bg-rose-500/10 border border-rose-500/30 space-y-2">
                <p className="text-xs text-rose-600 dark:text-rose-400 font-bold">
                  Вы уверены? Это действие очистит весь ваш список просмотра и отзывы!
                </p>
                <div className="flex gap-2">
                  <button
                    onClick={() => {
                      onResetData();
                      setShowConfirmReset(false);
                      onClose();
                    }}
                    className="px-3 py-1.5 rounded-xl bg-rose-600 text-white font-bold text-xs"
                  >
                    Да, удалить всё
                  </button>
                  <button
                    onClick={() => setShowConfirmReset(false)}
                    className="px-3 py-1.5 rounded-xl bg-slate-200 dark:bg-slate-800 text-slate-700 dark:text-slate-300 font-bold text-xs"
                  >
                    Отмена
                  </button>
                </div>
              </div>
            )}
          </div>

        </div>

      </div>
    </div>
  );
};
