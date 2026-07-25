// main.js

document.addEventListener('DOMContentLoaded', () => {
    const fileInput = document.getElementById('dataFile');
    const fileNameDisplay = document.getElementById('fileNameDisplay');
    const searchInput = document.getElementById('searchInput');
    const dateRangeSlicer = document.getElementById('dateRangeSlicer');
    
    // KPI Elements
    const elRevenue = document.getElementById('kpiTotalRevenue');
    const elSales = document.getElementById('kpiTotalSales');
    const elProduct = document.getElementById('kpiTopProduct');
    const elAvgOrder = document.getElementById('kpiAvgOrderValue');

    const charts = new DashboardCharts();
    
    // Format Currency
    const formatCurrency = (val) => new Intl.NumberFormat('en-US', { style: 'currency', currency: 'USD' }).format(val);

    let globalRawData = [];

    const updateDashboard = (data) => {
        let filteredData = data;
        const searchTerm = searchInput.value.toLowerCase();
        const dateRange = dateRangeSlicer.value;

        // Apply Search Filter (e.g. by Product or Category)
        if (searchTerm) {
            filteredData = filteredData.filter(row => {
                const product = (row.Product || '').toLowerCase();
                const category = (row.Category || '').toLowerCase();
                return product.includes(searchTerm) || category.includes(searchTerm);
            });
        }

        // Apply Date Range Filter
        if (dateRange !== 'all') {
            const now = new Date();
            const currentYear = now.getFullYear();
            filteredData = filteredData.filter(row => {
                if (!row.Date) return false;
                const rowDate = new Date(row.Date);
                const month = rowDate.getMonth();
                const year = rowDate.getFullYear();

                if (dateRange === 'ytd') {
                    return year === currentYear;
                } else if (dateRange === 'q1') {
                    return month >= 0 && month <= 2;
                } else if (dateRange === 'q2') {
                    return month >= 3 && month <= 5;
                } else if (dateRange === 'q3') {
                    return month >= 6 && month <= 8;
                } else if (dateRange === 'q4') {
                    return month >= 9 && month <= 11;
                }
                return true;
            });
        }

        const processed = DataParser.processData(filteredData);

        // Update KPIs
        elRevenue.textContent = formatCurrency(processed.kpis.totalRevenue);
        elSales.textContent = processed.kpis.totalSales.toLocaleString();
        elProduct.textContent = processed.kpis.topProduct;
        elAvgOrder.textContent = formatCurrency(processed.kpis.avgOrderValue);

        // Update Charts
        charts.renderRevenueTrend(processed.charts.trend.labels, processed.charts.trend.data);
        charts.renderCategorySales(processed.charts.category.labels, processed.charts.category.data);
        charts.renderTopProducts(processed.charts.topProducts.labels, processed.charts.topProducts.data);
    };

    fileInput.addEventListener('change', async (e) => {
        const file = e.target.files[0];
        if (!file) return;

        fileNameDisplay.textContent = file.name;

        try {
            globalRawData = await DataParser.parseCSV(file);
            updateDashboard(globalRawData);
        } catch (error) {
            console.error("Error processing file:", error);
            alert("Error parsing CSV file. Please ensure it has Date, Product, Category, Price, and Quantity columns.");
        }
    });

    searchInput.addEventListener('input', () => {
        if (globalRawData.length > 0) {
            updateDashboard(globalRawData);
        }
    });

    dateRangeSlicer.addEventListener('change', () => {
        if (globalRawData.length > 0) {
            updateDashboard(globalRawData);
        }
    });
});
