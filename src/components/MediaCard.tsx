import { Ionicons } from "@expo/vector-icons";
import { LinearGradient } from "expo-linear-gradient";
import { Image, Pressable, StyleSheet, Text, View } from "react-native";
import { useFavorites } from "../features/favorites/FavoritesContext";
import { colors } from "../theme/colors";
import { radius, spacing } from "../theme/tokens";
import type { MediaItem } from "../types/media";
import { compactText } from "../utils/text";
import { FavoriteButton } from "./FavoriteButton";

type MediaCardProps = {
  item: MediaItem;
  onPress: () => void;
  variant?: "poster" | "row";
};

export function MediaCard({ item, onPress, variant = "poster" }: MediaCardProps) {
  const { isFavorite, toggleFavorite } = useFavorites();
  const active = isFavorite(item.id);

  if (variant === "row") {
    return (
      <Pressable onPress={onPress} style={({ pressed }) => [styles.row, pressed && styles.pressed]}>
        <Poster item={item} style={styles.rowPoster} />
        <View style={styles.rowBody}>
          <View style={styles.rowHeader}>
            <Text numberOfLines={2} style={styles.rowTitle}>{item.title}</Text>
            <FavoriteButton active={active} onPress={() => void toggleFavorite(item)} />
          </View>
          <Text numberOfLines={1} style={styles.subtitle}>{item.subtitle}</Text>
          <Text numberOfLines={2} style={styles.description}>{compactText(item.description, 120)}</Text>
          <MetaLine item={item} />
        </View>
      </Pressable>
    );
  }

  return (
    <Pressable onPress={onPress} style={({ pressed }) => [styles.card, pressed && styles.pressed]}>
      <Poster item={item} style={styles.poster} />
      <LinearGradient colors={["transparent", "rgba(0,0,0,0.95)"]} style={styles.posterOverlay} />
      <View style={styles.kindBadge}>
        <Ionicons name={item.kind === "book" ? "book-outline" : "film-outline"} size={13} color={colors.white} />
        <Text style={styles.kindText}>{item.kind === "book" ? "Kitap" : "Ekran"}</Text>
      </View>
      <View style={styles.favoriteFloating}>
        <FavoriteButton active={active} onPress={() => void toggleFavorite(item)} />
      </View>
      <View style={styles.cardBody}>
        <Text numberOfLines={2} style={styles.cardTitle}>{item.title}</Text>
        <Text numberOfLines={1} style={styles.subtitle}>{item.subtitle}</Text>
        <MetaLine item={item} />
      </View>
    </Pressable>
  );
}

type PosterProps = {
  item: MediaItem;
  style: object;
};

function Poster({ item, style }: PosterProps) {
  if (item.imageUrl) {
    return <Image source={{ uri: item.imageUrl }} style={[styles.posterBase, style]} resizeMode="cover" />;
  }

  return (
    <LinearGradient colors={[colors.primaryDark, colors.surfaceElevated]} style={[styles.posterBase, styles.placeholder, style]}>
      <Ionicons name={item.kind === "book" ? "book" : "film"} size={34} color={colors.white} />
      <Text numberOfLines={3} style={styles.placeholderText}>{item.title}</Text>
    </LinearGradient>
  );
}

function MetaLine({ item }: { item: MediaItem }) {
  const hasRating = typeof item.rating === "number";

  return (
    <View style={styles.metaLine}>
      {hasRating ? (
        <View style={styles.ratingPill}>
          <Ionicons name="star" size={13} color={colors.warning} />
          <Text style={styles.ratingText}>{item.rating?.toFixed(1)}</Text>
        </View>
      ) : null}
      {item.year ? <Text style={styles.metaText}>{item.year}</Text> : null}
      {item.genres[0] ? <Text numberOfLines={1} style={styles.metaText}>{item.genres[0]}</Text> : null}
    </View>
  );
}

const styles = StyleSheet.create({
  card: {
    width: 172,
    height: 292,
    marginRight: spacing.md,
    borderRadius: radius.lg,
    overflow: "hidden",
    backgroundColor: colors.surface,
    borderWidth: 1,
    borderColor: colors.border,
  },
  posterBase: {
    backgroundColor: colors.surfaceElevated,
  },
  poster: {
    width: "100%",
    height: "100%",
  },
  posterOverlay: {
    ...StyleSheet.absoluteFillObject,
  },
  kindBadge: {
    position: "absolute",
    left: spacing.sm,
    top: spacing.sm,
    flexDirection: "row",
    alignItems: "center",
    gap: 4,
    paddingHorizontal: 8,
    paddingVertical: 5,
    borderRadius: radius.pill,
    backgroundColor: "rgba(0,0,0,0.45)",
    borderWidth: 1,
    borderColor: "rgba(255,255,255,0.18)",
  },
  kindText: {
    color: colors.white,
    fontSize: 11,
    fontWeight: "700",
  },
  favoriteFloating: {
    position: "absolute",
    right: spacing.sm,
    top: spacing.sm,
  },
  cardBody: {
    position: "absolute",
    left: 0,
    right: 0,
    bottom: 0,
    padding: spacing.md,
  },
  cardTitle: {
    color: colors.text,
    fontSize: 16,
    fontWeight: "800",
    lineHeight: 20,
  },
  subtitle: {
    marginTop: 4,
    color: colors.textMuted,
    fontSize: 12,
  },
  metaLine: {
    marginTop: 10,
    flexDirection: "row",
    alignItems: "center",
    gap: 8,
  },
  ratingPill: {
    flexDirection: "row",
    alignItems: "center",
    gap: 3,
    paddingHorizontal: 7,
    paddingVertical: 4,
    borderRadius: radius.pill,
    backgroundColor: "rgba(255,184,107,0.14)",
  },
  ratingText: {
    color: colors.warning,
    fontWeight: "800",
    fontSize: 11,
  },
  metaText: {
    color: colors.textSubtle,
    fontSize: 11,
    maxWidth: 82,
  },
  row: {
    flexDirection: "row",
    padding: spacing.sm,
    marginBottom: spacing.md,
    borderRadius: radius.lg,
    backgroundColor: "rgba(255,255,255,0.07)",
    borderWidth: 1,
    borderColor: colors.border,
  },
  rowPoster: {
    width: 86,
    height: 126,
    borderRadius: radius.md,
    overflow: "hidden",
  },
  rowBody: {
    flex: 1,
    marginLeft: spacing.md,
    justifyContent: "space-between",
  },
  rowHeader: {
    flexDirection: "row",
    alignItems: "flex-start",
    gap: spacing.sm,
  },
  rowTitle: {
    flex: 1,
    color: colors.text,
    fontSize: 17,
    fontWeight: "800",
    lineHeight: 21,
  },
  description: {
    color: colors.textMuted,
    fontSize: 13,
    lineHeight: 18,
  },
  placeholder: {
    alignItems: "center",
    justifyContent: "center",
    padding: spacing.md,
  },
  placeholderText: {
    marginTop: spacing.sm,
    color: colors.white,
    textAlign: "center",
    fontWeight: "800",
  },
  pressed: {
    transform: [{ scale: 0.98 }],
    opacity: 0.9,
  },
});
