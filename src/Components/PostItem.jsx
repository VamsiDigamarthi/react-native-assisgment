import { Pressable, StyleSheet, Text, View } from "react-native";

const PostItem = ({ item, onPress }) => {
  return (
    <Pressable
      onPress={onPress}
      style={({ pressed }) => [styles.postCard, pressed && { opacity: 0.7 }]}
    >
      <View style={styles.textContainer}>
        <Text style={styles.postTitle}>{item?.title}</Text>
        <Text style={styles.postBody} ellipsizeMode="tail" numberOfLines={3}>
          {item?.body}
        </Text>
        <Text style={styles.postFooter}>2 hours ago</Text>
      </View>
    </Pressable>
  );
};

export default PostItem;

const styles = StyleSheet.create({
  postCard: {
    flexDirection: "row",
    backgroundColor: "#fff",
    borderRadius: 15,
    marginBottom: 15,
    elevation: 1,
    shadowColor: "#000",
    shadowOffset: { width: 0, height: 2 },
    shadowOpacity: 0.1,
    shadowRadius: 4,
  },

  textContainer: {
    flex: 1,
    padding: 15,
  },
  postTitle: {
    fontSize: 16,
    fontWeight: "bold",
    color: "#333",
    marginBottom: 5,
  },
  postBody: {
    fontSize: 14,
    color: "#555",
    lineHeight: 20,
  },
  postFooter: {
    marginTop: 10,
    fontSize: 12,
    color: "gray",
  },
});
