import React from "react";
import { TextInput, View, Text } from "react-native";
import { theme } from "../theme";

export default function NeonInput({
  label,
  value,
  onChangeText,
  placeholder,
  autoCapitalize = "characters",
}: {
  label: string;
  value: string;
  onChangeText: (t: string) => void;
  placeholder?: string;
  autoCapitalize?: "none" | "sentences" | "words" | "characters";
}) {
  return (
    <View style={{ marginBottom: 10 }}>
      <Text style={{ color: theme.muted, fontWeight: "800", marginBottom: 6, letterSpacing: 0.6 }}>
        {label}
      </Text>
      <TextInput
        value={value}
        onChangeText={onChangeText}
        placeholder={placeholder}
        placeholderTextColor={"rgba(215,255,230,0.35)"}
        autoCapitalize={autoCapitalize}
        style={{
          backgroundColor: theme.panel2,
          borderRadius: 14,
          borderWidth: 1,
          borderColor: theme.border,
          paddingVertical: 12,
          paddingHorizontal: 12,
          color: theme.text,
          fontWeight: "700",
          letterSpacing: 1.2,
        }}
      />
    </View>
  );
}
