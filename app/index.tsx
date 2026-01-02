import React, { useMemo, useState } from "react";
import { View, Text, Pressable, ScrollView } from "react-native";
import { useRouter } from "expo-router";
import * as Haptics from "expo-haptics";
import Header from "../src/ui/Header";
import NeonCard from "../src/ui/NeonCard";
import NeonButton from "../src/ui/NeonButton";
import NeonInput from "../src/ui/NeonInput";
import { theme } from "../src/theme";
import { addHistory, HistoryItem, SearchType } from "../src/storage";

function uid() {
  return `${Date.now()}_${Math.random().toString(16).slice(2)}`;
}

export default function Home() {
  const router = useRouter();
  const [mode, setMode] = useState<SearchType>("PLACA");
  const [query, setQuery] = useState("");

  const clean = useMemo(() => query.trim().toUpperCase(), [query]);
  const canGo = clean.length >= (mode === "PLACA" ? 5 : 10);

  async function go() {
    if (!canGo) return;
    await Haptics.selectionAsync();
    const item: HistoryItem = { id: uid(), type: mode, query: clean, createdAt: Date.now() };
    await addHistory(item);
    router.push({
      pathname: "/consulta",
      params: { id: item.id, type: item.type, query: item.query, createdAt: String(item.createdAt) },
    });
  }

  return (
    <ScrollView style={{ flex: 1, backgroundColor: theme.bg }} contentContainerStyle={{ padding: 18, paddingBottom: 26 }}>
      <Header title="FS INVESTIGACIONES" subtitle="Unidad de Análisis Vehicular" />

      <NeonCard>
        <Text style={{ color: theme.muted, fontWeight: "900", letterSpacing: 0.8, marginBottom: 10 }}>
          MÉTODO DE BÚSQUEDA
        </Text>

        <View style={{ flexDirection: "row", gap: 10, marginBottom: 10 }}>
          <Pressable
            onPress={() => setMode("PLACA")}
            style={{
              flex: 1,
              paddingVertical: 12,
              borderRadius: 14,
              borderWidth: 1,
              borderColor: mode === "PLACA" ? theme.neon : theme.border,
              backgroundColor: mode === "PLACA" ? "rgba(24,255,114,0.08)" : theme.panel2,
            }}
          >
            <Text style={{ color: theme.text, textAlign: "center", fontWeight: "900", letterSpacing: 1.2 }}>
              PLACA
            </Text>
          </Pressable>

          <Pressable
            onPress={() => setMode("NIV")}
            style={{
              flex: 1,
              paddingVertical: 12,
              borderRadius: 14,
              borderWidth: 1,
              borderColor: mode === "NIV" ? theme.neon : theme.border,
              backgroundColor: mode === "NIV" ? "rgba(24,255,114,0.08)" : theme.panel2,
            }}
          >
            <Text style={{ color: theme.text, textAlign: "center", fontWeight: "900", letterSpacing: 1.2 }}>
              NIV / VIN
            </Text>
          </Pressable>
        </View>

        <NeonInput
          label={mode === "PLACA" ? "Ingresa PLACA" : "Ingresa NIV/VIN"}
          value={query}
          onChangeText={setQuery}
          placeholder={mode === "PLACA" ? "EJ: PXY123A" : "EJ: 1HGCM82633A123456"}
        />

        <NeonButton label="INICIAR CONSULTA" onPress={go} disabled={!canGo} />

        <View style={{ height: 10 }} />

        <View style={{ flexDirection: "row", gap: 10 }}>
          <NeonButton label="HISTORIAL" onPress={() => router.push("/historial")} style={{ flex: 1 }} variant="ghost" />
          <NeonButton label="SERVICIOS" onPress={() => router.push("/servicios")} style={{ flex: 1 }} variant="ghost" />
        </View>

        <View style={{ height: 10 }} />

        <NeonButton label="PERFIL PROFESIONAL" onPress={() => router.push("/perfil")} variant="ghost" />
      </NeonCard>

      <Text style={{ color: "rgba(215,255,230,0.45)", marginTop: 14, fontSize: 12, lineHeight: 16 }}>
        Esta app no está afiliada a ninguna institución gubernamental. La consulta se realiza en el portal oficial mostrado
        dentro del visor. El PDF es una captura informativa del resultado visualizado.
      </Text>
    </ScrollView>
  );
}
