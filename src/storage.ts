import AsyncStorage from "@react-native-async-storage/async-storage";

export type SearchType = "PLACA" | "NIV";

export type HistoryItem = {
  id: string;
  type: SearchType;
  query: string;
  createdAt: number;
  note?: string;
};

const KEY = "FSINV_HISTORY_V1";

export async function getHistory(): Promise<HistoryItem[]> {
  const raw = await AsyncStorage.getItem(KEY);
  if (!raw) return [];
  try {
    return JSON.parse(raw) as HistoryItem[];
  } catch {
    return [];
  }
}

export async function addHistory(item: HistoryItem): Promise<void> {
  const list = await getHistory();
  const next = [item, ...list].slice(0, 60);
  await AsyncStorage.setItem(KEY, JSON.stringify(next));
}

export async function removeHistory(id: string): Promise<void> {
  const list = await getHistory();
  const next = list.filter((x) => x.id !== id);
  await AsyncStorage.setItem(KEY, JSON.stringify(next));
}

export async function clearHistory(): Promise<void> {
  await AsyncStorage.removeItem(KEY);
}
