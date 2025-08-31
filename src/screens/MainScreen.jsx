import { StyleSheet, Text, View } from "react-native";
import CustomBtn from "../Components/CustomBtn";

const MainScreen = ({ navigation }) => {
  const handleNavigateLoginScreen = () => navigation.navigate("Login");
  const handleNavigatePostScreen = () => navigation.navigate("Posts");
  const handleNavigateCountScreen = () => navigation.navigate("Counter");

  return (
    <View style={styles.container}>
      <CustomBtn
        text="Go To Login"
        btnBg={"#EA4C89"}
        width="100%"
        onPress={handleNavigateLoginScreen}
      />

      <CustomBtn
        text="Go to Posts"
        btnBg={"#4CAF50"}
        width="100%"
        rippleColor="#66BB6A"
        onPress={handleNavigatePostScreen}
      />
      <CustomBtn
        text="Go to Count"
        btnBg={"#ada5a5"}
        width="100%"
        rippleColor="#dbd3d3"
        onPress={handleNavigateCountScreen}
      />
    </View>
  );
};

export default MainScreen;

const styles = StyleSheet.create({
  container: {
    flex: 1,
    justifyContent: "center",
    alignItems: "center",
    gap: 20,
    padding: 20,
  },
});
