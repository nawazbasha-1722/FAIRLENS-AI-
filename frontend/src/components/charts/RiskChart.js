import React from 'react';
import { Radar } from 'react-chartjs-2';
import {
  Chart as ChartJS,
  RadialLinearScale,
  PointElement,
  LineElement,
  Filler,
  Tooltip,
  Legend
} from 'chart.js';

ChartJS.register(
  RadialLinearScale,
  PointElement,
  LineElement,
  Filler,
  Tooltip,
  Legend
);

const RiskChart = ({ riskAssessment }) => {
  if (!riskAssessment) {
    return <p className="text-muted">No risk assessment data available</p>;
  }

  const data = {
    labels: [
      'Ethical Score',
      'Compliance Rate',
      'Fairness Level',
      'Bias Control',
      'Risk Management'
    ],
    datasets: [
      {
        label: 'Risk Assessment',
        data: [
          riskAssessment.ethical_score || 0,
          riskAssessment.compliance_rate || 0,
          100 - (riskAssessment.average_bias_percentage || 0),
          100 - (riskAssessment.max_bias_percentage || 0),
          riskAssessment.risk_level === 'Low' ? 90 : 
            riskAssessment.risk_level === 'Moderate' ? 60 : 30
        ],
        backgroundColor: 'rgba(102, 126, 234, 0.2)',
        borderColor: 'rgba(102, 126, 234, 1)',
        borderWidth: 2,
        pointBackgroundColor: 'rgba(102, 126, 234, 1)',
        pointBorderColor: '#fff',
        pointHoverBackgroundColor: '#fff',
        pointHoverBorderColor: 'rgba(102, 126, 234, 1)'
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
        text: 'Risk Assessment Overview',
        font: {
          size: 16,
          weight: 'bold'
        }
      },
      tooltip: {
        callbacks: {
          label: function(context) {
            return `${context.label}: ${context.parsed.r.toFixed(1)}%`;
          }
        }
      }
    },
    scales: {
      r: {
        beginAtZero: true,
        max: 100,
        ticks: {
          stepSize: 20,
          callback: function(value) {
            return value + '%';
          }
        }
      }
    }
  };

  return (
    <div style={{ height: '400px', position: 'relative' }}>
      <Radar data={data} options={options} />
    </div>
  );
};

export default RiskChart;
