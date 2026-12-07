
import {
  View,
  Text,
  Image,
  Pressable,
  Alert,
  StyleSheet,
} from "react-native";
import { Ionicons } from "@expo/vector-icons";
import Tag from "./tag";
import Caption from "./caption";
import useTheme from "../../store/useTheme";
import { FONTS } from "../../utils/fonts";
import useBookmarkStore from "../../store/useBookmarStore";
import {router} from "expo-router"
export default function ListView({ item }) {
  const { colors } = useTheme();

const addBookmark = useBookmarkStore(
  (state) => state.addBookmark
);

const removeBookmark = useBookmarkStore(
  (state) => state.removeBookmark
);

const articleId = item.id ?? item._id ?? item.title;

const bookmarked = useBookmarkStore((state) =>
  state.bookmarks.some(
    (article) =>
      String(article.id ?? article._id ?? article.title) ===
      String(articleId)
  )
);

  const styles = makeStyles(colors);

  const handleBookmark = async () => {
    try {
      if (bookmarked) {
        await removeBookmark(articleId);
      } else {
        await addBookmark(item);
      }
    } catch (error) {
      console.error("Bookmark update failed:", error);
      Alert.alert(
        "Error",
        "Unable to update your bookmark. Please try again."
      );
    }
  };

 
const handleArticlePress = () => {
  console.log("Selected article:", item);
  console.log("Convex ID:", item?._id);

  if (!item?._id) {
    Alert.alert(
      "Missing article ID",
      "This article does not have a valid Convex document ID."
    );
    return;
  }

  router.push({
    pathname: "/article/[id]",
    params: {
      id: item._id,
    },
  });
};


  return (
    <>
      <View style={styles.container}>
        {/* Article information */}
        <Pressable
          style={styles.articleContent}
          onPress={handleArticlePress}
        >
          <Tag
            tagLabel={item.tagLabel}
            style={styles.listTag}
            textStyle={styles.listTagText}
          />

          <Text numberOfLines={3} style={styles.title}>
            {item.title}
          </Text>

          <Caption
            author={item.author}
            postedTime={item.postedTime}
            readTime={item.readTime}
          />
        </Pressable>

        {/* Article image and bookmark */}
        <View style={styles.rightSide}>
          <Image
            source={{ uri: item.imageUrl }}
            style={styles.image}
          />

          <Pressable
            style={styles.favorite}
            onPress={handleBookmark}
            hitSlop={8}
            accessibilityRole="button"
            accessibilityLabel={
              bookmarked
                ? "Remove bookmark"
                : "Add bookmark"
            }
            accessibilityState={{ selected: bookmarked }}
          >
         <Ionicons
  name={bookmarked ? "bookmark" : "bookmark-outline"}
  size={20}
  color={colors.faint}

/>
          </Pressable>
        </View>
      </View>

      <View style={styles.separator} />
    </>
  );
}

const makeStyles = (colors) =>
  StyleSheet.create({
    container: {
      flexDirection: "row",
      alignItems: "flex-start",
      width: "100%",
      paddingVertical: 24,
      paddingLeft: 10,
    },

    articleContent: {
      flex: 1,
      minWidth: 0,
      paddingRight: 16,
    },

    listTag: {
      alignSelf: "flex-start",
      backgroundColor: "transparent",
      paddingHorizontal: 0,
      paddingVertical: 0,
      marginTop: 0,
    },

    listTagText: {
      color: colors.ink,
      fontSize: 18,
      lineHeight: 18,
      fontFamily: FONTS.serifItalic,
      paddingRight: 3,
      includeFontPadding: false,
    },

    title: {
      color: colors.ink,
      fontFamily: FONTS.head,
      fontSize: 18,
      lineHeight: 21,
      letterSpacing: -0.3,
      marginTop: 8,
      marginBottom: 12,
    },

    rightSide: {
      alignItems: "flex-end",
      paddingRight: 10,
      marginTop: 35,
    },

    image: {
      width: 64,
      height: 64,
      borderRadius: 2,
      backgroundColor: colors.surface2,
      resizeMode: "cover",
    },

    favorite: {
      width: 32,
      height: 32,
      alignItems: "center",
      justifyContent: "flex-end",
      marginTop: 12,
      marginRight: -7,
    },

    separator: {
      width: "100%",
      height: 1,
      backgroundColor: colors.rule,
    },
  });
