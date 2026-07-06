import { Ionicons } from "@expo/vector-icons";
import { RouteProp, useNavigation, useRoute } from "@react-navigation/native";
import type { NativeStackNavigationProp } from "@react-navigation/native-stack";
import { LinearGradient } from "expo-linear-gradient";
import { Image, Linking, Pressable, ScrollView, StyleSheet, Text, View } from "react-native";
import { SafeAreaView } from "react-native-safe-area-context";
import { FavoriteButton } from "../components/FavoriteButton";
import { useFavorites } from "../features/favorites/FavoritesContext";
import { colors } from "../theme/colors";
import { radius, spacing } from "../theme/tokens";
import type { RootStackParamList } from "../types/navigation";

type DetailRoute = RouteProp<RootStackParamList, "Detail">;
type DetailNavigation = NativeStackNavigationProp<RootStackParamList>;

export function DetailScreen() {
  const route = useRoute<DetailRoute>();
  const navigation = useNavigation<DetailNavigation>();
  const { item } = route.params;
  const { isFavorite, toggleFavorite } = useFavorites();
  const active = isFavorite(item.id);

  const openSource = async () => {
    if (!item.sourceUrl) return;
    const canOpen = await Linking.canOpenURL(item.sourceUrl);
    if (canOpen) await Linking.openURL(item.sourceUrl);
  };

  return (
    <LinearGradient colors={["#080912", "#11182E", "#171024"]} style={styles.root}>
      <ScrollView showsVerticalScrollIndicator={false} contentContainerStyle={styles.scrollContent}>
        <View style={styles.hero}>
          {item.imageUrl ? (
            <Image source={{ uri: item.imageUrl }} style={styles.heroImage} resizeMode="cover" />
          ) : (
            <LinearGradient colors={[colors.primaryDark, colors.surfaceElevated]} style={styles.heroImage}>
              <Ionicons name={item.kind === "book" ? "book" : "film"} size={80} color={colors.white} />
            </LinearGradient>
          )}
          <LinearGradient colors={["rgba(8,9,18,0.1)", "rgba(8,9,18,0.95)"]} style={styles.heroOverlay} />
        </View>

        <View style={styles.content}>
          <View style={styles.titleRow}>
            <View style={styles.titleBlock}>
              <Text style={styles.kind}>{item.kind === "book" ? "KITAP" : "FILM / DIZI"}</Text>
              <Text style={styles.title}>{item.title}</Text>
              <Text style={styles.subtitle}>{item.subtitle}</Text>
            </View>
            <FavoriteButton active={active} size="lg" onPress={() => void toggleFavorite(item)} />
          </View>

          <View style={styles.metaGrid}>
            <InfoPill icon="star" label="Puan" value={item.rating ? item.rating.toFixed(1) : "—"} />
            <InfoPill icon="calendar-outline" label="Yıl" value={item.year ?? "—"} />
            <InfoPill icon="cloud-outline" label="Kaynak" value={item.sourceName} />
          </View>

          {item.genres.length > 0 ? (
            <View style={styles.chips}>
              {item.genres.map((genre) => (
                <View key={genre} style={styles.chip}>
                  <Text style={styles.chipText}>{genre}</Text>
                </View>
              ))}
            </View>
          ) : null}

          <Text style={styles.sectionTitle}>Özet</Text>
          <Text style={styles.description}>{item.description}</Text>

          {item.meta.length > 0 ? (
            <>
              <Text style={styles.sectionTitle}>Detaylar</Text>
              {item.meta.map((meta) => (
                <View key={meta} style={styles.detailLine}>
                  <Ionicons name="ellipse" size={6} color={colors.accent} />
                  <Text style={styles.detailText}>{meta}</Text>
                </View>
              ))}
            </>
          ) : null}

          {item.sourceUrl ? (
            <Pressable style={({ pressed }) => [styles.sourceButton, pressed && styles.pressed]} onPress={() => void openSource()}>
              <Ionicons name="open-outline" size={18} color={colors.white} />
              <Text style={styles.sourceText}>Kaynakta aç</Text>
            </Pressable>
          ) : null}
        </View>
      </ScrollView>

      <SafeAreaView edges={["top", "left", "right"]} style={styles.topBar}>
        <Pressable style={({ pressed }) => [styles.navButton, pressed && styles.pressed]} onPress={() => navigation.goBack()}>
          <Ionicons name="chevron-back" size={24} color={colors.white} />
        </Pressable>
      </SafeAreaView>
    </LinearGradient>
  );
}

function InfoPill({ icon, label, value }: { icon: keyof typeof Ionicons.glyphMap; label: string; value: string }) {
  return (
    <View style={styles.infoPill}>
      <Ionicons name={icon} size={18} color={colors.accent} />
      <Text style={styles.infoLabel}>{label}</Text>
      <Text numberOfLines={1} style={styles.infoValue}>{value}</Text>
    </View>
  );
}

const styles = StyleSheet.create({
  root: {
    flex: 1,
    backgroundColor: colors.background,
  },
  scrollContent: {
    paddingBottom: 52,
  },
  hero: {
    height: 470,
    backgroundColor: colors.surface,
  },
  heroImage: {
    width: "100%",
    height: "100%",
    alignItems: "center",
    justifyContent: "center",
  },
  heroOverlay: {
    ...StyleSheet.absoluteFillObject,
  },
  topBar: {
    position: "absolute",
    left: 0,
    right: 0,
    top: 0,
    paddingHorizontal: spacing.lg,
  },
  navButton: {
    width: 48,
    height: 48,
    borderRadius: radius.pill,
    alignItems: "center",
    justifyContent: "center",
    backgroundColor: "rgba(0,0,0,0.35)",
    borderWidth: 1,
    borderColor: "rgba(255,255,255,0.18)",
  },
  content: {
    marginTop: -90,
    marginHorizontal: spacing.lg,
    padding: spacing.lg,
    borderRadius: radius.xl,
    backgroundColor: "rgba(21,26,47,0.96)",
    borderWidth: 1,
    borderColor: colors.border,
  },
  titleRow: {
    flexDirection: "row",
    alignItems: "flex-start",
    gap: spacing.md,
  },
  titleBlock: {
    flex: 1,
  },
  kind: {
    color: colors.accent,
    fontSize: 12,
    fontWeight: "900",
    letterSpacing: 1.3,
  },
  title: {
    marginTop: 6,
    color: colors.text,
    fontSize: 30,
    lineHeight: 35,
    fontWeight: "900",
  },
  subtitle: {
    marginTop: spacing.sm,
    color: colors.textMuted,
    fontSize: 14,
    fontWeight: "700",
  },
  metaGrid: {
    flexDirection: "row",
    gap: spacing.sm,
    marginTop: spacing.lg,
  },
  infoPill: {
    flex: 1,
    padding: spacing.md,
    minHeight: 92,
    borderRadius: radius.lg,
    backgroundColor: "rgba(255,255,255,0.07)",
    borderWidth: 1,
    borderColor: colors.border,
  },
  infoLabel: {
    marginTop: spacing.sm,
    color: colors.textSubtle,
    fontSize: 11,
    fontWeight: "800",
  },
  infoValue: {
    marginTop: 2,
    color: colors.text,
    fontSize: 14,
    fontWeight: "900",
  },
  chips: {
    flexDirection: "row",
    flexWrap: "wrap",
    gap: spacing.sm,
    marginTop: spacing.lg,
  },
  chip: {
    paddingHorizontal: spacing.md,
    paddingVertical: spacing.sm,
    borderRadius: radius.pill,
    backgroundColor: "rgba(139,92,246,0.16)",
    borderWidth: 1,
    borderColor: "rgba(139,92,246,0.36)",
  },
  chipText: {
    color: colors.text,
    fontWeight: "800",
    fontSize: 12,
  },
  sectionTitle: {
    marginTop: spacing.xl,
    marginBottom: spacing.sm,
    color: colors.text,
    fontSize: 19,
    fontWeight: "900",
  },
  description: {
    color: colors.textMuted,
    fontSize: 15,
    lineHeight: 23,
  },
  detailLine: {
    flexDirection: "row",
    alignItems: "center",
    gap: spacing.sm,
    marginTop: spacing.sm,
  },
  detailText: {
    color: colors.textMuted,
    fontWeight: "700",
  },
  sourceButton: {
    marginTop: spacing.xl,
    height: 54,
    borderRadius: radius.pill,
    alignItems: "center",
    justifyContent: "center",
    flexDirection: "row",
    gap: spacing.sm,
    backgroundColor: colors.primary,
  },
  sourceText: {
    color: colors.white,
    fontWeight: "900",
    fontSize: 15,
  },
  pressed: {
    opacity: 0.82,
    transform: [{ scale: 0.98 }],
  },
});
