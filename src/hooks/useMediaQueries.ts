import { useQuery } from "@tanstack/react-query";
import { bookApi } from "../api/bookApi";
import { screenApi } from "../api/screenApi";

export function usePopularScreens() {
  return useQuery({
    queryKey: ["screens", "popular"],
    queryFn: screenApi.getPopular,
  });
}

export function usePopularBooks() {
  return useQuery({
    queryKey: ["books", "popular"],
    queryFn: bookApi.getPopular,
  });
}

export function useSearchScreens(query: string, enabled: boolean) {
  return useQuery({
    queryKey: ["screens", "search", query],
    queryFn: () => screenApi.search(query),
    enabled,
  });
}

export function useSearchBooks(query: string, enabled: boolean) {
  return useQuery({
    queryKey: ["books", "search", query],
    queryFn: () => bookApi.search(query),
    enabled,
  });
}
