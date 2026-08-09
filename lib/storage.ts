import { UserAnimeItem, Review, NotificationItem, AppSettings, ExportData, WatchStatus, Anime } from './types';
import { FALLBACK_REVIEWS, FALLBACK_ANIME } from './jikan';

const STORAGE_KEYS = {
  USER_ITEMS: 'aniverse_user_items_v1',
  REVIEWS: 'aniverse_reviews_v1',
  NOTIFICATIONS: 'aniverse_notifications_v1',
  SETTINGS: 'aniverse_settings_v1',
  CLOUD_SYNC: 'aniverse_cloud_sync_v1'
};

export const DEFAULT_SETTINGS: AppSettings = {
  theme: 'dark',
  enableBrowserNotifications: true,
  autoSyncCloud: true,
  cloudSyncStatus: 'synced',
  lastSyncTime: new Date().toISOString()
};

// Safe LocalStorage helpers
export function getStoredUserItems(): Record<number, UserAnimeItem> {
  if (typeof window === 'undefined') return {};
  try {
    const raw = localStorage.getItem(STORAGE_KEYS.USER_ITEMS);
    if (!raw) {
      // Seed default user list with 2 items for immediate rich feel
      const seed: Record<number, UserAnimeItem> = {
        52991: {
          animeId: 52991,
          anime: FALLBACK_ANIME[0],
          status: 'watching',
          watchedEpisodes: 18,
          totalEpisodes: 28,
          userScore: 10,
          notes: 'Потрясающая атмосфера и саундтрек!',
          updatedAt: new Date().toISOString(),
          isFavorite: true,
          subscribedNotifications: true
        },
        5114: {
          animeId: 5114,
          anime: FALLBACK_ANIME[1],
          status: 'completed',
          watchedEpisodes: 64,
          totalEpisodes: 64,
          userScore: 10,
          notes: 'Шедевр на все времена.',
          updatedAt: new Date().toISOString(),
          isFavorite: true,
          subscribedNotifications: false
        }
      };
      localStorage.setItem(STORAGE_KEYS.USER_ITEMS, JSON.stringify(seed));
      return seed;
    }
    return JSON.parse(raw);
  } catch (e) {
    console.error('Error reading stored user items:', e);
    return {};
  }
}

export function saveUserItem(item: UserAnimeItem) {
  if (typeof window === 'undefined') return;
  try {
    const current = getStoredUserItems();
    current[item.animeId] = {
      ...item,
      updatedAt: new Date().toISOString()
    };
    localStorage.setItem(STORAGE_KEYS.USER_ITEMS, JSON.stringify(current));
    triggerCloudSync();
  } catch (e) {
    console.error('Error saving user item:', e);
  }
}

export function removeUserItem(animeId: number) {
  if (typeof window === 'undefined') return;
  try {
    const current = getStoredUserItems();
    delete current[animeId];
    localStorage.setItem(STORAGE_KEYS.USER_ITEMS, JSON.stringify(current));
    triggerCloudSync();
  } catch (e) {
    console.error('Error removing user item:', e);
  }
}

// Reviews
export function getStoredReviews(): Review[] {
  if (typeof window === 'undefined') return FALLBACK_REVIEWS;
  try {
    const raw = localStorage.getItem(STORAGE_KEYS.REVIEWS);
    if (!raw) {
      localStorage.setItem(STORAGE_KEYS.REVIEWS, JSON.stringify(FALLBACK_REVIEWS));
      return FALLBACK_REVIEWS;
    }
    return JSON.parse(raw);
  } catch (e) {
    return FALLBACK_REVIEWS;
  }
}

export function saveReview(newReview: Omit<Review, 'id' | 'createdAt' | 'likesCount'>): Review {
  const reviews = getStoredReviews();
  const created: Review = {
    ...newReview,
    id: `rev-${Date.now()}`,
    createdAt: new Date().toISOString().split('T')[0],
    likesCount: 0,
    userLiked: false
  };
  const updated = [created, ...reviews];
  if (typeof window !== 'undefined') {
    localStorage.setItem(STORAGE_KEYS.REVIEWS, JSON.stringify(updated));
    triggerCloudSync();
  }
  return created;
}

export function toggleReviewLike(reviewId: string): Review[] {
  const reviews = getStoredReviews();
  const updated = reviews.map(r => {
    if (r.id === reviewId) {
      const userLiked = !r.userLiked;
      return {
        ...r,
        userLiked,
        likesCount: userLiked ? r.likesCount + 1 : Math.max(0, r.likesCount - 1)
      };
    }
    return r;
  });
  if (typeof window !== 'undefined') {
    localStorage.setItem(STORAGE_KEYS.REVIEWS, JSON.stringify(updated));
  }
  return updated;
}

// Notifications
export function getStoredNotifications(): NotificationItem[] {
  if (typeof window === 'undefined') return [];
  try {
    const raw = localStorage.getItem(STORAGE_KEYS.NOTIFICATIONS);
    if (!raw) {
      const defaultNotifs: NotificationItem[] = [
        {
          id: 'notif-1',
          animeId: 52299,
          animeTitle: 'Поднятие уровня в одиночку',
          animeImage: 'https://cdn.myanimelist.net/images/anime/1101/139031.jpg',
          episodeNumber: 13,
          message: 'Вышла новая 13-я серия!',
          time: '20 минут назад',
          isRead: false,
          type: 'episode_release'
        },
        {
          id: 'notif-2',
          animeId: 52034,
          animeTitle: 'Звёздное дитя',
          animeImage: 'https://cdn.myanimelist.net/images/anime/1812/134736.jpg',
          episodeNumber: 12,
          message: 'Анонсировано новое спешл-выпуск!',
          time: '2 часа назад',
          isRead: false,
          type: 'system'
        }
      ];
      localStorage.setItem(STORAGE_KEYS.NOTIFICATIONS, JSON.stringify(defaultNotifs));
      return defaultNotifs;
    }
    return JSON.parse(raw);
  } catch (e) {
    return [];
  }
}

export function markNotificationAsRead(id: string): NotificationItem[] {
  const notifs = getStoredNotifications();
  const updated = notifs.map(n => n.id === id ? { ...n, isRead: true } : n);
  if (typeof window !== 'undefined') {
    localStorage.setItem(STORAGE_KEYS.NOTIFICATIONS, JSON.stringify(updated));
  }
  return updated;
}

export function markAllNotificationsAsRead(): NotificationItem[] {
  const notifs = getStoredNotifications();
  const updated = notifs.map(n => ({ ...n, isRead: true }));
  if (typeof window !== 'undefined') {
    localStorage.setItem(STORAGE_KEYS.NOTIFICATIONS, JSON.stringify(updated));
  }
  return updated;
}

export function addNotification(notif: Omit<NotificationItem, 'id' | 'time' | 'isRead'>): NotificationItem {
  const notifs = getStoredNotifications();
  const newNotif: NotificationItem = {
    ...notif,
    id: `notif-${Date.now()}`,
    time: 'Только что',
    isRead: false
  };
  const updated = [newNotif, ...notifs];
  if (typeof window !== 'undefined') {
    localStorage.setItem(STORAGE_KEYS.NOTIFICATIONS, JSON.stringify(updated));
  }
  return newNotif;
}

// Settings
export function getStoredSettings(): AppSettings {
  if (typeof window === 'undefined') return DEFAULT_SETTINGS;
  try {
    const raw = localStorage.getItem(STORAGE_KEYS.SETTINGS);
    return raw ? { ...DEFAULT_SETTINGS, ...JSON.parse(raw) } : DEFAULT_SETTINGS;
  } catch (e) {
    return DEFAULT_SETTINGS;
  }
}

export function saveSettings(settings: AppSettings) {
  if (typeof window === 'undefined') return;
  try {
    localStorage.setItem(STORAGE_KEYS.SETTINGS, JSON.stringify(settings));
  } catch (e) {
    console.error('Failed to save settings:', e);
  }
}

// Cloud Sync Simulator
let syncTimeout: any = null;
export function triggerCloudSync() {
  if (typeof window === 'undefined') return;
  const settings = getStoredSettings();
  if (!settings.autoSyncCloud) return;

  saveSettings({
    ...settings,
    cloudSyncStatus: 'pending'
  });

  if (syncTimeout) clearTimeout(syncTimeout);
  syncTimeout = setTimeout(() => {
    saveSettings({
      ...settings,
      cloudSyncStatus: 'synced',
      lastSyncTime: new Date().toISOString()
    });
    // Dispatch custom event for UI updates
    window.dispatchEvent(new Event('aniverse_sync_updated'));
  }, 1200);
}

// Export / Import
export function exportDataToJSON(): string {
  const data: ExportData = {
    version: '1.0.0',
    exportedAt: new Date().toISOString(),
    userItems: getStoredUserItems(),
    reviews: getStoredReviews(),
    notifications: getStoredNotifications(),
    settings: getStoredSettings()
  };
  return JSON.stringify(data, null, 2);
}

export function importDataFromJSON(jsonString: string): { success: boolean; message: string } {
  try {
    const parsed = JSON.parse(jsonString) as ExportData;
    if (!parsed.userItems || typeof parsed.userItems !== 'object') {
      return { success: false, message: 'Неверный формат файла. Не найдены списки аниме.' };
    }

    if (typeof window !== 'undefined') {
      localStorage.setItem(STORAGE_KEYS.USER_ITEMS, JSON.stringify(parsed.userItems));
      if (parsed.reviews) localStorage.setItem(STORAGE_KEYS.REVIEWS, JSON.stringify(parsed.reviews));
      if (parsed.notifications) localStorage.setItem(STORAGE_KEYS.NOTIFICATIONS, JSON.stringify(parsed.notifications));
      if (parsed.settings) localStorage.setItem(STORAGE_KEYS.SETTINGS, JSON.stringify(parsed.settings));

      triggerCloudSync();
      window.dispatchEvent(new Event('aniverse_data_reloaded'));
    }

    const itemCount = Object.keys(parsed.userItems).length;
    return { success: true, message: `Успешно импортировано ${itemCount} тайтлов из резервной копии!` };
  } catch (e) {
    return { success: false, message: 'Ошибка при чтении файла JSON. Убедитесь, что файл не поврежден.' };
  }
}
