import { View, Text, FlatList } from "react-native";
import { useEffect } from "react";
import { SafeAreaView } from "react-native-safe-area-context";
import Header from "../components/header";
import { useTheme } from "../../store/useTheme";
import Chips from "../components/chips";
import ListView from "../components/listView";
import { getItem } from "../../utils/storage";
import useBookmarkStore from '../../store/useBookmarStore'
export default function Favorite() {
  const { colors, fSize, spacing } = useTheme();
  const { bookmarks, setBookmarks } = useBookmarkStore()
  useEffect(() => {
    const loadBookmarks = async () => {
      const storedBookmarks = await getItem("bookmarks");
      const parsedBookmarks = storedBookmarks ? JSON.parse(storedBookmarks) : []
      setBookmarks(parsedBookmarks)
    }
    loadBookmarks()
  }, [])

  const styles = createStyles(colors, fSize, spacing);
  return (
    <SafeAreaView style={styles.container}>
      <Header header="Favorite" />
      <Chips />
      <View style={styles.separator} />
      {
        bookmarks.length === 0 && (
          <View style={{
            flex: 1, alignItems: 'center', justifyContent: 'center'
          }}>
            <Text style={{ color: colors.ink, fontSize: 14 }}>No bookmark found</Text>
          </View>
        )
      }
      <FlatList
        data={bookmarks}
        keyExtractor={(item, index) =>
          String(item.id ?? item._id ?? `${item.title}-${index}`)
        }
        renderItem={({ item }) => {
          return (
            <View>
              <ListView
                item={item}
              />
            </View>)

        }}
      />
    </SafeAreaView>
  );
}
const createStyles = (colors, fSize, spacing) => ({
  container: {
    flex: 1,
    backgroundColor: colors.bg,
    color: colors.ink,
    paddingHorizontal: 10,


  },
  separator: {
    height: 1,
    backgroundColor: colors.ink,
    opacity: 0.55,
    width: "100%",
    marginTop: 10,
    marginBottom: 10,
  },
});