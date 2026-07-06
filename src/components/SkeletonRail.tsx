import { LinearGradient } from "expo-linear-gradient";
import { StyleSheet, View } from "react-native";
import { colors } from "../theme/colors";
import { radius, spacing } from "../theme/tokens";

export function SkeletonRail() {
  return (
    <View style={styles.row}>
      {[0, 1, 2].map((item) => (
        <LinearGradient
          key={item}
          colors={["rgba(255,255,255,0.06)", "rgba(255,255,255,0.12)", "rgba(255,255,255,0.06)"]}
          style={styles.card}
        />
      ))}
    </View>
  );
}

const styles = StyleSheet.create({
  row: {
    flexDirection: "row",
    gap: spacing.md,
  },
  card: {
    width: 172,
    height: 292,
    borderRadius: radius.lg,
    borderWidth: 1,
    borderColor: colors.border,
  },
});
