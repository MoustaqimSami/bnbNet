// LineChart.js
import React from "react";
import { Line } from "react-chartjs-2";
import {
  Chart as ChartJS,
  CategoryScale,
  LinearScale,
  PointElement,
  LineElement,
  Title,
  Tooltip,
  Legend,
} from "chart.js";

ChartJS.register(
  CategoryScale,
  LinearScale,
  PointElement,
  LineElement,
  Title,
  Tooltip,
  Legend
);

const EarningsGraph = ({labels, data, width, height}) => {
  const g_data = {
    labels: labels,
    datasets: [
      {
        // label: "Sales ($)",
        data: data,
        fill: false,
        borderColor: "rgb(75, 192, 192)",
        tension: 0.3,
      },
    ],
  };

  const options = {
    responsive: true,
    maintainAspectRatio: false,
   plugins: {
    datalabels: {
      display: false,
    },
    legend: {
      display: false,
    },
   
   }
  };

  return (
    <div style={{width:width, height:height}}>
      <Line  data={g_data} options={options} />
    </div>
  );
};

export default EarningsGraph;

// npm install recharts

// Step 1 : Figure out where to put the npm for docker
