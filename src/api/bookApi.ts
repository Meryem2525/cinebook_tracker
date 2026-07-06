import { requestJson } from "./client";
import type { MediaItem } from "../types/media";
import { compactText, getYear } from "../utils/text";

const OPEN_LIBRARY_BASE_URL = "https://openlibrary.org";

type OpenLibraryDoc = {
  key?: string;
  title?: string;
  author_name?: string[];
  first_publish_year?: number;
  cover_i?: number;
  subject?: string[];
  ratings_average?: number;
  edition_count?: number;
  first_sentence?: string[] | string;
  language?: string[];
};

type OpenLibrarySearchResponse = {
  numFound: number;
  docs: OpenLibraryDoc[];
};

function getFirstSentence(sentence?: string[] | string): string | undefined {
  if (Array.isArray(sentence)) return sentence[0];
  return sentence;
}

function mapBook(doc: OpenLibraryDoc): MediaItem {
  const key = doc.key ?? `/works/unknown-${encodeURIComponent(doc.title ?? "book")}`;
  const title = doc.title ?? "Başlıksız kitap";
  const authors = doc.author_name?.slice(0, 2) ?? [];
  const year = getYear(doc.first_publish_year);
  const genres = doc.subject?.slice(0, 4) ?? [];
  const coverUrl = doc.cover_i
    ? `https://covers.openlibrary.org/b/id/${doc.cover_i}-L.jpg`
    : undefined;
  const firstSentence = getFirstSentence(doc.first_sentence);
  const description = firstSentence
    ? compactText(firstSentence, 260)
    : `${title}${authors.length ? `, ${authors.join(", ")}` : ""} tarafından yazılmış bir kitaptır. Open Library verileriyle listelenir.`;

  const meta = [
    year ? `${year} ilk yayın` : undefined,
    authors.length ? authors.join(", ") : undefined,
    doc.edition_count ? `${doc.edition_count} baskı` : undefined,
    doc.language?.[0] ? `Dil: ${doc.language[0].toUpperCase()}` : undefined,
  ].filter(Boolean) as string[];

  return {
    id: `book:${key}`,
    remoteId: key,
    kind: "book",
    title,
    subtitle: [authors.join(", "), year].filter(Boolean).join(" • ") || "Kitap",
    description,
    imageUrl: coverUrl,
    year,
    rating: doc.ratings_average ? Number(doc.ratings_average.toFixed(1)) : undefined,
    genres,
    sourceName: "Open Library",
    sourceUrl: `${OPEN_LIBRARY_BASE_URL}${key}`,
    meta,
  };
}

async function searchOpenLibrary(query: string, limit = 30): Promise<MediaItem[]> {
  const params = new URLSearchParams({
    q: query,
    limit: String(limit),
    fields: [
      "key",
      "title",
      "author_name",
      "first_publish_year",
      "cover_i",
      "subject",
      "ratings_average",
      "edition_count",
      "first_sentence",
      "language",
    ].join(","),
  });

  const response = await requestJson<OpenLibrarySearchResponse>(
    `${OPEN_LIBRARY_BASE_URL}/search.json?${params.toString()}`,
  );

  return response.docs.map(mapBook).filter((book) => Boolean(book.title));
}

export const bookApi = {
  async getPopular(): Promise<MediaItem[]> {
    return searchOpenLibrary("popular fiction classics", 24);
  },

  async search(query: string): Promise<MediaItem[]> {
    return searchOpenLibrary(query, 30);
  },
};
