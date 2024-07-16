import React from 'react';
import { Dimensions, View } from 'react-native';
import { LineChart } from '@rainbow-me/animated-charts';
import { Svg, Path } from 'react-native-svg';

interface DataPoint {
  timestamp: string;
  value: number;
}

interface LineChartProps {
  data: DataPoint[];
}

const screenWidth = Dimensions.get('window').width;

const StyledLineChart: React.FC<LineChartProps> = ({ data }) => {
  // Convert data points for the chart
  const points = data.map((item, index) => ({
    x: (index / (data.length - 1)) * screenWidth,
    y: item.value,
  }));

  return (
    <View>
      <LineChart
        data={points}
        width={screenWidth}
        height={220}
        stroke="blue"
        strokeWidth={2}
        contentInset={{ top: 20, bottom: 20 }}
      />
    </View>
  );
};

export default StyledLineChart;