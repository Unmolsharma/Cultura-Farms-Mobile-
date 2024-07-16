import React from "react";
import {  StyleSheet } from "react-native";
import { Link, router } from "expo-router";

const lilac = "#8E96F0";

const StyledTextLink = ({ title, link,...props }: any) => {
  return (
    <Link href={link} style={styles.link}>{title}</Link>
  );
};


// NOTE: Couldn't figure out how to import the color constants, colors and fonts hard coded
const styles = StyleSheet.create({
  link: {
    color: lilac,
    textDecorationLine: "underline",
  }
});

export default StyledTextLink;
