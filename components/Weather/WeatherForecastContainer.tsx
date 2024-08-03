import { Text, View } from "../Themed";
import { SafeAreaView } from "react-native-safe-area-context";
import React from "react";
import { StyleSheet } from "react-native";
import WeatherIcon from "./WeatherIcon";

type WeatherForecastContainerProps = {
  time: number;
  icon: string;
  temp: number;
};

export default function WeatherForecastContainer(
  props: WeatherForecastContainerProps
) {
  return (
    <SafeAreaView style={styles.safeArea}>
      <View style={styles.weatherContainer}>
        <Text style={styles.timeText}>{props.time}</Text>
        <WeatherIcon iconName={props.icon} width={50} height={50} />
        <Text style={styles.timeText}>{props.temp}°C</Text>
      </View>
    </SafeAreaView>
  );
}

const styles = StyleSheet.create({
  safeArea: {
    flex: 1,
  },
  weatherContainer: {
    display: "flex",
    flexDirection: "column",
    alignItems: "center",
    backgroundColor: "#1c804d",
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
