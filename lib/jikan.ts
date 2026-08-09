import { Anime, Review } from './types';

// Jikan API v4 Base URL
const JIKAN_BASE_URL = 'https://api.jikan.moe/v4';

// Genre mapping for Jikan IDs to names
export const GENRES_LIST = [
  'Экшен',
  'Приключения',
  'Комедия',
  'Драма',
  'Фэнтези',
  'Романтика',
  'Фантастика',
  'Слайс',
  'Спорт',
  'Триллер',
  'Сверхъестественное',
  'Мистика',
  'Школа',
  'Меха',
  'Психологическое',
];

export const GENRE_TRANSLATIONS: Record<string, string> = {
  Action: 'Экшен',
  Adventure: 'Приключения',
  Comedy: 'Комедия',
  Drama: 'Драма',
  Fantasy: 'Фэнтези',
  Romance: 'Романтика',
  'Sci-Fi': 'Фантастика',
  'Slice of Life': 'Слайс',
  Sports: 'Спорт',
  Suspense: 'Триллер',
  Supernatural: 'Сверхъестественное',
  Mystery: 'Мистика',
  'Award Winning': 'Награды',
  Horror: 'Ужасы',
  Psychological: 'Психологическое',
  Mecha: 'Меха',
  School: 'Школа',
};

// Rich offline / fallback database with full details, Russian titles, synopses, Youtube trailers
export const FALLBACK_ANIME: Anime[] = [
  {
    id: 52991,
    mal_id: 52991,
    title: "Frieren: Beyond Journey's End",
    title_japanese: '葬送のフリーレン',
    title_russian: 'Фрирен, провожающая в последний путь',
    image_url: 'https://cdn.myanimelist.net/images/anime/1015/138006.jpg',
    banner_url: 'https://images.unsplash.com/photo-1518709268805-4e9042af9f23?q=80&w=1200&auto=format&fit=crop',
    synopsis: 'После победы над Повелителем Демонов отряд героев распадается. Эльфийская волшебница Фрирен, осознавая быстротечность человеческой жизни, отправляется в новое путешествие, чтобы понять природу людских чувств и попрощаться с прошлым.',
    score: 9.32,
    scored_by: 420000,
    rank: 1,
    popularity: 15,
    status: 'Finished Airing',
    episodes: 28,
    aired_string: '29 Сен 2023 - 22 Мар 2024',
    airing_day: 'Fridays',
    season: 'Fall',
    year: 2023,
    genres: ['Фэнтези', 'Приключения', 'Драма'],
    studio: 'Madhouse',
    rating: 'PG-13',
    youtube_trailer_id: 'qgQunxD0qSk',
    type: 'TV'
  },
  {
    id: 5114,
    mal_id: 5114,
    title: 'Fullmetal Alchemist: Brotherhood',
    title_japanese: '鋼の錬金術師 FULLMETAL ALCHEMIST',
    title_russian: 'Стальной алхимик: Братство',
    image_url: 'https://cdn.myanimelist.net/images/anime/1208/94745.jpg',
    banner_url: 'https://images.unsplash.com/photo-1578632767115-351597cf2477?q=80&w=1200&auto=format&fit=crop',
    synopsis: 'Братья Эдвард и Альфонс Элрики платит ужасную цену за запретный ритуал человеческой трансмутации. Чтобы вернуть свои тела, они отправляются на поиски легендарного Философского камня, раскрывая мрачный заговор национального масштаба.',
    score: 9.10,
    scored_by: 2100000,
    rank: 2,
    popularity: 3,
    status: 'Finished Airing',
    episodes: 64,
    aired_string: '5 Апр 2009 - 4 Июл 2010',
    airing_day: 'Sundays',
    season: 'Spring',
    year: 2009,
    genres: ['Экшен', 'Приключения', 'Фэнтези', 'Драма'],
    studio: 'Bones',
    rating: 'R - 17+',
    youtube_trailer_id: '--IcmZkvL0Q',
    type: 'TV'
  },
  {
    id: 38524,
    mal_id: 38524,
    title: 'Attack on Titan Season 3 Part 2',
    title_japanese: '進撃の巨人 Season3 Part.2',
    title_russian: 'Атака титанов 3 часть 2',
    image_url: 'https://cdn.myanimelist.net/images/anime/1517/100633.jpg',
    banner_url: 'https://images.unsplash.com/photo-1563089145-599997674d42?q=80&w=1200&auto=format&fit=crop',
    synopsis: 'Разведкорпус отправляется в отчаянную операцию по отвоеванию стены Мария и секретного подвала в доме Эрена. Впереди их ждет ожесточенное сражение с Звероподобным, Бронированным и Колоссальным титанами.',
    score: 9.05,
    scored_by: 1500000,
    rank: 3,
    popularity: 8,
    status: 'Finished Airing',
    episodes: 10,
    aired_string: '29 Апр 2019 - 1 Июл 2019',
    airing_day: 'Mondays',
    season: 'Spring',
    year: 2019,
    genres: ['Экшен', 'Драма', 'Мистика', 'Психологическое'],
    studio: 'WIT Studio',
    rating: 'R - 17+',
    youtube_trailer_id: 'hKG431C8244',
    type: 'TV'
  },
  {
    id: 38000,
    mal_id: 38000,
    title: 'Demon Slayer: Kimetsu no Yaiba',
    title_japanese: '鬼滅の刃',
    title_russian: 'Клинок, рассекающий демонов',
    image_url: 'https://cdn.myanimelist.net/images/anime/1286/99889.jpg',
    synopsis: 'После жестокого нападения демона Тандзиро Камадо теряет семью, а его младшая сестра Нэдзуко превращается в демона. Тандзиро клянется стать истребителем демонов, чтобы найти лекарство для сестры.',
    score: 8.48,
    scored_by: 1800000,
    rank: 120,
    popularity: 5,
    status: 'Finished Airing',
    episodes: 26,
    aired_string: '6 Апр 2019 - 28 Сен 2019',
    airing_day: 'Saturdays',
    next_episode_date: '2026-08-15',
    season: 'Spring',
    year: 2019,
    genres: ['Экшен', 'Сверхъестественное', 'Фэнтези'],
    studio: 'ufotable',
    rating: 'R - 17+',
    youtube_trailer_id: 'VQGCKyvZIM4',
    type: 'TV'
  },
  {
    id: 40748,
    mal_id: 40748,
    title: 'Jujutsu Kaisen',
    title_japanese: '呪術廻戦',
    title_russian: 'Магическая битва',
    image_url: 'https://cdn.myanimelist.net/images/anime/1171/109222.jpg',
    synopsis: 'Старшеклассник Юдзи Итадори проглатывает проклятый палец могущественного Двуликого Сукуны, чтобы спасти друзей. Теперь он становится сосудом проклятия и поступает в Токийский магический колледж.',
    score: 8.60,
    scored_by: 1600000,
    rank: 80,
    popularity: 4,
    status: 'Finished Airing',
    episodes: 24,
    aired_string: '3 Окт 2020 - 27 Мар 2021',
    airing_day: 'Saturdays',
    season: 'Fall',
    year: 2020,
    genres: ['Экшен', 'Сверхъестественное', 'Школа'],
    studio: 'MAPPA',
    rating: 'R - 17+',
    youtube_trailer_id: '4A_X-Dvl0ws',
    type: 'TV'
  },
  {
    id: 52299,
    mal_id: 52299,
    title: 'Solo Leveling',
    title_japanese: '俺だけレベルアップな件',
    title_russian: 'Поднятие уровня в одиночку',
    image_url: 'https://cdn.myanimelist.net/images/anime/1101/139031.jpg',
    synopsis: 'Сон Джин-у — самый слабый охотник E-ранга. Попав в смертельное подземелье, он получает невероятную способность видения игрового интерфейса, позволяющую ему бесконечно повышать свой уровень.',
    score: 8.35,
    scored_by: 350000,
    rank: 180,
    popularity: 20,
    status: 'Currently Airing',
    episodes: 12,
    aired_string: '7 Янв 2024 - Наст. время',
    airing_day: 'Sundays',
    next_episode_date: '2026-08-10',
    season: 'Winter',
    year: 2024,
    genres: ['Экшен', 'Фэнтези', 'Приключения'],
    studio: 'A-1 Pictures',
    rating: 'R - 17+',
    youtube_trailer_id: '908e2fT-_L8',
    type: 'TV'
  },
  {
    id: 1535,
    mal_id: 1535,
    title: 'Death Note',
    title_japanese: 'デスノート',
    title_russian: 'Тетрадь смерти',
    image_url: 'https://cdn.myanimelist.net/images/anime/9/9444.jpg',
    synopsis: 'Гениальный школьник Лайт Ягами находит тетрадь, с помощью которой можно убить любого человека, зная его имя и лицо. Он решает очистить мир от преступности под псевдонимом Кира, но на его след выходит загадочный детектив L.',
    score: 8.62,
    scored_by: 2600000,
    rank: 70,
    popularity: 1,
    status: 'Finished Airing',
    episodes: 37,
    aired_string: '4 Окт 2006 - 27 Июн 2007',
    airing_day: 'Wednesdays',
    season: 'Fall',
    year: 2006,
    genres: ['Триллер', 'Мистика', 'Психологическое'],
    studio: 'Madhouse',
    rating: 'R - 17+',
    youtube_trailer_id: 'NlJZ-YgAt-c',
    type: 'TV'
  },
  {
    id: 44511,
    mal_id: 44511,
    title: 'Chainsaw Man',
    title_japanese: 'チェンソーマン',
    title_russian: 'Человек-бензопила',
    image_url: 'https://cdn.myanimelist.net/images/anime/1806/126216.jpg',
    synopsis: 'Дэндзи — нищий охотник на демонов, живущий с демоническим псом Почитой. Попав в ловушку и погибнув, Дэндзи сливается с Почитой и становится Человеком-бензопилой, после чего нанимается в Бюро общественной безопасности.',
    score: 8.51,
    scored_by: 980000,
    rank: 110,
    popularity: 9,
    status: 'Finished Airing',
    episodes: 12,
    aired_string: '12 Окт 2022 - 28 Дек 2022',
    airing_day: 'Tuesdays',
    season: 'Fall',
    year: 2022,
    genres: ['Экшен', 'Сверхъестественное', 'Ужасы'],
    studio: 'MAPPA',
    rating: 'R - 17+',
    youtube_trailer_id: 'v4yLeDt31lw',
    type: 'TV'
  },
  {
    id: 50265,
    mal_id: 50265,
    title: 'Spy x Family',
    title_japanese: 'SPY×FAMILY',
    title_russian: 'Семья шпиона',
    image_url: 'https://cdn.myanimelist.net/images/anime/1441/122795.jpg',
    synopsis: 'Секретный агент "Сумрак" должен создать фиктивную семью для предотвращения войны. Он женится на наемной убийце Йор и удочеряет девочку-телепата Аню, при этом никто из них не знает секретов друг друга.',
    score: 8.49,
    scored_by: 1100000,
    rank: 125,
    popularity: 11,
    status: 'Finished Airing',
    episodes: 12,
    aired_string: '9 Апр 2022 - 25 Июн 2022',
    airing_day: 'Saturdays',
    season: 'Spring',
    year: 2022,
    genres: ['Комедия', 'Экшен', 'Слайс'],
    studio: 'WIT Studio & CloverWorks',
    rating: 'PG-13',
    youtube_trailer_id: 'ofXigq9aIpo',
    type: 'TV'
  },
  {
    id: 52034,
    mal_id: 52034,
    title: 'Oshi no Ko',
    title_japanese: '【推しの子】',
    title_russian: 'Звёздное дитя',
    image_url: 'https://cdn.myanimelist.net/images/anime/1812/134736.jpg',
    synopsis: 'Врач-акушер Горо перерождается в ребенка своей любимой поп-идола Ай Хосино. Пройдя через трагические события японского шоу-бизнеса, он и его сестра-близнец решают раскрыть темную изнанку индустрии развлечений.',
    score: 8.68,
    scored_by: 650000,
    rank: 60,
    popularity: 18,
    status: 'Currently Airing',
    episodes: 11,
    aired_string: '12 Апр 2023 - Наст. время',
    airing_day: 'Wednesdays',
    next_episode_date: '2026-08-12',
    season: 'Spring',
    year: 2023,
    genres: ['Драма', 'Мистика', 'Психологическое'],
    studio: 'Doga Kobo',
    rating: 'PG-13',
    youtube_trailer_id: 'gR9G223X-zM',
    type: 'TV'
  },
  {
    id: 9253,
    mal_id: 9253,
    title: 'Steins;Gate',
    title_japanese: 'STEINS;GATE',
    title_russian: 'Врата Штейна',
    image_url: 'https://cdn.myanimelist.net/images/anime/1935/127974.jpg',
    synopsis: 'Эксцентричный ученый Ринтаро Окабэ случайно превращает микроволновую печь в устройство, способное отправлять электронные письма в прошлое, запуская цепь опасных временных парадоксов.',
    score: 9.07,
    scored_by: 1400000,
    rank: 4,
    popularity: 13,
    status: 'Finished Airing',
    episodes: 24,
    aired_string: '6 Апр 2011 - 28 Сен 2011',
    airing_day: 'Wednesdays',
    season: 'Spring',
    year: 2011,
    genres: ['Фантастика', 'Триллер', 'Психологическое'],
    studio: 'White Fox',
    rating: 'PG-13',
    youtube_trailer_id: '27OZc-ku6is',
    type: 'TV'
  },
  {
    id: 37521,
    mal_id: 37521,
    title: 'Vinland Saga',
    title_japanese: 'ヴィンランド・サガ',
    title_russian: 'Сага о Винланде',
    image_url: 'https://cdn.myanimelist.net/images/anime/1500/103005.jpg',
    synopsis: 'Юный Торфинн жаждет мести викингу Аскеладду, убившему его отца. Поступив в отряд Аскеладда, Торфинн участвует в кровопролитной войне за английский престол.',
    score: 8.73,
    scored_by: 850000,
    rank: 45,
    popularity: 25,
    status: 'Finished Airing',
    episodes: 24,
    aired_string: '8 Июл 2019 - 30 Дек 2019',
    airing_day: 'Mondays',
    season: 'Summer',
    year: 2019,
    genres: ['Экшен', 'Приключения', 'Драма'],
    studio: 'WIT Studio',
    rating: 'R - 17+',
    youtube_trailer_id: 'f8JrZ7Q_p-8',
    type: 'TV'
  }
];

// Fallback reviews sample
export const FALLBACK_REVIEWS: Review[] = [
  {
    id: 'rev-1',
    animeId: 52991,
    animeTitle: 'Фрирен, провожающая в последний путь',
    authorName: 'Otaku_Master',
    authorAvatar: 'https://images.unsplash.com/photo-1534528741775-53994a69daeb?q=80&w=120&auto=format&fit=crop',
    rating: 10,
    title: 'Шедевр современной анимации и повествования',
    content: 'Аниме поразило меня глубиной передачи времени и эмоциональных связей. Музыка Эвана Колла подчеркивает невероятно атмосферные пейзажи и меланхоличный тон.',
    pros: ['Анимация Madhouse', 'Саундтрек', 'Проработанные персонажи'],
    cons: ['Медленный темп в начале'],
    isSpoiler: false,
    createdAt: '2026-07-28',
    likesCount: 142
  },
  {
    id: 'rev-2',
    animeId: 5114,
    animeTitle: 'Стальной алхимик: Братство',
    authorName: 'AnimeCritic_RU',
    authorAvatar: 'https://images.unsplash.com/photo-1507003211169-0a1dd7228f2d?q=80&w=120&auto=format&fit=crop',
    rating: 10,
    title: 'Эталон идеального сёнена',
    content: 'Никаких филлеров, идеальный баланс драмы, юмора и экшена. Сюжет закрывает все сюжетные арки без единой дыры.',
    pros: ['Сюжетная целостность', 'Фантастические бои', 'Глубокие темы'],
    cons: ['Первые несколько серий торопливы'],
    isSpoiler: false,
    createdAt: '2026-08-01',
    likesCount: 98
  },
  {
    id: 'rev-3',
    animeId: 52299,
    animeTitle: 'Поднятие уровня в одиночку',
    authorName: 'ShadowHunter',
    authorAvatar: 'https://images.unsplash.com/photo-1500648767791-00dcc994a43e?q=80&w=120&auto=format&fit=crop',
    rating: 9,
    title: 'Динамичный и зрелищный экшен',
    content: 'Экшен от A-1 Pictures с музыкой Хироюки Савано держит в напряжении каждую секунду. Очень сочная картинка!',
    pros: ['Саундтрек Савано', 'Визуальные эффекты'],
    cons: ['Простой сюжет'],
    isSpoiler: false,
    createdAt: '2026-08-05',
    likesCount: 65
  }
];

// Helper mapping Jikan API response to internal Anime type
function mapJikanToAnime(item: any): Anime {
  const genres = item.genres?.map((g: any) => GENRE_TRANSLATIONS[g.name] || g.name) || [];
  
  // Clean synopsis
  let syn = item.synopsis || 'Описание отсутствует.';
  syn = syn.replace(/\[Written by MAL Rewrite\]/g, '').trim();

  return {
    id: item.mal_id,
    mal_id: item.mal_id,
    title: item.title,
    title_japanese: item.title_japanese || '',
    title_russian: item.title_japanese ? `${item.title}` : item.title,
    image_url: item.images?.jpg?.large_image_url || item.images?.jpg?.image_url || '',
    banner_url: item.trailer?.images?.maximum_image_url || item.images?.jpg?.large_image_url,
    synopsis: syn,
    score: item.score || 8.0,
    scored_by: item.scored_by || 0,
    rank: item.rank || undefined,
    popularity: item.popularity || undefined,
    status: item.status || 'Finished Airing',
    episodes: item.episodes || null,
    aired_string: item.aired?.string || '',
    airing_day: item.broadcast?.day || '',
    season: item.season || '',
    year: item.year || undefined,
    genres: genres.length > 0 ? genres : ['Аниме'],
    studio: item.studios?.[0]?.name || 'Неизвестно',
    rating: item.rating || 'PG-13',
    youtube_trailer_id: item.trailer?.youtube_id || undefined,
    type: item.type || 'TV'
  };
}

// Fetch Search / Popular Anime from Jikan with caching & offline fallbacks
export async function fetchAnimeList(params?: {
  q?: string;
  genre?: string;
  minScore?: number;
  status?: string;
  type?: string;
  page?: number;
}): Promise<Anime[]> {
  try {
    const queryParts: string[] = [];
    if (params?.q) queryParts.push(`q=${encodeURIComponent(params.q)}`);
    if (params?.minScore) queryParts.push(`min_score=${params.minScore}`);
    if (params?.status && params.status !== 'all') {
      const statusMap: Record<string, string> = { airing: 'airing', completed: 'complete', upcoming: 'upcoming' };
      if (statusMap[params.status]) queryParts.push(`status=${statusMap[params.status]}`);
    }
    if (params?.type && params.type !== 'all') queryParts.push(`type=${params.type.toLowerCase()}`);
    queryParts.push(`limit=24`);
    queryParts.push(`order_by=popularity`);

    const url = `${JIKAN_BASE_URL}/anime?${queryParts.join('&')}`;

    const controller = new AbortController();
    const timeoutId = setTimeout(() => controller.abort(), 4000); // 4 sec timeout

    const res = await fetch(url, { signal: controller.signal });
    clearTimeout(timeoutId);

    if (!res.ok) {
      throw new Error(`Jikan status ${res.status}`);
    }

    const data = await res.json();
    if (data.data && Array.isArray(data.data) && data.data.length > 0) {
      let results: Anime[] = data.data.map(mapJikanToAnime);

      // Client genre filter
      if (params?.genre && params.genre !== 'Все') {
        results = results.filter(a => a.genres.some(g => g.toLowerCase() === params.genre!.toLowerCase()));
      }
      return results;
    }
  } catch (err) {
    console.warn('Jikan API fetch error or timeout, using local fallback dataset:', err);
  }

  // Filter local fallback dataset
  let items = [...FALLBACK_ANIME];
  if (params?.q) {
    const qLower = params.q.toLowerCase();
    items = items.filter(a =>
      a.title.toLowerCase().includes(qLower) ||
      (a.title_russian && a.title_russian.toLowerCase().includes(qLower)) ||
      (a.title_japanese && a.title_japanese.toLowerCase().includes(qLower))
    );
  }
  if (params?.genre && params.genre !== 'Все') {
    items = items.filter(a => a.genres.includes(params.genre!));
  }
  if (params?.minScore) {
    items = items.filter(a => a.score >= params.minScore!);
  }
  if (params?.status && params.status !== 'all') {
    if (params.status === 'airing') items = items.filter(a => a.status === 'Currently Airing');
    if (params.status === 'completed') items = items.filter(a => a.status === 'Finished Airing');
  }

  return items;
}

// Fetch single anime detail
export async function fetchAnimeDetail(malId: number): Promise<Anime> {
  const local = FALLBACK_ANIME.find(a => a.mal_id === malId);
  try {
    const res = await fetch(`${JIKAN_BASE_URL}/anime/${malId}`);
    if (res.ok) {
      const data = await res.json();
      if (data.data) {
        const fetched = mapJikanToAnime(data.data);
        if (local?.title_russian) fetched.title_russian = local.title_russian;
        if (local?.synopsis) fetched.synopsis = local.synopsis;
        return fetched;
      }
    }
  } catch (err) {
    console.warn('Failed to fetch detail from Jikan, using local fallback:', err);
  }
  return local || FALLBACK_ANIME[0];
}

// Fetch airing schedule (ongoing anime)
export async function fetchSchedule(day?: string): Promise<Anime[]> {
  try {
    const url = day ? `${JIKAN_BASE_URL}/schedules?filter=${day.toLowerCase()}` : `${JIKAN_BASE_URL}/schedules`;
    const res = await fetch(url);
    if (res.ok) {
      const data = await res.json();
      if (data.data && Array.isArray(data.data)) {
        return data.data.map(mapJikanToAnime);
      }
    }
  } catch (err) {
    console.warn('Schedule fetch failed, using fallbacks:', err);
  }
  return FALLBACK_ANIME.filter(a => a.status === 'Currently Airing' || a.airing_day);
}
