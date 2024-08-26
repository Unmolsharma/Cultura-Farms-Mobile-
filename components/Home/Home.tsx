import React, { useState, useCallback, useEffect } from "react";
import { useFocusEffect } from "@react-navigation/native";
import { Image, ScrollView, StyleSheet, TouchableOpacity } from "react-native";
import { Text, View } from "../Themed";
import StyledTabContainer from "../Styled/StyledTabContainer";
import { StyledProductTrendsComponent } from "../Styled/StyledProductTrendsComponent";
import StyledNavHeader from "../Styled/StyledNavHeader";
import StyledCropBox from "../Styled/StyledCropBox";
import formatDate from "../functions/miscFunctions";
import {
  useFinancialData,
  useHomeData,
  useMonthlyAnalyticsData,
  useProductTrends,
  useWeatherData,
} from "../UserContext";
import {
  Ionicons,
  FontAwesome,
  MaterialCommunityIcons,
  MaterialIcons,
} from "@expo/vector-icons";
import { sortTrendsByAmount } from "../functions/analyticsFunctions";
import { SafeAreaView } from "react-native-safe-area-context";
import StyledAnalysisGraph from "../Styled/StyledAnalysisGraph";

import { data } from "../Analytics/TestAnalyticsData";
import { lightGreen, tintColorLight, white } from "../../constants/Colors";
import { router } from "expo-router";

export default function Home() {
  const [refetchTrigger, setRefetchTrigger] = useState(0);
  const { crops, user } = useHomeData(refetchTrigger);
  const {monthlyTrendData} = useMonthlyAnalyticsData(refetchTrigger);
  const weather = useWeatherData();
  const productTrends = useProductTrends();
  const sortedTrends = sortTrendsByAmount(productTrends);
  // const displayedCrops = crops?.slice(0, 2); // take first two crops to display
  const { weatherData } = useWeatherData();
  const { expense, income } = useFinancialData();

  // console.log(income)
  
  const curDate = new Date();

  const triggerRefetch = useCallback(() => {
    setRefetchTrigger(prev => prev + 1);
  }, []);

  useFocusEffect(
    useCallback(() => {
      triggerRefetch(); // Call triggerRefetch when the tab is focused
    }, [])
  );

  return (
    <SafeAreaView style={styles.safeArea}>
      <StyledTabContainer>
        <ScrollView>
          {/* Header that says home and notification button */}
          <StyledNavHeader title="Home" />
          {/* Header with farm name and weather */}
          <View style={styles.welcomeBannerContainer}>
            <View style={styles.welcomeBannerWelcomeSection}>
              <Text style={styles.welcomeText}>Welcome</Text>
              <Text style={styles.farmText}>{user?.farm}</Text>
              {/* TODO: Add address, temperature and weather details here */}
            </View>
            <View style={styles.welcomeBannerInfoSection}>
              {/* <Text style={styles.infoText}>{user?.city}</Text> */}
              <Text style={styles.infoText}>{user?.address ?? user?.city}</Text>
              <Text style={styles.infoText}>|</Text>
              <Text style={styles.infoText}>
                {Math.round(weather.weatherData?.data?.current?.temp) - 273 || ""}
                ° C
              </Text>
              <Text style={styles.infoText}>|</Text>
              <Text style={[styles.infoText, styles.capitalize]}>
                {weather.weatherData?.data?.current?.weather?.[0]?.description || ""}
              </Text>
            </View>
          </View>

          {/* Crop information preview */}
          <View style={styles.cropSection}>
            {!crops && <Text>No crops found!</Text>}
            <ScrollView horizontal={true}>
              {crops !== undefined &&
                crops?.map((crop, index) => (
                  <StyledCropBox
                    key={index}
                    cropType={crop?.cropType}
                    nextStage={crop?.growthStagesData?.[0]?.stage}
                    plantedDate={formatDate(crop?.plantedDate)}
                    onDetailsPress={() => router.push(`/Crop/${crop?._id}`)}
                    style={styles.scroll}
                  />
                ))}
              </ScrollView>
          </View>

          <StyledAnalysisGraph
            data={monthlyTrendData}
            setPage={() => console.log("Switching Page?")}
            curDate={curDate}
          />

          {/* Latest Product Trends */}
          <View style={styles.productTrendSection}>
            <Text style={styles.productTrendTitle}>Latest Product Trends</Text>
            {sortedTrends && sortedTrends.length > 0 ? (
              sortedTrends.map((trend, index) => (
                <StyledProductTrendsComponent
                  key={index}
                  // Replace icon with the correct icon for each product trend category
                  icon={require("../../assets/images/splash.png")}
                  title={trend.expenditureType}
                  subtitle={`${trend.mostCommonName} (${trend.count} entries)`}
                  amount={trend.totalAmount}
                  onPress={() => {
                    // Handle the item press here
                  }}
                />
              ))
            ) : (
              <Text>No product trends found</Text>
            )}
          </View>
        </ScrollView>
      </StyledTabContainer>
    </SafeAreaView>
  );
}

const styles = StyleSheet.create({
  safeArea: {
    flex: 1,
  },
  // Home Banner Styling
  homeBannerContainer: {
    display: "flex",
    flexDirection: "row",
    justifyContent: "space-between",
    alignItems: "center",
    width: "100%",
    padding: 20,
  },
  homeBannerIconContainer: {
    display: "flex",
    flexDirection: "row",
    justifyContent: "space-between",
    alignItems: "center",
    width: 80,
  },
  homeText: {
    fontSize: 30,
    fontWeight: "bold",
  },
  capitalize: {
    textTransform: "capitalize",
  },
  scroll: {
    width: '45%',
    marginLeft: 10, 
    marginRight: 10,
  },
  // Welcome Banner Styling
  welcomeBannerContainer: {
    display: "flex",
    flexDirection: "column",
    alignItems: "flex-start",
    width: "100%",
    paddingHorizontal: 20,
    paddingVertical: 10,
    backgroundColor: "#fff",
    borderRadius: 10,
    paddingBottom: 20,
  },
  welcomeBannerWelcomeSection: {
    display: "flex",
    flexDirection: "row",
    alignItems: "flex-start",
    width: "100%",
  },
  welcomeBannerInfoSection: {
    display: "flex",
    flexDirection: "row",
    alignItems: "flex-start",
    width: "100%",
  },
  welcomeText: {
    fontSize: 30,
    // fontWeight: "600",
  },
  farmText: {
    fontSize: 30,
    // fontWeight: "600",
    color: lightGreen,
    marginLeft: 10,
  },
  infoText: {
    fontSize: 15,
    marginRight: 10,
  },
  // Crop Information Styling
  cropSection: {
    display: "flex",
    flexDirection: "row",
    flexWrap: "wrap",
    justifyContent: "space-around",
    backgroundColor: "#fff",
    width: "100%",
    padding: 5,
    borderRadius: 10,
  },
  productTrendSection: {
    display: "flex",
    flexDirection: "column",
    alignItems: "flex-start",
    width: "90%",
    marginLeft: "5%",
    marginBottom: "5%",
    padding: 20,
    backgroundColor: "#fff",
    borderRadius: 2,
    elevation: 2,
    marginTop: -15,
    zIndex: 100,
  },
  productTrendTitle: {
    fontSize: 24,
    fontWeight: "600",
    marginBottom: 17,
    letterSpacing: -0.5,
    
  },
});
