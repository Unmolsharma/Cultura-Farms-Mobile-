import { StatusBar } from "expo-status-bar";
import { Platform, StyleSheet, TouchableOpacity, Pressable, TextInput } from "react-native";
import RNPickerSelect from "react-native-picker-select";
import DateTimePicker, { DateTimePickerEvent } from "@react-native-community/datetimepicker";
import * as Colors from "@/constants/Colors";
import { Text, View } from "../../components/Themed";
import { useState } from "react";
import StyledInput from "../../components/Styled/StyledInput";
import StyledButton from "../../components/Styled/StyledButton";
import { addCrop } from "../../components/UserContext";
import { useAuth } from "../../components/AuthContext";

function formatTimestampToDateString(timestamp: number): string {
  const date = new Date(timestamp);
  return date.toLocaleDateString("en-US", {
    year: "numeric",
    month: "2-digit",
    day: "2-digit",
  });
}

export default function ModalScreen() {
  const { authState } = useAuth();
  const [cropType, setCropType] = useState<string>("Select an Item");
  const [address, setAddress] = useState<string>("");
  const [showPicker, setShowPicker] = useState<any>(false);
  const [date, setDate] = useState<any>(new Date());
  const [plantingDate, setPlantingDate] = useState<any>("");

  const toggleDatePicker = () => {
    setShowPicker(!showPicker);
  };

  const confirmIOSDate = () => {
    setPlantingDate(date.toDateString());
    toggleDatePicker();
  };

  const onPickerChange = (event: DateTimePickerEvent, selectedDate?: Date | undefined): void => {
    const { type } = event;
    if (type === "set" && selectedDate) {
      const currentDate = selectedDate;
      setDate(currentDate);
      if (Platform.OS === "android") {
        toggleDatePicker();
        setPlantingDate(currentDate.toDateString())
      }
    } else {
      toggleDatePicker();
    }
  };

  return (
    <View style={styles.container}>
      <View style={styles.formContainer}>
        <Text style={styles.title}>Add Crop</Text>

        {showPicker && (
          <DateTimePicker
            mode="date"
            display="spinner"
            value={date}
            onChange={onPickerChange}
            minimumDate={new Date("2010-01-01")}
          />
        )}

        {showPicker && Platform.OS === "ios" && (
          <View style={styles.iosButtonContainer}>
            <TouchableOpacity onPress={toggleDatePicker} style={styles.iosButton}>
              <Text style={styles.iosButtonText}>Cancel</Text>
            </TouchableOpacity>

            <TouchableOpacity onPress={confirmIOSDate} style={styles.iosButton}>
              <Text style={styles.iosButtonText}>Confirm</Text>
            </TouchableOpacity>
          </View>
        )}

        {!showPicker && (
          <Pressable onPress={toggleDatePicker} style={styles.datePickerContainer}>
            <TextInput
              style={styles.dateInput}
              value={plantingDate}
              placeholder="Select Planting Date"
              editable={false}
              onPressIn={toggleDatePicker}
            />
          </Pressable>
        )}

        <RNPickerSelect
          style={{
            inputIOS: customPickerStyles.inputIOS,
            inputAndroid: customPickerStyles.inputAndroid,
          }}
          value={cropType}
          items={[
            { label: "Corn", value: "corn" },
            { label: "Wheat", value: "wheat" },
            { label: "Barley", value: "barley" },
            { label: "Sunflower", value: "sunflower" },
            { label: "Canola", value: "canola" },
            { label: "Sugarbeet", value: "sugarbeet" },
            { label: "Crabapple", value: "crabapple" },
            { label: "Beach Plum", value: "beach_plum" },
            { label: "Privet", value: "privet" },
            { label: "Elderberry", value: "elderberry" },
            { label: "Sumac", value: "sumac" },
            { label: "Dry Beans", value: "dry_beans" },
            { label: "Oats", value: "oats" },
          ]}
          onValueChange={(val) => setCropType(val)}
        />

        <StyledInput
          value={address}
          placeholder="Field Address"
          onChangeText={setAddress}
          containerStyle={styles.inputContainer}
        />

        <StyledButton
          style={styles.submitButton}
          title="Submit"
          onPress={() => {
            if (cropType && address && plantingDate) {
              addCrop(
                cropType, 
                address, 
                formatTimestampToDateString(plantingDate),
                authState?.token || ""
              );
            } else {
              alert("Please fill in all fields.")
            }
          }}
        />
      </View>

      <StatusBar style="auto" />
    </View>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
    justifyContent: "center", // Center vertically
    alignItems: "center", // Center horizontally
    padding: 20,
    backgroundColor: Colors.lightGray,
  },
  formContainer: {
    width: "100%",
    maxWidth: 400, // Limit the width to a maximum value
    backgroundColor: "white",
    padding: 20,
    borderRadius: 10,
    shadowColor: "#000",
    shadowOffset: {
      width: 0,
      height: 2,
    },
    shadowOpacity: 0.25,
    shadowRadius: 3.84,
    elevation: 5,
  },
  title: {
    fontSize: 24,
    fontWeight: "bold",
    textAlign: "center",
    marginBottom: 20,
    color: Colors.lightGreen,
  },
  datePickerContainer: {
    marginBottom: 20,
  },
  dateInput: {
    height: 50,
    padding: 10,
    borderRadius: 10,
    borderWidth: 1,
    borderColor: Colors.darkGray,
    backgroundColor: "#f9f9f9",
    fontSize: 16,
    color: Colors.darkGray,
  },
  iosButtonContainer: {
    flexDirection: "row",
    justifyContent: "space-around",
    marginBottom: 20,
  },
  iosButton: {
    paddingHorizontal: 20,
    paddingVertical: 10,
    backgroundColor: Colors.darkGreen,
    borderRadius: 10,
  },
  iosButtonText: {
    fontSize: 16,
    fontWeight: "500",
    color: "white",
  },
  inputContainer: {
    marginBottom: 20,
  },
  submitButton: {
    backgroundColor: Colors.lightGreen,
  },
});

const customPickerStyles = StyleSheet.create({
  inputIOS: {
    height: 50,
    padding: 10,
    borderRadius: 10,
    borderWidth: 1,
    borderColor: Colors.darkGray,
    backgroundColor: "#f9f9f9",
    fontSize: 16,
    color: Colors.darkGray,
    marginBottom: 20,
  },
  inputAndroid: {
    height: 50,
    padding: 10,
    borderRadius: 10,
    borderWidth: 1,
    borderColor: Colors.darkGray,
    backgroundColor: "#f9f9f9",
    fontSize: 16,
    color: Colors.darkGray,
    marginBottom: 20,
  },
});
