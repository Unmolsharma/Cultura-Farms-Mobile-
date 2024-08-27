import React, { useEffect } from "react";
import {
  BackHandler,
  Button,
  StyleSheet,
  TouchableOpacity,
  Appearance,
  useColorScheme,
} from "react-native";
import * as Colors from "@/constants/Colors";
import { useRouter } from "expo-router";
import { Text, View } from "../../../components/Themed";
import { useLocalSearchParams, useNavigation } from "expo-router";
import { deleteCrop, useCropData } from "../../../components/UserContext";
import StyledButton from "../../../components/Styled/StyledButton";
import { useAuth } from "../../../components/AuthContext";
import { formatDateString } from "../../../components/functions/miscWeatherFunctions";
import { SafeAreaView } from "react-native-safe-area-context";
import { ScrollView } from "react-native";
import StyledBackButton from "../../../components/Styled/StyledBackButton";

export default function Market() {
  const local = useLocalSearchParams();
  const data = useCropData(local?.crop as string);
  const router = useRouter();
  const { authState } = useAuth();
  const colorScheme = useColorScheme();
  const themeTextStyle =
    colorScheme === "light" ? styles.lightThemeText : styles.darkThemeText;
  const backThemeStyle =
    colorScheme === "light" ? styles.lightBack : styles.darkBack;
  const containerThemeStyle =
    colorScheme === "light" ? styles.lightContainer : styles.darkContainer;

  return (
    <SafeAreaView style={{flex: 1}}>
      <StyledBackButton
        onPress={() => router.push("/Crops")}
        style={backThemeStyle}
      />
      <ScrollView style={[styles.overflow, {flex: 1}]} contentContainerStyle={{flexGrow: 1, paddingBottom: 30}}>
        <View style={[styles.container, containerThemeStyle]}>
          <Text style={[styles.heading, themeTextStyle]}>{data?.cropType}</Text>
          <Text style={[styles.address, themeTextStyle]}>
            {data?.address} | {formatDateString(data?.plantedDate)}
          </Text>
          {data?.growthStagesData && data.growthStagesData.length > 0 ? (
            <>
              <Text style={[styles.highlight]}>
                Stage: {data.growthStagesData[0].stage}
              </Text>
              <Text style={styles.recommendation}>
                {data.growthStagesData[0].recommendation}
              </Text>
            </>
          ) : (
            <Text style={styles.noGrowthStageText}>
              No growth stage reached yet
            </Text>
          )}
           <View>
            <View style={styles.infoContainer}>
              <Text style={[styles.infoHighlight]}>{Math.round((data?.growingDegreeDays ?? 0 + Number.EPSILON) * 100) / 100}</Text>
              <Text style={[styles.infoText]}>Growing Degree Days</Text>
            </View>
            <View style={styles.infoContainer}> 
              <Text style={[styles.infoHighlight]}>{data?.daysToMaturity}</Text>
              <Text style={[styles.infoText]}>Days to Maturity</Text>
            </View>
            <View style={styles.infoContainer}>
              <Text style={[styles.infoHighlight]}>{data?.relativeMaturity}</Text>
              <Text style={[styles.infoText]}>Relative Maturity</Text>
            </View>
           </View>

          <StyledButton
            style={styles.delete}
            title="Delete Crop"
            onPress={() =>
              deleteCrop(local?.crop as string, authState?.token || "")
            }
          />
        </View>
      </ScrollView>
    </SafeAreaView>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
    justifyContent: "flex-start",
    alignSelf: "center",
    borderRadius: 20,
    maxWidth: "90%",
    minWidth: "70%",
    marginTop: 20,
    padding: 20,
    display: "flex",
    marginBottom: 20,
    marginHorizontal: 15,
    color: "#F7F7F7",
    backgroundColor: "#84a98c",
    overflow: "scroll",
    shadowColor: Colors.lightGreen,
      shadowOffset: {
        width: 0,
        height: 2,
      },
      shadowOpacity: 0.25,
      shadowRadius: 3.84,
      elevation: 5,
  },
  address: {
    paddingTop: 0,
    fontWeight: '400',
    letterSpacing: -0.25,
  },  
  marginBottom: {
    marginBottom: -8,
  },
  growthInfo: {
    marginTop: 5,
    fontSize: 16,
  },
  delete: {
    marginTop: 20,
    backgroundColor: Colors.deleteColor,
    marginBottom: 30,
    shadowColor: Colors.deleteColor,
      shadowOffset: {
        width: 0,
        height: 2,
      },
      shadowOpacity: 0.25,
      shadowRadius: 3.84,
      elevation: 5,
  },
  heading: {
    marginBottom: 3,
    fontSize: 25,
    fontWeight: "bold",
    color: "#F7F7F7",
    textTransform: "capitalize",
  },
  marginTop: {
    marginTop: 10,
  },
  highlight: {
    color: "#1c804d",
    fontSize: 20,
    marginTop: 15,
    letterSpacing: -0.7,
  },
  recommendation: {
    fontSize: 16,
    lineHeight: 28,
    letterSpacing: -0.1,
    marginTop: 0,
  },
  subheading: {
    fontSize: 20,
    color: "#F7F7F7",
    marginBottom: 0,
    marginTop: 15,
    fontWeight: "300",
    letterSpacing: -1,
  },
  separator: {
    marginVertical: 30,
    height: 1,
    width: "80%",
  },
  stageWrapper: {
    display: "flex",
    flexDirection: "row",
    alignItems: "center",
    marginTop: 15,
  },
  infoContainer: {
    marginTop: 20, 
    backgroundColor: Colors.lightGreen,
    borderRadius: 20, 
    color: 'white',
    minHeight: 60, 
    alignItems: 'center',
    shadowColor: Colors.lightGreen,
      shadowOffset: {
        width: 0,
        height: 2,
      },
      shadowOpacity: 0.25,
      shadowRadius: 3.84,
      elevation: 5,
  },
  infoText: {
    marginTop: 0,
    marginBottom: 3,
    letterSpacing: -0.4,
    alignSelf: 'flex-start',
    marginLeft: 30,
    color: Colors.subheadingGrey,
  },
  infoHighlight: {
    color: 'white',
    fontSize: 30, 
    fontWeight: '400',
    marginBottom: -2,
    alignSelf: 'flex-start',
    marginLeft: 35, 
  },
  overflow: {
    overflow: 'scroll',
  },
  lightThemeText: {
    color: "black",
  },
  darkThemeText: {
    color: "white",
  },
  lightBack: {
    width: 90,
    shadowColor: "#000",
    shadowOffset: {
      width: 0,
      height: 2,
    },
    shadowOpacity: 0.25,
    shadowRadius: 10,
    elevation: 2.5,
    backgroundColor: "black",
  },
  darkBack: {
    width: 90,
    shadowColor: '#C1C1C1"',
    shadowOffset: {
      width: 0,
      height: 2,
    },
    shadowOpacity: 0.25,
    shadowRadius: 10,
    elevation: 2.5,
  },
  lightContainer: {
    backgroundColor: "white",
    shadowColor: "#C1C1C1",
    shadowOffset: {
      width: 0,
      height: 4,
    },
    shadowOpacity: 0.5,
    shadowRadius: 5,
    elevation: 2,
  },
  darkContainer: {
    shadowColor: "#000",
    shadowOffset: {
      width: 0,
      height: 4,
    },
    shadowOpacity: 0.5,
    shadowRadius: 5,
    elevation: 2,
  },
  noGrowthStageText: {
    color: "gray",
    fontStyle: "italic",
    marginTop: 10,
  },
});
