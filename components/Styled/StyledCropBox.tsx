import React from "react";
import { View, Text, TouchableOpacity, StyleSheet } from "react-native";
import { lightGreen } from "../../constants/Colors";

type CropBoxProps = {
    cropType: string;
    nextStage: string;
    plantedDate: string;
    onDetailsPress: () => void;
    style?: object, 
};

const StyledCropBox: React.FC<CropBoxProps> = ({
    cropType,
    nextStage,
    plantedDate,
    onDetailsPress,
    style, 
}) => {
    return (
        <View style={[styles.container, style]}>
            <Text style={styles.cropTypeText}>{cropType}</Text>
            <Text style={styles.stageText}><Text style={styles.bold}>Next Stage: </Text>{nextStage}</Text>
            <Text style={styles.dateText}>{plantedDate}</Text>
            <TouchableOpacity onPress={onDetailsPress} style={styles.detailsButton}>
                <Text style={styles.detailsButtonText}>Details</Text>
            </TouchableOpacity>
        </View>
    )
}


const styles = StyleSheet.create({
    container: {
      width: '45%',
      backgroundColor: 'white',
      padding: 16,
      borderRadius: 8,
      shadowColor: '#000',
      shadowOffset: {
        width: 0,
        height: 2,
      },
      shadowOpacity: 0.25,
      shadowRadius: 3.84,
      elevation: 1,
      marginBottom: 16,
    },
    cropTypeText: {
      fontWeight: '500',
      fontSize: 16,
      textTransform: "capitalize",
    },
    bold: {
      fontWeight: '500',
    },
    stageText: {
      fontSize: 13,
    },
    dateText: {
      fontSize: 13,
      color: 'grey',
    },
    detailsButton: {
      marginTop: 2,
      alignSelf: 'flex-start',
    },
    detailsButtonText: {
      fontSize: 13,
      color: lightGreen,
    },
  });
  
  export default StyledCropBox;
  