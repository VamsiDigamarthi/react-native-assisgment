import {
  Animated,
  StyleSheet,
  TextInput,
  View,
  TouchableOpacity,
} from "react-native";
import { useEffect, useRef, useState } from "react";
import Icon from "react-native-vector-icons/MaterialCommunityIcons";

const Input = ({
  keyboardType = "default",
  label = "Enter Text",
  onChangeText = () => {},
  value = "",
  maxLength = undefined,
  secureTextEntry = false,
  onFocus = () => {}, // Allow parent to pass focus handler
}) => {
  const [isFocused, setIsFocused] = useState(false);
  const [hidePassword, setHidePassword] = useState(secureTextEntry);
  const animatedValue = useRef(new Animated.Value(0)).current;

  useEffect(() => {
    Animated.timing(animatedValue, {
      toValue: isFocused || value ? 1 : 0,
      duration: 300,
      useNativeDriver: false,
    }).start();
  }, [isFocused, value]);

  const labelStyle = {
    top: animatedValue.interpolate({
      inputRange: [0, 1],
      outputRange: [18, 2],
    }),
    left: animatedValue.interpolate({
      inputRange: [0, 1],
      outputRange: [18, 12],
    }),
    fontSize: animatedValue.interpolate({
      inputRange: [0, 1],
      outputRange: [14, 10],
    }),
    color: animatedValue.interpolate({
      inputRange: [0, 1],
      outputRange: ["rgb(81, 81, 85)", "#EA4C89"],
    }),
  };

  return (
    <View style={[styles.container, isFocused && styles.inputFocused]}>
      <TextInput
        style={[styles.input, secureTextEntry && { paddingRight: 40 }]}
        onFocus={() => {
          setIsFocused(true);
          onFocus(); // Call parent's focus handler
        }}
        onBlur={() => setIsFocused(false)}
        keyboardType={keyboardType}
        onChangeText={onChangeText}
        maxLength={maxLength}
        value={value}
        secureTextEntry={hidePassword}
        autoCapitalize={keyboardType === "email-address" ? "none" : "sentences"}
        returnKeyType={secureTextEntry ? "done" : "next"}
      />

      <Animated.Text style={[styles.placeholder, labelStyle]}>
        {label}
      </Animated.Text>

      {secureTextEntry && (
        <TouchableOpacity
          style={styles.icon}
          onPress={() => setHidePassword(!hidePassword)}
        >
          <Icon
            name={hidePassword ? "eye-off" : "eye"}
            size={22}
            color="#666"
          />
        </TouchableOpacity>
      )}
    </View>
  );
};

export default Input;

const styles = StyleSheet.create({
  container: {
    width: "100%",
    height: 60,
    borderRadius: 10,
    borderWidth: 1,
    borderColor: "#b0b0b0",
    flexDirection: "row",
    alignItems: "center",
    paddingHorizontal: 10,
    position: "relative",
    backgroundColor: "#fff",
  },
  input: {
    flex: 1,
    height: "100%",
    paddingHorizontal: 5,
    zIndex: 88,
    borderColor: "#FFE2E6",
  },
  inputFocused: {
    borderColor: "#EA4C89",
  },
  placeholder: {
    position: "absolute",
    left: 38,
    top: 19,
    fontSize: 14,
    color: "rgb(81, 81, 85)",
    textTransform: "capitalize",
    backgroundColor: "#fff",
    paddingHorizontal: 5,
    zIndex: 2,
  },
  icon: {
    position: "absolute",
    right: 12,
    top: 18,
    zIndex: 99,
  },
});
