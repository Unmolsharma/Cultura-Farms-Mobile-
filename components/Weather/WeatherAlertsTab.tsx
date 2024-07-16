import { Text, View } from "../Themed";
import { SafeAreaView } from "react-native-safe-area-context";
import { ScrollView } from "react-native";
import React, { useState, useEffect } from "react";
import WeatherCropContainer from "./WeatherCropContainer";
import { Image, StyleSheet, TouchableOpacity } from "react-native";

export default function WeatherAlerts() {
  return (
    <SafeAreaView style={styles.container}>
      <ScrollView>
        <View style={styles.header}>
          <Text style={styles.heading}>Your Crops</Text>
        </View>
        <View style={styles.alertContainer}>
          <WeatherCropContainer />
        </View>
      </ScrollView>
    </SafeAreaView>
  );
}

const styles = StyleSheet.create({
  header: {
    display: "flex",
    alignItems: "center",
  },
  container: {
    flex: 1,
    justifyContent: "center",
  },
  heading: {
    marginBottom: 15,
    fontSize: 25,
    fontWeight: "bold",
    color: "white",
  },
  alertContainer: {
    display: "flex",
    flexDirection: "column",
    justifyContent: "center",
    alignItems: "center",
    minWidth: 350,
  },
});
