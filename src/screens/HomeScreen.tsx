import { CompositeNavigationProp, useNavigation } from "@react-navigation/native";
import type { BottomTabNavigationProp } from "@react-navigation/bottom-tabs";
import type { NativeStackNavigationProp } from "@react-navigation/native-stack";
import { LinearGradient } from "expo-linear-gradient";
import { Pressable, StyleSheet, Text, View } from "react-native";
import { AppScreen } from "../components/AppScreen";
import { HorizontalRail } from "../components/HorizontalRail";
import { SectionHeader } from "../components/SectionHeader";
import { StatCard } from "../components/StatCard";
import { useFavorites } from "../features/favorites/FavoritesContext";
import { usePopularBooks, usePopularScreens } from "../hooks/useMediaQueries";
import { colors } from "../theme/colors";
import { radius, spacing } from "../theme/tokens";
import type { MainTabParamList, RootStackParamList } from "../types/navigation";

type HomeNavigation = CompositeNavigationProp<
  BottomTabNavigationProp<MainTabParamList, "Home">,
  NativeStackNavigationProp<RootStackParamList>
>;

export function HomeScreen() {
  const navigation = useNavigation<HomeNavigation>();
  const screensQuery = usePopularScreens();
  const booksQuery = usePopularBooks();
  const { favorites } = useFavorites();

  const screenFavorites = favorites.filter((item) => item.kind === "screen").length;
  const bookFavorites = favorites.filter((item) => item.kind === "book").length;

  return (
    <AppScreen scroll>
      <LinearGradient colors={["rgba(139,92,246,0.95)", "rgba(35,216,171,0.55)"]} style={styles.hero}>
        <Text style={styles.kicker}>CINEBOOK TRACKER</Text>
        <Text style={styles.heroTitle}>İzleme ve okuma listeni tek yerde yönet.</Text>
        <Text style={styles.heroText}>
          API verileriyle keşfet, detaylara bak, favorilerine ekle ve portfolyo seviyesinde modern bir mobil uygulama sun.
        </Text>
        <Pressable style={({ pressed }) => [styles.heroButton, pressed && styles.pressed]} onPress={() => navigation.navigate("Search")}>
          <Text style={styles.heroButtonText}>Aşağı kaydır ve keşfet</Text>
        </Pressable>
      </LinearGradient>

      <View style={styles.statsRow}>
        <StatCard icon="heart" label="Toplam favori" value={favorites.length} />
        <StatCard icon="film" label="Ekran" value={screenFavorites} />
        <StatCard icon="book" label="Kitap" value={bookFavorites} />
      </View>

      <SectionHeader
        eyebrow="Sinematik keşif"
        title="Bugünün ekran seçkisi"
        description="TVMaze verilerinden gelen popüler ekran içerikleri. Kartları açıp detaylara bakabilirsin."
      />
      <HorizontalRail
        data={screensQuery.data}
        loading={screensQuery.isLoading}
        error={screensQuery.isError}
        onItemPress={(item) => navigation.navigate("Detail", { item })}
      />

      <SectionHeader
        eyebrow="Kitap rafı"
        title="Okuma listene aday kitaplar"
        description="Open Library arama verileriyle portfolyoda API entegrasyonunu net gösteren kitap seçkisi."
      />
      <HorizontalRail
        data={booksQuery.data}
        loading={booksQuery.isLoading}
        error={booksQuery.isError}
        onItemPress={(item) => navigation.navigate("Detail", { item })}
      />
    </AppScreen>
  );
}

const styles = StyleSheet.create({
  hero: {
    marginTop: spacing.md,
    padding: spacing.xl,
    borderRadius: radius.xl,
    overflow: "hidden",
    borderWidth: 1,
    borderColor: "rgba(255,255,255,0.18)",
  },
  kicker: {
    color: colors.white,
    fontSize: 12,
    fontWeight: "900",
    letterSpacing: 1.5,
    opacity: 0.82,
  },
  heroTitle: {
    marginTop: spacing.sm,
    color: colors.white,
    fontSize: 34,
    lineHeight: 38,
    fontWeight: "900",
  },
  heroText: {
    marginTop: spacing.md,
    color: "rgba(255,255,255,0.86)",
    fontSize: 15,
    lineHeight: 22,
    fontWeight: "600",
  },
  heroButton: {
    alignSelf: "flex-start",
    marginTop: spacing.lg,
    paddingHorizontal: spacing.lg,
    paddingVertical: spacing.md,
    borderRadius: radius.pill,
    backgroundColor: "rgba(0,0,0,0.26)",
    borderWidth: 1,
    borderColor: "rgba(255,255,255,0.26)",
  },
  heroButtonText: {
    color: colors.white,
    fontWeight: "900",
  },
  pressed: {
    opacity: 0.8,
    transform: [{ scale: 0.98 }],
  },
  statsRow: {
    flexDirection: "row",
    gap: spacing.sm,
    marginTop: spacing.lg,
  },
});
