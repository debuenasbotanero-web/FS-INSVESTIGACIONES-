import React, { useMemo, useRef, useState } from "react";
import { View, Text, ScrollView, Alert } from "react-native";
import { useLocalSearchParams, useRouter } from "expo-router";
import { WebView } from "react-native-webview";
import Header from "../src/ui/Header";
import NeonButton from "../src/ui/NeonButton";
import NeonCard from "../src/ui/NeonCard";
import { theme } from "../src/theme";
import { makePdfFromScreenshot } from "../src/pdf";
import ViewShot, { captureRef } from "react-native-view-shot";
import * as Haptics from "expo-haptics";

export default function Consulta() {
  const router = useRouter();
  const params = useLocalSearchParams<{
    id: string;
    type: "PLACA" | "NIV";
    query: string;
    createdAt: string;
  }>();

  const createdAt = Number(params.createdAt || Date.now());
  const item = useMemo(
    () => ({
      id: params.id || "NA",
      type: (params.type || "PLACA") as any,
      query: (params.query || "").toUpperCase(),
      createdAt,
    }),
    [params.id, params.type, params.query, createdAt]
  );

  // ✅ Pega aquí la URL oficial exacta que quieras mostrar (consulta ciudadana).
  // La dejamos por defecto al portal principal para evitar suplantación.
  const OFFICIAL_URL = "https://www.repuve.gob.mx/";

  const viewShotRef = useRef<ViewShot>(null);
  const [loading, setLoading] = useState(true);

  async function generatePdf() {
    try {
      await Haptics.notificationAsync(Haptics.NotificationFeedbackType.Success);
      const base64 = await captureRef(viewShotRef, { format: "png", quality: 1, result: "base64" });

      const investigatorName = "FERNANDO SÁNCHEZ";
      const investigatorTitle =
        "Especialista en Criminología, Victimología, Política Criminal e Investigación Criminal";
      const disclaimer =
        "Reporte informativo generado a partir de una captura del resultado visualizado en el portal oficial dentro de la app. No constituye documento oficial ni sustituto de autoridad. Para investigación ampliada y revisión documental, contacta al consultor.";

      await makePdfFromScreenshot({
        screenshotBase64: base64,
        item,
        investigatorName,
        investigatorTitle,
        disclaimer,
      });
    } catch (e: any) {
      Alert.alert("No se pudo generar el PDF", e?.message ?? "Error desconocido");
    }
  }

  return (
    <View style={{ flex: 1, backgroundColor: theme.bg }}>
      <ScrollView contentContainerStyle={{ padding: 18, paddingBottom: 16 }}>
        <Header title="FS INVESTIGACIONES" subtitle="Unidad de Análisis Vehicular" />

        <NeonCard>
          <Text style={{ color: theme.muted, fontWeight: "800", marginBottom: 8 }}>
            Visor del portal oficial (dentro de la app)
          </Text>

          <Text style={{ color: "rgba(215,255,230,0.55)", fontSize: 12, lineHeight: 16, marginBottom: 10 }}>
            1) Realiza la consulta dentro del visor (puede requerir captcha).{"\n"}
            2) Cuando veas el resultado, presiona “Generar PDF”.
          </Text>

          <View style={{ borderRadius: 14, overflow: "hidden", borderWidth: 1, borderColor: theme.border, height: 520 }}>
            <ViewShot ref={viewShotRef} style={{ flex: 1 }}>
              <WebView
                source={{ uri: OFFICIAL_URL }}
                onLoadStart={() => setLoading(true)}
                onLoadEnd={() => setLoading(false)}
                javaScriptEnabled
                domStorageEnabled
                allowsBackForwardNavigationGestures
              />
            </ViewShot>
          </View>

          <View style={{ height: 12 }} />

          <NeonButton label={loading ? "CARGANDO..." : "GENERAR PDF DEL RESULTADO"} onPress={generatePdf} disabled={loading} />

          <View style={{ height: 10 }} />

          <View style={{ flexDirection: "row", gap: 10 }}>
            <NeonButton label="HISTORIAL" onPress={() => router.push("/historial")} style={{ flex: 1 }} variant="ghost" />
            <NeonButton label="VOLVER" onPress={() => router.back()} style={{ flex: 1 }} variant="ghost" />
          </View>
        </NeonCard>

        <Text style={{ color: "rgba(215,255,230,0.45)", marginTop: 12, fontSize: 12, lineHeight: 16 }}>
          Importante: este visor solo muestra el portal oficial para consulta. La app no almacena datos del resultado, solo
          tu historial de búsqueda (placa/NIV) y la captura para generar el PDF cuando tú lo solicitas.
        </Text>
      </ScrollView>
    </View>
  );
}
