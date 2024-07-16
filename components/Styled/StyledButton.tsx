import React from "react";
import { TouchableOpacity, Text, StyleSheet } from "react-native";

const StyledButton = ({ title, ...props }: any) => {
  return (
    <TouchableOpacity {...props} style={[styles.button,props.style]}>
      <Text style={styles.text}>{title}</Text>
    </TouchableOpacity>
  );
};

const styles = StyleSheet.create({
  button: {
    alignItems: "center",
    backgroundColor: "black",
    padding: 10,
    borderRadius: 5,
    margin: 12,
  },
  text: {
    color: "white",
    fontSize: 16,
  },
});

export default StyledButton;
