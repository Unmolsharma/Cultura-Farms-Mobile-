import React from "react";
import { View, Text, TouchableOpacity, StyleSheet } from "react-native";
import * as Colors from "../../constants/Colors"
import { MaterialIcons } from '@expo/vector-icons';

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
            <Text style={styles.dateText}>{plantedDate}</Text>
            <Text style={styles.stageText}>Stage: {nextStage}</Text>
            <TouchableOpacity onPress={onDetailsPress} style={styles.detailsButton}>
                <Text style={styles.detailsButtonText}>Details</Text>
                <MaterialIcons name="chevron-right" size={24} color="#1c804d" style={styles.chevron}/>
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
      shadowOpacity: 0.75,
      shadowRadius: 3.84,
      elevation: 5,
      marginBottom: 16,
    },
    cropTypeText: {
      fontWeight: '600',
      fontSize: 24,
      marginBottom: 5,
      textTransform: "capitalize",
      letterSpacing: -0.5, 
    },
    stageText: {
      fontSize: 16,
      marginBottom: 2,
      letterSpacing: -0.1,
      fontWeight: '500',
    },
    dateText: {
      fontSize: 14,
      color: Colors.subheadingGrey,
      marginBottom: 8,
      marginTop: -7,
    },
    detailsButton: {
      flexDirection: 'row',
      alignItems: 'center',
    },
    detailsButtonText: {
      fontSize: 16,
      color: Colors.lightGreen,
      fontWeight: '700',
    },
    chevron: {
      marginTop: 3,
      marginLeft: -2,
    }
  });
  
  export default StyledCropBoxMain;
  