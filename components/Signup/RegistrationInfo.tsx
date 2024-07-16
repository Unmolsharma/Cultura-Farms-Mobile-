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

// import { AddressInfo, FarmInfo, FarmName, PhoneInfo } from "./FormComponents";

const RegistrationInfo: React.FC<{
  userInfo: UserInfo;
  updateFormValue: Function;
  back: Function;
  handleSignUp: Function;
}> = ({ userInfo, updateFormValue, back, handleSignUp }) => {
  const [activeBtn, setActiveBtn] = useState<number>(0);
  return (
    <View>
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
          // style={styles.backBtn}
        />
      </TouchableOpacity>
      <SafeAreaView>
        {/* <Text>A few details...</Text> */}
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
        {/* {activeBtn === 4 && (
        <HarvestInfo userInfo={userInfo} updateFormValue={updateFormValue} />
      )} */}
        {/* TODO: call registration route then redirect to login page */}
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
      </SafeAreaView>
    </View>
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
    // backgroundColor: "black",
    textAlign: "center",
  },
  padding: {
    backgroundColor: "white",
    padding: 5,
  },
});

const FarmName = (props: { userInfo: UserInfo; updateFormValue: Function }) => {
  return (
    <>
      <StyledSignupText>A few Details...</StyledSignupText>
      <StyledInput
        placeholder="Farm Name"
        value={props.userInfo.farm}
        onChangeText={(text: string) => props.updateFormValue("farm", text)}
      />
    </>
  );
};

const PhoneInfo = (props: {
  userInfo: UserInfo;
  updateFormValue: Function;
}) => {
  return (
    <>
      <StyledSignupText>We're getting closer!</StyledSignupText>
      <StyledInput
        placeholder="Phone Number"
        value={props.userInfo.phone}
        onChangeText={(text: string) => props.updateFormValue("phone", text)}
      />
    </>
  );
};
const AddressInfo = (props: {
  userInfo: UserInfo;
  updateFormValue: Function;
}) => {
  return (
    <>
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
      {/* TODO: dropdown */}
      <StyledInput
        placeholder="Country"
        value={props.userInfo.country}
        onChangeText={(text: string) => props.updateFormValue("country", text)}
      />
    </>
  );
};

const FarmInfo = (props: { userInfo: UserInfo; updateFormValue: Function }) => {
  return (
    <>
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
      {/* TODO: dropdown */}
      <StyledInput
        placeholder="cropsGrown"
        value={props.userInfo.cropsGrown}
        onChangeText={(text: string) =>
          props.updateFormValue("cropsGrown", text)
        }
      />
    </>
  );
};
// const HarvestInfo = (userInfo: UserInfo, updateFormValue: Function) => {
//   return (
//     <>
//       <Text>One more...</Text>
//       <TextInput
//         placeholder="Farm Street Address"
//         value={userInfo.farm}
//         onChangeText={(text) => updateFormValue("farm", text)}
//       />
//       <TextInput
//         placeholder="City"
//         value={userInfo.farm}
//         onChangeText={(text) => updateFormValue("city", text)}
//       />
//       {/* TODO: dropdown */}
//       <TextInput
//         placeholder="Country"
//         value={userInfo.farm}
//         onChangeText={(text) => updateFormValue("country", text)}
//       />
//     </>
//   );
// };

export default RegistrationInfo;
