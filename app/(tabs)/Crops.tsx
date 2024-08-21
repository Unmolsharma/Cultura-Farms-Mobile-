import {
  StyleSheet,
  TouchableOpacity,
  Appearance,
  useColorScheme,
} from "react-native";
import colorConst from "../../constants/Colors";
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

export default function Crops() {
  const { crops } = useHomeData();
  const colorScheme = useColorScheme();
  const themeTextStyle =
    colorScheme === "light" ? styles.lightThemeText : styles.darkThemeText;
  const containerThemeStyle =
    colorScheme === "dark" ? styles.lightContainer : styles.darkContainer;

  return (
    <View style={styles.container}>
      <SafeAreaView>
        <StyledNavHeader title="Crops" />
      </SafeAreaView>


      <ScrollView style={styles.separator}>
        {crops &&
          crops?.map((crop, index) => (
            <StyledCropBoxMain
              key={index}
              cropType={crop?.cropType}
              nextStage={crop?.growthStagesData?.[0]?.stage}
              plantedDate={formatDate(crop?.plantedDate)}
              onDetailsPress={() => router.push(`/Crop/${crop?._id}`)}
            />
          ))}
        <TouchableOpacity
          onPress={() => router.push("/AddCrop")}
          style={styles.addCrop}
        >
          <Text style={[styles.mainText, themeTextStyle]}>Add crop</Text>
        </TouchableOpacity>
      </ScrollView>
    </View>
  );
}

const styles = StyleSheet.create({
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
    height: 1,
    width: "80%",
  },
  lightThemeText: {
    color: "white",
  },
  darkThemeText: {},
  lightContainer: {},
  darkContainer: {},
});
