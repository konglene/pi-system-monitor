const MAX_DATA_POINTS = 60;

const chartConfig = {
    type: 'line',
    options: {
        responsive: true,
        maintainAspectRatio: false,
        plugins: {
            legend: {
                display: false
            }
        },
        scales: {
            y: {
                beginAtZero: true,
                max: 100,
                ticks: {
                    callback: function(value) {
                        return value + '%';
                    }
                }
            },
            x: {
                display: true,
                ticks: {
                    maxTicksLimit: 10
                }
            }
        },
        animation: {
            duration: 750
        }
    }
};

function rgbToRgba(rgb, alpha) {
    // Convert "rgb(r, g, b)" to "rgba(r, g, b, alpha)"
    return rgb.replace('rgb', 'rgba').replace(')', `, ${alpha})`);
}

function createChart(ctx, label, color) {
    // Create gradient for fill
    const gradient = ctx.canvas.getContext('2d').createLinearGradient(0, 0, 0, ctx.canvas.height);
    gradient.addColorStop(0, rgbToRgba(color, 0.5)); // More opaque at top
    gradient.addColorStop(1, rgbToRgba(color, 0.05)); // More transparent at bottom

    return new Chart(ctx, {
        ...chartConfig,
        data: {
            labels: [],
            datasets: [{
                label: label,
                data: [],
                borderColor: color,
                backgroundColor: gradient,
                borderWidth: 3,
                fill: true,
                tension: 0.4,
                pointRadius: 0,
                pointHoverRadius: 5
            }]
        }
    });
}

const cpuChart = createChart(
    document.getElementById('cpuChart').getContext('2d'),
    'CPU Usage',
    'rgb(102, 126, 234)'
);

const memoryChart = createChart(
    document.getElementById('memoryChart').getContext('2d'),
    'Memory Usage',
    'rgb(237, 100, 166)'
);

const diskChart = createChart(
    document.getElementById('diskChart').getContext('2d'),
    'Disk Usage',
    'rgb(255, 159, 64)'
);

function updateChart(chart, value, time) {
    chart.data.labels.push(time);
    chart.data.datasets[0].data.push(value);

    if (chart.data.labels.length > MAX_DATA_POINTS) {
        chart.data.labels.shift();
        chart.data.datasets[0].data.shift();
    }

    chart.update('none');
}

async function updateInfo() {
    try {
        const response = await fetch('/system_info');
        const data = await response.json();

        const now = new Date();
        const timeLabel = now.toLocaleTimeString();

        document.getElementById('cpu').textContent = data.cpu.toFixed(1);
        document.getElementById('memory').textContent = data.memory.toFixed(1);
        document.getElementById('disk').textContent = data.disk.toFixed(1);
        document.getElementById('uptime').textContent = data.uptime.split('.')[0];

        updateChart(cpuChart, data.cpu, timeLabel);
        updateChart(memoryChart, data.memory, timeLabel);
        updateChart(diskChart, data.disk, timeLabel);
    } catch (error) {
        console.error('Error fetching system info:', error);
    }
}

updateInfo();
setInterval(updateInfo, 1000);