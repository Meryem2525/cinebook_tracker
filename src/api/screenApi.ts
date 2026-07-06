import { requestJson } from "./client";
import type { MediaItem } from "../types/media";
import { getYear, stripHtml } from "../utils/text";

const TVMAZE_BASE_URL = "https://api.tvmaze.com";

type TVMazeShow = {
  id: number;
  url?: string;
  name: string;
  language?: string;
  genres?: string[];
  status?: string;
  premiered?: string;
  ended?: string | null;
  officialSite?: string | null;
  rating?: { average?: number | null };
  network?: { name?: string; country?: { name?: string } } | null;
  webChannel?: { name?: string; country?: { name?: string } } | null;
  image?: { medium?: string; original?: string } | null;
  summary?: string | null;
};

type TVMazeSearchResult = {
  score: number;
  show: TVMazeShow;
};

function mapShow(show: TVMazeShow, score?: number): MediaItem {
  const channel = show.network?.name ?? show.webChannel?.name;
  const year = getYear(show.premiered);
  const genres = show.genres?.slice(0, 4) ?? [];
  const meta = [
    year ? `${year} çıkışlı` : undefined,
    show.language,
    channel,
    show.status,
    typeof score === "number" ? `Eşleşme ${(score * 100).toFixed(0)}%` : undefined,
  ].filter(Boolean) as string[];

  return {
    id: `screen:${show.id}`,
    remoteId: String(show.id),
    kind: "screen",
    title: show.name,
    subtitle: [year, genres[0], channel].filter(Boolean).join(" • ") || "Ekran içeriği",
    description: stripHtml(show.summary),
    imageUrl: show.image?.original ?? show.image?.medium,
    year,
    rating: show.rating?.average ?? undefined,
    genres,
    sourceName: "TVMaze",
    sourceUrl: show.officialSite ?? show.url,
    meta,
  };
}

export const screenApi = {
  async getPopular(): Promise<MediaItem[]> {
    const shows = await requestJson<TVMazeShow[]>(`${TVMAZE_BASE_URL}/shows?page=1`);
    return shows.slice(0, 24).map((show) => mapShow(show));
  },

  async search(query: string): Promise<MediaItem[]> {
    const results = await requestJson<TVMazeSearchResult[]>(
      `${TVMAZE_BASE_URL}/search/shows?q=${encodeURIComponent(query)}`,
    );

    return results.slice(0, 30).map((result) => mapShow(result.show, result.score));
  },

  async getById(id: string): Promise<MediaItem> {
    const show = await requestJson<TVMazeShow>(`${TVMAZE_BASE_URL}/shows/${id}`);
    return mapShow(show);
  },
};
