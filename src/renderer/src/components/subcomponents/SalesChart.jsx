
import { Bar } from 'react-chartjs-2';
import { Chart as ChartJS, BarElement, CategoryScale, LinearScale, Tooltip, Legend } from 'chart.js';

ChartJS.register(BarElement, CategoryScale, LinearScale, Tooltip, Legend);

const SalesChart = ({ data }) => {
    const itemNames = data.map(category => category.name);
    const quantities = data.map(category => category.quantitySold);

    const chartData = {
        labels: itemNames,
        datasets: [
            {
                label: 'Items Sold',
                data: quantities,
                backgroundColor: quantities.map(itemQuantity => itemQuantity > 50 ? 'rgba(75, 192, 192, 0.6)' : 'rgba(255, 99, 132, 0.6)'),
                borderColor: 'rgba(75, 192, 192, 1)',
                borderWidth: 1,
            },
        ],
    };

    const options = {
        animation: false,
        plugins: {
            tooltip:{
                animator: false
            }
        },
        scales: {
            y: {
                beginAtZero: true,
            },
        },
    };

    return <Bar data={chartData} options={options} />;
};

export default SalesChart;
