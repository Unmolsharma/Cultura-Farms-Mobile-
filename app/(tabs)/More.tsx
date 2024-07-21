import { StyleSheet, Image, StatusBar } from "react-native";

import {
  Ionicons,
  FontAwesome,
  MaterialCommunityIcons,
  MaterialIcons,
} from "@expo/vector-icons";

import { Text, View } from "../../components/Themed";
import { useState } from "react";
import StyledButton from "../../components/Styled/StyledButton";
import { useAuth } from "../../components/AuthContext";
import { darkGreen, lightGreen } from "../../constants/Colors";
import { ScrollView, TouchableOpacity } from "react-native";

import EditProfile from "../../components/More/EditProfile";
import { Link } from "expo-router";

export default function Home() {
  const [pageState, setPageState] = useState("Settings");

  if (pageState === "Editing Profile") {
    return <EditProfile setPageState={setPageState} />;
  } else if (pageState === "Settings") {
    return <Settings setPageState={setPageState} />;
  }
}

function Settings(props: { setPageState: (value: String) => void }) {
  const { onLogout } = useAuth();

  return (
    <View style={styles.container}>
      <View style={styles.headerBackground}></View>
      <View style={styles.topBar}>
        <Text style={styles.title}>More</Text>
      </View>
      <View style={styles.headerContainer}>
        <Image
          source={require("../../assets/images/crusty-man.jpeg")}
          style={styles.image}
        />
        <TouchableOpacity
          style={styles.editButton}
          onPress={() => props.setPageState("Editing Profile")}
        >
          <Text style={styles.editButtonText}>Edit Profile</Text>
        </TouchableOpacity>
        {/* <StyledButton title="Edit Profile" onPress={props.setIsEditing(true)} /> */}
      </View>

      <ScrollView>
        <View style={styles.contentContainer}>
          <Text style={styles.sectionTitle}>Other (Coming Soon!)</Text>
          <MenuItem title="Soil Test Results" onPress={() => props.navigation.navigate('ComingSoon')} />
            <MenuItem title="Plant + Disease Detection" onPress={() => props.navigation.navigate('ComingSoon')} />
          <MenuLink title="My Notes" href="/Notes" />
          <MenuItem title="AgroDashboard" onPress={() => props.navigation.navigate('ComingSoon')} />
          <View
            style={styles.separator}
            lightColor="#eee"
            darkColor="rgba(255,255,255,0.1)"
          ></View>
          <Text style={styles.sectionTitle}>Content</Text>
          <MenuItem title="Forums" onPress={() => {}} />
          <MenuItem title="News" onPress={() => {}} />

          <View
            style={styles.separator}
            lightColor="#eee"
            darkColor="rgba(255,255,255,0.1)"
          ></View>
          <Text style={styles.sectionTitle}>Preferences</Text>
          <MenuItem title="Language" onPress={() => props.navigation.navigate('ComingSoon')} />
          <MenuItem title="Dark Mode" onPress={() => props.navigation.navigate('ComingSoon')} />
          <MenuItem title="Suspend Alerts" onPress={() => props.navigation.navigate('ComingSoon')} />
        </View>
        <StyledButton title="Sign Out" onPress={onLogout} />
      </ScrollView>
    </View>
  );
}
function MenuItem(props: { title: string; onPress: () => void }) {
  return (
    <TouchableOpacity>
      <View style={styles.menuItemContainer}>
        <Text style={styles.menuItemText}>{props.title}</Text>
        <MaterialIcons name="arrow-forward-ios" size={18} color="black" />
      </View>
    </TouchableOpacity>
  );
}

function MenuLink(props: {title: string; href: string}) {
  return (
    <Link href={props.href} style={styles.menuItemContainer}>
      <Text style={styles.menuItemText}>{props.title}</Text>
      <MaterialIcons name="arrow-forward-ios" size={18} color="black" />
    </Link>
  )


}

const styles = StyleSheet.create({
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
    width: 150,
    height: 150,
    marginTop: 20,
    borderRadius: 100,

    borderWidth: 5,
    borderColor: "white",
  },

  editButton: {
    backgroundColor: "black",
    padding: 10,
    paddingHorizontal: 20,
    borderRadius: 5,
    marginTop: 10,
  },
  editButtonText: {
    color: "white",
    fontSize: 16,
  },

  // Content
  contentContainer: {
    width: "100%",
    padding: 20,
    paddingBottom: 0,
  },
  sectionTitle: {
    fontSize: 18,
    fontWeight: "bold",
    color: "black",

    marginBottom: 10,
  },
  separator: {
    marginVertical: 20,
    width: "80%",
  },

  // Menu Item
  menuItemContainer: {
    display: "flex",
    flexDirection: "row",
    justifyContent: "space-between",
    alignItems: "center",
    backgroundColor: "white",
    borderRadius: 10,
    marginBottom: 10,
  },
  menuItemText: {
    fontSize: 16,
    color: "black",
  },
});
