import { Text, View, StyleSheet, Image, Button} from "react-native";
import { useState } from "react";

import Analysis from "./Analysis";
import Monthly from "./Monthly";
import { data } from "./TestAnalyticsData";

// import { Text, View} from "../../components/Themed";

export default function Home() {
  const curDate = new Date();

  const [ page, setPage ] = useState("Analysis");
  const [ infoType, setInfoType ] = useState("incomes");
  const [ date, setDate ] = useState({year:curDate.getFullYear(),month:curDate.getMonth()});
  function changePage(page:any, date:any){
    setDate(date);
    setPage(page);
  }
  return (
      <View style={styles.container}>
          {/* Header Section */}
          <View style={styles.headerContainer}>
              <View style={styles.centeredContainer}>

              <Image
                  style={styles.logo}
                  source={require('../../assets/images/home-logo.png')}
              />
              </View>
              <View style={styles.titleSection}>

              <Image
                  style={styles.titleIcon}
                  source={require('../../assets/images/plant.png')}
              />
              <Text style={styles.title}>Analytics</Text> 
              </View>
          </View> 

          {/* Content Section */}
          {page === "Analysis" && <Analysis  setPage={changePage} data={data} curDate={date}/>}
          {page === "Monthly" && <Monthly  setPage={setPage} data={data} curDate={date}/>}
      </View> 
  )
    
  
}
const styles = StyleSheet.create({
  topMargin:{
    marginTop: 50,
  },
  container: {
    height: "100%",
    width: "100%",
    backgroundColor: "#fff",
  },

  headerContainer:{
    backgroundColor: "#fff",

    shadowColor: '#171717',
    // shadowOffset: {width: 0, height: 10},
    // shadowOpacity: 0.2,
    // shadowRadius: 3,

    elevation: 8,
    // shadowColor: '#52006A',

    zIndex: 100
  },
  // Title
  logo:{
    width: 100,
    height:30,
    marginVertical: 15,
  },

  titleSection:{
    width: "100%",
    
    display: "flex",
    flexDirection: "row",

    marginLeft: 20,
    marginTop: 20,
    marginBottom: 20,


  },
  titleIcon:{
    width: 38,
    height: 38,

    marginRight: 5,
  },
  title: {
    fontSize: 28,
    fontWeight: "bold",
  },
  centeredContainer:{
    display: "flex",
    flexDirection: "column",
    width: "100%",
    alignItems: "center",
  },
});