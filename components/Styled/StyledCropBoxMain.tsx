import React from "react";
import { View, Text, TouchableOpacity, StyleSheet } from "react-native";

type CropBoxProps = {
    cropType: string;
    nextStage: string;
    plantedDate: string;
    onDetailsPress: () => void;
};

const StyledCropBoxMain: React.FC<CropBoxProps> = ({
    cropType,
    nextStage,
    plantedDate,
    onDetailsPress,
}) => {
    return (
        <View style={styles.container}>
            <Text style={styles.cropTypeText}>{cropType}</Text>
            <Text style={styles.stageText}>Next Stage: {nextStage}</Text>
            <Text style={styles.dateText}>{plantedDate}</Text>
            <TouchableOpacity onPress={onDetailsPress} style={styles.detailsButton}>
                <Text style={styles.detailsButtonText}>Details</Text>
            </TouchableOpacity>
        </View>
    )
}


const styles = StyleSheet.create({
    container: {
      backgroundColor: '#fffffc',
      padding: 20,
      borderRadius: 8,
      shadowColor: '#000',
      shadowOffset: {
        width: 0,
        height: 2,
      },
      shadowOpacity: 0.25,
      shadowRadius: 3.84,
      elevation: 5,
      marginBottom: 16,
    },
    cropTypeText: {
      fontWeight: 'bold',
      fontSize: 18,
      marginBottom: 8,
      textTransform: "capitalize",
    },
    stageText: {
      fontSize: 16,
      marginBottom: 4,
    },
    dateText: {
      fontSize: 16,
      color: 'grey',
      marginBottom: 8,
    },
    detailsButton: {
      // marginTop: 8,
      // alignSelf: 'flex-start',
      // paddingVertical: 4,
      // paddingHorizontal: 8,
      // borderRadius: 4,
      // backgroundColor: '#E8E8E8',
    },
    detailsButtonText: {
      fontSize: 16,
      color: 'green',
    },
  });
  
  export default StyledCropBoxMain;
  