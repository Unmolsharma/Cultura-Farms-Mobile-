import React from "react";
import { TouchableOpacity, Text, StyleSheet } from "react-native";
import Ionicons from '@expo/vector-icons/Ionicons';
import { useNavigation } from '@react-navigation/native';

const StyledBackButton = ({ ...props }: any) => {

    const navigation = useNavigation();

    return (
      <TouchableOpacity {...props} style={[styles.button,props.style]}>
        <Ionicons name="arrow-back-outline" color={'white'} size={25} />
      </TouchableOpacity>
    );
  };
  
  const styles = StyleSheet.create({
    button: {
      alignItems: "flex-start",
      backgroundColor: 'transparent',
      padding: 10,
      borderRadius: 15,
      margin: 12,
      maxHeight: 90,
      maxWidth: 50, 
      shadowColor: "#000",
      shadowOffset: {
        width: 0,
        height: 2,
      },
      shadowOpacity: 0.25,
      shadowRadius: 3.84,
      elevation: 5,
    },
    text: {
      color: "white",
      fontSize: 16,
    },
  });
  
  export default StyledBackButton;