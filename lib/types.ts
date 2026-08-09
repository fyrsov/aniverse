export type WatchStatus = 'watching' | 'completed' | 'plan_to_watch' | 'on_hold' | 'dropped';

export interface Genre {
  mal_id: number;
  name: string;
  russian_name?: string;
}

export interface Anime {
  id: number;
  mal_id: number;
  title: string;
  title_japanese?: string;
  title_russian?: string;
  image_url: string;
  banner_url?: string;
  synopsis: string;
  score: number;
  scored_by?: number;
  rank?: number;
  popularity?: number;
  status: 'Currently Airing' | 'Finished Airing' | 'Not yet aired' | string;
  episodes: number | null;
  aired_string?: string;
  airing_day?: string; // e.g. 'Mondays', 'Saturdays'
  next_episode_date?: string;
  season?: string;
  year?: number;
  genres: string[];
  studio?: string;
  rating?: string; // e.g., PG-13, R - 17+
  youtube_trailer_id?: string;
  type?: 'TV' | 'Movie' | 'OVA' | 'Special' | 'ONA';
}

export interface UserAnimeItem {
  animeId: number;
  anime: Anime;
  status: WatchStatus;
  watchedEpisodes: number;
  totalEpisodes: number | null;
  userScore: number; // 0 to 10
  notes: string;
  updatedAt: string;
  isFavorite: boolean;
  subscribedNotifications: boolean;
}

export interface Review {
  id: string;
  animeId: number;
  animeTitle: string;
  authorName: string;
  authorAvatar: string;
  rating: number; // 1-10
  title?: string;
  content: string;
  pros?: string[];
  cons?: string[];
  isSpoiler?: boolean;
  createdAt: string;
  likesCount: number;
  userLiked?: boolean;
}

export interface NotificationItem {
  id: string;
  animeId: number;
  animeTitle: string;
  animeImage: string;
  episodeNumber: number;
  message: string;
  time: string;
  isRead: boolean;
  type: 'episode_release' | 'recommendation' | 'system';
}

export interface FilterState {
  search: string;
  selectedGenres: string[];
  minScore: number;
  status: string; // 'all' | 'airing' | 'completed' | 'upcoming'
  type: string; // 'all' | 'TV' | 'Movie' | 'OVA'
  sortBy: 'popularity' | 'score' | 'title' | 'updated';
  sortOrder: 'asc' | 'desc';
}

export interface AppSettings {
  theme: 'dark' | 'light' | 'system';
  enableBrowserNotifications: boolean;
  autoSyncCloud: boolean;
  cloudSyncStatus: 'synced' | 'pending' | 'offline';
  lastSyncTime?: string;
}

export interface ExportData {
  version: string;
  exportedAt: string;
  userItems: Record<number, UserAnimeItem>;
  reviews: Review[];
  notifications: NotificationItem[];
  settings: AppSettings;
}
