import { StyleSheet, Pressable, Platform, TextInput } from "react-native";
import RNPickerSelect from "react-native-picker-select";
import * as Colors from "@/constants/Colors";
import DateTimePicker, { DateTimePickerEvent } from "@react-native-community/datetimepicker";
import { Text, View } from "../../components/Themed";
import { useState } from "react";
import StyledInput from "../../components/Styled/StyledInput";
import StyledButton from "../../components/Styled/StyledButton";
import { addFinancePoint } from "../../components/UserContext";
import { useAuth } from "../../components/AuthContext";
import { TouchableOpacity } from "react-native-gesture-handler";
import { GestureHandlerRootView } from "react-native-gesture-handler";

function formatTimestampToDateString(timestamp: number): string {
  const date = new Date(timestamp);
  return date.toLocaleDateString("en-US", {
    year: "numeric",
    month: "2-digit",
    day: "2-digit",
  });
}

function displayDateToStoreDate(dateString: string): string {
  const date = new Date(dateString);
  return date.toLocaleDateString("en-US", {
    year: "numeric",
    month: "2-digit",
    day: "2-digit",
  });
}

export default function ModalScreen() {
  const { authState } = useAuth();
  const [name, setName] = useState<string>('');
  const [financeType, setFinanceType] = useState<string>('Select Finance Type');
  const [category, setCategory] = useState<string>('Select Category');
  const [amount, setAmount] = useState<string>('');
  const [date, setDate] = useState<any>(new Date());
  const [showPicker, setShowPicker] = useState<any>(false);
  const [financeDate, setFinanceDate] = useState<any>("");

  const toggleDatePicker = () => {
    setShowPicker(!showPicker);
  };

  const confirmIOSDate = () => {
    setFinanceDate(formatTimestampToDateString(date.getTime()));
    toggleDatePicker();
  };

  const onPickerChange = (event: DateTimePickerEvent, selectedDate?: Date | undefined): void => {
    const { type } = event;
    if (type === "set" && selectedDate) {
      const currentDate = selectedDate;
      setDate(currentDate);
      if (Platform.OS === "android") {
        toggleDatePicker();
        setFinanceDate(formatTimestampToDateString(currentDate.getTime()));
      }
    } else {
      toggleDatePicker();
    }
  };

  return (
    <GestureHandlerRootView style={{ flex: 1 }}>
      <View style={styles.container}>
        <View style={styles.formContainer}>
          <Text style={styles.title}>New Finance Entry</Text>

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
            <Pressable onPress={toggleDatePicker} style={styles.pressableContainer}>
              <TextInput
                style={styles.dateInput}
                value={financeDate}
                placeholder="Select Date"
                placeholderTextColor={Colors.darkGray} // Ensures placeholder color consistency
                editable={false}
                onPressIn={toggleDatePicker}
              />
            </Pressable>
          )}

          <StyledInput
            value={name}
            placeholder="Entry Name"
            onChangeText={setName}
            containerStyle={styles.inputContainer}
          />

          <RNPickerSelect
            value={financeType}
            placeholder={{ label: "Select Finance Type", value: null, color: Colors.darkGray }}
            style={pickerSelectStyles}
            items={[
              { label: "Expense", value: "expense" },
              { label: "Revenue", value: "revenue" },
            ]}
            onValueChange={(val) => setFinanceType(val)}
          />

          <RNPickerSelect
            value={category}
            placeholder={{ label: "Select Category", value: null, color: Colors.darkGray }}
            style={pickerSelectStyles}
            items={[
              { label: "Feed", value: "feed" },
              { label: "Fertilizer", value: "fertilizer" },
              { label: "Fuel", value: "fuel" },
              { label: "Herbicide", value: "herbicide" },
              { label: "Labor", value: "labor" },
              { label: "Livestock", value: "livestock" },
              { label: "Machinery", value: "machinery" },
              { label: "Pesticide", value: "pesticide" },
              { label: "Produce", value: "produce" },
              { label: "Rent", value: "rent" },
              { label: "Seeds", value: "seeds" },
              { label: "Utilities", value: "utilities" },
              { label: "Other", value: "other" },
            ]}
            onValueChange={(val) => setCategory(val)}
          />

          <StyledInput
            value={amount}
            placeholder="$ Amount"
            onChangeText={setAmount}
            containerStyle={styles.inputContainer}
            keyboardType="numeric"
          />

          <StyledButton
            title="Submit"
            style={styles.submitButton}
            onPress={() =>
              addFinancePoint(
                displayDateToStoreDate(financeDate),
                name,
                financeType,
                category,
                parseFloat(amount),
                authState?.token || ""
              )
            }
          />
        </View>
      </View>
    </GestureHandlerRootView>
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
    color: Colors.darkGreen,
  },
  iosButtonContainer: {
    flexDirection: "row",
    justifyContent: "space-around",
    marginBottom: 20,
  },
  iosButton: {
    paddingHorizontal: 20,
    paddingVertical: 10,
    backgroundColor: Colors.lightGreen,
    borderRadius: 10,
  },
  iosButtonText: {
    fontSize: 16,
    fontWeight: "500",
    color: "white",
  },
  pressableContainer: {
    flexDirection: "row",
    alignItems: "center",
    marginBottom: 20,
    borderWidth: 1,
    borderRadius: 10,
    borderColor: Colors.darkGray,
    backgroundColor: "#f9f9f9",
    padding: 10,
  },
  dateInput: {
    flex: 1,
    fontSize: 16,
    color: Colors.darkGray,
  },
  inputContainer: {
    marginBottom: 20,
  },
  submitButton: {
    backgroundColor: Colors.darkGreen,
  },
});

const pickerSelectStyles = StyleSheet.create({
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
