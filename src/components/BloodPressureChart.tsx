import React from 'react';
import {
  Chart as ChartJS,
  CategoryScale,
  LinearScale,
  PointElement,
  LineElement,
  Title,
  Tooltip,
  Legend,
} from 'chart.js';
import { Line } from 'react-chartjs-2';
import type { BloodPressureReading } from '../types/patient';

ChartJS.register(
  CategoryScale,
  LinearScale,
  PointElement,
  LineElement,
  Title,
  Tooltip,
  Legend
);

interface BloodPressureChartProps {
  readings: BloodPressureReading[];
}

export const BloodPressureChart: React.FC<BloodPressureChartProps> = ({ readings }) => {
  // Group readings by year and calculate average
  const yearlyData = readings.reduce((acc: any, reading) => {
    const date = new Date(reading.date);
    const year = date.getFullYear();
    
    if (!acc[year]) {
      acc[year] = {
        systolic: [],
        diastolic: [],
      };
    }
    
    acc[year].systolic.push(reading.systolic);
    acc[year].diastolic.push(reading.diastolic);
    
    return acc;
  }, {});

  const years = Object.keys(yearlyData).sort();
  
  const avgSystolic = years.map(year => 
    Math.round(yearlyData[year].systolic.reduce((a: number, b: number) => a + b, 0) / yearlyData[year].systolic.length)
  );
  
  const avgDiastolic = years.map(year => 
    Math.round(yearlyData[year].diastolic.reduce((a: number, b: number) => a + b, 0) / yearlyData[year].diastolic.length)
  );

  const data = {
    labels: years,
    datasets: [
      {
        label: 'Systolic (mmHg)',
        data: avgSystolic,
        borderColor: 'rgb(226, 55, 83)', // Red for Systolic
        backgroundColor: 'rgba(226, 55, 83, 0.1)',
        tension: 0.4,
        borderWidth: 2,
        fill: false,
        pointRadius: 5,
        pointHoverRadius: 7,
        pointBackgroundColor: 'rgb(226, 55, 83)',
      },
      {
        label: 'Diastolic (mmHg)',
        data: avgDiastolic,
        borderColor: 'rgb(76, 175, 80)', // Green for Diastolic
        backgroundColor: 'rgba(76, 175, 80, 0.1)',
        tension: 0.4,
        borderWidth: 2,
        fill: false,
        pointRadius: 5,
        pointHoverRadius: 7,
        pointBackgroundColor: 'rgb(76, 175, 80)',
      },
    ],
  };

  const options = {
    responsive: true,
    maintainAspectRatio: true,
    plugins: {
      legend: {
        position: 'bottom' as const,
        labels: {
          font: {
            size: 12,
          },
          usePointStyle: true,
          padding: 15,
        },
      },
      title: {
        display: false,
      },
    },
    scales: {
      y: {
        beginAtZero: false,
        min: 40,
        max: 200,
        ticks: {
          font: {
            size: 11,
          },
        },
        grid: {
          color: 'rgba(0, 0, 0, 0.05)',
        },
      },
      x: {
        ticks: {
          font: {
            size: 11,
          },
        },
        grid: {
          display: false,
        },
      },
    },
  };

  return (
    <div style={{ width: '100%', height: '100%', minHeight: '300px' }}>
      <Line data={data} options={options} />
    </div>
  );
};

export default BloodPressureChart;
