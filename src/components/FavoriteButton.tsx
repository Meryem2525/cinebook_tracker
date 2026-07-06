import { Ionicons } from "@expo/vector-icons";
import { Pressable, StyleSheet } from "react-native";
import { colors } from "../theme/colors";
import { radius } from "../theme/tokens";

type FavoriteButtonProps = {
  active: boolean;
  onPress: () => void;
  size?: "sm" | "lg";
};

export function FavoriteButton({ active, onPress, size = "sm" }: FavoriteButtonProps) {
  const iconSize = size === "lg" ? 26 : 20;
  const buttonSize = size === "lg" ? 52 : 38;

  return (
    <Pressable
      accessibilityRole="button"
      accessibilityLabel={active ? "Favorilerden çıkar" : "Favorilere ekle"}
      onPress={onPress}
      style={({ pressed }) => [
        styles.button,
        { width: buttonSize, height: buttonSize },
        active && styles.active,
        pressed && styles.pressed,
      ]}
    >
      <Ionicons
        name={active ? "heart" : "heart-outline"}
        size={iconSize}
        color={active ? colors.danger : colors.text}
      />
    </Pressable>
  );
}

const styles = StyleSheet.create({
  button: {
    alignItems: "center",
    justifyContent: "center",
    borderRadius: radius.pill,
    backgroundColor: "rgba(255,255,255,0.12)",
    borderWidth: 1,
    borderColor: colors.border,
  },
  active: {
    backgroundColor: "rgba(255,92,122,0.15)",
    borderColor: "rgba(255,92,122,0.35)",
  },
  pressed: {
    transform: [{ scale: 0.94 }],
    opacity: 0.86,
  },
});
