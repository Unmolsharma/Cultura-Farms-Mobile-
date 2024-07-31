import { StyleSheet, Pressable, Platform, TextInput, Touchable } from "react-native";
import RNPickerSelect from "react-native-picker-select";
import * as Colors from "@/constants/Colors";
import DateTimePicker, {
  DateTimePickerEvent,
} from "@react-native-community/datetimepicker";
import { Text, View } from "../../components/Themed";
import { Event } from '@react-native-community/datetimepicker';
import { useState } from "react";
import StyledInput from "../../components/Styled/StyledInput";
import StyledButton from "../../components/Styled/StyledButton";
import { addFinancePoint } from "../../components/UserContext";
import { useAuth } from "../../components/AuthContext";
import { TouchableOpacity } from "react-native-gesture-handler";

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
  // could possibly put ENUM here
  const [name, setName] = useState<string>('');
  const [financeType, setFinanceType] = useState<string>('expense');
  const [category, setCategory] = useState<string>('');
  const [amount, setAmount] = useState<number>(0);
  const [date, setDate] = useState<any>(new Date());
  const [showPicker, setShowPicker] = useState<any>(false);
  const [financeDate, setFinanceDate] = useState<any>('');

  const toggleDatePicker = () => {
    setShowPicker(!showPicker);
  }

  const confirmIOSDate = () => {
    setFinanceDate(date.toDateString());
    toggleDatePicker();
  }


  const onPickerChange = (event: DateTimePickerEvent, selectedDate?: Date | undefined): void => {

    const { type } = event;
    if (type == "set" && selectedDate) {
      const currentDate = selectedDate; 
      setDate(currentDate);
      if (Platform.OS == 'android') {
        toggleDatePicker();
        setFinanceDate(currentDate.toDateString())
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
        minimumDate={new Date('2010-01-01')}
        />
      )}

      {showPicker && Platform.OS === "ios" && 
        <View
        style={{ flexDirection: 'row', justifyContent: "space-around"}}
      >
        <TouchableOpacity
        onPress={toggleDatePicker}
        style={styles.iosButton}>
          <Text
          style={styles.iosButtonText}>
            Cancel</Text>
        </TouchableOpacity>

        <TouchableOpacity
        onPress={confirmIOSDate}
        style={styles.iosButton}>
          <Text
          style={styles.iosButtonText}>
            Confirm</Text>
        </TouchableOpacity>
      </View>
      }
     

      {!showPicker && (
          <Pressable
          onPress={toggleDatePicker}
          style={styles.pressableContainer}
        >
          <TextInput
          style={styles.dateInput}
          value={financeDate}
          placeholder='August 23, 2024'
          onChangeText={setFinanceDate}
          editable={false}
          onPressIn={toggleDatePicker}
          />
        </Pressable>
      )}
      
      <StyledInput
        value={name}
        placeholder="Entry Name"
        onChangeText={setName}
      />

      <RNPickerSelect
        value={financeType}
        placeholder={{}}
        items={[
          { label: "Expense", value: "expense"},
          { label: "Revenue", value: "revenue" },
        ]}
        onValueChange={(val) => setFinanceType(val)}
      />

      <RNPickerSelect
        value={category}
        placeholder={{}}
        items={[
          { label: "Feed", value: 'feed' },
          { label: "Fertilizer", value: "fertilizer" },
          { label: "Fuel", value: "fuel"},
          { label: "Herbicide", value: 'herbicide'},
          { label: "Labor", value: "labor" },
          { label: "Livestock", value: "livestock" },
          { label: "Machinery", value: "machinery"},
          { label: "Pesticide", value: "pesticide"},
          { label: "Produce", value: "produce" },
          { label: "Rent", value: "rent"},
          { label: "Seeds", value: 'seeds'},
          { label: "Utilities", value: "utilities" },
          { label: "Other", value: 'other'},
        ]}
        onValueChange={(val) => setCategory(val)}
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
          addFinancePoint(
            displayDateToStoreDate(financeDate),
            name,
            financeType,
            category,
            amount,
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
  iosButton: {
    paddingHorizontal: 20,

  },
  iosButtonText: {
    fontSize: 14, 
    fontWeight: 500, 
    color: 'black',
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
