import React, { useState, useCallback, useEffect } from 'react';
import { useFocusEffect } from '@react-navigation/native';
import {
  StyleSheet,
  TouchableOpacity,
  Appearance,
  useColorScheme,
} from "react-native";
import { Text, View } from "../../components/Themed";
import { useHomeData } from "../../components/UserContext";
import { router } from "expo-router";
import StyledCropBoxMain from "../../components/Styled/StyledCropBoxMain";
import formatDate from "../../components/functions/miscFunctions";
import { ScrollView } from "react-native";
import StyledNavHeader from "@/components/Styled/StyledNavHeader";
import StyledTabContainer from "@/components/Styled/StyledTabContainer";
import { SafeAreaView } from "react-native-safe-area-context";
import * as Colors from "@/constants/Colors";
import { ObjectEncodingOptions } from 'fs';

export default function Crops() {
  const [refetchTrigger, setRefetchTrigger] = useState(0);
  const { crops } = useHomeData(refetchTrigger);
  const colorScheme = useColorScheme();

  const triggerRefetch = useCallback(() => {
    setRefetchTrigger(prev => prev + 1);
  }, []);
  
  useFocusEffect(
    useCallback(() => {
      triggerRefetch(); // Call triggerRefetch when the tab is focused
    }, [])
  );

 
  
  return (

      <SafeAreaView style={styles.container}>
        <StyledTabContainer style={{flex: 2}}>
          <View>
            <StyledNavHeader title="Crops" />
          </View>
          <View style={styles.container}>
          <ScrollView style={styles.separator}>
            {crops &&
              crops?.map((crop, index) => (
                <StyledCropBoxMain
                  key={index}
                  cropType={crop?.cropType}
                  nextStage={crop?.growthStagesData?.[0]?.stage}
                  plantedDate={formatDate(crop?.plantedDate)}
                  onDetailsPress={() => router.push(`/Crop/${crop?._id}?key=${Date.now()}`)} // date forces a re-render on the crops page
                />
              ))}
            <TouchableOpacity
              onPress={() => router.push("/AddCrop")}
              style={styles.addCrop}
            >
              <Text style={[styles.mainText, styles.white]}>Add crop</Text>
            </TouchableOpacity>
          </ScrollView>
          </View>
      </StyledTabContainer>
    </SafeAreaView>
  );
}

const styles = StyleSheet.create({
  safeArea: {
    flex: 1,
  },
  container: {
    flex: 1,
    alignItems: "center",
    justifyContent: "center",
  },
  title: {
    fontSize: 28,
    fontWeight: "500",
    marginTop: 24,
  },
  addCrop: {
    display: "flex",
    alignItems: "center",
    justifyContent: "center",
    backgroundColor: "#1c804d",
    alignSelf: "center",
    marginTop: 15,
    paddingVertical: 5,
    height: 50,
    minWidth: "60%",
    borderRadius: 30,
    textAlign: "center",
    shadowColor: Colors.lightGreen,
    shadowOffset: {
      width: 0,
      height: 2,
    },
    shadowOpacity: 0.5,
    shadowRadius: 10,
    elevation: 2.5,
  },
  mainText: {
    fontWeight: "400",
    fontSize: 18,
    alignSelf: "center",
  },
  separator: {
    marginVertical: 30,
    width: "80%",
  },
  white: {
    color: Colors.white,
  },
  lightThemeText: {
    color: "white",
  },
  darkThemeText: {},
  lightContainer: {},
  darkContainer: {},
});
