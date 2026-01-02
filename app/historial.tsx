import React, { useEffect, useState } from "react";
import { View, Text, ScrollView, Pressable, Alert } from "react-native";
import { useRouter } from "expo-router";
import Header from "../src/ui/Header";
import NeonCard from "../src/ui/NeonCard";
import NeonButton from "../src/ui/NeonButton";
import { theme } from "../src/theme";
import { clearHistory, getHistory, removeHistory, HistoryItem } from "../src/storage";

export default function Historial() {
  const router = useRouter();
  const [items, setItems] = useState<HistoryItem[]>([]);

  async function load() {
    setItems(await getHistory());
  }

  useEffect(() => {
    load();
    const t = setInterval(load, 900);
    return () => clearInterval(t);
  }, []);

  async function onClear() {
    Alert.alert("Borrar historial", "¿Seguro que quieres eliminar todo el historial?", [
      { text: "Cancelar", style: "cancel" },
      {
        text: "Borrar",
        style: "destructive",
        onPress: async () => {
          await clearHistory();
          await load();
        },
      },
    ]);
  }

  return (
    <ScrollView style={{ flex: 1, backgroundColor: theme.bg }} contentContainerStyle={{ padding: 18, paddingBottom: 26 }}>
      <Header title="FS INVESTIGACIONES" subtitle="Historial de consultas" />

      <NeonCard>
        {items.length === 0 ? (
          <Text style={{ color: "rgba(215,255,230,0.6)", lineHeight: 18 }}>
            Aún no hay consultas registradas.
          </Text>
        ) : (
          items.map((it) => {
            const when = new Date(it.createdAt).toLocaleString();
            return (
              <View
                key={it.id}
                style={{
                  borderWidth: 1,
                  borderColor: theme.border,
                  borderRadius: 14,
                  padding: 12,
                  marginBottom: 10,
                  backgroundColor: theme.panel2,
                }}
              >
                <Text style={{ color: theme.neon, fontWeight: "900", letterSpacing: 1 }}>
                  {it.type} · {it.query}
                </Text>
                <Text style={{ color: "rgba(215,255,230,0.55)", marginTop: 4, fontSize: 12 }}>
                  {when}
                </Text>

                <View style={{ flexDirection: "row", gap: 10, marginTop: 10 }}>
                  <Pressable
                    onPress={() =>
                      router.push({
                        pathname: "/consulta",
                        params: { id: it.id, type: it.type, query: it.query, createdAt: String(it.createdAt) },
                      })
                    }
                    style={{
                      flex: 1,
                      borderRadius: 12,
                      borderWidth: 1,
                      borderColor: theme.border,
                      paddingVertical: 10,
                    }}
                  >
                    <Text style={{ color: theme.text, fontWeight: "900", textAlign: "center" }}>ABRIR</Text>
                  </Pressable>

                  <Pressable
                    onPress={async () => {
                      await removeHistory(it.id);
                      await load();
                    }}
                    style={{
                      borderRadius: 12,
                      borderWidth: 1,
                      borderColor: "rgba(255,77,77,0.5)",
                      paddingVertical: 10,
                      paddingHorizontal: 14,
                    }}
                  >
                    <Text style={{ color: theme.danger, fontWeight: "900", textAlign: "center" }}>X</Text>
                  </Pressable>
                </View>
              </View>
            );
          })
        )}

        <View style={{ height: 10 }} />
        <NeonButton label="BORRAR TODO" onPress={onClear} variant="danger" />
        <View style={{ height: 10 }} />
        <NeonButton label="VOLVER" onPress={() => router.back()} variant="ghost" />
      </NeonCard>
    </ScrollView>
  );
}
