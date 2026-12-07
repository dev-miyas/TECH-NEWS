
import { useLocalSearchParams } from "expo-router";
import { View, Text, StyleSheet } from "react-native";
import { useQuery } from "convex/react";
import { api } from "../../../convex/_generated/api";

export default function ArticleDetail() {
  const { id } = useLocalSearchParams();

  const articleId = Array.isArray(id) ? id[0] : id;

     const article = useQuery(api.articles.getArticleById, { id });

    if (!article) {
    return (
      <View style={styles.container}>
        <Text>Loading article...</Text>
      </View>
    );
  }



  return (
    <View style={styles.container}>
      <Text>Article Detail Screen</Text>
      <Text>{article.title}</Text>
    </View>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
    justifyContent: "center",
    alignItems: "center",
  },
});
