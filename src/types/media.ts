export type MediaKind = "screen" | "book";

export interface MediaItem {
  id: string;
  remoteId: string;
  kind: MediaKind;
  title: string;
  subtitle: string;
  description: string;
  imageUrl?: string;
  year?: string;
  rating?: number;
  genres: string[];
  sourceName: string;
  sourceUrl?: string;
  meta: string[];
}
