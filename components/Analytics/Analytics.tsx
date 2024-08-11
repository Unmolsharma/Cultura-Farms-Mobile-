import React, { useState, useEffect, useCallback } from "react";
import { Text, View, StyleSheet } from "react-native";
import { SafeAreaView } from "react-native-safe-area-context";
import Analysis from "./Analysis";
import Monthly from "./Monthly";
import { useHomeData } from "../UserContext";
import { data } from "./TestAnalyticsData";
import StyledNavHeader from "../Styled/StyledNavHeader";
import StyledTabContainer from "../Styled/StyledTabContainer";
import { ScrollView } from "react-native";
import { NavigationProp, ParamListBase } from '@react-navigation/native';
import { useFocusEffect } from '@react-navigation/native';


export default function Home() {
  const curDate = new Date();
  const [page, setPage] = useState("Analysis");
  const [infoType, setInfoType] = useState("incomes");
  const { user, crops, monthlyTrendData } = useHomeData();
  const [monthlyTrendState, setMonthlyTrendState] = useState(monthlyTrendData)
  const [date, setDate] = useState({ year: curDate.getFullYear(), month: curDate.getMonth() });

  const fetchUpdatedData = useCallback(async () => {
    const {user, crops, monthlyTrendData} = await useHomeData();
    setMonthlyTrendState(monthlyTrendData)
  }, []);

  useFocusEffect(
    useCallback(() => {
      fetchUpdatedData();

      return () => {
        // This runs when the screen goes out of focus
        fetchUpdatedData();
      };
    }, [fetchUpdatedData])
  );
  
  function changePage(page: any, date: any) {
    setDate(date);
    setPage(page);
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
            
              {page === "Analysis" && <Analysis setPage={changePage} data={data} monthlyData={monthlyTrendData} curDate={date} />}
              {page === "Monthly" && <Monthly setPage={setPage} data={data} curDate={date} />} 
            
          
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
});
