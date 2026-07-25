// charts.js

class DashboardCharts {
    constructor() {
        this.revenueTrendChart = null;
        this.categorySalesChart = null;
        this.topProductsChart = null;
        
        // Common styling for premium dark theme charts
        this.chartOptions = {
            responsive: true,
            maintainAspectRatio: false,
            color: '#94a3b8',
            plugins: {
                legend: {
                    labels: { color: '#94a3b8' }
                }
            },
            scales: {
                x: {
                    grid: { color: 'rgba(51, 65, 85, 0.5)' },
                    ticks: { color: '#94a3b8' }
                },
                y: {
                    grid: { color: 'rgba(51, 65, 85, 0.5)' },
                    ticks: { color: '#94a3b8' }
                }
            }
        };
    }

    renderRevenueTrend(labels, data) {
        const ctx = document.getElementById('revenueTrendChart').getContext('2d');
        
        if (this.revenueTrendChart) this.revenueTrendChart.destroy();

        // Create gradient
        const gradient = ctx.createLinearGradient(0, 0, 0, 400);
        gradient.addColorStop(0, 'rgba(99, 102, 241, 0.5)');
        gradient.addColorStop(1, 'rgba(99, 102, 241, 0.0)');

        this.revenueTrendChart = new Chart(ctx, {
            type: 'line',
            data: {
                labels: labels,
                datasets: [{
                    label: 'Revenue ($)',
                    data: data,
                    borderColor: '#6366f1',
                    backgroundColor: gradient,
                    borderWidth: 2,
                    tension: 0.4,
                    fill: true,
                    pointBackgroundColor: '#1e293b',
                    pointBorderColor: '#6366f1',
                    pointBorderWidth: 2,
                    pointRadius: 4,
                    pointHoverRadius: 6
                }]
            },
            options: this.chartOptions
        });
    }

    renderCategorySales(labels, data) {
        const ctx = document.getElementById('categorySalesChart').getContext('2d');
        
        if (this.categorySalesChart) this.categorySalesChart.destroy();

        this.categorySalesChart = new Chart(ctx, {
            type: 'doughnut',
            data: {
                labels: labels,
                datasets: [{
                    data: data,
                    backgroundColor: [
                        '#6366f1', '#10b981', '#f59e0b', '#ef4444', '#8b5cf6'
                    ],
                    borderWidth: 0,
                    hoverOffset: 4
                }]
            },
            options: {
                responsive: true,
                maintainAspectRatio: false,
                color: '#94a3b8',
                plugins: {
                    legend: {
                        position: 'bottom',
                        labels: { color: '#94a3b8', padding: 20 }
                    }
                },
                cutout: '70%'
            }
        });
    }

    renderTopProducts(labels, data) {
        const ctx = document.getElementById('topProductsChart').getContext('2d');
        
        if (this.topProductsChart) this.topProductsChart.destroy();

        this.topProductsChart = new Chart(ctx, {
            type: 'bar',
            data: {
                labels: labels,
                datasets: [{
                    label: 'Revenue ($)',
                    data: data,
                    backgroundColor: '#6366f1',
                    borderRadius: 6,
                    barPercentage: 0.6
                }]
            },
            options: {
                ...this.chartOptions,
                indexAxis: 'y',
                scales: {
                    x: {
                        grid: { color: 'rgba(51, 65, 85, 0.5)' },
                        ticks: { color: '#94a3b8' }
                    },
                    y: {
                        grid: { display: false },
                        ticks: { color: '#94a3b8' }
                    }
                }
            }
        });
    }
}
