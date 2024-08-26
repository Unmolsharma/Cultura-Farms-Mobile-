import React, { useState, useEffect, useCallback } from "react";
import { Text, View, StyleSheet, ActivityIndicator } from "react-native";
import { SafeAreaView } from "react-native-safe-area-context";
import Analysis from "./Analysis";
import Monthly from "./Monthly";
import { useHomeData, useMonthlyAnalyticsData } from "../UserContext";
import { data } from "./TestAnalyticsData";
import StyledNavHeader from "../Styled/StyledNavHeader";
import StyledTabContainer from "../Styled/StyledTabContainer";
import { ScrollView } from "react-native";
import { NavigationProp, ParamListBase } from '@react-navigation/native';
import { useFocusEffect } from '@react-navigation/native';


export default function Home() {
  const curDate = new Date();
  const [refetchTrigger, setRefetchTrigger] = useState(0);
  const [page, setPage] = useState("Analysis");
  const [infoType, setInfoType] = useState("incomes");
  const [date, setDate] = useState({ year: curDate.getFullYear(), month: curDate.getMonth() });
  // const {crops, user, monthlyTrendData } = useHomeData(refetchTrigger); 
  const {monthlyTrendData} = useMonthlyAnalyticsData(refetchTrigger);

  const [isLoading, setIsLoading] = useState<boolean>(true);  
  // console.log(crops) 
  // console.log(user) 
  console.log(monthlyTrendData) 
  
  function changePage(page: any, date: any) {
    setDate(date);
    setPage(page);
  }

  const triggerRefetch = useCallback(() => {
    setRefetchTrigger(prev => prev + 1);
  }, []);

  useFocusEffect(
    useCallback(() => {
      triggerRefetch(); // Call triggerRefetch when the tab is focused
    }, [])
  );

  useEffect(() => {
    if (monthlyTrendData) {
      setIsLoading(false);
    }
  }, [monthlyTrendData]);

  if (isLoading) {
    return (
      <SafeAreaView style={styles.loadingContainer}>
        <ActivityIndicator size="large" color="#1c804d" />
      </SafeAreaView>
    );
  }

  return (
      <SafeAreaView style={styles.safeArea}>
        <StyledTabContainer>
          <ScrollView>  
            <View style={styles.container}>
            {/* Header Section */}
            <StyledNavHeader title="Analytics" />

            <View style={styles.headerContainer}></View>

            {/* Content Section */}
            
              {page === "Analysis" && <Analysis setPage={changePage} monthlyData={monthlyTrendData} curDate={date} />}
              {page === "Monthly" && <Monthly setPage={setPage} monthlyData={monthlyTrendData} curDate={date} />} 
            
          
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
  topMargin: {
    marginTop: 50,
  },
  container: {
    height: "100%",
    width: "100%",
    backgroundColor: "#fff",
  },
  headerContainer: {
    backgroundColor: "#fff",
    shadowColor: '#171717',
    elevation: 8,
    zIndex: 100,
  },
  logo: {
    width: 100,
    height: 30,
    marginVertical: 15,
  },
  titleSection: {
    width: "100%",
    display: "flex",
    flexDirection: "row",
    marginLeft: 20,
    marginTop: 20,
    marginBottom: 20,
  },
  titleIcon: {
    width: 38,
    height: 38,
    marginRight: 5,
  },
  title: {
    fontSize: 28,
    fontWeight: "bold",
  },
  centeredContainer: {
    display: "flex",
    flexDirection: "column",
    width: "100%",
    alignItems: "center",
  },
  loadingContainer: {
    flex: 1,
    justifyContent: "center",
    alignItems: "center",
  },
});