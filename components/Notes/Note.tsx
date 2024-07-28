import { Text, View, StyleSheet, Image, Button, Dimensions, StatusBar, TouchableOpacity, TextInput} from "react-native";
import { useState } from "react";

import StyledNavHeader from "../Styled/StyledNavHeader";
import StyledTabContainer from "../Styled/StyledTabContainer";
import { SafeAreaView } from "react-native-safe-area-context";
import { DummyNotes } from "./DummyNotes";
import { useNoteData } from "../UserContext";
import StyledDropdown from "../Styled/StyledDropdown";
import StyledButton from "../Styled/StyledButton";
import { useLocalSearchParams, useNavigation, useRouter } from "expo-router";
import { useRoute } from "@react-navigation/native";
import { lightGray } from "@/constants/Colors";
import { MaterialIcons } from "@expo/vector-icons";
import { useAuth } from "../AuthContext";

export default function Home() {
    const navigation = useNavigation();
    const local = useLocalSearchParams();
    const data = useNoteData(local?.notes as string);
    console.log(data);
    const router = useRouter();
    const { authState } = useAuth();
    const params = useLocalSearchParams();
    console.log(params);
    const { title = "data?.title" || "Yes", content = data?.noteText, date="", cropType="Crop"} = params;
    console.log("new params: ");
    console.log(params);

  
    const updateNote = (value:any) => {
        console.log("Update Note:", value)
    }
  return (
    <SafeAreaView>
        <StyledTabContainer>
                <View style={styles.container}>
                  {/* Back Button */}
                  <TouchableOpacity onPress={()=>router.push("/Notes")} style={styles.backButton} >
                    <MaterialIcons name="arrow-back" size={32} color="black" />
                  </TouchableOpacity>
                  {/* Header Section */}
                  <StyledNavHeader title={title} />
                  <Text style={styles.date}>Crop: {cropType}</Text>
                  {date != null && date != "" &&  <Text style={styles.date}>Date: {new Date(date).toLocaleDateString()}</Text>}
                  <Text style={styles.note}>{params.content}</Text>
                </View> 
        </StyledTabContainer>
    </SafeAreaView>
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
  backButton:{
    marginLeft: 20,
  },
  note:{
    margin: 5,
    marginHorizontal: 20,
    padding: 10,
    fontSize: 20,
    // backgroundColor: lightGray,
    borderWidth: 1,
    borderRadius: 10,
    // height: "100%",
    flexWrap: "wrap",
  },
  date:{
    margin: 10,
    padding: 10,
    fontSize: 20,
    // backgroundColor: lightGray,
    // borderWidth: 1,
    // borderRadius: 10,
    // height: "100%",
    flexWrap: "wrap",
  }
});