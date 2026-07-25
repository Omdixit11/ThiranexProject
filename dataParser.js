// dataParser.js

class DataParser {
    static async parseCSV(file) {
        return new Promise((resolve, reject) => {
            Papa.parse(file, {
                header: true,
                dynamicTyping: true,
                skipEmptyLines: true,
                complete: (results) => {
                    resolve(results.data);
                },
                error: (error) => {
                    reject(error);
                }
            });
        });
    }

    static processData(data) {
        let totalRevenue = 0;
        let totalSales = data.length;
        let productSales = {};
        let categorySales = {};
        let revenueByDate = {};

        data.forEach(row => {
            // Assume columns: Date, Product, Category, Price, Quantity
            const price = row.Price || 0;
            const qty = row.Quantity || 0;
            const revenue = price * qty;
            const date = row.Date ? new Date(row.Date).toISOString().split('T')[0] : 'Unknown';
            const product = row.Product || 'Unknown';
            const category = row.Category || 'Unknown';

            // Totals
            totalRevenue += revenue;

            // Group by Product
            if (!productSales[product]) productSales[product] = 0;
            productSales[product] += revenue;

            // Group by Category
            if (!categorySales[category]) categorySales[category] = 0;
            categorySales[category] += revenue;

            // Group by Date
            if (!revenueByDate[date]) revenueByDate[date] = 0;
            revenueByDate[date] += revenue;
        });

        // Find top product
        let topProduct = '-';
        let maxProdRev = 0;
        for (const [prod, rev] of Object.entries(productSales)) {
            if (rev > maxProdRev) {
                maxProdRev = rev;
                topProduct = prod;
            }
        }

        const avgOrderValue = totalSales > 0 ? totalRevenue / totalSales : 0;

        // Sort revenue by date for chart
        const sortedDates = Object.keys(revenueByDate).sort();
        const trendLabels = sortedDates;
        const trendData = sortedDates.map(d => revenueByDate[d]);

        // Category data
        const catLabels = Object.keys(categorySales);
        const catData = Object.values(categorySales);

        // Top products data (top 5)
        const sortedProducts = Object.entries(productSales).sort((a, b) => b[1] - a[1]).slice(0, 5);
        const topProdLabels = sortedProducts.map(p => p[0]);
        const topProdData = sortedProducts.map(p => p[1]);

        return {
            kpis: {
                totalRevenue,
                totalSales,
                topProduct,
                avgOrderValue
            },
            charts: {
                trend: { labels: trendLabels, data: trendData },
                category: { labels: catLabels, data: catData },
                topProducts: { labels: topProdLabels, data: topProdData }
            }
        };
    }
}
