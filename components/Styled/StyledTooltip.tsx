import React from 'react';
import { View, Text, StyleSheet } from 'react-native';

interface TooltipProps {
  label: string;
  percentage: string;
  empiricalValue: number;
  color: string;
}

const StyledTooltip: React.FC<TooltipProps> = ({ label, percentage, empiricalValue, color }) => (
  <View style={styles.tooltip}>
    <View style={styles.spread}>
        <View style={[styles.dot, { backgroundColor: color }]} />
        <Text style={styles.tooltipText}>{`${label} (${percentage}%)`}</Text>
    </View>
    <Text style={styles.tooltipText}>{`$${empiricalValue}`}</Text>
  </View>
);

const styles = StyleSheet.create({
  tooltip: {
    backgroundColor: '#333',
    padding: 10,
    borderRadius: 5,
    position: 'absolute',
    top: -50,
    left: 50,
    zIndex: 1,
    flexDirection: 'column',
    alignItems: 'center',
  },
  tooltipText: {
    color: 'white',
    marginLeft: 5,
  },
  dot: {
    width: 10,
    height: 10,
    borderRadius: 5,
  },
  spread: {
    flexDirection: 'row',
    alignContent: 'center',
    alignItems: 'center',
    justifyContent: 'center',
  },
});

export default StyledTooltip;