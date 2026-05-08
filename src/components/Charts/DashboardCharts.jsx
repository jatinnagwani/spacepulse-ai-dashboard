import React, { useMemo } from 'react';
import {
  LineChart, Line, XAxis, YAxis, CartesianGrid, Tooltip as RechartsTooltip, ResponsiveContainer,
  PieChart, Pie, Cell, Legend
} from 'recharts';
import Card from '../UI/Card';
import { format } from 'date-fns';

const COLORS = ['#3b82f6', '#8b5cf6', '#0ea5e9', '#f43f5e'];

const CustomTooltip = ({ active, payload, label }) => {
  if (active && payload && payload.length) {
    return (
      <div className="bg-white dark:bg-space-800 p-3 rounded-lg shadow-lg border border-gray-200 dark:border-gray-700">
        <p className="text-gray-600 dark:text-gray-300 text-sm mb-1">{label}</p>
        <p className="font-bold text-accent-blue">
          {payload[0].value.toLocaleString()} km/h
        </p>
      </div>
    );
  }
  return null;
};

const DashboardCharts = ({ issHistory, newsData }) => {
  const lineChartData = useMemo(() => {
    return issHistory.map(point => ({
      time: format(new Date(point.timestamp), 'HH:mm:ss'),
      speed: point.speed || 0,
    })).filter(point => point.speed > 0); // Only show valid speeds
  }, [issHistory]);

  const pieChartData = useMemo(() => {
    // We group news by source for the pie chart
    if (!newsData || newsData.length === 0) return [];
    
    const sourceCounts = newsData.reduce((acc, article) => {
      const source = article.source.name || 'Unknown';
      acc[source] = (acc[source] || 0) + 1;
      return acc;
    }, {});

    return Object.keys(sourceCounts).map(key => ({
      name: key,
      value: sourceCounts[key]
    })).sort((a, b) => b.value - a.value).slice(0, 4); // Top 4 sources
  }, [newsData]);

  return (
    <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
      <Card title="ISS Speed Tracker (km/h)">
        <div className="h-[300px] w-full mt-4">
          {lineChartData.length > 1 ? (
            <ResponsiveContainer width="100%" height="100%">
              <LineChart data={lineChartData} margin={{ top: 5, right: 20, bottom: 5, left: 0 }}>
                <CartesianGrid strokeDasharray="3 3" stroke="#374151" opacity={0.2} />
                <XAxis dataKey="time" stroke="#6b7280" fontSize={12} tickMargin={10} />
                <YAxis stroke="#6b7280" fontSize={12} domain={['dataMin - 1000', 'dataMax + 1000']} />
                <RechartsTooltip content={<CustomTooltip />} />
                <Line 
                  type="monotone" 
                  dataKey="speed" 
                  stroke="#3b82f6" 
                  strokeWidth={3}
                  dot={{ r: 4, strokeWidth: 2 }}
                  activeDot={{ r: 6, strokeWidth: 0 }}
                  animationDuration={1500}
                />
              </LineChart>
            </ResponsiveContainer>
          ) : (
            <div className="h-full flex items-center justify-center text-gray-500">
              Gathering speed data points...
            </div>
          )}
        </div>
      </Card>

      <Card title="News Source Distribution">
        <div className="h-[300px] w-full mt-4">
          {pieChartData.length > 0 ? (
            <ResponsiveContainer width="100%" height="100%">
              <PieChart>
                <Pie
                  data={pieChartData}
                  cx="50%"
                  cy="50%"
                  innerRadius={60}
                  outerRadius={100}
                  paddingAngle={5}
                  dataKey="value"
                >
                  {pieChartData.map((entry, index) => (
                    <Cell key={`cell-${index}`} fill={COLORS[index % COLORS.length]} />
                  ))}
                </Pie>
                <RechartsTooltip 
                  contentStyle={{ backgroundColor: 'rgba(17, 24, 39, 0.9)', borderColor: '#374151', borderRadius: '8px' }}
                  itemStyle={{ color: '#e5e7eb' }}
                />
                <Legend verticalAlign="bottom" height={36} />
              </PieChart>
            </ResponsiveContainer>
          ) : (
            <div className="h-full flex items-center justify-center text-gray-500">
              No news data available for distribution.
            </div>
          )}
        </div>
      </Card>
    </div>
  );
};

export default DashboardCharts;
