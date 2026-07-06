import type { MediaItem } from "./media";

export type RootStackParamList = {
  MainTabs: undefined;
  Detail: { item: MediaItem };
};

export type MainTabParamList = {
  Home: undefined;
  Search: undefined;
  Favorites: undefined;
};
