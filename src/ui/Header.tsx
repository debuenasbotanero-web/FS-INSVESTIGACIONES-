import React from "react";
import { Text, View } from "react-native";
import { theme } from "../theme";

export default function Header({ title, subtitle }: { title: string; subtitle?: string }) {
  return (
    <View style={{ marginBottom: 14 }}>
      <Text style={{ color: theme.text, fontSize: 22, fontWeight: "900", letterSpacing: 1.2 }}>
        {title}
      </Text>
      {subtitle ? (
        <Text style={{ color: theme.muted, marginTop: 4, fontWeight: "700" }}>
          {subtitle}
        </Text>
      ) : null}
    </View>
  );
}
