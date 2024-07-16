import { StyleSheet } from "react-native";
import RNPickerSelect from "react-native-picker-select";
import DateTimePicker, {
  DateTimePickerEvent,
} from "@react-native-community/datetimepicker";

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
  const [plantingDate, setPlantingDate] = useState<any>("");

  const setDate = (event: DateTimePickerEvent) => {
    const {
      nativeEvent: { timestamp },
    } = event;
    setPlantingDate(timestamp);
  };

  return (
    <View style={styles.container}>
      <Text style={styles.title}>New Entry</Text>
      <View
        style={styles.separator}
        lightColor="#eee"
        darkColor="rgba(255,255,255,0.1)"
      />
      <StyledInput
        value={address}
        placeholder="Name (specified brand name)"
        onChangeText={setAddress}
      />
      <RNPickerSelect
        value={cropType}
        items={[
          { label: "expense", value: "expense" },
          { label: "revenue", value: "revenue" },
        ]}
        onValueChange={(val) => setCropType(val)}
      />
      <StyledInput
        value={address}
        placeholder="amount"
        onChangeText={setAddress}
      />
      <DateTimePicker
        value={plantingDate ? new Date(plantingDate) : new Date()} // Provide a default value to prevent NaN warnings
        mode="date"
        display="default"
        onChange={setDate}
      />
      <StyledButton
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
});
