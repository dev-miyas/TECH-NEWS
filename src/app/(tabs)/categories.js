
import { View, FlatList, Text, Pressable, Alert } from "react-native";
import { useState } from "react";
import { SafeAreaView } from "react-native-safe-area-context";
import Header from "../components/header";
import { useTheme } from "../../store/useTheme";
import SearchInput from "../components/searchInput";
import CatagoryCard from "../components/catagoryCard";
import { CATEGORIES } from "../../data/catagories";

export default function Catagories() {
  const { colors, fSize, spacing } = useTheme();
  const [searchCatagories, setSearchCatagories] = useState("");

  const styles = createStyles(colors, spacing);

  return (
    <SafeAreaView style={styles.container}>
      <Header header="Categories" />

      <View style={styles.content}>
        <View style={styles.searchContainer}>
          <SearchInput
            value={searchCatagories}
            onChangeText={setSearchCatagories}
            placeHolder="Search categories"
          />
        </View>

      <FlatList
  data={CATEGORIES}
  keyExtractor={(item) => item.id}
  renderItem={({ item }) => (
    <Pressable onPress={() => Alert.alert(`catagory card clicked ${item.title}` )}>
      <CatagoryCard category={item} />
    </Pressable>
  )}
  contentContainerStyle={styles.list}
  showsVerticalScrollIndicator={false}
  keyboardShouldPersistTaps="handled"
  ItemSeparatorComponent={() => (
    <View style={styles.separator} />
  )}
/>
        
      </View>
    </SafeAreaView>
  );
}

const createStyles = (colors, spacing) => ({
  container: {
    flex: 1,
    backgroundColor: colors.bg,
  },

  content: {
    flex: 1,
  },

  searchContainer: {
    paddingHorizontal: spacing.l,
    paddingTop: spacing.m,
    paddingBottom: spacing.s,
  },

  list: {
    paddingHorizontal: spacing.l,
    paddingBottom: spacing.xl,
  },

  separator: {
    height: 1,
    backgroundColor: colors.ruleStrong,
    opacity: 0.55,
  },


});
