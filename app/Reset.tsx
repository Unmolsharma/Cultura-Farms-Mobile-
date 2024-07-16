import React, { useState } from "react";
import {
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

const ResetScreen: React.FC<[]> = () => {
  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");

  const { onReset } = useAuth(); // check if email exists in DB, not useAuth()

  const handleBack = () => {
    router.replace("/Login")
  }

  const handleReset = async () => {
    const result = await onReset!(email, password);

    if (!result.error) {
      Alert.alert('Email sent. Please Check Your Inbox.')
      router.replace("/Login");
    } else {
      Alert.alert("Invalid Username. Please Sign Up!");
    }
  };

  return (
    <StyledSignUpSafeView>
      <StyledSignupText>Reset Password</StyledSignupText>
      <StyledInput
        value={email}
        onChangeText={setEmail}
        placeholder="Enter Username Here"
      />

      <StyledButton title="Send Reset Link" onPress={handleReset} />
      <StyledButton title="Return to Login" onPress={handleBack} />
    </StyledSignUpSafeView>
  );
};

export default ResetScreen;
