import React from "react";
import { TouchableOpacity, Text, StyleSheet, Image } from "react-native";

const StyledGoogleButton = ({ ...props }: any) => {
  return (
    <TouchableOpacity {...props} style={styles.button}>
    <Image style={styles.logo} source={require("../../assets/images/google.png")}/>     
      <Text style={styles.text}> Continue with Google</Text>
    </TouchableOpacity>
  );
};

const styles = StyleSheet.create({
  button: {
    flexDirection: "row",
    justifyContent: "center",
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
  logo: {
    // flex: 1,
    // position: 'absolute',
    // top: 50,
    width: 16,
    height: 16,
    marginRight: 6,
    // marginBottom: 40,
    // resizeMode: 'contain'
  },
});

export default StyledGoogleButton;