import { StatusBar } from "expo-status-bar";
import { Platform, StyleSheet, TouchableOpacity, Pressable, TextInput } from "react-native";
import RNPickerSelect from "react-native-picker-select";
import DateTimePicker, { DateTimePickerEvent } from "@react-native-community/datetimepicker";
import * as Colors from "@/constants/Colors";
import EditScreenInfo from "../../components/EditScreenInfo";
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
  // could possibly put ENUM here
  const [cropType, setCropType] = useState<string>("corn");
  const [address, setAddress] = useState<string>("");
  const [showPicker, setShowPicker] = useState<any>(false)
  const [date, setDate] = useState<any>(new Date())
  const [plantingDate, setPlantingDate] = useState<any>('');

  const toggleDatePicker = () => {
    setShowPicker(!showPicker);
  }

  const confirmIOSDate = () => {
    setPlantingDate(date.toDateString());
    toggleDatePicker();
  }

  const onPickerChange = (event: DateTimePickerEvent, selectedDate?: Date | undefined): void => {

    const { type } = event;
    if (type == "set" && selectedDate) {
      const currentDate = selectedDate; 
      setDate(currentDate);
      if (Platform.OS == 'android') {
        toggleDatePicker();
        setPlantingDate(currentDate.toDateString())
      }

    } else {
      toggleDatePicker();
    }
  }



  return (
    <View style={styles.container}>
      <Text style={styles.title}>Add Crop</Text>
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
          value={plantingDate}
          placeholder='August 23, 2024'
          onChangeText={setPlantingDate}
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
      //  later on we can add this to dynamically have all of the fields the farmer has registered owning
        value={address}
        placeholder="Field Address"
        onChangeText={setAddress}
      />
      <StyledButton
        style={styles.lightGreen}
        title="Submit"
        onPress={() =>
          addCrop(
            cropType,
            address,
            formatTimestampToDateString(plantingDate),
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
  pickerStyle: {
    flex: 1,
    height: 40,
    padding: 10,
    borderRadius: 10,
    color: 'black',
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
  },
  iosButton: {
    paddingHorizontal: 20,

  },
  iosButtonText: {
    fontSize: 14, 
    fontWeight: 500, 
    color: 'black',
  },
});

const customPickerStyles = StyleSheet.create({
  inputIOS: {
    borderColor: 'black',
  },
  inputAndroid:  {
    borderColor: 'black',
  },
})