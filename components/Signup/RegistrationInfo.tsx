import React, { useState } from "react";
import {
  Text,
  TextInput,
  Button,
  Image,
  SafeAreaView,
  StyleSheet,
  TouchableOpacity,
} from "react-native";

import { UserInfo } from "./Signup";
import { View } from "../Themed";
import { router } from "expo-router";
import StyledInput from "../Styled/StyledInput";
import StyledButton from "../Styled/StyledButton";
import StyledSignUpSafeView from "../Styled/StyledSignUpSafeView";
import StyledSignupText from "../Styled/StyledText";

import StyledTextLink from "../Styled/StyledTextLink";

const RegistrationInfo: React.FC<{
  userInfo: UserInfo;
  updateFormValue: Function;
  back: Function;
  handleSignUp: Function;
}> = ({ userInfo, updateFormValue, back, handleSignUp }) => {
  const [activeBtn, setActiveBtn] = useState<number>(0);
  return (
    <SafeAreaView style={styles.safeArea}>
      <TouchableOpacity
        onPress={() => {
          if (activeBtn === 0) {
            back();
          } else {
            setActiveBtn((prev) => prev - 1);
          }
        }}
      >
        <Image
          source={require("../../assets/images/back-black.png")}
          style={styles.backBtn}
        />
      </TouchableOpacity>
      <View>
        <Dots activeBtn={activeBtn} />
        {activeBtn === 0 && (
          <FarmName userInfo={userInfo} updateFormValue={updateFormValue} />
        )}
        {activeBtn === 1 && (
          <PhoneInfo userInfo={userInfo} updateFormValue={updateFormValue} />
        )}
        {activeBtn === 2 && (
          <AddressInfo userInfo={userInfo} updateFormValue={updateFormValue} />
        )}
        {activeBtn === 3 && (
          <FarmInfo userInfo={userInfo} updateFormValue={updateFormValue} />
        )}
        <StyledButton
          title="Next"
          onPress={async () => {
            if (activeBtn === 3) {
              await handleSignUp();
              router.push("/");
              return;
            } else {
              setActiveBtn((prev) => prev + 1);
            }
          }}
        />
      </View>
    </SafeAreaView>
  );
};

const Dots = ({ activeBtn }: { activeBtn: number }) => {
  const getDotStyle = (currBtn: number) => {
    if (activeBtn === currBtn) {
      return styles.activeBtn;
    }
    if (activeBtn > currBtn) {
      return styles.pastBtn;
    }
    return styles.btn;
  };
  return (
    <View style={styles.container}>
      {[...new Array(4)].map((_, index) => (
        <TouchableOpacity key={index} style={getDotStyle(index)} />
      ))}
    </View>
  );
};

const styles = StyleSheet.create({
  safeArea: {
    flex: 1,
    paddingHorizontal: 16,
    paddingTop: 16,
  },
  backBtn: { width: 30, height: 30, top: 30, left: 30, position: "absolute" },
  pastBtn: {
    padding: 5,
    backgroundColor: "#67CC77",
    width: 10,
    height: 10,
    borderRadius: 100,
    marginHorizontal: 5,
  },
  activeBtn: {
    padding: 5,
    backgroundColor: "black",
    width: 10,
    height: 10,
    borderRadius: 100,
    marginHorizontal: 5,
  },
  btn: {
    padding: 5,
    backgroundColor: "#eaeaea",
    width: 10,
    height: 10,
    borderRadius: 100,
    marginHorizontal: 5,
  },
  container: {
    flex: 1,
    flexDirection: "row",
    marginVertical: 19,
    justifyContent: "center",
    alignItems: "center",
    alignSelf: "center",
  },
  text: {
    width: "100%",
    textAlign: "center",
  },
  padding: {
    backgroundColor: "white",
    padding: 5,
  },
});

const FarmName = (props: { userInfo: UserInfo; updateFormValue: Function }) => {
  return (
    <SafeAreaView>
      <StyledSignupText>A few Details...</StyledSignupText>
      <StyledInput
        placeholder="Farm Name"
        value={props.userInfo.farm}
        onChangeText={(text: string) => props.updateFormValue("farm", text)}
      />
    </SafeAreaView>
  );
};

const PhoneInfo = (props: {
  userInfo: UserInfo;
  updateFormValue: Function;
}) => {
  return (
    <SafeAreaView>
      <StyledSignupText>We're getting closer!</StyledSignupText>
      <StyledInput
        placeholder="Phone Number"
        value={props.userInfo.phone}
        onChangeText={(text: string) => props.updateFormValue("phone", text)}
      />
    </SafeAreaView>
  );
};

const AddressInfo = (props: {
  userInfo: UserInfo;
  updateFormValue: Function;
}) => {
  return (
    <SafeAreaView>
      <StyledSignupText>Almost There...</StyledSignupText>
      <StyledInput
        placeholder="Farm Street Address"
        value={props.userInfo.farmAddress}
        onChangeText={(text: string) =>
          props.updateFormValue("farmAddress", text)
        }
      />
      <StyledInput
        placeholder="City"
        value={props.userInfo.city}
        onChangeText={(text: string) => props.updateFormValue("city", text)}
      />
      <StyledInput
        placeholder="Country"
        value={props.userInfo.country}
        onChangeText={(text: string) => props.updateFormValue("country", text)}
      />
    </SafeAreaView>
  );
};

const FarmInfo = (props: { userInfo: UserInfo; updateFormValue: Function }) => {
  return (
    <SafeAreaView>
      <StyledSignupText>Just a few more...</StyledSignupText>
      <StyledInput
        placeholder="Farm type"
        value={props.userInfo.farmType}
        onChangeText={(text: string) => props.updateFormValue("farmType", text)}
      />
      <StyledInput
        placeholder="farmAcerage"
        value={props.userInfo.farmAcerage}
        onChangeText={(text: string) =>
          props.updateFormValue("farmAcerage", text)
        }
      />
      <StyledInput
        placeholder="cropsGrown"
        value={props.userInfo.cropsGrown}
        onChangeText={(text: string) =>
          props.updateFormValue("cropsGrown", text)
        }
      />
    </SafeAreaView>
  );
};

export default RegistrationInfo;
