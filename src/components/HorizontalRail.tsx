import { FlatList, StyleSheet, View } from "react-native";
import type { MediaItem } from "../types/media";
import { MediaCard } from "./MediaCard";
import { ErrorState } from "./States";
import { SkeletonRail } from "./SkeletonRail";

type Props = {
  data?: MediaItem[];
  loading: boolean;
  error: boolean;
  onItemPress: (item: MediaItem) => void;
};

export function HorizontalRail({ data, loading, error, onItemPress }: Props) {
  if (loading) return <SkeletonRail />;
  if (error) return <ErrorState title="İçerikler yüklenemedi" message="Bağlantını kontrol edip tekrar deneyebilirsin." compact />;

  return (
    <View style={styles.wrapper}>
      <FlatList
        horizontal
        showsHorizontalScrollIndicator={false}
        data={data ?? []}
        keyExtractor={(item) => item.id}
        renderItem={({ item }) => <MediaCard item={item} onPress={() => onItemPress(item)} />}
      />
    </View>
  );
}

const styles = StyleSheet.create({
  wrapper: {
    marginRight: -16,
  },
});
