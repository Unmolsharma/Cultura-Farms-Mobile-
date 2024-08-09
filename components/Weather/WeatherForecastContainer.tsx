import { Text, View } from "../Themed";
import { SafeAreaView } from "react-native-safe-area-context";
import React from "react";
import { StyleSheet } from "react-native";
import { SvgXml } from 'react-native-svg';

const iconMap: { [key: string]: any } = {
  "01d": require("../../assets/images/openWeatherIcons/01d.svg"),
  "01n": require("../../assets/images/openWeatherIcons/01n.svg"),
  "02d": require("../../assets/images/openWeatherIcons/02d.svg"),
  "02n": require("../../assets/images/openWeatherIcons/02n.svg"),
  "03d": require("../../assets/images/openWeatherIcons/03d.svg"),
  "03n": require("../../assets/images/openWeatherIcons/03n.svg"),
  "04d": require("../../assets/images/openWeatherIcons/04d.svg"),
  "04n": require("../../assets/images/openWeatherIcons/04n.svg"),
  "09d": require("../../assets/images/openWeatherIcons/09d.svg"),
  "09n": require("../../assets/images/openWeatherIcons/09n.svg"),
  "10d": require("../../assets/images/openWeatherIcons/10d.svg"),
  "10n": require("../../assets/images/openWeatherIcons/10n.svg"),
  "11d": require("../../assets/images/openWeatherIcons/11d.svg"),
  "11n": require("../../assets/images/openWeatherIcons/11n.svg"),
  "13d": require("../../assets/images/openWeatherIcons/13d.svg"),
  "13n": require("../../assets/images/openWeatherIcons/13n.svg"),
  "50d": require("../../assets/images/openWeatherIcons/50d.svg"),
  "50n": require("../../assets/images/openWeatherIcons/50n.svg"),
  "1232n": require("../../assets/images/openWeatherIcons/1232n.svg")
};


type WeatherForecastContainerProps = {
  time: number;
  icon: string;
  temp: number;
};

export default function WeatherForecastContainer(
  props: WeatherForecastContainerProps
) {
  const SvgIcon = iconMap[props.icon]

  console.log(`Rendering icon for ${props.icon}:`, SvgIcon);

  // Fallback if icon is not found
  if (!SvgIcon) {
    console.warn(`Icon not found for ${props.icon}`);
    return null;
  }

  return (
    <SafeAreaView style={styles.safeArea}>
      <View style={styles.weatherContainer}>
        <Text style={styles.timeText}>{props.time}</Text>
        <SvgXml xml={SvgIcon} width="50" height="50" />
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
  icon: {
    width: 50, 
    height: 50, 
  },
});
