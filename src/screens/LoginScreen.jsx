import { useState } from "react";
import { Alert, Keyboard, StyleSheet } from "react-native";
import {
  KeyboardAvoidingView,
  Platform,
  TouchableWithoutFeedback,
  Text,
  View,
  ScrollView,
} from "react-native";
import { validateLogin } from "../Utils/validation";
import Input from "../Components/CustomInput";
import CustomBtn from "../Components/CustomBtn";
import Header from "../Components/Header";

const LoginScreen = ({ navigation }) => {
  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");
  const [errors, setErrors] = useState({ email: "", password: "" });

  const handleLogin = () => {
    const { valid, errors: newErrors } = validateLogin(email, password);
    setErrors(newErrors);

    if (valid)
      Alert.alert("Login Data", `Email: ${email}\nPassword: ${password}`);
  };

  return (
    <KeyboardAvoidingView
      style={styles.keyboardContainer}
      behavior={Platform.OS === "ios" ? "padding" : "height"}
      keyboardVerticalOffset={Platform.OS === "ios" ? 64 : 0}
    >
      <TouchableWithoutFeedback onPress={() => Keyboard.dismiss()}>
        <View style={styles.topContainer}>
          <Header navigation={navigation} text="Login" />

          <ScrollView
            contentContainerStyle={styles.containers}
            keyboardShouldPersistTaps="handled"
          >
            <Text style={styles.heading}>
              Enter Your Details For Verification
            </Text>
            <Text style={styles.subHeading}>
              This email will be used for all communication. You will receive an
              OTP.
            </Text>

            <Input
              label="Email"
              keyboardType="email-address"
              value={email}
              onChangeText={setEmail}
            />
            {errors.email ? (
              <Text style={styles.error}>{errors.email}</Text>
            ) : null}

            <Input
              label="Password"
              secureTextEntry
              value={password}
              onChangeText={setPassword}
            />
            {errors.password ? (
              <Text style={styles.error}>{errors.password}</Text>
            ) : null}

            <CustomBtn
              text="Continue"
              btnBg={"#EA4C89"}
              width="100%"
              onPress={handleLogin}
            />
          </ScrollView>
        </View>
      </TouchableWithoutFeedback>
    </KeyboardAvoidingView>
  );
};

export default LoginScreen;

const styles = StyleSheet.create({
  keyboardContainer: {
    flex: 1,
    backgroundColor: "#fff",
  },
  topContainer: { flex: 1, backgroundColor: "#f2f2f2" },
  containers: {
    flexGrow: 1,
    paddingHorizontal: 20,
    paddingVertical: 30,
    justifyContent: "center",
    alignItems: "flex-start",
    gap: 14,
  },
  heading: {
    fontSize: 24,
    color: "#000",
  },
  subHeading: {
    fontSize: 13,
    color: "gray",
    lineHeight: 21,
  },
  error: {
    color: "red",
    fontSize: 12,
    alignSelf: "flex-start",
    marginLeft: 10,
    marginTop: -5,
  },
});
