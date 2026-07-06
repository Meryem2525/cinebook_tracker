import React from "react";
import { useNavigation } from "@react-navigation/native";
import type { NativeStackNavigationProp } from "@react-navigation/native-stack";
import { FlatList, StyleSheet, Text, View } from "react-native";
import { AppScreen } from "../components/AppScreen";
import { EmptyState, ErrorState, LoadingState } from "../components/States";
import { MediaCard } from "../components/MediaCard";
import { SearchBar } from "../components/SearchBar";
import { SectionHeader } from "../components/SectionHeader";
import { SegmentedControl } from "../components/SegmentedControl";
import { useDebounce } from "../hooks/useDebounce";
import { useSearchBooks, useSearchScreens } from "../hooks/useMediaQueries";
import { colors } from "../theme/colors";
import { spacing } from "../theme/tokens";
import type { MediaKind } from "../types/media";
import type { RootStackParamList } from "../types/navigation";

type SearchNavigation = NativeStackNavigationProp<RootStackParamList>;

const OPTIONS: Array<{ label: string; value: MediaKind }> = [
  { label: "Ekran", value: "screen" },
  { label: "Kitap", value: "book" },
];

export function SearchScreen() {
  const navigation = useNavigation<SearchNavigation>();
  const [kind, setKind] = React.useState<MediaKind>("screen");
  const [query, setQuery] = React.useState("");
  const debouncedQuery = useDebounce(query.trim(), 450);
  const canSearch = debouncedQuery.length >= 2;

  const screenResults = useSearchScreens(debouncedQuery, kind === "screen" && canSearch);
  const bookResults = useSearchBooks(debouncedQuery, kind === "book" && canSearch);
  const activeQuery = kind === "screen" ? screenResults : bookResults;
  const results = activeQuery.data ?? [];

  return (
    <AppScreen contentContainerStyle={styles.screen}>
      <SectionHeader
        eyebrow="Akıllı arama"
        title="Aradığın içeriği yakala"
        description="En az 2 karakter yaz; uygulama debounce ile API çağrısını optimize eder."
      />
      <SearchBar
        value={query}
        onChangeText={setQuery}
        placeholder={kind === "screen" ? "Örn: Breaking Bad, Sherlock" : "Örn: Dune, Sefiller"}
      />
      <View style={styles.segmentWrapper}>
        <SegmentedControl options={OPTIONS} value={kind} onChange={setKind} />
      </View>

      {!canSearch ? (
        <View style={styles.stateWrapper}>
          <EmptyState title="Arama bekleniyor" message="Film/dizi veya kitap bulmak için en az 2 karakter yaz." />
        </View>
      ) : activeQuery.isLoading || activeQuery.isFetching ? (
        <View style={styles.stateWrapper}>
          <LoadingState title="Aranıyor" message={`“${debouncedQuery}” için sonuçlar getiriliyor.`} />
        </View>
      ) : activeQuery.isError ? (
        <View style={styles.stateWrapper}>
          <ErrorState title="Arama başarısız" message="API yanıt vermedi. İnternet bağlantını kontrol et ve tekrar dene." />
        </View>
      ) : results.length === 0 ? (
        <View style={styles.stateWrapper}>
          <EmptyState title="Sonuç yok" message="Farklı bir kelimeyle tekrar aramayı dene." />
        </View>
      ) : (
        <>
          <Text style={styles.resultCount}>{results.length} sonuç bulundu</Text>
          <FlatList
            data={results}
            showsVerticalScrollIndicator={false}
            keyExtractor={(item) => item.id}
            contentContainerStyle={styles.listContent}
            renderItem={({ item }) => (
              <MediaCard item={item} variant="row" onPress={() => navigation.navigate("Detail", { item })} />
            )}
          />
        </>
      )}
    </AppScreen>
  );
}


const styles = StyleSheet.create({
  screen: {
    paddingBottom: 100,
  },
  segmentWrapper: {
    marginTop: spacing.md,
  },
  stateWrapper: {
    marginTop: spacing.xl,
  },
  resultCount: {
    marginVertical: spacing.md,
    color: colors.textMuted,
    fontWeight: "800",
  },
  listContent: {
    paddingBottom: 120,
  },
});
