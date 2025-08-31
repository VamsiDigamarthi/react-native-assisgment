import { StyleSheet, Text, View, ScrollView, Image } from "react-native";
import Header from "../Components/Header";

const PostDetailsScreen = ({ route, navigation }) => {
  const { item } = route.params;

  return (
    <View style={styles.container}>
      <Header navigation={navigation} />

      <ScrollView contentContainerStyle={styles.content}>
        <View style={styles.postCard}>
          <Image
            source={{ uri: "https://picsum.photos/400/200" }}
            style={styles.postImage}
            resizeMode="cover"
          />

          <Text style={styles.postTitle}>{item.title}</Text>
          <Text style={styles.postBody}>{item.body}</Text>

          <View style={styles.postFooter}>
            <Text style={styles.postTime}>2 hours ago</Text>
            <Text style={styles.postAuthor}>by User {item.userId}</Text>
          </View>
        </View>
      </ScrollView>
    </View>
  );
};

export default PostDetailsScreen;

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: "#f3f2f7",
  },

  content: {
    padding: 15,
  },
  postCard: {
    backgroundColor: "#fff",
    borderRadius: 15,
    paddingBottom: 15,
    elevation: 1,
    shadowColor: "#000",
    shadowOffset: { width: 0, height: 3 },
    shadowOpacity: 0.1,
    shadowRadius: 4,
    marginBottom: 20,
  },
  postImage: {
    width: "100%",
    height: 200,
    borderTopLeftRadius: 15,
    borderTopRightRadius: 15,
  },
  postTitle: {
    fontSize: 20,
    fontWeight: "bold",
    marginTop: 15,
    marginHorizontal: 15,
    color: "#111",
  },
  postBody: {
    fontSize: 16,
    lineHeight: 24,
    color: "#555",
    marginTop: 10,
    marginHorizontal: 15,
  },
  postFooter: {
    flexDirection: "row",
    justifyContent: "space-between",
    borderTopWidth: 1,
    borderTopColor: "#eee",
    paddingTop: 10,
    marginHorizontal: 15,
    marginTop: 15,
  },
  postTime: {
    fontSize: 12,
    color: "gray",
  },
  postAuthor: {
    fontSize: 12,
    fontWeight: "500",
    color: "#333",
  },
});
