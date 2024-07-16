import { Text, View, StyleSheet, Image, Button} from "react-native";
import { useState } from "react";
import { MaterialCommunityIcons } from "@expo/vector-icons";

import StyledInfoButton from "../Styled/StyledInfoButton";
import * as Colors from "../../constants/Colors";
import StyledButton from "../Styled/StyledButton";
import StyledDropdown from "../Styled/StyledDropdown";
import StyledInput from "../Styled/StyledInput";
import StyledAnalysisGraph from "../Styled/StyledAnalysisGraph";

export interface Entry {
  name: string;
  type: string;
  amount: number;
  date: string;
}

export default function Analysis({setPage, data, curDate}:{setPage:any, data: any, curDate:any}){
  
  const [ infoType, setInfoType ] = useState("incomes");
  const [ entryPage, setEntryPage ] = useState(false);
  
  const [entryInfo, setEntryInfo] = useState<Entry>({
    name: "",
    type: "",
    amount: 0,
    date: "",
  });
  // const date = new Date();

  const changePage = (date:any) => {
      setPage("Monthly", date);
  }
  
  const DATA = Array.from({ length: 31 }, (_, i) => ({
  day: i,
  lowTmp: 20 + 10 * Math.random(),
  highTmp: 40 + 30 * Math.random(),
  }));
  console.log(curDate.year, [curDate.month])
  return(
    <View style={styles.container}>
      <View style={styles.insightsContainer}>
        <View style={styles.insightsInfoSection}>
          <Text style={styles.insightsTitleText}>Monthly Insights</Text>
          <StyledInfoButton title="Expenses"  selected={infoType==="expenses"} info={"$"+data[curDate.year][curDate.month].totalexpenses} onPress={()=>setInfoType("expenses")}/>
          <StyledInfoButton title="Incomes" selected={infoType==="incomes"} info={"$"+data[curDate.year][curDate.month].totalincome} onPress={()=>setInfoType("incomes")}/>
        </View>
      </View>

      <View style={styles.analysisContainer}>
        <View style={styles.centeredContainer}>
          <Text style={styles.analysisTitleText}>Financial Analysis</Text>
        </View>
        <View style={styles.analysisInfoSection}>
          {/* TODO: Dropdown picker for month or year, and set graph to be able to display year */}
          <Text style={styles.analysisInfoText}>Monthly</Text>
          <View style={styles.analysisGuideSection}>
            <MaterialCommunityIcons name="circle" size={16} color="#fff" />
            <Text style={styles.analysisGuideText}>Revenue</Text>
            <MaterialCommunityIcons name="circle" size={16}  color={Colors.yellow} />
            <Text style={styles.analysisGuideText}>Expenses</Text>
          </View>
        </View> 
        {/* <StyledAnalysisGraph data={data} curDate={curDate} setPage={setPage}></StyledAnalysisGraph> */}
        {renderAnalysis(data, changePage, curDate)}
      </View>
      <View style={styles.inputContainer}>
          <View style={styles.inputBackground}>
              <StyledButton title="New Entry" style={{width:90, height:33, padding:5, borderRadius:20,}} onPress={()=>{}}/>
              <StyledInput placeholder=" Name" style={{width:200, borderRadius:20,}}/>
          </View>
      </View>
      {entryPage && <View style={styles.inputContainer}/>}
    </View>

  )
}

const MONTHS = ["Jan", "Feb", "Mar", "Apr", "May", "Jun", "Jul", "Aug", "Sep", "Oct", "Nov", "Dec"];
const GRAPH_HEIGHT = 120;
function renderAnalysis(data: any, setPage: any, curDate: any){
    const date = new Date();
    const months = getLast6Months(data).reverse();
    const monthData = months.map((month) => {
        return data[month[0]][month[1]];
    });
    function getHighest(){
      let highest = 0;
      monthData.forEach((month) => {
          if(month.totalincome > highest){
              highest = month.totalincome;
          }
          if(month.totalexpenses > highest){
              highest = month.totalexpenses;
          }
      })
      return highest;
    }
    const highest = getHighest();
    return(
        <View style={gstyles.graphSection}>
          <View style={gstyles.indexContainer}>
            <View style={gstyles.indexSection}>
              <Text style={gstyles.indexText}>${highest}</Text>
              <View style={gstyles.graphBar}/>
            </View>
            <View style={gstyles.indexSection}>
              <Text style={gstyles.indexText}>${highest/2}</Text>
              <View style={gstyles.graphBar}/>
            </View>
            <View style={gstyles.indexSection}>
              <Text style={gstyles.indexText}>$0</Text>
              <View style={gstyles.graphBar}/>
            </View>
          </View>
          <View style={gstyles.dataSection}>
            {months.map((month, index) => {
              let selected = curDate.year === month[0] && curDate.month === month[1];
              return dataPoint(monthData[index], MONTHS[month[1]], selected, highest, setPage, {year: month[0], month: month[1]})
            })}
          </View>
        </View>
    )

}

function dataPoint(data: any, title: any, selected = false, maxValue: any, setPage: any, curDate: any){
  const revenueHeight = GRAPH_HEIGHT * (data.totalincome/maxValue);
  const expenseHeight = GRAPH_HEIGHT * (data.totalexpenses/maxValue);
  return(
    <View key={title} style={gstyles.dataPointContainer}>
      <View style={gstyles.barsContainer}>
        <View style={[gstyles.revenueBar,{height: revenueHeight}]} />
        <View style={[gstyles.expenseBar,{height: expenseHeight}]} />
      </View>
        <Text onPress={()=>setPage(curDate)}style={selected?gstyles.dataLabelsSelected:gstyles.dataLabels} key={title}>{title}</Text>
    </View>
  )
}


function getLast6Months(data: any){
    const date = new Date();
    let year = date.getFullYear();
    let month = date.getMonth();
    const months = [];
    for(let i = 0; i < 6; i++){
      months.push([year, month])
      month = month - 1;
      if(month < 0){
          month = 11;
          year = year - 1;
      }
      if (data[year][month] === undefined){
          return months;
      }
    }
    return months;
}
const gstyles = StyleSheet.create({
  graphSection:{
    display: "flex",
    flexDirection: "row",
    justifyContent: "space-between",
    alignContent: "center",
    alignItems: "center",

    width: "100%",
    height: GRAPH_HEIGHT+25,

    marginTop: 15,
    // backgroundColor: "#fff",
  },
  indexContainer:{
    
    display: "flex",
    flexDirection: "column",
    justifyContent: "space-between",
    alignContent: "center",
    alignItems: "flex-start",

    width: "100%",
    height: GRAPH_HEIGHT+20,


    marginLeft: "1%",
    marginRight: "2%",
    marginBottom: 25,
    // backgroundColor: "#fff",
  },
  indexSection:{
    display: "flex",
    flexDirection: "row",
    justifyContent: "flex-start",
    alignContent: "center",

    width: "100%",

    // backgroundColor: "#fff",
  },
  indexText:{
    fontSize: 16,
    color: "#fff",
    
    width: 75,
    alignContent: "flex-end",
    textAlign: "right",
    backgroundColor: Colors.lightGreen,
  },
  graphBar:{
    position: "absolute",
    top: 11,
    left: 80,
    width: "75%",
    height: 1,
    backgroundColor: Colors.lighterGreen,
    // zIndex: 10,
  },
  dataSection:{
    position: "absolute",
    right: 0,
    top: 0,
    display: "flex",
    flexDirection: "row",
    justifyContent: "space-between",
    alignContent: "center",
    alignItems: "flex-end",

    width: "75%",
    height: GRAPH_HEIGHT+25,
    marginRight: "5%",

    // backgroundColor: "#fff",
  },
  dataPointContainer:{
    display: "flex",
    flexDirection: "column",
    justifyContent: "center",
    alignContent: "center",
    alignItems: "center",

    width: "15%",
    height: GRAPH_HEIGHT+20,
    // backgroundColor: "#fff",
  },
  dataLabels:{
    fontSize: 16,
    // backgroundColor: "#fff",
    color: "#fff",

    marginTop: 5,
    marginLeft: 10,
    padding: 1,
    borderRadius: 5,
  },
  dataLabelsSelected:{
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
  barsContainer:{
    display: "flex",
    flexDirection: "row",
    justifyContent: "space-between",
    alignContent: "center",
    alignItems: "flex-end",

    width: 10,
    height: GRAPH_HEIGHT,
  },
  
  revenueBar:{
    height: 100,
    width: 10,
    backgroundColor: "#fff",
    borderTopLeftRadius: 5,
    borderTopRightRadius: 5,
  },
  expenseBar:{
    height: 100,
    width: 10,
    backgroundColor: Colors.yellow,
    borderTopLeftRadius: 5,
    borderTopRightRadius: 5,
  }
})



const styles = StyleSheet.create({
 
  container: {
    flex: 1,
    backgroundColor: "#fff",
  },

  // Insights Section
  insightsContainer:{
    backgroundColor: "#fff",
    height: 250,
    width: "100%",

    zIndex: 20
  },
  insightsTitleText:{
    fontSize: 24,
    fontWeight: "bold",

    marginTop: 20,
    marginLeft: 10,
  },
  insightsInfoSection:{

  },
  
  
  // Analysis Section
  analysisContainer:{
    backgroundColor: Colors.lightGreen,
    height: 275,
    width: "100%",

    padding: 0,
    zIndex: 10
  },
  analysisTitleText:{
    fontSize: 24,
    fontWeight: "bold",

    color: "#fff",

    marginTop: 20,
    marginBottom: 10,
  },
  analysisInfoSection:{
    display: "flex",
    flexDirection: "row",
    justifyContent: "space-between",
    alignContent: "center",
    alignItems: "center",

    width: "100%",
  },
  analysisInfoText:{
    fontSize: 20,

    color: "#fff",
    marginLeft: 10,

  },
  analysisGuideSection:{
    display: "flex",
    flexDirection: "row",
    justifyContent: "space-between",
    alignContent: "center",
    alignItems: "center",

  },
  analysisGuideText:{
    fontSize: 16,

    marginLeft: 5,
    marginRight: 10,
    color: "#fff",

  },


  // Other Styles
  separator: {
    height: 1,
    width: "80%",
  },
  centeredContainer:{
    display: "flex",
    flexDirection: "column",
    width: "100%",
    alignItems: "center",
  },
  
  sectionButtonContainer:{

  },
  sectionButtons:{

  },
  // Input Section
    inputContainer:{
        position: "absolute",
        alignItems: "center",
        bottom: 0,

        // backgroundColor: "#fff",
        height: 100,
        width: "100%",
        zIndex: 10,
        // elevation: 20,
    },
    inputBackground:{
      display: "flex",
      flexDirection: "column",
      // justifyContent: "center",
      alignContent: "center",
      alignItems: "center",
        position: "absolute",
        bottom: 0,
        backgroundColor: "white",
        height: 150,
        width: "75%",
        zIndex: 10,
        elevation: 10,
    },
    inputButton:{
        position: "absolute",
        bottom: 0,
        backgroundColor: "black",
        height: 50,
        width: "75%",
        zIndex: 10,
        elevation: 10,
    },
    inputText:{
        color: "white",
        fontSize: 16,
        fontWeight: "bold",
    },
});