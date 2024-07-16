import { Text, View } from "../Themed";
import { SafeAreaView } from "react-native-safe-area-context";
import { ScrollView } from "react-native";
import React, { useState, useEffect } from "react";
import { Image, StyleSheet, TouchableOpacity } from "react-native";
import { timeEnd } from "console";
import { getWeatherIcon } from "../functions/miscWeatherFunctions";
import { Asset } from "expo-asset";
import { icons } from "../../outputs/WeatherIcons";
import WeatherIcon from "../../components/Weather/WeatherIcon";

type WeatherForecastContainerProps = {
  time: number;
  icon: string;
  temp: number;
};

export default function WeatherForecastContainer(
  props: WeatherForecastContainerProps
) {
  return (
    <View style={styles.weatherContainer}>
      <Text style={styles.timeText}>{props.time}</Text>
      {/* <WeatherIcon iconName={props.icon} width={50} height={50} /> */}
      <Text style={styles.timeText}>{props.temp}°C</Text>
    </View>
  );
}

const styles = StyleSheet.create({
  weatherContainer: {
    display: "flex",
    flexDirection: "column",
    alignItems: "center",
    backgroundColor: "#67CC77",
    color: "white",
    maxWidth: 85,
    height: 160,
    borderRadius: 30,
    marginVertical: 25,
    marginHorizontal: 15,
    paddingHorizontal: 10,
  },
  timeText: {
    fontSize: 24,
    color: "white",
    marginTop: 10,
    fontWeight: "300",
  },
  image: {
    width: 25,
    height: 25,
    borderRadius: 50,
    marginTop: 0,
  },
});
