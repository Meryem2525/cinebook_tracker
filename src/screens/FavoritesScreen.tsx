import React from "react";
import { useNavigation } from "@react-navigation/native";
import type { NativeStackNavigationProp } from "@react-navigation/native-stack";
import { FlatList, Pressable, StyleSheet, Text, View } from "react-native";
import { AppScreen } from "../components/AppScreen";
import { EmptyState } from "../components/States";
import { MediaCard } from "../components/MediaCard";
import { SectionHeader } from "../components/SectionHeader";
import { SegmentedControl } from "../components/SegmentedControl";
import { useFavorites } from "../features/favorites/FavoritesContext";
import { colors } from "../theme/colors";
import { radius, spacing } from "../theme/tokens";
import type { MediaKind } from "../types/media";
import type { RootStackParamList } from "../types/navigation";

type FavoritesNavigation = NativeStackNavigationProp<RootStackParamList>;
type FavoriteFilter = "all" | MediaKind;

const OPTIONS: Array<{ label: string; value: FavoriteFilter }> = [
  { label: "Tümü", value: "all" },
  { label: "Ekran", value: "screen" },
  { label: "Kitap", value: "book" },
];

export function FavoritesScreen() {
  const navigation = useNavigation<FavoritesNavigation>();
  const { favorites, clearFavorites } = useFavorites();
  const [filter, setFilter] = React.useState<FavoriteFilter>("all");

  const filteredFavorites = filter === "all" ? favorites : favorites.filter((item) => item.kind === filter);

  return (
    <AppScreen contentContainerStyle={styles.screen}>
      <SectionHeader
        eyebrow="Kişisel arşiv"
        title="Favori koleksiyonun"
        description="Favoriler cihazda kalıcı tutulur. Uygulama kapanıp açılsa da listen korunur."
      />
      <View style={styles.topRow}>
        <View style={styles.segmentContainer}>
          <SegmentedControl options={OPTIONS} value={filter} onChange={setFilter} />
        </View>
        {favorites.length > 0 ? (
          <Pressable style={({ pressed }) => [styles.clearButton, pressed && styles.pressed]} onPress={() => void clearFavorites()}>
            <Text style={styles.clearText}>Temizle</Text>
          </Pressable>
        ) : null}
      </View>

      {filteredFavorites.length === 0 ? (
        <View style={styles.emptyWrapper}>
          <EmptyState
            title="Henüz favori yok"
            message="Keşfet veya Ara ekranından beğendiğin film/dizi ve kitapları kalp ikonuyla ekle."
          />
        </View>
      ) : (
        <FlatList
          data={filteredFavorites}
          showsVerticalScrollIndicator={false}
          keyExtractor={(item) => item.id}
          contentContainerStyle={styles.listContent}
          renderItem={({ item }) => (
            <MediaCard item={item} variant="row" onPress={() => navigation.navigate("Detail", { item })} />
          )}
        />
      )}
    </AppScreen>
  );
}


const styles = StyleSheet.create({
  screen: {
    paddingBottom: 100,
  },
  topRow: {
    flexDirection: "row",
    alignItems: "center",
    gap: spacing.sm,
  },
  segmentContainer: {
    flex: 1,
  },
  clearButton: {
    paddingHorizontal: spacing.md,
    paddingVertical: spacing.md,
    borderRadius: radius.pill,
    backgroundColor: "rgba(255,92,122,0.13)",
    borderWidth: 1,
    borderColor: "rgba(255,92,122,0.32)",
  },
  clearText: {
    color: colors.danger,
    fontWeight: "900",
  },
  emptyWrapper: {
    marginTop: spacing.xl,
  },
  listContent: {
    paddingTop: spacing.lg,
    paddingBottom: 120,
  },
  pressed: {
    opacity: 0.8,
  },
});
