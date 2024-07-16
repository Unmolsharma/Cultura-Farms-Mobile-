import React from "react";
import { TouchableOpacity, Text, StyleSheet } from "react-native";
import { View } from "../Themed";

const StyledBorderLine = ({ ...props }: any) => {
  return (
    <View style={styles.line}/>
  );
};

const styles = StyleSheet.create({
  line: {
    backgroundColor: "#C1C1C1",
    height: 1.5,
    width: "90%",
    marginLeft: "5%",
    marginTop: 10,
    marginBottom: 10,
    borderRadius: 5,
  }
});

export default StyledBorderLine;