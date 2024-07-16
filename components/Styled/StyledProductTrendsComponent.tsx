import React from "react";
import { View, Text, TouchableOpacity, StyleSheet, Image, Touchable } from "react-native";
import { MaterialIcons } from '@expo/vector-icons';

type ProductTrendsComponentProps = {
    icon: any;
    title: string;
    subtitle: string;
    amount: number;
    onPress: () => void;
};


export const StyledProductTrendsComponent: React.FC<ProductTrendsComponentProps> = ({
    icon, 
    title,
    subtitle,
    amount,
    onPress,
}) => {
    return (
        <TouchableOpacity style={styles.itemContainer} onPress={onPress}>
            <Image source={icon} style={styles.iconStyle} />
            <View style={styles.textContainer}>
                <Text style={styles.title}>{title}</Text>
                <Text style={styles.subtitle}>{subtitle}</ Text>
            </View>
            <Text style={styles.amount}>${amount.toFixed(2)}</Text>
            <MaterialIcons name="chevron-right" size={24} color="black" />

        </TouchableOpacity>
    )
}


const styles = StyleSheet.create({
    itemContainer: {
      flexDirection: 'row',
      alignItems: 'center',
      backgroundColor: '#FFFFFF',
      borderRadius: 8,
      marginBottom: 16,
    },
    iconStyle: {
      width: 24,
      height: 24,
      marginRight: 16,
    },
    textContainer: {
      flex: 1,
      justifyContent: 'center',
    },
    title: {
      fontSize: 16,
      fontWeight: 'bold',
    },
    subtitle: {
      fontSize: 14,
      color: '#666666',
    },
    amount: {
      fontSize: 16,
      fontWeight: 'bold',
    },
    arrowIcon: {
      width: 24,
      height: 24,
    },
  });