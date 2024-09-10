import React, { useState, useEffect, useCallback } from "react";
import { useFocusEffect } from "@react-navigation/native";
import { Text, View } from "../Themed";
import { SafeAreaView } from "react-native-safe-area-context";
import {
  ScrollView,
  StyleSheet,
  TouchableOpacity,
  useColorScheme,
  ActivityIndicator,
} from "react-native";
import Ionicons from "@expo/vector-icons/Ionicons";
import { useWeatherData } from "../../components/UserContext";
import { useHomeData } from "../../components/UserContext";
import {
  getUVCategory,
  getWindDirection,
  renderDailyForecast,
  renderHourlyForecast,
} from "../functions/miscWeatherFunctions";
import * as Colors from "../../constants/Colors"

const shadowColor = "hsla(0, 0%, 62%, 1)";

export default function WeatherTab() {
  const [refetchTrigger, setRefetchTrigger] = useState(0);
  const { crops, user } = useHomeData(refetchTrigger);
  if (!user) return null; // Wait until user is not null
  const { weatherData } = useWeatherData(refetchTrigger, user.latitude, user.longitude);
  const [period, setPeriod] = useState<string>("Hourly");
  const [isLoading, setIsLoading] = useState<boolean>(true);
  const colorScheme = useColorScheme();
  const themeTextStyle =
    colorScheme === "light" ? styles.lightThemeText : styles.darkThemeText;
  const inverseThemeText =
    colorScheme === "light" ? styles.blackText : styles.lightThemeText;
  const themeContainerStyle =
    colorScheme === "light"
      ? styles.lightContainerStyle
      : styles.darkContainerStyle;

  useEffect(() => {
    if (weatherData) {
      setIsLoading(false);
    }
  }, [weatherData]);

  const triggerRefetch = useCallback(() => {
    setRefetchTrigger(prev => prev + 1);
  }, []);

  useFocusEffect(
    useCallback(() => {
      triggerRefetch(); // Call triggerRefetch when the tab is focused
    }, [])
  );

  if (isLoading) {
    return (
      <SafeAreaView style={styles.loadingContainer}>
        <ActivityIndicator size="large" color="#1c804d" />
      </SafeAreaView>
    );
  }

  const uvi = weatherData.data.current.uvi.toFixed(1);
  const uvCat = getUVCategory(weatherData.data.current.uvi);
  const humidity = weatherData.data.current.humidity;
  const dew_point = weatherData.data.current.dew_point - 273;
  const wind_speed = weatherData.data.current.wind_speed;
  const wind_dir = getWindDirection(weatherData.data.current.wind_deg);
  const rainToday = weatherData.data.daily[0].rain
  const rainTomorrow = weatherData.data.daily[1].rain

  const hourly_weather = weatherData.data.hourly;
  const daily_weather = weatherData.data.daily;
  console.log(daily_weather[0])
  console.log(hourly_weather[0])

  return (
    <SafeAreaView>
      <ScrollView>
        <View style={styles.periodContainer}>
          <TouchableOpacity onPress={() => setPeriod("Hourly")}>
            <Text
              style={[
                styles.periodText,
                {
                  color: period === "Hourly" ? "green" : inverseThemeText.color,
                },
              ]}
            >
              Hourly
            </Text>
          </TouchableOpacity>
          <Text style={styles.periodText}>|</Text>
          <TouchableOpacity onPress={() => setPeriod("Daily")}>
            <Text
              style={[
                styles.periodText,
                {
                  color: period === "Daily" ? "green" : inverseThemeText.color,
                },
              ]}
            >
              Daily
            </Text>
          </TouchableOpacity>
        </View>

        <ScrollView horizontal={true}>
          {period === "Hourly"
            ? renderHourlyForecast(hourly_weather)
            : renderDailyForecast(daily_weather)}
        </ScrollView>

        <View style={styles.gridContainer}>
          <View
            style={[
              styles.gridBox,
              styles.greenBG,
              styles.shadowElevationMedium,
            ]}
          >
            <View style={[styles.boxHeader, styles.greenBG]}>
              <Ionicons
                name="sunny-outline"
                color={"#F7F7F7"}
                size={25}
                style={styles.margins}
              />
              <Text style={[styles.title]}>UV INDEX</Text>
            </View>
            <View style={[styles.body, styles.greenBG]}>
              <Text style={styles.mainText}>{uvi}</Text>
              <Text style={[styles.subheading, styles.grey]}>{uvCat}</Text>
            </View>
          </View>
          <View
            style={[
              styles.gridBox,
              styles.greenBG,
              styles.shadowElevationMedium,
            ]}
          >
            <View style={[styles.boxHeader, styles.greenBG]}>
              <Ionicons
                name="water-outline"
                color={"#F7F7F7"}
                size={25}
                style={styles.margins}
              />
              <Text style={[styles.title]}>HUMIDITY</Text>
            </View>
            <View style={[styles.body, styles.greenBG]}>
              <Text style={[styles.mainText]}>{humidity}%</Text>
              <Text style={[styles.subheading, styles.grey]}>
                Dew Point: {dew_point.toFixed(1)}°C
              </Text>
            </View>
          </View>
        </View>
        <View style={styles.gridContainer}>
          <View
            style={[
              styles.gridBox,
              styles.greenBG,
              styles.shadowElevationMedium,
            ]}
          >
            <View style={[styles.boxHeader, styles.greenBG]}>
              <Ionicons
                name="arrow-forward-outline"
                color={"white"}
                size={25}
                style={styles.margins}
              />
              <Text style={[styles.title]}>WIND</Text>
            </View>
            <View style={styles.body}>
              <View style={[styles.highlight, styles.greenBG]}>
                <Text style={[styles.mainText, themeTextStyle]}>
                  {wind_speed}
                </Text>
                <Text style={[styles.units, themeTextStyle]}>km/h</Text>
                <Text style={[styles.windDir, styles.greenBG, themeTextStyle]}>
                  {wind_dir}
                </Text>
              </View>
            </View>
          </View>
          <View style={[styles.gridBox, styles.shadowElevationMedium]}>
            <View style={[styles.boxHeader, styles.greenBG]}>
              <Ionicons
                name="rainy-outline"
                color={"#F7F7F7"}
                size={25}
                style={styles.margins}
              />
              <Text style={[styles.title]}>RAINFALL</Text>
            </View>
            <View style={[styles.body, styles.greenBG]}>
              <View style={styles.greenBG}>
                <View style={[styles.highlightHorizontal, styles.greenBG]}>
                  <Text style={[styles.mainText, themeTextStyle]}>{rainToday ?? 0}</Text>
                  <Text
                    style={[styles.units, styles.leftMargin, themeTextStyle]}
                  >
                    mm
                  </Text>
                </View>
                <Text style={styles.subMainText}>Today</Text>
                <Text style={[styles.subheading, styles.grey]}>Next 24: {rainTomorrow ?? 0} mm</Text>
              </View>
            </View>
          </View>
        </View>
      </ScrollView>
    </SafeAreaView>
  );
}

const styles = StyleSheet.create({
  loadingContainer: {
    flex: 1,
    justifyContent: "center",
    alignItems: "center",
  },
  heading: {
    marginBottom: 10,
    fontSize: 25,
    fontWeight: "bold",
    color: "#F7F7F7",
  },
  periodContainer: {
    display: "flex",
    flexDirection: "row",
    justifyContent: "space-evenly",
    minWidth: "80%",
    borderRadius: 10,
    alignSelf: "center",
    paddingVertical: 5,
    marginBottom: 5,
    backgroundColor: "white",
  },
  periodText: {
    fontSize: 18,
  },
  shadowElevationMedium: {
    shadowColor: shadowColor,
    shadowOffset: { width: 0.9, height: 1.2 },
    shadowOpacity: 0.29,
    shadowRadius: 6.9,
    elevation: 5, // For Android
  },
  gridBox: {
    display: "flex",
    marginTop: 10,
    marginBottom: 15,
    marginHorizontal: 15,
    color: "#F7F7F7",
    maxWidth: "45%",
    minWidth: "40%",
    backgroundColor: "#B1C2B9",
    borderRadius: 20,
    overflow: "hidden",
  },
  grey: {
    color: Colors.subheadingGrey,
  },
  greenBG: {
    backgroundColor: "#1c804d",
  },
  windDir: {
    textAlign: "center",
    fontSize: 20,
    letterSpacing: 1.2,
    marginTop: -1,
  },
  boxHeader: {
    display: "flex",
    flexDirection: "row",
    alignItems: "center",
  },
  margins: {
    marginVertical: 15,
    marginLeft: 10,
    marginRight: 7,
  },
  highlight: {
    display: "flex",
    flexDirection: "column",
    alignItems: "center",
  },
  highlightHorizontal: {
    display: "flex",
    flexDirection: "row",
    alignItems: "baseline",
    justifyContent: "center",
  },
  gridContainer: {
    marginTop: 10,
    backgroundColor: "transparent",
    display: "flex",
    flexDirection: "row",
    justifyContent: "space-evenly",
  },
  image: {
    width: 25,
    height: 25,
    marginRight: 10,
  },
  title: {
    fontSize: 20,
    color: '#B1C2B9',
    fontWeight: '400',
    },
  units: {
    marginTop: -5,
    fontSize: 16,
  },
  leftMargin: {
    marginLeft: 10,
  },
  body: {
    display: "flex",
    flexDirection: "column",
    alignContent: "flex-start",
  },
  mainText: {
    fontSize: 48,
    color: "#F7F7F7",
    fontWeight: "300",
    textAlign: "center",
    marginTop: -7,
  },
  subMainText: {
    fontSize: 20,
    color: "#F7F7F7",
    textAlign: "center",
    marginBottom: 10,
  },
  subheading: {
    fontSize: 16,
    color: "#F7F7F7",
    textAlign: "center",
    marginBottom: 10,
  },
  lightThemeText: {
    color: "white",
  },
  darkThemeText: {
    color: "white",
  },
  blackText: {
    color: "black",
  },
  lightContainerStyle: {},
  darkContainerStyle: {},
});
