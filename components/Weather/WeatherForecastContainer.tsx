import { Text, View } from "../Themed";
import { SafeAreaView } from "react-native-safe-area-context";
import React from "react";
import { StyleSheet } from "react-native";
import Icon01d from "../../assets/images/openWeatherIcons/01d.svg"
import Icon01n from "../../assets/images/openWeatherIcons/01n.svg";
import Icon02d from "../../assets/images/openWeatherIcons/02d.svg";
import Icon02n from "../../assets/images/openWeatherIcons/02n.svg";
import Icon03d from "../../assets/images/openWeatherIcons/03d.svg";
import Icon03n from "../../assets/images/openWeatherIcons/03n.svg";
import Icon04d from "../../assets/images/openWeatherIcons/04d.svg";
import Icon04n from "../../assets/images/openWeatherIcons/04n.svg";
import Icon09d from "../../assets/images/openWeatherIcons/09d.svg";
import Icon09n from "../../assets/images/openWeatherIcons/09n.svg";
import Icon10d from "../../assets/images/openWeatherIcons/10d.svg";
import Icon10n from "../../assets/images/openWeatherIcons/10n.svg";
import Icon11d from "../../assets/images/openWeatherIcons/11d.svg";
import Icon11n from "../../assets/images/openWeatherIcons/11n.svg";
import Icon13d from "../../assets/images/openWeatherIcons/13d.svg";
import Icon13n from "../../assets/images/openWeatherIcons/13n.svg";
import Icon50d from "../../assets/images/openWeatherIcons/50d.svg";
import Icon50n from "../../assets/images/openWeatherIcons/50n.svg";
import Icon1232n from "../../assets/images/openWeatherIcons/1232n.svg";

const iconMap: { [key: string]: any } = {
  "01d": Icon01d,
  "01n": Icon01n,
  "02d": Icon02d,
  "02n": Icon02n,
  "03d": Icon03d,
  "03n": Icon03n,
  "04d": Icon04d,
  "04n": Icon04n,
  "09d": Icon09d,
  "09n": Icon09n,
  "10d": Icon10d,
  "10n": Icon10n,
  "11d": Icon11d,
  "11n": Icon11n,
  "13d": Icon13d,
  "13n": Icon13n,
  "50d": Icon50d,
  "50n": Icon50n,
  "1232n": Icon1232n
};


type WeatherForecastContainerProps = {
  time: number;
  icon: string;
  temp: number;
};

export default function WeatherForecastContainer(
  props: WeatherForecastContainerProps
) {
  const SvgIcon = iconMap[props.icon];

     // Fallback if icon is not found
     if (!SvgIcon) {
       console.warn(`Icon not found for ${props.icon}`);
       return null;
     }

  return (
    <SafeAreaView style={styles.safeArea}>
      <View style={[styles.weatherContainer, styles.shadow]}>
        <Text style={styles.timeText}>{props.time}</Text>
        <SvgIcon xml={SvgIcon} width="50" height="50" fill="white" />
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
  shadow: {
    shadowColor: '#000',
    shadowOffset: { width: 0, height: 2 },
    shadowOpacity: 0.2,
    shadowRadius: 5,
    elevation: 3,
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
    color: 'white',
  },
});
