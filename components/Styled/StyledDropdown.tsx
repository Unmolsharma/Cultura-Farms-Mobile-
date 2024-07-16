import React from 'react';
import { StyleSheet } from 'react-native';
import RNPickerSelect from 'react-native-picker-select';

type RNPickerSelectProps = {
    onValueChange: (value: any) => void;
    items: { label: string; value: any }[];
    style?: any; // Use the PickerStyle type for better type checking
};

const StyledDropdown: React.FC<RNPickerSelectProps> = ({ style, onValueChange, items }) => {
    return (
        <RNPickerSelect
            onValueChange={onValueChange}
            items={items}
            style={style} // Then apply any custom style overrides}
        />
    );
};

// Define default styles for the RNPickerSelect component
const defaultStyles = StyleSheet.create({
    inputIOS: {
        fontSize: 16,
        paddingVertical: 12,
        paddingHorizontal: 10,
        borderWidth: 1,
        borderColor: 'gray',
        borderRadius: 4,
        color: 'black', // Ensure text color is black for visibility
        paddingRight: 30, // to ensure the dropdown icon is not on top of the text
    },
    inputAndroid: {
        fontSize: 16,
        paddingHorizontal: 10,
        paddingVertical: 8,
        borderWidth: 0.5,
        borderColor: 'purple',
        borderRadius: 8,
        color: 'black', // Ensure text color is black for visibility
        paddingRight: 30, // to ensure the dropdown icon is not on top of the text
    },
    placeholder: {
        color: 'gray', // Placeholder text color
    },
    // This is the key part for the dropdown item text styling
    text: {
        fontSize: 16,
        color: 'black', // Ensure dropdown item text color is black for visibility
    },
});

export default StyledDropdown;