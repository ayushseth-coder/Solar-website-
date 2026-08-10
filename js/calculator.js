/**
 * Solar ROI & PM Surya Ghar Subsidy Calculator Engine
 * Handles accurate estimation of kW requirements, monetary savings, central financial assistance, and ROI timeline.
 */

class SolarCalculator {
    constructor() {
        this.unitRate = 8.0; // Average DISCOM tariff rate per kWh in India
        this.unitsPerKwMonth = 120; // Average solar generation (4 units/day * 30 days)
        this.benchmarkCostPerKw = 55000; // Benchmark cost per kW (before subsidy)
    }

    /**
     * Calculates solar system specs based on monthly electricity bill
     * @param {number} monthlyBill Electricity bill in INR
     * @returns {Object} Calculated metrics
     */
    calculate(monthlyBill) {
        const bill = Math.max(1000, Number(monthlyBill) || 3000);
        
        // 1. Calculate Monthly Units
        const monthlyUnits = Math.round(bill / this.unitRate);

        // 2. Recommend Capacity (kW), minimum 1kW, rounded to 0.5 kW steps
        let recommendedKw = Math.max(1, Math.round((monthlyUnits / this.unitsPerKwMonth) * 2) / 2);
        
        // Cap recommended capacity at 20 kW for standard calculator, but keep logic accurate
        if (recommendedKw > 25) recommendedKw = 25;

        // 3. Generation & Monetary Savings
        const monthlyUnitsGenerated = Math.round(recommendedKw * this.unitsPerKwMonth);
        const monthlySavings = Math.min(bill, Math.round(monthlyUnitsGenerated * this.unitRate));
        const annualSavings = monthlySavings * 12;

        // 4. 25-Year Lifetime Savings (factoring 3% annual DISCOM tariff inflation)
        let lifetimeSavings = 0;
        let yearlySavingsTemp = annualSavings;
        for (let i = 0; i < 25; i++) {
            lifetimeSavings += yearlySavingsTemp;
            yearlySavingsTemp *= 1.03; // 3% annual grid price hike
        }
        lifetimeSavings = Math.round(lifetimeSavings);

        // 5. PM Surya Ghar Central Subsidy Calculation
        let subsidyAmount = 0;
        if (recommendedKw >= 3) {
            subsidyAmount = 78000; // Max central subsidy for 3kW and above
        } else if (recommendedKw >= 2) {
            subsidyAmount = 60000;
        } else if (recommendedKw >= 1) {
            subsidyAmount = 30000;
        }

        // 6. Cost & Investment
        const grossCost = Math.round(recommendedKw * this.benchmarkCostPerKw);
        const netInvestment = Math.max(0, grossCost - subsidyAmount);

        // 7. Payback Period in Years
        const paybackYears = (netInvestment > 0 && annualSavings > 0)
            ? (netInvestment / annualSavings).toFixed(1)
            : "2.5";

        // 8. Environmental Impact
        const annualCo2SavedTons = (monthlyUnitsGenerated * 12 * 0.82 / 1000).toFixed(1); // 0.82 kg CO2 per kWh grid India avg
        const equivalentTreesPlanted = Math.round(annualCo2SavedTons * 45); // ~45 trees per ton CO2

        return {
            monthlyBill: bill,
            monthlyUnits,
            recommendedKw,
            monthlyUnitsGenerated,
            monthlySavings,
            annualSavings,
            lifetimeSavings,
            grossCost,
            subsidyAmount,
            netInvestment,
            paybackYears,
            annualCo2SavedTons,
            equivalentTreesPlanted,
            roofAreaRequiredSqFt: Math.round(recommendedKw * 100) // ~100 sq.ft per kW
        };
    }

    /**
     * Formats currency in Indian Numbering System (e.g. ₹1,75,000)
     * @param {number} amount 
     * @returns {string} Formatted string
     */
    formatINR(amount) {
        return new Intl.NumberFormat('en-IN', {
            style: 'currency',
            currency: 'INR',
            maximumFractionDigits: 0
        }).format(amount);
    }
}

// Global instance
window.solarCalc = new SolarCalculator();
