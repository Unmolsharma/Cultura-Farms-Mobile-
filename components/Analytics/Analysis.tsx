import React, { useState, useMemo } from "react";
import { Text, View, StyleSheet, Image, Button, TouchableOpacity, TouchableWithoutFeedback, GestureResponderEvent } from "react-native";
import { SafeAreaView } from "react-native-safe-area-context";
import { MaterialCommunityIcons } from "@expo/vector-icons";
import { router } from 'expo-router';
import { PieChart } from 'react-native-gifted-charts';
import * as Colors from '../../constants/Colors';
import StyledInfoButton from "../Styled/StyledInfoButton";
import StyledButton from "../Styled/StyledButton";
import StyledDropdown from "../Styled/StyledDropdown";
import StyledInput from "../Styled/StyledInput";
import StyledAnalysisGraph from "../Styled/StyledAnalysisGraph";
import StyledTooltip from "../Styled/StyledTooltip";
import { ScrollView } from "react-native-gesture-handler";
import { Gesture } from "react-native-gesture-handler/lib/typescript/handlers/gestures/gesture";
import { capitalizeFirstLetter } from '../functions/miscFunctions';

export interface Entry {
  name: string;
  type: string;
  amount: number;
  date: string;
}

  const colorArray = [Colors.lightGreen, Colors.lighterGreen, Colors.yellow, Colors.darkGreen, Colors.paleGreen];

  type SliceData = {
    totalMonthlyExpenses: number;
    totalMonthlyRevenues: number;
    expenseCategories: {
      category: string;
      total: number;
      percentage: string;
    }[];
    revenueCategories: {
      category: string;
      total: number;
      percentage: string;
    }[];
  };

  const dummyPie: SliceData = 
  {
    "totalMonthlyExpenses": 2500,
    "totalMonthlyRevenues": 3000,
    "expenseCategories": [
      {
        "category": "Groceries",
        "total": 600,
        "percentage": "24.00"
      },
      {
        "category": "Rent",
        "total": 1000,
        "percentage": "40.00"
      },
      {
        "category": "Utilities",
        "total": 300,
        "percentage": "12.00"
      },
      {
        "category": "Entertainment",
        "total": 400,
        "percentage": "16.00"
      },
      {
        "category": "Transportation",
        "total": 200,
        "percentage": "8.00"
      }
    ],
    "revenueCategories": [
      {
        "category": "Salary",
        "total": 2500,
        "percentage": "83.33"
      },
      {
        "category": "Freelance",
        "total": 400,
        "percentage": "13.33"
      },
      {
        "category": "Interest",
        "total": 100,
        "percentage": "3.33"
      }
    ]
  };



export default function Analysis({ setPage, monthlyData, curDate }: { setPage: any, monthlyData: any, curDate: any }) {

  let monthData = monthlyData[curDate.year][curDate.month];
  const [infoType, setInfoType] = useState("incomes");
  const [entryPage, setEntryPage] = useState(false);
  // handling states for pop-ups on pieChart
  const [selectedSlice, setSelectedSlice] = useState<{ category: string; total: number; percentage: string } | null>(null);

  const handleSlicePress = (slice: { category: string; total: number; percentage: string }) => {
    setSelectedSlice(slice);
  };

  const [entryInfo, setEntryInfo] = useState<Entry>({
    name: "",
    type: "",
    amount: 0,
    date: "",
  });

  const changePage = (date: any) => {
    setPage("Monthly", date);
  }

  interface LabelItem {
    text: string;
  }

  const DATA = Array.from({ length: 31 }, (_, i) => ({
    day: i,
    lowTmp: 20 + 10 * Math.random(),
    highTmp: 40 + 30 * Math.random(),
  }));

  // changed the getMonthlyTrends so that it will automatically pass back this month data, no need to check for year and month 
  // on the frontend

  // Create a memoized color map for categories
  const categoryColorMap = useMemo(() => {
    const map = new Map();
    const allCategories = [
      ...monthData.expenseCategories.map((cat: { category: string }) => cat.category),
      ...monthData.revenueCategories.map((cat: { category: string }) => cat.category)
    ];
    
    allCategories.forEach((category, index) => {
      map.set(category, colorArray[index % colorArray.length]);
    });
    
    return map;
  }, []);


  return (
    <SafeAreaView style={styles.safeArea}>
      <View style={styles.container}>
        <View style={styles.insightsContainer}>
            <View style={styles.insightsInfoSection}>
              <Text style={styles.insightsTitleText}>Monthly Insights</Text>
              <View>
                <View style={styles.spread}>
                <View>
                  <StyledInfoButton title="Total Income" selected={infoType === "incomes"} info={"$" + monthData.totalMonthlyRevenues} onPress={() => setInfoType("incomes")} />
                  <StyledInfoButton title="Total Expenditure" selected={infoType === "expenses"} info={"$" + monthData.totalMonthlyExpenses} onPress={() => setInfoType("expenses")} />
                </View>
                <View style={styles.pie}>
                  {infoType === "incomes" && monthData.revenueCategories.length === 0 ? (
                    <Text style={styles.emptyText}>{capitalizeFirstLetter(`${infoType} are empty. Add an entry below!`)}</Text>
                  ) : infoType === "expenses" && monthData.expenseCategories.length === 0 ? (
                    <Text style={styles.emptyText}>{capitalizeFirstLetter(`${infoType} are empty. Add an entry below!`)}</Text>
                  ) : (
                    <PieChart 
                      data={infoType === "incomes" 
                        ? monthData.revenueCategories.filter((cat: { percentage: string }) => parseFloat(cat.percentage) >= 5).map((cat: { total: number; category: string }) => ({
                            value: cat.total,
                            color: categoryColorMap.get(cat.category), 
                            text: cat.category
                          }))
                        : monthData.expenseCategories.filter((cat: { percentage: string }) => parseFloat(cat.percentage) >= 5).map((cat: { total: number; category: string }) => ({
                            value: cat.total,
                            color: categoryColorMap.get(cat.category), 
                          }))
                      }
                      onPress={(item: number, index: number) => {
                        handleSlicePress(infoType === "incomes" 
                          ? monthData.revenueCategories[index] 
                          : monthData.expenseCategories[index]);
                      }}
                      radius={60}
                      strokeWidth={1}
                      strokeColor={Colors.lightGreen}
                      backgroundColor="transparent"
                    />
                  )}
                  {selectedSlice && (
                    <StyledTooltip
                      label={selectedSlice.category}
                      percentage={selectedSlice.percentage}
                      empiricalValue={selectedSlice.total}
                      color={categoryColorMap.get(selectedSlice.category)} 
                    />
                  )}
                </View>
                </View>
              </View>
            </View>
          </View>

          <View style={styles.analysisContainer}>
            <View style={styles.centeredContainer}>
              <Text style={styles.analysisTitleText}>Financial Analysis</Text>
            </View>
            <View style={styles.analysisInfoSection}>
              <Text style={styles.analysisInfoText}>Monthly</Text>
              <View style={styles.analysisGuideSection}>
                <MaterialCommunityIcons name="circle" size={16} color="#fff" />
                <Text style={styles.analysisGuideText}>Revenue</Text>
                <MaterialCommunityIcons name="circle" size={16} color={Colors.yellow} />
                <Text style={styles.analysisGuideText}>Expenses</Text>
              </View>
            </View>
            {renderAnalysis(monthlyData, changePage, curDate)}
          </View>
            <View style={styles.inputBackground}>
              <TouchableOpacity
                onPress={() => router.push("/AddFinance")}
                style={styles.addFinancialEntry}
              >
                <Text style={[styles.inputText]}>New Entry</Text>
              </TouchableOpacity>
            </View>
          </View>
    </SafeAreaView>
  );
}

const MONTHS = ["Jan", "Feb", "Mar", "Apr", "May", "Jun", "Jul", "Aug", "Sep", "Oct", "Nov", "Dec"];
const GRAPH_HEIGHT = 120;

function renderAnalysis(data: any, setPage: any, curDate: any) {
  const date = new Date();
  const months = getLast6Months(data).reverse();
  const monthData = months.map((month) => {
    return data[month[0]][month[1]];
  });

  function getHighest() {
    let highest = 0;
      monthData.forEach((month) => {
      if (month.totalincome > highest) {
        highest = month.totalMonthlyRevenues;
      }
      if (month.totalexpenses > highest) {
        highest = month.totalMonthlyExpenses;
      }
    })
    return highest;
  }

  const highest = getHighest();

  return (
    <View style={gstyles.graphSection}>
      <View style={gstyles.indexContainer}>
        <View style={gstyles.indexSection}>
          <Text style={gstyles.indexText}>${highest}</Text>
          <View style={gstyles.graphBar} />
        </View>
        <View style={gstyles.indexSection}>
          <Text style={gstyles.indexText}>${highest / 2}</Text>
          <View style={gstyles.graphBar} />
        </View>
        <View style={gstyles.indexSection}>
          <Text style={gstyles.indexText}>$0</Text>
          <View style={gstyles.graphBar} />
        </View>
      </View>
      <View style={gstyles.dataSection}>
        {months.map((month, index) => {
          let selected = curDate.year === month[0] && curDate.month === month[1];
          return dataPoint(monthData[index], MONTHS[month[1]], selected, highest, setPage, { year: month[0], month: month[1] })
        })}
      </View>
    </View>
  )
}

function dataPoint(data: any, title: any, selected = false, maxValue: any, setPage: any, curDate: any) {
  const revenueHeight = GRAPH_HEIGHT * (data.totalMonthlyRevenues / maxValue) || 0;
  const expenseHeight = GRAPH_HEIGHT * (data.totalMonthlyExpenses / maxValue) || 0;
  
  // return null
  return (
    <View key={title} style={gstyles.dataPointContainer}>
      <View style={gstyles.barsContainer}>
        <View style={[gstyles.revenueBar, { height: revenueHeight }]} />
        <View style={[gstyles.expenseBar, { height: expenseHeight }]} />
      </View>
      <Text onPress={() => setPage(curDate)} style={selected ? gstyles.dataLabelsSelected : gstyles.dataLabels} key={title}>{title}</Text>
    </View>
  )
}

function getLast6Months(data: any) {
  const date = new Date();
  let year = date.getFullYear();
  let month = date.getMonth();
  const months = [];
  for (let i = 0; i < 6; i++) {
    months.push([year, month])
    month = month - 1;
    if (month < 0) {
      month = 11;
      year = year - 1;
    }
    if (data[year][month] === undefined) {
      return months;
    }
  }
  return months;
}
const gstyles = StyleSheet.create({
  graphSection: {
    flexDirection: "row",
    justifyContent: "space-between",
    alignContent: "center",
    alignItems: "center",
    width: "100%",
    height: GRAPH_HEIGHT + 105,
    marginTop: 15,

    // backgroundColor: "#fff",
  },
  indexContainer: {
    position: "absolute",
    left: 0,
    top: 0,

    flexDirection: "column",
    justifyContent: "space-between",
    alignContent: "center",
    alignItems: "flex-start",
    width: "100%",
    height: GRAPH_HEIGHT + 20,
    marginLeft: "1%",
    marginRight: "2%",
    marginBottom: 25,
    // marginBottom: 25,

    // backgroundColor: "#fff",
  },
  indexSection: {
    flexDirection: "row",
    justifyContent: "flex-start",
    alignContent: "center",
    width: "100%",
  },
  indexText: {
    fontSize: 16,
    color: "#fff",
    width: 75,
    textAlign: "right",
    backgroundColor: Colors.lightGreen,
  },
  graphBar: {
    position: "absolute",
    top: 11,
    left: 80,
    width: "75%",
    height: 1,
    backgroundColor: Colors.lighterGreen,

    // backgroundColor: "#fff",
  },
  dataSection: {
    position: "absolute",
    right: 0,
    top: 0,
    flexDirection: "row",
    justifyContent: "space-between",
    alignContent: "center",
    alignItems: "flex-end",
    width: "75%",
    height: GRAPH_HEIGHT + 25,
    height: GRAPH_HEIGHT + 35,
    marginRight: "5%",
    // backgroundColor: "#fff",
  },
  dataPointContainer: {
    flexDirection: "column",
    justifyContent: "center",
    alignContent: "center",
    alignItems: "center",
    width: "15%",
    height: GRAPH_HEIGHT + 20,
    // backgroundColor: "#fff",
  },
  dataLabels: {
    fontSize: 16,
    color: "#fff",
    marginTop: 5,
    marginLeft: 10,
    padding: 1,
    borderRadius: 5,
  },
  dataLabelsSelected: {
    fontSize: 16,
    backgroundColor: "#fff",
    color: Colors.lightGreen,
    marginTop: 5,
    marginLeft: 8,
    padding: 1,
    paddingLeft: 3,
    paddingRight: 3,
    borderRadius: 5,
  },
  barsContainer: {
    flexDirection: "row",
    justifyContent: "space-between",
    alignContent: "center",
    alignItems: "flex-end",
    width: 10,
    height: GRAPH_HEIGHT,
    // backgroundColor: "#fff",

  },
  revenueBar: {
    width: 10,
    backgroundColor: "#fff",
    borderTopLeftRadius: 5,
    borderTopRightRadius: 5,
  },
  expenseBar: {
    width: 10,
    backgroundColor: Colors.yellow,
    borderTopLeftRadius: 5,
    borderTopRightRadius: 5,
  },
})

const styles = StyleSheet.create({
  safeArea: {
    flex: 1,
  },
  addFinancialEntry: {
    display: "flex",
    alignItems: "center",
    justifyContent: "center",
    backgroundColor: "#1c804d",
    alignSelf: "center",
    margin: 'auto',
    height: 50,
    minWidth: "60%",
    borderRadius: 30,
    textAlign: "center",
    shadowColor: "#000",
    shadowOffset: {
      width: 0,
      height: 2,
    },
    shadowOpacity: 0.5,
    shadowRadius: 10,
    elevation: 2.5,
  },
  container: {
    flex: 1,
    backgroundColor: "#fff",
  },
  emptyText: {
    fontSize: 16, 
    color: Colors.lightGreen, 
    textAlign: 'center',
    fontWeight: '500',
    letterSpacing: -0.2,
    maxWidth: '80%',
  },
  insightsContainer: {
    backgroundColor: "#fff",
    height: "27%",
    width: "100%",
    zIndex: 20,
    marginTop: -40,
  },
  insightsTitleText: {
    fontSize: 24,
    fontWeight: "bold",
    marginTop: 20,
    marginLeft: 10,
  },
  insightsInfoSection: {},
  analysisContainer: {
    backgroundColor: Colors.lightGreen,
    width: "100%",
    padding: 0,
    zIndex: 10,
    marginTop: 0,
  },
  analysisTitleText: {
    fontSize: 24,
    fontWeight: "bold",
    color: "#fff",
    marginTop: 20,
    marginBottom: 10,
  },
  analysisInfoSection: {
    flexDirection: "row",
    justifyContent: "space-between",
    alignContent: "center",
    alignItems: "center",
    width: "100%",
  },
  analysisInfoText: {
    fontSize: 20,
    color: "#fff",
    marginLeft: 10,
  },
  analysisGuideSection: {
    flexDirection: "row",
    justifyContent: "space-between",
    alignContent: "center",
    alignItems: "center",
  },
  analysisGuideText: {
    fontSize: 16,
    marginLeft: 5,
    marginRight: 10,
    color: "#fff",
  },
  separator: {
    height: 1,
    width: "80%",
  },
  centeredContainer: {
    flexDirection: "column",
    width: "100%",
    alignItems: "center",
  },
  inputContainer: {
    alignItems: "center",
    bottom: 0,
    height: 0,
    width: "100%",
    zIndex: 10,
    marginTop: 120,
  },
  spread: {
    flexDirection: 'row',
    marginBottom: 270,
  },
  inputBackground: {
    flexDirection: "column",
    alignContent: "center",
    alignItems: "center",
    alignSelf: "center",
    marginTop: -10,
    bottom: 0,
    backgroundColor: "white",
    height: 100,
    width: "75%",
    zIndex: 10,
    elevation: 10,
  },
  inputButton: {
    position: "absolute",
    bottom: 0,
    backgroundColor: "black",
    height: 50,
    width: "75%",
    zIndex: 10,
    elevation: 10,
  },
  inputText: {
    color: "white",
    fontSize: 16,
    fontWeight: "bold",
  },
  textStyle: {
    color: 'black',
    fontSize: 14,
    fontWeight: 'bold',
  },
  pie: {
    flex: 1, 
    display: 'flex',
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'center',
  },
});