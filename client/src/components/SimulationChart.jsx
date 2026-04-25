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
  Filler,
} from 'chart.js';
import { Line } from 'react-chartjs-2';

ChartJS.register(
  CategoryScale,
  LinearScale,
  PointElement,
  LineElement,
  Title,
  Tooltip,
  Legend,
  Filler
);

const SimulationChart = ({ parameters, results }) => {
  if (!parameters || !results) return null;

  // Generate some trend data for "Load vs Response Time"
  const loadPoints = [0.25, 0.5, 0.75, 1, 1.25, 1.5, 2].map(p => Math.round(parameters.requestRate * p));
  
  const responseTimes = loadPoints.map(load => {
    const base = results.estimatedResponseTime / (1 + (parameters.requestRate / 5000)); 
    const loadFactor = load / 1000;
    const exponentialGrowth = Math.pow(loadFactor, 1.5) * 20;
    return Math.round(base + exponentialGrowth);
  });

  const data = {
    labels: loadPoints.map(l => `${l} R/S`),
    datasets: [
      {
        label: 'LATENCY (MS)',
        data: responseTimes,
        borderColor: '#ff4f00',
        backgroundColor: 'rgba(255, 79, 0, 0.05)',
        fill: true,
        tension: 0.1, // Sharper for "industrial" feel
        pointRadius: 3,
        pointBackgroundColor: '#ff4f00',
        pointHoverRadius: 5,
        borderWidth: 2,
      },
    ],
  };

  const options = {
    responsive: true,
    maintainAspectRatio: false,
    plugins: {
      legend: {
        display: false,
      },
      tooltip: {
        backgroundColor: '#0f0f0f',
        titleColor: '#ff4f00',
        bodyColor: '#a1a1a1',
        borderColor: 'rgba(255, 255, 255, 0.1)',
        borderWidth: 1,
        padding: 12,
        displayColors: false,
        titleFont: {
          family: 'monospace',
          size: 10
        },
        bodyFont: {
          family: 'monospace',
          size: 11
        }
      },
    },
    scales: {
      y: {
        beginAtZero: true,
        grid: {
          color: 'rgba(255, 255, 255, 0.03)',
        },
        ticks: {
          color: '#666666',
          font: {
            size: 9,
            family: 'monospace'
          },
        },
      },
      x: {
        grid: {
          display: false,
        },
        ticks: {
          color: '#666666',
          font: {
            size: 9,
            family: 'monospace'
          },
        },
      },
    },
  };

  return (
    <div style={{ width: '100%', height: '100%' }}>
      <Line data={data} options={options} />
    </div>
  );
};

export default SimulationChart;
