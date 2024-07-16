import React, { useState } from "react";
import {
  Alert,
  SafeAreaView,
} from "react-native";
import { router } from "expo-router";
import { useAuth } from "../AuthContext";
import AuthInfo from "./AuthInfo";
import RegistrationInfo from "./RegistrationInfo";
import StyledSignUpSafeView from "../Styled/StyledSignUpSafeView";

export interface UserInfo {
  username: string;
  password: string;
  name: string;
  email: string;
  farm: string;
  phone: string;
  country: string;
  city: string;
  farmType: string;
  farmAcerage: string;
  cropsGrown: string;
  farmAddress: string;
}

enum CurrPageType {
  "AUTH",
  "DETAILS",
}

const Signup: React.FC<{}> = () => {
  const [userInfo, setUserInfo] = useState<UserInfo>({
    username: "",
    password: "",
    name: "",
    email: "",
    farm: "",
    phone: "",
    country: "",
    city: "",
    farmType: "",
    farmAcerage: "",
    cropsGrown: "",
    farmAddress: "",
  });

  const [currPage, setCurrPage] = useState<CurrPageType>(CurrPageType.AUTH);

  const updateFormValue = (key: string, value: any) => {
    setUserInfo((prev: UserInfo) => ({ ...prev, [key]: value }));
  };

  const { onRegister } = useAuth();

  const handleSignUp = async () => {
    if (!userInfo.username || !userInfo.password) {
      return;
    }
    userInfo["name"] = userInfo["username"];
    const result = await onRegister!(userInfo);

    if (!result.error) {
      router.replace("/Login");
    } else {
      Alert.alert(result.msg);
    }
  };

  return (
    <SafeAreaView>
      {/* <Text>Sign Up for cultura</Text> */}
      {currPage === CurrPageType.AUTH && (
        <AuthInfo
          userInfo={userInfo}
          updateFormValue={updateFormValue}
          next={() => setCurrPage(CurrPageType.DETAILS)}
        />
      )}
      {currPage === CurrPageType.DETAILS && (
        <RegistrationInfo
          userInfo={userInfo}
          updateFormValue={updateFormValue}
          back={() => setCurrPage(CurrPageType.AUTH)}
          handleSignUp={handleSignUp}
        />
      )}
      {/* <TextInput
        placeholder="Username"
        value={userInfo.username}
        onChangeText={(text) => setUserInfo({ ...userInfo, username: text })}
      /> */}
      {/* Add more TextInput fields for other user information */}
      {/* <Button title="Sign Up" onPress={handleSignUp} /> */}
    </SafeAreaView>
  );
};

export default Signup;