import { Pressable, StyleSheet, Text, View } from "react-native";
import { MaterialIcons } from "@expo/vector-icons";

const Header = ({
  navigation,
  text = "Post Details",
  height = 80,
  paddingTop = 25,
}) => {
  return (
    <View style={[styles.header, { height, paddingTop }]}>
      <Pressable onPress={() => navigation.goBack()} style={styles.backBtn}>
        <MaterialIcons name="arrow-back-ios" size={24} color="#333" />
      </Pressable>
      <Text style={styles.headerText}>{text}</Text>
    </View>
  );
};

export default Header;

const styles = StyleSheet.create({
  header: {
    flexDirection: "row",
    alignItems: "center",
    paddingHorizontal: 15,
    backgroundColor: "#fff",
    borderBottomLeftRadius: 15,
    borderBottomRightRadius: 15,
    height: 70,
    elevation: 2,
    // paddingTop: 25,
  },
  backBtn: {
    marginRight: 10,
  },
  headerText: {
    fontSize: 18,
    fontWeight: "600",
    color: "#333",
  },
});
