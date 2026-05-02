import React from 'react';
import { Bar } from 'react-chartjs-2';
import {
  Chart as ChartJS,
  CategoryScale,
  LinearScale,
  BarElement,
  Title,
  Tooltip,
  Legend
} from 'chart.js';

ChartJS.register(
  CategoryScale,
  LinearScale,
  BarElement,
  Title,
  Tooltip,
  Legend
);

const BiasChart = ({ biasMetrics, attribute }) => {
  if (!biasMetrics || !biasMetrics[attribute]) {
    return <p className="text-muted">No bias data available</p>;
  }

  const metrics = biasMetrics[attribute];
  
  const data = {
    labels: [
      'Demographic Parity',
      'Equal Opportunity',
      'Disparate Impact',
      'Equalized Odds'
    ],
    datasets: [
      {
        label: 'Bias Percentage',
        data: [
          metrics.demographic_parity?.bias_percentage || 0,
          metrics.equal_opportunity?.bias_percentage || 0,
          metrics.disparate_impact?.bias_percentage || 0,
          metrics.equalized_odds?.bias_percentage || 0
        ],
        backgroundColor: [
          metrics.demographic_parity?.is_fair ? 'rgba(75, 192, 192, 0.6)' : 'rgba(255, 99, 132, 0.6)',
          metrics.equal_opportunity?.is_fair ? 'rgba(75, 192, 192, 0.6)' : 'rgba(255, 99, 132, 0.6)',
          metrics.disparate_impact?.is_fair ? 'rgba(75, 192, 192, 0.6)' : 'rgba(255, 99, 132, 0.6)',
          metrics.equalized_odds?.is_fair ? 'rgba(75, 192, 192, 0.6)' : 'rgba(255, 99, 132, 0.6)'
        ],
        borderColor: [
          metrics.demographic_parity?.is_fair ? 'rgba(75, 192, 192, 1)' : 'rgba(255, 99, 132, 1)',
          metrics.equal_opportunity?.is_fair ? 'rgba(75, 192, 192, 1)' : 'rgba(255, 99, 132, 1)',
          metrics.disparate_impact?.is_fair ? 'rgba(75, 192, 192, 1)' : 'rgba(255, 99, 132, 1)',
          metrics.equalized_odds?.is_fair ? 'rgba(75, 192, 192, 1)' : 'rgba(255, 99, 132, 1)'
        ],
        borderWidth: 2
      }
    ]
  };

  const options = {
    responsive: true,
    maintainAspectRatio: false,
    plugins: {
      legend: {
        display: false
      },
      title: {
        display: true,
        text: `Bias Metrics for ${attribute}`,
        font: {
          size: 16,
          weight: 'bold'
        }
      },
      tooltip: {
        callbacks: {
          label: function(context) {
            return `Bias: ${context.parsed.y.toFixed(2)}%`;
          }
        }
      }
    },
    scales: {
      y: {
        beginAtZero: true,
        max: 100,
        title: {
          display: true,
          text: 'Bias Percentage (%)'
        },
        ticks: {
          callback: function(value) {
            return value + '%';
          }
        }
      },
      x: {
        title: {
          display: true,
          text: 'Fairness Metrics'
        }
      }
    }
  };

  return (
    <div style={{ height: '400px', position: 'relative' }}>
      <Bar data={data} options={options} />
    </div>
  );
};

export default BiasChart;
