import { useState } from "react";
import { StyleSheet, Text, View } from "react-native";
import Header from "../Components/Header";
import CustomBtn from "../Components/CustomBtn";

const CounterScreen = ({ navigation }) => {
  const [count, setCount] = useState(0);

  const handleIncrement = () => setCount((prev) => prev + 1);
  const handleDecrement = () => setCount((prev) => (prev > 0 ? prev - 1 : 0));

  return (
    <View style={styles.container}>
      <Header navigation={navigation} text="Count App" />
      <View style={styles.innerContainer}>
        <View style={styles.counterBox}>
          <Text style={styles.countText}>{count}</Text>
        </View>

        <View style={styles.buttonsContainer}>
          <CustomBtn
            text="– Decrement"
            btnBg="#EA4C89"
            width="45%"
            onPress={handleDecrement}
          />
          <CustomBtn
            text="+ Increment"
            btnBg="#4CAF50"
            width="45%"
            rippleColor="#66BB6A"
            onPress={handleIncrement}
          />
        </View>
      </View>
    </View>
  );
};

export default CounterScreen;

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: "#f3f2f7",
  },
  innerContainer: {
    flex: 1,
    justifyContent: "center",
    alignItems: "center",
    padding: 20,
  },
  counterBox: {
    backgroundColor: "#fff",
    width: 150,
    height: 150,
    borderRadius: 75,
    justifyContent: "center",
    alignItems: "center",
    marginBottom: 50,
    elevation: 1,
    shadowColor: "#000",
    shadowOffset: { width: 0, height: 2 },
    shadowOpacity: 0.2,
    shadowRadius: 4,
  },
  countText: {
    fontSize: 48,
    fontWeight: "bold",
    color: "#333",
  },
  buttonsContainer: {
    flexDirection: "row",
    justifyContent: "space-between",
    width: "100%",
  },
});
