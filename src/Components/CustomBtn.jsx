import { Pressable, StyleSheet, Text, View } from "react-native";

const CustomBtn = ({
  text,
  width = "100%",
  height = 55,
  btnBg,
  onPress = () => {},
  rippleColor = "#EA4C89",
}) => {
  return (
    <View style={[styles.container, { width, height }]}>
      <Pressable
        onPress={onPress}
        android_ripple={{
          color: rippleColor, // Set ripple color
          borderless: false, // Ensures ripple stays within the bounds of the button
        }}
        style={({ pressed }) => [
          styles.pressable,
          {
            backgroundColor: pressed ? "#f2f2f2" : btnBg,
          },
        ]}
      >
        <Text style={[styles.buttonText]}>{text}</Text>
      </Pressable>
    </View>
  );
};

export default CustomBtn;

const styles = StyleSheet.create({
  container: {
    width: "100%",
    justifyContent: "center",
    alignItems: "center",
    height: 50,
    overflow: "hidden",
    borderRadius: 15,
  },
  pressable: {
    flexDirection: "row",
    justifyContent: "space-around",
    alignItems: "center",
    width: "100%",
    height: "100%",
    borderRadius: 15,
  },
  buttonText: {
    fontSize: 16,
    color: "#fff",
  },
});
