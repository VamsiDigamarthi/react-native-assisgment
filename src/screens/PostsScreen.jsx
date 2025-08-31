import { StyleSheet, Text, View, FlatList } from "react-native";
import { SafeAreaView } from "react-native-safe-area-context";
import PostItem from "../Components/PostItem";
import { usePostScreenHook } from "../Hooks/postscreen.hook";
import Loader from "../Utils/Loader";
import ErrorMsg from "../Utils/ErrorMsg";
import Header from "../Components/Header";

const PostsScreen = ({ navigation }) => {
  const { posts, loading, error, fetchPosts } = usePostScreenHook();

  const handlePostPress = (item) => {
    navigation.navigate("PostDetails", { item });
  };

  return (
    <SafeAreaView style={styles.safeArea}>
      <View style={styles.container}>
        <Header
          navigation={navigation}
          text="Posts"
          height={50}
          paddingTop={0}
        />

        <View style={{ flex: 1 }}>
          {loading ? (
            <Loader />
          ) : error ? (
            <ErrorMsg error={error} retry={fetchPosts} />
          ) : (
            <FlatList
              data={posts}
              keyExtractor={(item) => item.id.toString()}
              renderItem={({ item }) => (
                <PostItem item={item} onPress={() => handlePostPress(item)} />
              )}
              contentContainerStyle={{ padding: 15 }}
            />
          )}
        </View>
        <View style={styles.footer}>
          <Text>End of List</Text>
        </View>
      </View>
    </SafeAreaView>
  );
};

export default PostsScreen;

const styles = StyleSheet.create({
  safeArea: {
    flex: 1,
    backgroundColor: "#fff",
  },
  container: {
    flex: 1,
    backgroundColor: "#f3f2f7",
  },
  footer: {
    padding: 15,
    alignItems: "center",
    backgroundColor: "#eee",
    borderTopLeftRadius: 15,
    borderTopRightRadius: 15,
  },
});
