import { StyleSheet, Pressable, Platform, TextInput } from "react-native";
import RNPickerSelect from "react-native-picker-select";
import * as Colors from "@/constants/Colors";
import DateTimePicker, {
  DateTimePickerEvent,
} from "@react-native-community/datetimepicker";
import { Text, View } from "../../components/Themed";
import { useState } from "react";
import StyledInput from "../../components/Styled/StyledInput";
import StyledButton from "../../components/Styled/StyledButton";
import { addFinance } from "../../components/UserContext";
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
  // could possibly put ENUM here
  const [address, setAddress] = useState<string>("");
  const [plantingDate, setPlantingDate] = useState<any>("");
  const [name, setName] = useState<string>('');
  const [expenseType, setExpenseType] = useState<string>('expense');
  const [amount, setAmount] = useState<number>(0)
  const [date, setDate] = useState<any>(new Date())
  const [showPicker, setShowPicker] = useState<any>(false);
  const [expenseDate, setExpenseDate] = useState<any>('')

  const toggleDatePicker = () => {
    setShowPicker(!showPicker);
  }

  const onPickerChange = ({ type }, selectedDate) => {
    if (type == "set") {
      const currentDate = selectedDate; 
      setDate(currentDate);
      if (Platform.OS == 'android') {
        toggleDatePicker();
        setExpenseDate(currentDate.toDateString())
      }

    } else {
      toggleDatePicker();
    }
  }

  return (
    <View style={styles.container}>
      <Text style={styles.title}>New Finance Entry</Text>
      <View
        style={styles.separator}
        lightColor="#eee"
        darkColor="rgba(255,255,255,0.1)"
      />
      
      {showPicker && (
        <DateTimePicker 
        mode="date"
        display="spinner"
         value={date}
         onChange={onPickerChange}
        />
      )}

      {!showPicker && (
          <Pressable
          onPress={toggleDatePicker}
          style={styles.pressableContainer}
        >
          <TextInput
          style={styles.dateInput}
          value={expenseDate}
          placeholder='August 23, 2024'
          onChangeText={setExpenseDate}
          editable={false}
          />
        </Pressable>
      )}
      
      <StyledInput
        value={name}
        placeholder="Entry Name"
        onChangeText={setName}
      />
      <RNPickerSelect
        value={expenseType}
        placeholder={{}}
        items={[
          { label: "Expense", value: "expense"},
          { label: "Revenue", value: "revenue" },
        ]}
        onValueChange={(val) => setExpenseType(val)}
      />
      <StyledInput
        value={amount}
        placeholder="$ Amount"
        onChangeText={setAmount}
      />
      <StyledButton
        title="Submit"
        style={styles.lightGreen}
        onPress={() =>
          addFinance(
            name,
            expenseType,
            amount,
            expenseDate,
            authState?.token || ""
          )
        }
      />
    </View>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
    alignItems: "center",
    justifyContent: "center",
  },
  title: {
    fontSize: 20,
    fontWeight: "bold",
  },
  separator: {
    marginVertical: 30,
    height: 1,
    width: "80%",
  },
  dateInput: {
    flex: 1,
    height: 40,
    padding: 10,
    borderRadius: 10,
    color: 'black',
  },
  pressableContainer: {
    flexDirection: "row",
    alignItems: "center",
    margin: 12,
    marginBottom: 2,
    borderWidth: 1,
    borderRadius: 5,
    borderColor: "black",
  },
  lightGreen: {
    backgroundColor: Colors.lightGreen,
  }
});
