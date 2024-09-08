import React, { ReactNode } from "react";
import { Image, SafeAreaView, StyleSheet, View } from "react-native";
import { ScrollView } from "react-native";

const StyledTabContainer = ({ children, style }: { children: ReactNode; style?: object }) => {
  return (
    <SafeAreaView style={[styles.container, style]}>
      <Image
        source={require("../../assets/images/home-logo.png")}
        style={styles.image}
      />
      <ScrollView>{children}</ScrollView>
    </SafeAreaView>
  );
};

const styles = StyleSheet.create({
  container: {
    justifyContent: "center",
    alignItems: "center",
    height: "100%",
    backgroundColor: "#fff",
  },
  image: {
    width: 100,
    height: 30,
    marginVertical: 15,
  },
  content: {
    width: "75%",
  },
});

export default StyledTabContainer;
