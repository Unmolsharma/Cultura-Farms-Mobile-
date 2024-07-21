import React, { useState, useEffect } from "react";
import { Image, StyleSheet, TouchableOpacity } from "react-native";
import { useHomeData, useProductTrends } from "../../components/UserContext";
import { Text, View } from "../../components/Themed";
import { SafeAreaView } from "react-native-safe-area-context";
import { ScrollView } from "react-native";
import { getCityAndState } from "../../components/functions/findLocation";
import Ionicons from "@expo/vector-icons/Ionicons";
import WeatherAlertsTab from "../../components/Weather/WeatherAlertsTab";
import WeatherTab from "../../components/Weather/WeatherTab";
import StyledNavHeader from "@/components/Styled/StyledNavHeader";

const sampleData = [
  { quarter: 1, earnings: 13000 },
  { quarter: 2, earnings: 16500 },
  { quarter: 3, earnings: 14250 },
  { quarter: 4, earnings: 19000 },
];

const timeSlots = [
  { label: "24 hours", value: 24, style: { fontSize: 20 } },
  { label: "48 hours", value: 48, style: { fontSize: 20 } },
  { label: "3 days", value: 72, style: { fontSize: 20 } },
];

const sampleDataLine = [
  { x: 1, y: 2 },
  { x: 2, y: 3 },
  { x: 3, y: 5 },
  { x: 4, y: 4 },
  { x: 5, y: 7 },
];

interface user {
  farm: string;
  latitute?: number; // Assuming latitude and longitude are optional
  longitude?: number;
  latitude?: number;
  // Add other user properties as needed
}

interface Location {
  city: string;
  state: string;
}

interface TimeWindow {
  timeWindow: number;
}

export default function Weather() {
  const { user } = useHomeData(); // Ensure useHomeData returns a typed response
  const [location, setLocation] = useState<Location>({ city: "", state: "" });
  const [timeWindow, setTimeWindow] = useState<number>(24);
  const [activeTab, setActiveTab] = useState<string>("Weather");

  useEffect(() => {
    if (user?.latitute != null && user?.longitude !== null) {
      if (user?.latitute && user?.longitude) {
        getCityAndState(user.latitute, user.longitude)
          .then((loc: Location | null) => {
            if (loc) {
              console.log(loc);
              setLocation({ city: loc.city, state: loc.state });
            } else {
              setLocation({ city: "Toronto", state: "Ontario" });
            }
          })
          .catch((error) => console.error("Failed to find location:", error));
      }
    }
  }, [user?.latitude, user?.longitude]);

  type onValueChangeFunction = (value: number) => void;

  const handleValueChange: onValueChangeFunction = (value) => {
    setTimeWindow(value);
  };

  return (
    <SafeAreaView
      style={[styles.container, { flex: 1, backgroundColor: "white" }]}
    >
      <ScrollView style={{ flex: 1, backgroundColor: "#ffffff" }}>
        <View style={styles.header}>
          <Image
            source={require("../../assets/images/home-logo.png")}
            style={styles.image}
          />
        </View>
        <StyledNavHeader title="Weather" />
        {/* <View style={styles.homebar}>
          <View style={styles.homebarLeft}>
            <Image
              source={require("../../assets/images/crusty-man.jpeg")}
              style={[styles.pfp, styles.margins]}
            />
            <Text style={[styles.heading, styles.margins]}>Weather</Text>
          </View>
          <View style={styles.homebarRight}>
            <Ionicons
              name="notifications-outline"
              color={"white"}
              size={25}
              style={styles.margins}
            />
            <Ionicons
              name="chatbubble-outline"
              color={"white"}
              size={25}
              style={styles.margins}
            />
          </View>
        </View> */}

        <View style={styles.navContainer}>
          <TouchableOpacity onPress={() => setActiveTab("Weather")}>
            <Text
              style={[
                styles.navSelect,
                { color: activeTab === "Weather" ? "green" : "black" },
              ]}
            >
              Weather
            </Text>
          </TouchableOpacity>
          <Text style={[styles.navDivider, styles.navSpacing]}>|</Text>
          <TouchableOpacity onPress={() => setActiveTab("WeatherAlerts")}>
            <Text
              style={[
                styles.navSelect,
                { color: activeTab === "WeatherAlerts" ? "green" : "black" },
              ]}
            >
              Weather Alerts
            </Text>
          </TouchableOpacity>
        </View>

        {activeTab === "Weather" ? <WeatherTab /> : <WeatherAlertsTab />}
      </ScrollView>
    </SafeAreaView>
  );
}

const styles = StyleSheet.create({
  rect: {
    flexDirection: "row",
    justifyContent: "center",
    alignItems: "center",
    width: "100%",
    paddingHorizontal: 15,
    paddingVertical: 10,
    backgroundColor: "#fff",
    borderRadius: 10,
    marginBottom: 15,
    shadowColor: "#000",
    shadowOffset: {
      width: 0,
      height: 1,
    },
    shadowOpacity: 0.18,
    shadowRadius: 1.0,

    elevation: 1,
  },
  header: {
    display: "flex",
    alignItems: "center",
  },
  margins: {
    marginVertical: 15,
    marginHorizontal: 10,
  },
  homebar: {
    display: "flex",
    flexDirection: "row",
    justifyContent: "space-between",
    alignItems: "center",
  },
  homebarLeft: {
    display: "flex",
    flexDirection: "row",
    alignItems: "center",
  },
  homebarRight: {
    display: "flex",
    flexDirection: "row",
    alignItems: "center",
  },
  navSelect: {
    fontSize: 18,
    color: "black",
    fontWeight: "600",
  },
  navDivider: {
    fontSize: 16,
    color: "white",
    fontWeight: "400",
  },
  navContainer: {
    display: "flex",
    flexDirection: "row",
    alignSelf: "center",
    marginTop: 20,
  },
  navSpacing: {
    marginHorizontal: 15,
  },
  dropdown: {
    color: "black",
  },
  chartContainer: {
    backgroundColor: "white",
    borderWidth: 1,
    borderRadius: 10,
  },
  break: {
    borderBottomColor: "#777777",
    color: "#777777",
    borderBottomWidth: 30,
    marginVertical: 20,
    marginTop: 20,
    marginBottom: 20,
  },
  leftAlign: {
    justifyContent: "flex-start",
  },
  container: {
    flex: 1,
    justifyContent: "center",
  },
  title: {
    fontSize: 24,
    fontWeight: "600",
    color: "black",
    textAlign: "left",
  },
  subtitle: {},
  image: {
    marginTop: 20,
    marginBottom: 15,
    width: 100,
    height: 30,
    marginRight: 15,
  },
  pfp: {
    width: 25,
    height: 25,
    borderRadius: 50,
  },
  heading: {
    marginBottom: 15,
    fontSize: 30,
    fontWeight: "bold",
    color: "white",
  },
  notifContainer: {
    flexDirection: "row",
    alignItems: "center",
    justifyContent: "space-between",
    // width: "100%",
    paddingHorizontal: 15,
    paddingVertical: 10,
    // maxWidth: "98%",
    backgroundColor: "#fff",
    borderRadius: 10,
    marginBottom: 15,
  },
  notifText: {
    fontSize: 15,
    flex: 1,
    flexWrap: "wrap",
    marginHorizontal: 15,
  },
  dashboardContainer: {
    backgroundColor: "transparent",
    // flex: 1,
    flexDirection: "row",
    justifyContent: "space-evenly",
    // alignItems: "center",
    flexWrap: "wrap",
    gap: 15,
    maxWidth: "89%",
  },
  dashboardView: {
    flexDirection: "row",
    justifyContent: "center",
    alignItems: "center",
    gap: 15,
    // width: "40%",
    padding: 20,
    paddingHorizontal: 30,
    backgroundColor: "#fff",
    borderRadius: 15,
  },
  dashboardTitle: {
    marginTop: 10,
    fontWeight: "800",
    fontSize: 25,
    color: "black",
  },
  dashboardText: {
    fontWeight: "300",
  },
  weatherSubtitle: {
    marginTop: 30,
    fontWeight: "500",
    fontSize: 12,
    textAlign: "center",
    letterSpacing: 0.644051,
    color: "#777777",
    textShadowColor: "rgba(0, 0, 0, 0.25)",
    textShadowRadius: 10,
  },
  weatherView: {
    flexDirection: "column",
    justifyContent: "flex-start",
    alignItems: "flex-start",
    width: "100%",
    paddingHorizontal: 15,
    paddingVertical: 10,
    backgroundColor: "#fff",
    borderRadius: 10,
    marginBottom: 5,
    shadowColor: "#000",
    shadowOffset: {
      width: 0,
      height: 1,
    },
    shadowOpacity: 0.18,
    shadowRadius: 1.0,

    elevation: 1,
  },
  alertBox: {
    flexDirection: "row",
    alignItems: "flex-start",
    color: "black",
    textAlign: "left",
    marginTop: -13,
    borderRadius: 50,
  },
  alertText: {
    color: "black",
    textAlign: "left",
    fontWeight: "300",
  },
  forecastBox: {},
  forecastText: {},
  forecastTitle: {},
  hourlyText: {},
  analyticsBox: {},
  analyticsTitle: {},
});

const pickerSelectStyles = StyleSheet.create({
  inputIOS: {
    fontSize: 16,
    paddingVertical: 12,
    paddingHorizontal: 10,
    borderWidth: 1,
    borderColor: "gray",
    borderRadius: 4,
    backgroundColor: "white",
    color: "black",
    paddingRight: 30, // to ensure the text is never behind the icon
  },
  inputAndroid: {
    fontSize: 16,
    paddingHorizontal: 10,
    paddingVertical: 8,
    borderWidth: 0.5,
    borderColor: "purple",
    borderRadius: 8,
    backgroundColor: "white",
    color: "black",
    paddingRight: 30, // to ensure the text is never behind the icon
  },
});
