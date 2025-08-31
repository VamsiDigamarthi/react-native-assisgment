import { Button, Pressable, StyleSheet, Text, View } from "react-native";

const ErrorMsg = ({ retry, error }) => {
  return (
    <View style={styles.container}>
      <Text style={styles.errText}>{error}</Text>
      <Pressable
        style={({ pressed }) => [
          styles.btn,
          pressed && { opacity: 0.7 }, // makes button slightly transparent when pressed
        ]}
        onPress={retry}
      >
        <Text style={styles.btnText}>Retry</Text>
      </Pressable>
    </View>
  );
};

export default ErrorMsg;

const styles = StyleSheet.create({
  container: {
    flex: 1,
    justifyContent: "center",
    alignItems: "center",
    gap: 10,
    padding: 20,
  },
  errText: {
    color: "red",
    fontSize: 16,
    textAlign: "center",
    lineHeight: 30,
  },
  btn: {
    width: "60%", // smaller width for nice look
    height: 50,
    backgroundColor: "#EA4C89", // vibrant pink
    borderRadius: 25, // pill shape
    justifyContent: "center",
    alignItems: "center",
    shadowColor: "#000",
    shadowOffset: { width: 0, height: 4 },
    shadowOpacity: 0.3,
    shadowRadius: 4.65,
    elevation: 8, // shadow for Android
  },

  btnText: {
    color: "#fff",
    fontSize: 16,
    fontWeight: "bold",
    letterSpacing: 1,
  },
});
