import React from 'react';
import { icons } from '../../outputs/WeatherIcons.js';
import { StyleSheet } from 'react-native';

interface WeatherIconProps {
  iconName: string;
  width?: number;
  height?: number;
}

const WeatherIcon: React.FC<WeatherIconProps> = ({ iconName, width = 50, height = 50 }) => {
  const IconComponent = icons[iconName as keyof typeof icons];
  if (!IconComponent) {
    console.error(`Icon not found: ${iconName}`);
    return null;
  }
  return <IconComponent width={width} height={height} style={styles.icon} />;
};

const styles = StyleSheet.create({
  icon:{
    color: 'white',
    marginTop: 7,
  },
})

export default WeatherIcon;