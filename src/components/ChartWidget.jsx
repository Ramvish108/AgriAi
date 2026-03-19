import React from 'react';
import {
  LineChart, Line, AreaChart, Area, BarChart, Bar,
  XAxis, YAxis, CartesianGrid, Tooltip, Legend, ResponsiveContainer
} from 'recharts';

const ChartWidget = ({ data, type, lines, areas, bars, xAxisKey, title }) => {
  // Ensure data is valid and has values
  const safeData = Array.isArray(data) ? data.map(item => {
    const safeItem = { ...item };
    // Ensure all numeric values are valid numbers
    if (lines) {
      lines.forEach(line => {
        if (typeof safeItem[line.key] !== 'number' || isNaN(safeItem[line.key])) {
          safeItem[line.key] = 0;
        }
      });
    }
    if (areas) {
      areas.forEach(area => {
        if (typeof safeItem[area.key] !== 'number' || isNaN(safeItem[area.key])) {
          safeItem[area.key] = 0;
        }
      });
    }
    if (bars) {
      bars.forEach(bar => {
        if (typeof safeItem[bar.key] !== 'number' || isNaN(safeItem[bar.key])) {
          safeItem[bar.key] = 0;
        }
      });
    }
    return safeItem;
  }) : [];

  // If no data or empty data, show placeholder
  if (!safeData.length) {
    return (
      <div className="h-64 flex items-center justify-center bg-gray-50 rounded-lg">
        <p className="text-gray-500">No data available</p>
      </div>
    );
  }

  const renderChart = () => {
    switch (type) {
      case 'line':
        return (
          <LineChart data={safeData}>
            <CartesianGrid strokeDasharray="3 3" />
            <XAxis dataKey={xAxisKey} />
            <YAxis />
            <Tooltip />
            <Legend />
            {lines?.map((line, index) => (
              <Line
                key={index}
                type="monotone"
                dataKey={line.key}
                stroke={line.color || '#22c55e'}
                strokeWidth={2}
                dot={{ r: 4 }}
                activeDot={{ r: 6 }}
              />
            ))}
          </LineChart>
        );
      case 'area':
        return (
          <AreaChart data={safeData}>
            <CartesianGrid strokeDasharray="3 3" />
            <XAxis dataKey={xAxisKey} />
            <YAxis />
            <Tooltip />
            <Legend />
            {areas?.map((area, index) => (
              <Area
                key={index}
                type="monotone"
                dataKey={area.key}
                stroke={area.color || '#22c55e'}
                fill={area.color || '#22c55e'}
                fillOpacity={0.3}
              />
            ))}
          </AreaChart>
        );
      case 'bar':
        return (
          <BarChart data={safeData}>
            <CartesianGrid strokeDasharray="3 3" />
            <XAxis dataKey={xAxisKey} />
            <YAxis />
            <Tooltip />
            <Legend />
            {bars?.map((bar, index) => (
              <Bar
                key={index}
                dataKey={bar.key}
                fill={bar.color || '#22c55e'}
                radius={[4, 4, 0, 0]}
              />
            ))}
          </BarChart>
        );
      default:
        return null;
    }
  };

  return (
    <div className="w-full">
      {title && <h3 className="text-lg font-semibold mb-4">{title}</h3>}
      <ResponsiveContainer width="100%" height={300}>
        {renderChart()}
      </ResponsiveContainer>
    </div>
  );
};

export default ChartWidget;