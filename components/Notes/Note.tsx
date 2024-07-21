import { Text, View, StyleSheet, Image, Button, Dimensions, StatusBar, TouchableOpacity} from "react-native";
import { useState } from "react";

import StyledNavHeader from "../Styled/StyledNavHeader";
import StyledTabContainer from "../Styled/StyledTabContainer";
import { SafeAreaView } from "react-native-safe-area-context";
import { DummyNotes } from "./DummyNotes";
import StyledDropdown from "../Styled/StyledDropdown";
import StyledButton from "../Styled/StyledButton";
import { useLocalSearchParams, useNavigation, useRouter } from "expo-router";
import { useRoute } from "@react-navigation/native";

export default function Home() {
    const navigation = useNavigation();
    const router = useRouter();
    const params = useLocalSearchParams();
    const { title = "Note", content = "Description" } = params;

  return (
    <SafeAreaView>
        <StyledTabContainer>
                <View style={styles.container}>
                    {/* Header Section */}
                    <StyledNavHeader title={title.toString()} />
                    <Text>{content}</Text>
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
    headerContainer: {
        display: "flex",
        flexDirection: "row",
        justifyContent: "space-between",
        alignItems: "center",
        // padding: 20,
        paddingHorizontal: 20,
    },
    headerText:{
        fontSize: 20,
        fontWeight: "bold",
    },
    sortbySection:{
        display: "flex",
        flexDirection: "row",
        alignItems: "center",
        justifyContent: "center",
    },
    sortbyText:{
        fontSize: 16,
        marginRight: 10,
    },
});