import React, { useState } from "react";
import { Text, View, StyleSheet, ScrollView } from "react-native";
import { SafeAreaView } from "react-native-safe-area-context";
import MaterialIcons from "react-native-vector-icons/MaterialIcons";

import StyledInfoButton from "../Styled/StyledInfoButton";
import * as Colors from "../../constants/Colors";
import StyledButton from "../Styled/StyledButton";

const MONTHS = ["January", "February", "March", "April", "May", "June", "July", "August", "September", "October", "November", "December"];

export default function Monthly({ setPage, data, curDate }:{setPage:any, data: any, curDate:any}) {
  const [infoType, setInfoType] = useState("incomes");
  const [date, setDate] = useState({year:curDate.year, month:curDate.month});
  const curData = data[date.year][date.month];

  function decreaseMonth() {
    if (date.month === -1) {
      if (data[date.year - 1][11] === undefined) {
        return;
      }
      setDate({ year: date.year - 1, month: 11 });
      return;
    }
    if (data[date.year][date.month - 1] === undefined) {
      return;
    }
    setDate({ year: date.year, month: date.month - 1 });
  }

  function increaseMonth() {
    if (date.month === 11) {
      if (data[date.year + 1][0] === undefined) {
        return;
      }
      setDate({ year: date.year + 1, month: 0 });
      return;
    }
    if (data[date.year][date.month + 1] === undefined) {
      return;
    }
    setDate({ year: date.year, month: date.month + 1 });
  }

  function getItemsFrequency(items:any) {
    let result:any = {};
    for (let i = 0; i < items.length; i++) {
      let percentage = items[i].value / (infoType == "incomes" ? curData.totalincome : curData.totalexpenses) * 100;
      if (result[items[i].name] === undefined) {
        result[items[i].name] = {name: items[i].name, value: items[i].value, frequency: 1, percentage: percentage};
        continue;
      }
      let value = result[items[i].name].value + items[i].value;
      let frequency = result[items[i].name].frequency + 1;
      percentage = value / (infoType == "incomes" ? curData.totalincome : curData.totalexpenses) * 100;
      result[items[i].name] = {name: items[i].name, value: value, frequency: frequency, percentage: percentage};
    }
    let list = Object.keys(result).map(key => ({
      name: result[key].name,
      value: result[key].value,
      frequency: result[key].frequency,
      percentage: result[key].percentage
    }));
    return list;
  }

  function monthData() {
    return (
      <View style={styles.infoContainer}>
        <MaterialIcons style={styles.backButton} name="arrow-back" onPress={() => setPage("Analysis", curDate)} />
        <MaterialIcons name="arrow-back-ios" style={{color:"white", marginLeft:10}} size={32} onPress={() => decreaseMonth()} />
        <View style={styles.mainInfoContainer}>
          <Text style={styles.monthText}>{MONTHS[date.month]}</Text>
          <Text style={styles.infoText}>${curData.totalexpenses}</Text>
          <Text style={styles.percentText}>{Math.round(curData.totalexpenses / curData.budget * 100)}%</Text>
          {infoType === "expenses" && <Text style={styles.monthlyBudgetText}>Monthly Budget: ${curData.budget}</Text>}
          {infoType === "incomes" && <Text style={styles.monthlyBudgetText}>Monthly Income Target: ${curData.incomeTarget}</Text>}
        </View>
        <MaterialIcons name="arrow-forward-ios" color={"white"} size={32} onPress={() => increaseMonth()} />
      </View>
    );
  }

  return (
    <SafeAreaView style={styles.safeArea}>
      <View style={styles.container}>
        <View style={styles.infoContainer}>
          <MaterialIcons style={styles.backButton} name="arrow-back" onPress={() => setPage("Analysis", curDate)} />
          <MaterialIcons name="arrow-back-ios" style={{color:"white", marginLeft:10}} size={32} onPress={() => decreaseMonth()} />
          <View style={styles.mainInfoContainer}>
            <Text style={styles.monthText}>{MONTHS[date.month]}</Text>
            <Text style={styles.infoText}>${curData.totalexpenses}</Text>
            <Text style={styles.percentText}>{Math.round(curData.totalexpenses / curData.budget * 100)}%</Text>
            {infoType === "expenses" && <Text style={styles.monthlyBudgetText}>Monthly Budget: ${curData.budget}</Text>}
            {infoType === "incomes" && <Text style={styles.monthlyBudgetText}>Monthly Income Target: ${curData.incomeTarget}</Text>}
          </View>
          <MaterialIcons name="arrow-forward-ios" color={"white"} size={32} onPress={() => increaseMonth()} />
        </View>
        <View style={styles.breakdownContainer}>
          <View style={styles.bdButtonContainer}>
            <View style={styles.bdButton}>
              <Text style={infoType == "incomes" ? styles.bdButtonTextActive : styles.bdButtonText} onPress={() => setInfoType("incomes")}>Income</Text>
              {infoType == "incomes" && <MaterialIcons name="circle" style={{color:Colors.lightGreen}} size={16} />}
            </View>
            <View style={styles.bdButton}>
              <Text style={infoType == "expenses" ? styles.bdButtonTextActive : styles.bdButtonText} onPress={() => setInfoType("expenses")}>Expenses</Text>
              {infoType == "expenses" && <MaterialIcons name="circle" style={{color:Colors.lightGreen}} size={16} />}
            </View>
          </View>
          <ScrollView contentContainerStyle={{paddingHorizontal: 10}} showsVerticalScrollIndicator={false}>
            {
              curData.expenses && infoType === "expenses" && getItemsFrequency(curData.expenses).map((item:any) => {
                return <Item key={item.name} name={item.name} value={item.value} frequency={item.name} percentage={item.name} />
              })
            }
            {
              curData.incomes && infoType === "incomes" && getItemsFrequency(curData.incomes).map((item:any) => {
                return <Item key={item.name} name={item.name} value={item.value} frequency={item.frequency} percentage={item.percentage} />
              })
            }
          </ScrollView>
        </View>
      </View>
    </SafeAreaView>
  );

  function Item({name, value, frequency, percentage }:{name:any, value: any, frequency:any, percentage:any}) {
    let percent = percentage + "%";
    return (
      <View style={styles.bdItemContainer}>
        <View style={styles.bdItemSubContainer}>
          <Text style={styles.bdName}>{name[0].toUpperCase() + name.slice(1)}</Text>
          <Text style={styles.bdValue}>${value}</Text>
        </View>
        <View style={styles.bdItemSubContainer}>
          <Text style={styles.bdName}>{frequency} transactions</Text>
          <Text style={styles.bdValue}>{percentage}%</Text>
        </View>
        <View style={styles.bdProgressBarContainer}>
          <View style={styles.bdProgressBarGuideline} />
          <View style={[styles.bdProgressBar, { width: percent }]} />
        </View>
      </View>
    );
  }
}

const styles = StyleSheet.create({
  safeArea: {
    flex: 1,
  },
  container: {
    flex: 1,
    backgroundColor: Colors.lightGreen,
  },
  infoContainer: {
    flexDirection: "row",
    alignContent: "center",
    justifyContent: "space-around",
    alignItems: "center",
    backgroundColor: Colors.lightGreen,
    height: 250,
    width: "100%",
    zIndex: 20
  },
  backButton: {
    position: "absolute",
    top: 10,
    left: 10,
    color: "white",
    fontSize: 40,
    marginLeft: 0,
    marginTop: 10,
  },
  mainInfoContainer: {
    flexDirection: "column",
    alignContent: "center",
    justifyContent: "center",
    alignItems: "center",
    height: 250,
    width: "75%",
  },
  monthText: {
    color: Colors.lighterGreen,
    fontSize: 24,
    fontWeight: "bold",
  },
  infoText: {
    color: "white",
    fontSize: 30,
    fontWeight: "bold",
  },
  percentText: {
    color: "white",
    fontSize: 24,
    fontWeight: "bold",
  },
  monthlyBudgetText: {
    color: "white",
    fontSize: 20,
    fontWeight: "bold",
  },
  breakdownContainer: {
    flex: 1,
    backgroundColor: "#fff",
    borderTopLeftRadius: 30,
    borderTopRightRadius: 30,
    height: "100%",
    width: "100%",
    zIndex: 20,
    paddingTop: 20,
  },
  bdButtonContainer: {
    flexDirection: "row",
    justifyContent: "flex-start",
    alignContent: "center",
    alignItems: "center",
    height: 70,
    width: "100%",
  },
  bdButton: {
    flexDirection: "column",
    alignItems: "center",
    borderRadius: 30,
    height: "100%",
    width: 120,
    zIndex: 20
  },
  bdButtonText: {
    color: Colors.lightGray,
    fontSize: 24,
  },
  bdButtonTextActive: {
    color: Colors.lightGreen,
    fontSize: 24,
    fontWeight: "bold",
  },
  bdItemContainer: {
    height: 100,
    width: "100%",
  },
  bdItemSubContainer: {
    flexDirection: "row",
    justifyContent: "space-between",
  },
  bdName: {
    fontSize: 20,
  },
  bdValue: {},
  bdProgressBarContainer: {
    flexDirection: "row",
    justifyContent: "space-between",
    marginTop: 10,
  },
  bdProgressBarGuideline: {
    position: "absolute",
    top: 4,
    height: 1,
    width: "100%",
    backgroundColor: Colors.lightGray,
    borderRadius: 10,
  },
  bdProgressBar: {
    position: "absolute",
    height: 10,
    width: "50%",
    backgroundColor: Colors.lightGreen,
    borderRadius: 10,
  },
  centeredContainer: {
    flexDirection: "column",
    width: "100%",
    alignItems: "center",
  },
});
