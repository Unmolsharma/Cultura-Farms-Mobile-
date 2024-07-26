import { StyleSheet, Image, StatusBar } from "react-native";
import { Ionicons, FontAwesome, MaterialCommunityIcons, MaterialIcons } from "@expo/vector-icons";
import { Text, View } from "../../components/Themed";
import { useState } from "react";
import StyledButton from "../../components/Styled/StyledButton";
import { useAuth } from "../../components/AuthContext";
import { darkGreen, lightGreen } from "../../constants/Colors";
import { ScrollView, TouchableOpacity } from "react-native";
import StyledInput from "../Styled/StyledInput";
import { SafeAreaView } from "react-native-safe-area-context";

export default function EditProfile(props: { setPageState: (value: String) => void; }) {
  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");
  const [name, setName] = useState("");
  const [phone, setPhone] = useState("");
  const [address, setAddress] = useState("");
  const [acerage, setAcerage] = useState("");

  return (
    <SafeAreaView style={styles.safeArea}>
      <View>
        <View style={styles.headerBackground}></View>
        <View style={styles.topBar}>
          <TouchableOpacity onPress={() => props.setPageState("Settings")}>
            <MaterialIcons name="arrow-back" style={styles.backButton} />
          </TouchableOpacity>
          <Text style={styles.title}>Edit Profile</Text>
          <View style={styles.backButton}></View>
        </View>

        <View style={styles.headerContainer}>
          <Image source={require("../../assets/images/crusty-man.jpeg")} style={styles.image} />
          <TouchableOpacity>
            <Text>Change Picture</Text>
          </TouchableOpacity>
        </View>
        <ScrollView>
          <View style={styles.contentContainer}>
            <Text style={styles.inputTitle}>Farm Name</Text>
            <StyledInput value={name} onChangeText={setName} placeholder="Name" />
            <Text style={styles.inputTitle}>Email</Text>
            <StyledInput value={email} onChangeText={setEmail} placeholder="Email" />
            <Text style={styles.inputTitle}>Phone Number</Text>
            <StyledInput value={phone} onChangeText={setPhone} placeholder="Phone Number" />
            <Text style={styles.inputTitle}>Password</Text>
            <StyledInput value={password} onChangeText={setPassword} placeholder="Password" isPassword={true} />
            <Text style={styles.inputTitle}>Address</Text>
            <StyledInput value={address} onChangeText={setAddress} placeholder="Address" />
            <Text style={styles.inputTitle}>Farm</Text>
            <StyledInput value={acerage} onChangeText={setAcerage} placeholder="Acerage" />
            <View style={styles.updatebutton}>
              <Text style={styles.updateButtonText}>Update</Text>
            </View>
          </View>
        </ScrollView>
      </View>
    </SafeAreaView>
  );
}

const styles = StyleSheet.create({
  safeArea: {
    flex: 1,
  },
  container: {
    flex: 1,
    // alignItems: "center",
    // justifyContent: "center",
  },
  // Header Area
  headerBackground: {
    position: "absolute",
    top: 0,
    backgroundColor: darkGreen,
    width: "100%",
    height: 200,
    justifyContent: "center",
    alignItems: "center",
  },
  topBar: {
    display: "flex",
    alignItems: "center",
    justifyContent: "space-between",
    flexDirection: "row",
    width: "100%",
    marginTop: StatusBar.currentHeight,
    backgroundColor: "rgba(255,255,255,0.0)",
  },
  headerContainer: {
    alignItems: "center",
    width: "100%",
    backgroundColor: "rgba(255,255,255,0.0)",
  },
  title: {
    fontSize: 18,
    fontWeight: "bold",
    color: "white",
  },
  image: {
    width: 180,
    height: 180,
    marginTop: 20,
    borderRadius: 100,
    borderWidth: 5,
    borderColor: "white",
  },
  backButton: {
    fontSize: 32,
    color: "white",
    width: 30,
    marginLeft: 10,
  },
  // Content
  contentContainer: {
    padding: 10,
    paddingTop: 0,
  },
  inputTitle: {
    fontSize: 16,
    fontWeight: "bold",
    marginTop: 10,
    marginLeft: 13,
    marginBottom: -10,
  },
  updatebutton: {
    backgroundColor: "black",
    marginHorizontal: 30,
    padding: 10,
    paddingHorizontal: 20,
    borderRadius: 10,
    marginTop: 20,
    alignItems: "center",
  },
  updateButtonText: {
    color: "white",
    fontSize: 16,
    fontWeight: "bold",
  },
});
