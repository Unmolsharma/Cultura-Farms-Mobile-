import StyledInput from "../Styled/StyledInput";
import StyledSignupText from "../Styled/StyledText";
import { UserInfo } from "./Signup";

export const FarmName = ({
  userInfo,
  updateFormValue,
}: {
  userInfo: UserInfo;
  updateFormValue: Function;
}) => {
  return (
    <>
      <StyledSignupText>A few Details...</StyledSignupText>
      <StyledInput
        placeholder="Farm Name"
        value={userInfo.farm}
        onChangeText={(text: string) => updateFormValue("farm", text)}
      />
    </>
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
    <>
      <StyledSignupText>We're getting closer!</StyledSignupText>
      <StyledInput
        placeholder="Phone Number"
        value={userInfo.phone}
        onChangeText={(text: string) => updateFormValue("phone", text)}
      />
    </>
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
    <>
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
    </>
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
    <>
      <StyledSignupText>Just a few more...</StyledSignupText>
      <StyledInput
        placeholder="Farm type"
        value={userInfo.farmType}
        onChangeText={(text: string) => updateFormValue("farmType", text)}
      />
      <StyledInput
        placeholder="farmAcerage"
        value={userInfo.farmAcerage}
        onChangeText={(text: string) => updateFormValue("farmAcerage", text)}
      />
      {/* TODO: dropdown */}
      <StyledInput
        placeholder="cropsGrown"
        value={userInfo.cropsGrown}
        onChangeText={(text: string) => updateFormValue("cropsGrown", text)}
      />
    </>
  );
};
// export   // const HarvestInfo = ({
//   userInfo,
//   updateFormValue,
// }: {
//   userInfo: UserInfo;
//   updateFormValue: Function;
// }) => {
//   return (
//     <>
//       <Text>One more...</Text>
//       <TextInput
//         placeholder="Farm Street Address"
//         value={userInfo.farm}
//         onChangeText={(text:string) => updateFormValue("farm", text)}
//       />
//       <TextInput
//         placeholder="City"
//         value={userInfo.farm}
//         onChangeText={(text:string) => updateFormValue("city", text)}
//       />
//       {/* TODO: dropdown */}
//       <TextInput
//         placeholder="Country"
//         value={userInfo.farm}
//         onChangeText={(text:string) => updateFormValue("country", text)}
//       />
//     </>
//   );
// };
