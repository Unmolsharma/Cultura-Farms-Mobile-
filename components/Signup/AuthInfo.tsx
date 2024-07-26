import React, { useState } from "react";
import {StyleSheet, Text, TextInput, Button, Alert } from "react-native";
import { Link, router } from "expo-router";
import { UserInfo } from "./Signup";
import StyledInput from "../Styled/StyledInput";
import StyledButton from "../Styled/StyledButton";
import StyledSignUpSafeView from "../Styled/StyledSignUpSafeView";
import StyledSignupText from "../Styled/StyledText";
import StyledTextLink from "../Styled/StyledTextLink";
import StyledLogo from "../Styled/StyledLogo";
import StyledGoogleButton from "../Styled/StyledGoogleLogin";
import StyledBorderLine from "../Styled/StyledBorderLine";
import { SafeAreaView } from "react-native-safe-area-context";

const AuthInfo: React.FC<{
  userInfo: UserInfo;
  updateFormValue: Function;
  next: Function;
}> = ({ userInfo, updateFormValue, next }) => {
  const [confirmpass, setConfirmPass] = useState("");

  return (
    <SafeAreaView style={styles.safeArea}>
      <StyledSignUpSafeView>
        <StyledLogo />
        <StyledSignupText>Sign up for Cultura</StyledSignupText>
        <StyledGoogleButton />

        <StyledBorderLine />

        <StyledInput
          placeholder="Email"
          value={userInfo.email}
          onChangeText={(text: string) => updateFormValue("email", text)}
        />
        <StyledInput
          placeholder="Username"
          value={userInfo.username}
          onChangeText={(text: string) => updateFormValue("username", text)}
        />
        <StyledInput
          placeholder="Password"
          secureTextEntry
          value={userInfo.password}
          onChangeText={(text: string) => updateFormValue("password", text)}
        />
        <StyledInput
          placeholder="Confirm Password"
          secureTextEntry
          value={confirmpass}
          onChangeText={(text: string) => setConfirmPass(text)}
        />
        <StyledButton
          disabled={
            confirmpass !== userInfo.password ||
            !userInfo.username ||
            !userInfo.password ||
            !userInfo.email
          }
          title="Sign Up"
          onPress={next}
        />
        <Text style={styles.disclaimerText}>
          By continuing, you agree to the Cultura's Terms of Service and acknowledge you've read the Privacy Policy.
        </Text>
        <Text style={styles.text}>
          Have an account? <StyledTextLink title="Log in" link="/Login" />
        </Text>
      </StyledSignUpSafeView>
    </SafeAreaView>
  );
};

const styles = StyleSheet.create({
  safeArea: {
    flex: 1,
  },
  logo: {
    // flex: 1,
    // position: 'absolute',
    // top: 50,
    width: "100%",
    height: 30,
    marginBottom: 40,
    resizeMode: 'contain'
  },
  text: {
    width: "100%",
    // backgroundColor: "black",
    textAlign: "center",
  },
  disclaimerText: {
    width: "100%",
    textAlign: "center",
    fontSize: 10,
    color: "#777777",
    marginBottom: 10,
  },
  padding: {
    backgroundColor: "white",
    padding: 5,
  },
});

export default AuthInfo;
