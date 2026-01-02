import React from "react";
import { Text, ScrollView } from "react-native";
import { useRouter } from "expo-router";
import Header from "../src/ui/Header";
import NeonCard from "../src/ui/NeonCard";
import NeonButton from "../src/ui/NeonButton";
import { theme } from "../src/theme";

export default function Perfil() {
  const router = useRouter();

  return (
    <ScrollView style={{ flex: 1, backgroundColor: theme.bg }} contentContainerStyle={{ padding: 18, paddingBottom: 26 }}>
      <Header title="FS INVESTIGACIONES" subtitle="Perfil profesional" />

      <NeonCard>
        <Text style={{ color: theme.text, fontWeight: "900", fontSize: 18, letterSpacing: 0.8 }}>
          Fernando Sánchez
        </Text>
        <Text style={{ color: theme.muted, fontWeight: "800", marginTop: 6 }}>
          Especialista en Criminología, Victimología, Política Criminal e Investigación Criminal
        </Text>

        <Text style={{ color: "rgba(215,255,230,0.75)", marginTop: 12, lineHeight: 18 }}>
          Consultoría e investigación informativa enfocada en verificación, revisión documental y análisis de riesgos.
          Atención personalizada para compradores, vendedores y gestores.
        </Text>

        <Text style={{ color: theme.neon, fontWeight: "900", marginTop: 14 }}>
          Enfoque:
        </Text>
        <Text style={{ color: "rgba(215,255,230,0.75)", marginTop: 6, lineHeight: 18 }}>
          • Prevención de fraude{"\n"}
          • Revisión de documentación{"\n"}
          • Bitácora de evidencias y reporte informativo{"\n"}
          • Orientación en procesos y recomendaciones
        </Text>

        <Text style={{ color: "rgba(215,255,230,0.45)", marginTop: 14, fontSize: 12, lineHeight: 16 }}>
          Aviso: La información mostrada es de carácter informativo. No sustituye trámites oficiales ni resoluciones de autoridad.
        </Text>

        <Text style={{ marginTop: 14 }} />

        <NeonButton label="IR A SERVICIOS" onPress={() => router.push("/servicios")} />
        <Text style={{ marginTop: 10 }} />
        <NeonButton label="VOLVER" onPress={() => router.back()} variant="ghost" />
      </NeonCard>
    </ScrollView>
  );
}
