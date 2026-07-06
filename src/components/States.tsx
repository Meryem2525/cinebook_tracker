import { Ionicons } from "@expo/vector-icons";
import { StyleSheet, Text, View } from "react-native";
import { colors } from "../theme/colors";
import { radius, spacing } from "../theme/tokens";

type StateProps = {
  title: string;
  message: string;
  compact?: boolean;
};

export function EmptyState({ title, message, compact = false }: StateProps) {
  return <StateBox icon="sparkles-outline" title={title} message={message} compact={compact} />;
}

export function ErrorState({ title, message, compact = false }: StateProps) {
  return <StateBox icon="alert-circle-outline" title={title} message={message} compact={compact} />;
}

export function LoadingState({ title = "Yükleniyor", message = "İçerikler hazırlanıyor." }) {
  return <StateBox icon="hourglass-outline" title={title} message={message} />;
}

type StateBoxProps = StateProps & {
  icon: keyof typeof Ionicons.glyphMap;
};

function StateBox({ icon, title, message, compact = false }: StateBoxProps) {
  return (
    <View style={[styles.box, compact && styles.compact]}>
      <View style={styles.iconCircle}>
        <Ionicons name={icon} size={26} color={colors.accent} />
      </View>
      <Text style={styles.title}>{title}</Text>
      <Text style={styles.message}>{message}</Text>
    </View>
  );
}

const styles = StyleSheet.create({
  box: {
    alignItems: "center",
    justifyContent: "center",
    minHeight: 260,
    padding: spacing.xl,
    borderRadius: radius.xl,
    backgroundColor: "rgba(255,255,255,0.07)",
    borderWidth: 1,
    borderColor: colors.border,
  },
  compact: {
    minHeight: 160,
  },
  iconCircle: {
    width: 58,
    height: 58,
    borderRadius: radius.pill,
    alignItems: "center",
    justifyContent: "center",
    backgroundColor: "rgba(35,216,171,0.12)",
    marginBottom: spacing.md,
  },
  title: {
    color: colors.text,
    fontSize: 18,
    fontWeight: "900",
    textAlign: "center",
  },
  message: {
    marginTop: spacing.sm,
    color: colors.textMuted,
    fontSize: 14,
    lineHeight: 20,
    textAlign: "center",
  },
});
