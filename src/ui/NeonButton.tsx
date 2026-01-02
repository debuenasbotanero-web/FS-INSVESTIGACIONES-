import React from "react";
import { Pressable, Text, ViewStyle } from "react-native";
import { LinearGradient } from "expo-linear-gradient";
import { theme } from "../theme";

export default function NeonButton({
  label,
  onPress,
  style,
  variant = "primary",
  disabled,
}: {
  label: string;
  onPress: () => void;
  style?: ViewStyle;
  variant?: "primary" | "ghost" | "danger";
  disabled?: boolean;
}) {
  const isPrimary = variant === "primary";
  const isDanger = variant === "danger";

  return (
    <Pressable
      onPress={onPress}
      disabled={disabled}
      style={[
        {
          borderRadius: 14,
          overflow: "hidden",
          borderWidth: 1,
          borderColor: isDanger ? "rgba(255,77,77,0.5)" : theme.border,
          opacity: disabled ? 0.55 : 1,
        },
        style,
      ]}
    >
      {isPrimary ? (
        <LinearGradient
          colors={["rgba(24,255,114,0.20)", "rgba(0,229,255,0.08)"]}
          start={{ x: 0, y: 0 }}
          end={{ x: 1, y: 1 }}
          style={{ paddingVertical: 12, paddingHorizontal: 14 }}
        >
          <Text style={{ color: theme.text, fontWeight: "800", letterSpacing: 0.6, textAlign: "center" }}>
            {label}
          </Text>
        </LinearGradient>
      ) : (
        <Text
          style={{
            paddingVertical: 12,
            paddingHorizontal: 14,
            color: isDanger ? theme.danger : theme.neon,
            fontWeight: "800",
            letterSpacing: 0.6,
            textAlign: "center",
            backgroundColor: variant === "ghost" ? "transparent" : theme.panel2,
          }}
        >
          {label}
        </Text>
      )}
    </Pressable>
  );
}
