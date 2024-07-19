import { Text, View } from "../Themed";
import { SafeAreaView } from "react-native-safe-area-context";
import React from "react";
import { StyleSheet } from "react-native";

export default function WeatherCropContainer() {
  return (
    <SafeAreaView style={styles.safeArea}>
      <View style={styles.cropContainer}>
        <Text style={[styles.header, styles.leftMargin]}>Corn</Text>
        <View style={[styles.infoContainer, styles.leftMargin]}>
          <Text style={styles.info}>Temperature Threshold: </Text>
          <Text style={styles.leftMargin}>X Degrees</Text>
        </View>
        <View style={[styles.infoContainer, styles.leftMargin]}>
          <Text style={styles.info}>Rainfall Threshold: </Text>
          <Text style={styles.leftMargin}>X mm</Text>
        </View>
        <Text style={[styles.edit, styles.leftMargin, { color: "#1C804D" }]}>
          Edit
        </Text>
      </View>
    </SafeAreaView>
  );
}

const styles = StyleSheet.create({
  safeArea: {
    flex: 1,
  },
  cropContainer: {
    backgroundColor: "white",
    color: "black",
    textAlign: "left",
    display: "flex",
    flexDirection: "column",
    borderRadius: 5,
    marginHorizontal: 10,
    fontWeight: "400",
    minWidth: 350,
  },
  infoContainer: {
    display: "flex",
    flexDirection: "row",
    backgroundColor: "white",
  },
  info: {
    fontWeight: "bold",
    color: "black",
  },
  leftMargin: {
    marginLeft: 10,
    color: "black",
  },
  header: {
    fontWeight: "bold",
    fontSize: 24,
    color: "black",
    marginTop: 10,
  },
  edit: {
    textDecorationLine: "underline",
    color: "#1C804D",
    marginBottom: 15,
    fontWeight: "700",
  },
});
