import React from "react";
import { Text, ScrollView, Linking, Pressable } from "react-native";
import { useRouter } from "expo-router";
import Header from "../src/ui/Header";
import NeonCard from "../src/ui/NeonCard";
import NeonButton from "../src/ui/NeonButton";
import { theme } from "../src/theme";

const WHATSAPP =
  "https://wa.me/5217772408283?text=Hola%2C%20quiero%20una%20investigaci%C3%B3n%20vehicular%20a%20profundidad%20desde%20FS%20Investigaciones.";
const MAIL = "mailto:tucorreo@dominio.com?subject=Solicitud%20de%20Investigaci%C3%B3n%20Vehicular";

export default function Servicios() {
  const router = useRouter();

  return (
    <ScrollView style={{ flex: 1, backgroundColor: theme.bg }} contentContainerStyle={{ padding: 18, paddingBottom: 26 }}>
      <Header title="FS INVESTIGACIONES" subtitle="Servicios" />

      <NeonCard>
        <Text style={{ color: theme.text, fontWeight: "900", fontSize: 16, letterSpacing: 0.8 }}>
          Unidad de Análisis Vehicular
        </Text>

        <Text style={{ color: "rgba(215,255,230,0.7)", marginTop: 10, lineHeight: 18 }}>
          • Investigación vehicular a profundidad{"\n"}
          • Revisión de documentos (factura, refactura, carta factura){"\n"}
          • Análisis de riesgos y recomendaciones{"\n"}
          • Dictamen informativo y acompañamiento
        </Text>

        <Text style={{ marginTop: 14 }} />

        <NeonButton label="CONTACTAR POR WHATSAPP" onPress={() => Linking.openURL(WHATSAPP)} />
        <Text style={{ marginTop: 10 }} />
        <NeonButton label="ENVIAR CORREO" onPress={() => Linking.openURL(MAIL)} variant="ghost" />

        <Text style={{ marginTop: 12 }} />

        <Pressable onPress={() => router.push("/perfil")} style={{ paddingVertical: 10 }}>
          <Text style={{ color: theme.neon2, fontWeight: "900", textAlign: "center" }}>
            Ver perfil profesional →
          </Text>
        </Pressable>

        <NeonButton label="VOLVER" onPress={() => router.back()} variant="ghost" />
      </NeonCard>
    </ScrollView>
  );
}
