import React from 'react';
import { View, Text, TouchableOpacity, StyleSheet } from 'react-native';
import { MaterialIcons } from '@expo/vector-icons';
import { Link } from 'expo-router';

interface StyledNavHeaderProps {
  title: string;
  onNotificationPress?: () => void;
}

const StyledNavHeader: React.FC<StyledNavHeaderProps> = ({ title }) => {
  const handleNotficationPress = (): void => {
    console.log("notification");
  };

  return (
    <View style={styles.homeBannerContainer}>
      <View>
        <Text style={styles.homeText}>{title}</Text>
      </View>
      <View style={styles.homeBannerIconContainer}>
        <TouchableOpacity onPress={handleNotficationPress}>
          <MaterialIcons
            name="notifications-none"
            size={32}
            color="black"
          />
        </TouchableOpacity>
        <Link href="/Aigron">
          <MaterialIcons name="chat" size={28} color="black" />
        </Link>
      </View>
    </View>
  );
};

const styles = StyleSheet.create({
  homeBannerContainer: {
    display: "flex",
    flexDirection: "row",
    justifyContent: "space-between",
    alignItems: "center",
    width: "100%",
    padding: 20,
  },
  homeBannerIconContainer: {
    display: "flex",
    flexDirection: "row",
    justifyContent: "space-between",
    alignItems: "center",
    width: 80,
  },
  homeText: {
    fontSize: 28,
    fontWeight: "600",
    letterSpacing: -0.5,

  },
});

export default StyledNavHeader;
