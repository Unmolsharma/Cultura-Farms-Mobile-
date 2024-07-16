import { Text, TextProps } from '../Themed';
import React, {ReactNode} from 'react';
import { StyleSheet } from 'react-native';

export function MonoText(props: TextProps) {
  return <Text {...props} style={[props.style, { fontFamily: 'SpaceMono' }]} />;
}

const StyledSignupText = ({ children }: {
  children: ReactNode;
}) => {
  return <Text style={styles.headerText}>{children}</Text>;
};

const styles = StyleSheet.create({
  headerText: {
    fontSize: 22,
    fontWeight: 'bold',
    textAlign: "center",
    color: 'black',
    marginTop: 3,
    marginBottom: 0,
  }
})


export default StyledSignupText;