import React from "react";
import StyledInput from "../Styled/StyledInput";
import StyledSignupText from "../Styled/StyledText";
import { UserInfo } from "./Signup";
import { SafeAreaView, StyleSheet } from "react-native-safe-area-context";

export const FarmName = ({
  userInfo,
  updateFormValue,
}: {
  userInfo: UserInfo;
  updateFormValue: Function;
}) => {
  return (
    <SafeAreaView style={styles.safeArea}>
      <StyledSignupText>A few Details...</StyledSignupText>
      <StyledInput
        placeholder="Farm Name"
        value={userInfo.farm}
        onChangeText={(text: string) => updateFormValue("farm", text)}
      />
    </SafeAreaView>
  );
};

export const PhoneInfo = ({
  userInfo,
  updateFormValue,
}: {
  userInfo: UserInfo;
  updateFormValue: Function;
}) => {
  return (
    <SafeAreaView style={styles.safeArea}>
      <StyledSignupText>We're getting closer!</StyledSignupText>
      <StyledInput
        placeholder="Phone Number"
        value={userInfo.phone}
        onChangeText={(text: string) => updateFormValue("phone", text)}
      />
    </SafeAreaView>
  );
};

export const AddressInfo = ({
  userInfo,
  updateFormValue,
}: {
  userInfo: UserInfo;
  updateFormValue: Function;
}) => {
  return (
    <SafeAreaView style={styles.safeArea}>
      <StyledSignupText>Almost There...</StyledSignupText>
      <StyledInput
        placeholder="Farm Street Address"
        value={userInfo.farm}
        onChangeText={(text: string) => updateFormValue("farm", text)}
      />
      <StyledInput
        placeholder="City"
        value={userInfo.city}
        onChangeText={(text: string) => updateFormValue("city", text)}
      />
      {/* TODO: dropdown */}
      <StyledInput
        placeholder="Country"
        value={userInfo.country}
        onChangeText={(text: string) => updateFormValue("country", text)}
      />
    </SafeAreaView>
  );
};

export const FarmInfo = ({
  userInfo,
  updateFormValue,
}: {
  userInfo: UserInfo;
  updateFormValue: Function;
}) => {
  return (
    <SafeAreaView style={styles.safeArea}>
      <StyledSignupText>Just a few more...</StyledSignupText>
      <StyledInput
        placeholder="Farm type"
        value={userInfo.farmType}
        onChangeText={(text: string) => updateFormValue("farmType", text)}
      />
      <StyledInput
        placeholder="Farm Acerage"
        value={userInfo.farmAcerage}
        onChangeText={(text: string) => updateFormValue("farmAcerage", text)}
      />
      {/* TODO: dropdown */}
      <StyledInput
        placeholder="Crops Grown"
        value={userInfo.cropsGrown}
        onChangeText={(text: string) => updateFormValue("cropsGrown", text)}
      />
    </SafeAreaView>
  );
};

const styles = StyleSheet.create({
  safeArea: {
    flex: 1,
    paddingHorizontal: 16,
    paddingTop: 16,
  },
});
