import React from "react";
import { TouchableOpacity, Text, StyleSheet } from "react-native";

import * as colors from "../../constants/Colors";

const StyledInfoButton = ({ title, info, selected, style, ...props }: any) => {
  return (
    <TouchableOpacity {...props} style={(selected?styles.buttonSelected:styles.button)}>
      <Text style={styles.text}>{title}</Text>
      <Text style={selected?styles.infoSelected:styles.info}>{info}</Text>
    </TouchableOpacity>
  );
};

const styles = StyleSheet.create({
    // Default
  button: {
    backgroundColor: "white",

    width: 175,
    height: 70,
    padding: 5,
    borderRadius: 5,
    margin: 10,
    borderWidth: 1,
    borderColor: colors.lightGreen,


  },
  text: {
    color: "grey",
    fontSize: 12,
    marginLeft: 5,
  },
  info: {
    color: "black",
    fontSize: 30,
    marginLeft: 5,
  },
  // Selected
  
  buttonSelected: {
    backgroundColor: colors.lightGreen,
    
    width: 175,
    height: 70,
    padding: 5,
    borderRadius: 5,
    margin: 10,
    borderWidth: 1,
    borderColor: colors.lightGreen,
  },
  infoSelected: {
    color: "white",
    fontSize: 30,
    marginLeft: 5,
  },
});

export default StyledInfoButton;