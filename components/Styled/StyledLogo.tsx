import React from "react";
import { Image, StyleSheet } from "react-native";

const lilac = "#8E96F0";

const StyledLogo = ({ ...props }: any) => {
  return (
    <Image source={require("../../assets/images/home-logo.png")} style={styles.logo} />
  );
};


const styles = StyleSheet.create({
  logo: {
    // flex: 1,
    // position: 'absolute',
    // top: 50,
    width: "100%",
    height: 30,
    marginBottom: 40,
    resizeMode: 'contain'
  },
});

export default StyledLogo;