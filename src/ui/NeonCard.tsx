import React from "react";
import { View } from "react-native";
import { theme } from "../theme";

export default function NeonCard({ children }: { children: React.ReactNode }) {
  return (
    <View
      style={{
        backgroundColor: theme.panel,
        borderRadius: 16,
        borderWidth: 1,
        borderColor: theme.border,
        padding: 14,
      }}
    >
      {children}
    </View>
  );
}
