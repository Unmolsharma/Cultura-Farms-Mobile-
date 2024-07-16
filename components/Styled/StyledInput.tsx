import React, { useState } from "react";
import { TextInput, StyleSheet, View, TouchableOpacity } from "react-native";
import Icon from "react-native-vector-icons/FontAwesome";

const StyledInput = ({ isPassword, ...props }: any) => {
  const [secureText, setSecureText] = useState(isPassword);

  return (
    <View style={styles.container}>
      <TextInput
        style={styles.input}
        secureTextEntry={isPassword && secureText}
        placeholderTextColor="#909090"
        autoCapitalize="none"
        {...props}
      />
      {isPassword && (
        <TouchableOpacity
          style={styles.icon}
          onPress={() => setSecureText(!secureText)}
        >
          <Icon
            name={secureText ? "eye-slash" : "eye"}
            size={20}
            color="black"
          />
        </TouchableOpacity>
      )}
    </View>
  );
};

const styles = StyleSheet.create({
  container: {
    flexDirection: "row",
    alignItems: "center",
    margin: 12,
    marginBottom: 2,
    borderWidth: 1,
    borderRadius: 5,
    borderColor: "black",
  },
  input: {
    flex: 1,
    height: 40,
    padding: 10,
    borderRadius: 10,
  },
  icon: {
    marginRight: 10,
  },
});

export default StyledInput;
