import React, { useState } from "react";
import {
  StyleSheet,
  View,
  Text,
  TextInput,
  Button,
  Alert,
  SafeAreaView,
} from "react-native";
import { router } from "expo-router";

import { useAuth } from "../components/AuthContext";
import StyledInput from "../components/Styled/StyledInput";
import StyledButton from "../components/Styled/StyledButton";
import StyledDropdown from "../components/Styled/StyledDropdown";
import StyledSignUpSafeView from "../components/Styled/StyledSignUpSafeView";
import StyledSignupText from "../components/Styled/StyledText";
import StyledTextLink from "../components/Styled/StyledTextLink";
import StyledLogo from "../components/Styled/StyledLogo";
import StyledGoogleButton from "../components/Styled/StyledGoogleLogin";
import StyledBorderLine from "../components/Styled/StyledBorderLine";

const LoginScreen: React.FC<[]> = () => {
  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");

  const { onLogin } = useAuth();

  const handleLogin = async () => {
    const result = await onLogin!(email, password);

    if (!result.error) {
      router.replace("/Home");
    } else {
      Alert.alert("Invalid credentials");
    }
  };

  const handleSignUp = () => {
    router.push("/Signup");
  };

  return (
    <StyledSignUpSafeView>
      <StyledLogo />
      <StyledSignupText>Log in to Cultura</StyledSignupText>

      <View style={styles.padding}></View>

      <StyledGoogleButton title="Login with Google" onPress={handleLogin} />

      <StyledBorderLine />

      <StyledInput
        value={email}
        onChangeText={setEmail}
        placeholder="Username"
      />
      <StyledInput
        isPassword
        value={password}
        onChangeText={setPassword}
        placeholder="Password"
      />

      <View style={styles.padding}></View>

      <StyledButton title="Login" onPress={handleLogin} />

      <Text style={styles.text}>
        <StyledTextLink
          title="Reset Password"
          onPress={handleSignUp}
          link="/Signup"
        />
      </Text>
      <Text style={styles.text}>
        Don't have an account?{" "}
        <StyledTextLink title="Sign up" onPress={handleSignUp} link="/Signup" />
      </Text>
    </StyledSignUpSafeView>
  );
};
const styles = StyleSheet.create({
  text: {
    width: "100%",
    // backgroundColor: "black",
    textAlign: "center",
    marginBottom: 10,
  },
  padding: {
    padding: 5,
  },
});
export default LoginScreen;
