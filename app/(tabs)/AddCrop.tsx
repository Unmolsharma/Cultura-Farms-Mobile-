import { StatusBar } from "expo-status-bar";
import { Platform, StyleSheet } from "react-native";
import RNPickerSelect from "react-native-picker-select";
import DateTimePicker, {
  DateTimePickerEvent,
} from "@react-native-community/datetimepicker";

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
  const [plantingDate, setPlantingDate] = useState<any>("");

  const setDate = (event: DateTimePickerEvent) => {
    const {
      nativeEvent: { timestamp },
    } = event;
    setPlantingDate(timestamp);
  };

  return (
    <View style={styles.container}>
      <Text style={styles.title}>Add Crop</Text>
      <View
        style={styles.separator}
        lightColor="#eee"
        darkColor="rgba(255,255,255,0.1)"
      />
      <RNPickerSelect
        value={cropType}
        items={[
          { label: "corn", value: "corn" },
          { label: "wheat", value: "wheat" },
          { label: "barley", value: "barley" },
          { label: "sunflower", value: "sunflower" },
          { label: "canola", value: "canola" },
          { label: "sugarbeet", value: "sugarbeet" },
          { label: "witch_hazel", value: "witch_hazel" },
          { label: "red_maple", value: "red_maple" },
          { label: "forsythia", value: "forsythia" },
          { label: "sugar_maple", value: "sugar_maple" },
          { label: "norway_maple", value: "norway_maple" },
          { label: "white_ash", value: "white_ash" },
          { label: "crabapple", value: "crabapple" },
          { label: "common_broom", value: "common_broom" },
          { label: "horse_chestnut", value: "horse_chestnut" },
          { label: "common_lilac", value: "common_lilac" },
          { label: "beach_plum", value: "beach_plum" },
          { label: "black_locust", value: "black_locust" },
          { label: "catalpa", value: "catalpa" },
          { label: "privet", value: "privet" },
          { label: "elderberry", value: "elderberry" },
          { label: "sumac", value: "sumac" },
          { label: "butterfly_bush", value: "butterfly_bush" },
          { label: "oats", value: "oats" },
        ]}
        onValueChange={(val) => setCropType(val)}
      />
      <StyledInput
        value={address}
        placeholder="field address"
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
