// StyledNavHeader.tsx
import React from 'react';
import { View, Text, TouchableOpacity, StyleSheet } from 'react-native';
import { MaterialIcons } from '@expo/vector-icons';

interface StyledNavHeaderProps {
  title: string;
  onNotificationPress?: () => void;
  onChatPress?: () => void;
}
const handleMessagePress = (): void => {
    console.log("message");
  }
  const handleNotficationPress = (): void => {
    console.log("notifcation");
  }


const StyledNavHeader: React.FC<StyledNavHeaderProps> = ({ title }) => {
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
        <TouchableOpacity onPress={handleMessagePress}>
          <MaterialIcons name="chat" size={28} color="black" />
        </TouchableOpacity>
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
    fontSize: 30,
    fontWeight: "bold",
  },
});

export default StyledNavHeader;
