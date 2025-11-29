// Real Estate Investment Calculator Suite
// Comprehensive calculation functions for all 26 calculators

// ===== UTILITY FUNCTIONS =====

function formatCurrency(value) {
    return new Intl.NumberFormat('en-US', {
        style: 'currency',
        currency: 'USD',
        minimumFractionDigits: 2,
        maximumFractionDigits: 2
    }).format(value);
}

function formatPercent(value, decimals = 2) {
    return (value * 100).toFixed(decimals) + '%';
}

function formatNumber(value, decimals = 2) {
    return parseFloat(value).toFixed(decimals);
}

// ===== CALCULATOR 1: Before-Tax 5-Year Discounted Cash Flow Analysis =====
// Methodology: Acquisition December 31, Year 0 | Operations Years 1-5 | Disposition January 1, Year 6

function calculateDCF(inputs) {
    const {
        initialInvestment,
        year1PotentialIncome,
        year1Expenses,
        vacancyRate,
        rentEscalation,
        expenseEscalation,
        dispositionCapRate,
        saleExpensePercent,
        annualDebtService,
        discountRate
    } = inputs;

    const cashFlows = [-initialInvestment];
    const years = [];

    // Calculate years 1-5 (full operations)
    for (let year = 1; year <= 5; year++) {
        // Step 1: Potential Rental Income (3% compound growth starting Year 2)
        const potentialIncome = year1PotentialIncome * Math.pow(1 + rentEscalation / 100, year - 1);
        
        // Step 2: Effective Rental Income (Potential × (1 - Vacancy Rate))
        const effectiveIncome = potentialIncome * (1 - vacancyRate / 100);
        
        // Step 3: Operating Expenses (2% compound growth starting Year 2)
        const expenses = year1Expenses * Math.pow(1 + expenseEscalation / 100, year - 1);
        
        // Step 4: Net Operating Income
        const noi = effectiveIncome - expenses;
        
        // Step 5: Before-Tax Cash Flow
        const btcf = noi - annualDebtService;

        years.push({
            year,
            potentialIncome,
            effectiveIncome,
            expenses,
            noi,
            debtService: annualDebtService,
            btcf
        });

        // Add to cash flow series (Years 1-4 get BTCF only)
        if (year < 5) {
            cashFlows.push(btcf);
        }
    }

    // Disposition Analysis (January 1, Year 6)
    // Year 6 NOI = Year 5 NOI × (1 + rent growth) with expense growth applied
    const year6PotentialIncome = years[4].potentialIncome * (1 + rentEscalation / 100);
    const year6EffectiveIncome = year6PotentialIncome * (1 - vacancyRate / 100);
    const year6Expenses = years[4].expenses * (1 + expenseEscalation / 100);
    const year6NOI = year6EffectiveIncome - year6Expenses;
    
    // Sale Price = Year 6 NOI ÷ Disposition Cap Rate
    const salePrice = year6NOI / (dispositionCapRate / 100);
    
    // Sale Expenses = Sale Price × Sale Expense %
    const saleExpenses = salePrice * (saleExpensePercent / 100);
    
    // Net Sale Proceeds (Before-Tax)
    const netSaleProceeds = salePrice - saleExpenses;
    
    // Year 5 Total Cash Flow = Year 5 BTCF + Net Sale Proceeds
    const year5TotalCF = years[4].btcf + netSaleProceeds;
    cashFlows.push(year5TotalCF);

    // Before-Tax IRR: Solve where Σ[CFₜ ÷ (1 + IRR)ᵗ] = 0
    const irr = calculateIRR(cashFlows);

    // Before-Tax NPV: Σ[CFₜ ÷ (1 + r)ᵗ] - Initial Investment
    const npv = calculateNPV(discountRate / 100, cashFlows);

    // Calculate additional metrics
    const totalCashReceived = cashFlows.slice(1).reduce((sum, cf) => sum + cf, 0);
    const totalReturn = totalCashReceived / initialInvestment;
    const avgAnnualCOC = (years.reduce((sum, y) => sum + y.btcf, 0) / 5) / initialInvestment;

    return {
        initialInvestment,
        annualDebtService,
        years,
        year6NOI,
        salePrice,
        saleExpenses,
        netSaleProceeds,
        irr,
        npv,
        cashFlows,
        totalCashReceived,
        totalReturn,
        avgAnnualCOC
    };
}

// ===== CALCULATOR 2: Time Value of Money =====

function calculateTVM(inputs) {
    const { n, iyr, pv, pmt, fv, pyr, mode, solveFor } = inputs;
    const periodsPerYear = pyr || 1;
    const paymentMode = mode || 0; // 0 = end, 1 = beginning
    const r = (iyr / 100) / periodsPerYear;

    let result = {};

    try {
        if (solveFor === 'FV') {
            // FV = -PV(1+r)^n - PMT * [((1+r)^n - 1) / r] * (1 + r*mode)
            if (Math.abs(r) < 1e-10) {
                result.fv = -pv - pmt * n;
            } else {
                const term1 = Math.pow(1 + r, n);
                const futureValue = -pv * term1 - pmt * (((term1 - 1) / r) * (1 + r * paymentMode));
                result.fv = futureValue;
            }
        } else if (solveFor === 'PV') {
            // PV = -FV/(1+r)^n - PMT * [((1+r)^n - 1) / (r*(1+r)^n)] * (1 + r*mode)
            if (Math.abs(r) < 1e-10) {
                result.pv = -fv - pmt * n;
            } else {
                const term1 = Math.pow(1 + r, n);
                const presentValue = -fv / term1 - pmt * (((term1 - 1) / (r * term1)) * (1 + r * paymentMode));
                result.pv = presentValue;
            }
        } else if (solveFor === 'PMT') {
            // PMT = (-PV*r*(1+r)^n - FV*r) / (((1+r)^n - 1) * (1 + r*mode))
            if (Math.abs(r) < 1e-10) {
                if (n === 0) {
                    throw new Error('Cannot calculate payment with zero periods');
                }
                result.pmt = -(pv + fv) / n;
            } else {
                const term1 = Math.pow(1 + r, n);
                const denominator = ((term1 - 1) * (1 + r * paymentMode));
                if (Math.abs(denominator) < 1e-10) {
                    throw new Error('Cannot calculate payment - invalid combination of inputs');
                }
                const payment = (-pv * r * term1 - fv * r) / denominator;
                result.pmt = payment;
            }
        } else if (solveFor === 'N') {
            if (Math.abs(pmt) < 0.01) {
                // Lump sum: N = ln(-FV/PV) / ln(1+r)
                if (pv === 0 || fv === 0) {
                    throw new Error('For lump sum calculations, both PV and FV must be non-zero');
                }
                if (pv * fv > 0) {
                    throw new Error('PV and FV must have opposite signs (one positive, one negative)');
                }
                if (Math.abs(r) < 1e-10) {
                    throw new Error('Cannot calculate N for lump sum with zero interest rate');
                }
                const nValue = Math.log(-fv / pv) / Math.log(1 + r);
                if (nValue < 0) {
                    throw new Error('No positive solution exists for N with these values');
                }
                result.n = nValue;
            } else {
                // Annuity: Iterative solution
                result.n = calculatePeriodsIterative(pv, pmt, fv, r, paymentMode);
            }
        } else if (solveFor === 'I/YR') {
            // Solve for interest rate iteratively
            if (n === 0) {
                throw new Error('Cannot calculate interest rate with zero periods');
            }
            result.iyr = calculateInterestRate(n, pv, pmt, fv, paymentMode, periodsPerYear) * 100;
        }
        
        // Validate result
        const resultKey = solveFor === 'I/YR' ? 'iyr' : solveFor.toLowerCase();
        if (result[resultKey] !== undefined) {
            if (isNaN(result[resultKey]) || !isFinite(result[resultKey])) {
                throw new Error('Calculation produced invalid result. Please check your inputs.');
            }
        }
        
    } catch (error) {
        console.error('TVM Calculation Error:', error);
        result.error = error.message;
    }

    return result;
}

function calculatePeriodsIterative(pv, pmt, fv, r, mode) {
    // Use logarithmic approximation for initial guess
    if (r === 0) {
        const result = -(pv + fv) / pmt;
        if (isNaN(result) || !isFinite(result) || result < 0) {
            throw new Error('Cannot solve for N with these values');
        }
        return result;
    }
    
    // Better initial guess based on the problem
    let n;
    if (pv !== 0 && fv !== 0) {
        // Use approximation from FV formula
        n = Math.log(Math.abs(fv / pv)) / Math.log(1 + r);
        if (n < 1) n = 10; // Fallback to reasonable guess
    } else {
        n = 10; // Default guess
    }
    
    // For annuities, use iterative approach with Newton-Raphson
    const maxIterations = 100;
    const tolerance = 0.001;
    
    for (let i = 0; i < maxIterations; i++) {
        // Calculate current FV with guess n
        const fvCalc = -pv * Math.pow(1 + r, n) - pmt * (((Math.pow(1 + r, n) - 1) / r) * (1 + r * mode));
        const error = fvCalc - fv;
        
        if (Math.abs(error) < tolerance) {
            if (n < 0) {
                throw new Error('No positive solution for N exists with these values');
            }
            return n;
        }
        
        // Calculate derivative
        const term1 = Math.pow(1 + r, n);
        const lnR = Math.log(1 + r);
        const dfv_dn = -pv * term1 * lnR - pmt * (term1 * lnR / r) * (1 + r * mode);
        
        // Check for valid derivative
        if (Math.abs(dfv_dn) < 1e-10) {
            throw new Error('Cannot converge to solution for N');
        }
        
        // Newton-Raphson update
        const newN = n - error / dfv_dn;
        
        // Ensure n stays positive and reasonable
        if (newN < 0.1) {
            n = 0.1;
        } else if (newN > 10000) {
            throw new Error('N exceeds reasonable bounds (>10,000 periods)');
        } else {
            n = newN;
        }
    }
    
    // If we didn't converge, throw error
    throw new Error('Failed to converge to solution for N after 100 iterations');
}

function calculateInterestRate(n, pv, pmt, fv, mode, pyr) {
    // Use bisection method for more robust convergence
    let rateMin = -0.99 / pyr;
    let rateMax = 1.0 / pyr;
    let rate = 0.1 / pyr; // Initial guess
    const maxIterations = 100;
    const tolerance = 0.000001;

    for (let i = 0; i < maxIterations; i++) {
        // Calculate NPV at current rate
        let npv;
        if (Math.abs(rate) < 1e-10) {
            npv = pv + pmt * n + fv;
        } else {
            const term1 = Math.pow(1 + rate, n);
            npv = pv * term1 + pmt * (((term1 - 1) / rate) * (1 + rate * mode)) + fv;
        }
        
        // Check for convergence
        if (Math.abs(npv) < tolerance) {
            const finalRate = rate * pyr;
            if (isNaN(finalRate) || !isFinite(finalRate)) {
                throw new Error('Interest rate calculation resulted in invalid value');
            }
            return finalRate;
        }
        
        // Calculate derivative for Newton-Raphson
        let totalDerivative;
        if (Math.abs(rate) < 1e-10) {
            // Use approximation for small rates
            totalDerivative = n * pv + pmt * n * (n - 1) / 2;
        } else {
            const term1 = Math.pow(1 + rate, n);
            const term2 = Math.pow(1 + rate, n - 1);
            
            // d/dr[PV * (1+r)^n] = n * PV * (1+r)^(n-1)
            const pvDerivative = n * pv * term2;
            
            // d/dr[PMT * ((1+r)^n - 1)/r * (1 + r*mode)]
            // = PMT * [n*(1+r)^(n-1)*r - ((1+r)^n - 1)]/r^2 * (1 + r*mode) + PMT * ((1+r)^n - 1)/r * mode
            const pmtTerm1 = (n * term2 * rate - (term1 - 1)) / (rate * rate);
            const pmtTerm2 = (term1 - 1) / rate;
            const pmtDerivative = pmt * (pmtTerm1 * (1 + rate * mode) + pmtTerm2 * mode);
            
            totalDerivative = pvDerivative + pmtDerivative;
        }
        
        // Check for valid derivative
        if (Math.abs(totalDerivative) < 1e-10) {
            // Use bisection only
            if (npv > 0) {
                rateMax = rate;
            } else {
                rateMin = rate;
            }
            rate = (rateMin + rateMax) / 2;
        } else {
            const newRate = rate - npv / totalDerivative;
            
            // Bounds checking with bisection fallback
            if (newRate > rateMin && newRate < rateMax && Math.abs(newRate - rate) < 1.0) {
                rate = newRate;
            } else {
                // Fall back to bisection for stability
                if (npv > 0) {
                    rateMax = rate;
                } else {
                    rateMin = rate;
                }
                rate = (rateMin + rateMax) / 2;
            }
        }
    }

    // If we didn't converge, return best estimate but warn
    const finalRate = rate * pyr;
    if (isNaN(finalRate) || !isFinite(finalRate)) {
        throw new Error('Interest rate calculation failed to converge to valid value');
    }
    return finalRate;
}

// ===== CALCULATOR 3 & 4: NPV-IRR Calculations =====

function calculateNPV(rate, cashFlows) {
    // Handle zero rate edge case
    if (Math.abs(rate) < 1e-10) {
        // Zero rate: NPV is just sum of all cash flows
        return cashFlows.reduce((sum, cf) => sum + cf, 0);
    }
    
    let npv = 0;
    for (let t = 0; t < cashFlows.length; t++) {
        npv += cashFlows[t] / Math.pow(1 + rate, t);
    }
    
    // Validate result
    if (isNaN(npv) || !isFinite(npv)) {
        throw new Error('NPV calculation produced invalid result');
    }
    
    return npv;
}

function calculateIRR(cashFlows) {
    // Validate inputs
    if (!cashFlows || cashFlows.length < 2) {
        throw new Error('At least 2 cash flows required for IRR calculation');
    }
    
    // Check for sign changes (required for valid IRR)
    let hasPositive = false;
    let hasNegative = false;
    let nonZeroCount = 0;
    
    for (let cf of cashFlows) {
        if (cf > 0) hasPositive = true;
        if (cf < 0) hasNegative = true;
        if (cf !== 0) nonZeroCount++;
    }
    
    if (!hasPositive || !hasNegative) {
        throw new Error('IRR requires both positive and negative cash flows (at least one sign change)');
    }
    
    if (nonZeroCount < 2) {
        throw new Error('IRR requires at least 2 non-zero cash flows');
    }
    
    const maxIterations = 100;
    const tolerance = 0.00001;
    
    // Better initial guess based on cash flows
    const totalCashFlow = cashFlows.reduce((sum, cf) => sum + cf, 0);
    const initialInvestment = Math.abs(cashFlows[0]);
    let rate = 0.1; // Default 10%
    
    if (initialInvestment > 0 && cashFlows.length > 1) {
        const avgReturn = totalCashFlow / initialInvestment;
        rate = avgReturn / (cashFlows.length - 1);
        // Bound the initial guess to reasonable range
        rate = Math.max(-0.5, Math.min(rate, 2.0));
    }
    
    // Newton-Raphson with bounds checking
    let rateMin = -0.99;
    let rateMax = 10.0;

    for (let i = 0; i < maxIterations; i++) {
        let npv = 0;
        let dnpv = 0;

        for (let t = 0; t < cashFlows.length; t++) {
            const discountFactor = Math.pow(1 + rate, t);
            npv += cashFlows[t] / discountFactor;
            if (t > 0) {
                dnpv -= t * cashFlows[t] / (discountFactor * (1 + rate));
            }
        }
        
        // Check for convergence
        if (Math.abs(npv) < tolerance) {
            // Validate final result
            if (isNaN(rate) || !isFinite(rate)) {
                throw new Error('IRR calculation produced invalid result');
            }
            return rate;
        }
        
        // Check for valid derivative
        if (Math.abs(dnpv) < 1e-10) {
            // Derivative too small, use bisection
            if (npv > 0) {
                rateMin = rate;
            } else {
                rateMax = rate;
            }
            rate = (rateMin + rateMax) / 2;
        } else {
            const newRate = rate - npv / dnpv;
            
            // Bounds checking with bisection fallback
            if (newRate > rateMin && newRate < rateMax && Math.abs(newRate - rate) < 5.0) {
                rate = newRate;
            } else {
                // Fall back to bisection for stability
                if (npv > 0) {
                    rateMin = rate;
                } else {
                    rateMax = rate;
                }
                rate = (rateMin + rateMax) / 2;
            }
        }
        
        // Sanity check on rate bounds
        if (rate < -0.99) rate = -0.99;
        if (rate > 10.0) rate = 10.0;
    }

    throw new Error('IRR calculation did not converge after 100 iterations. Cash flows may not have a unique IRR.');
}

// ===== CALCULATOR 5: Mortgage Periodic Amortization Schedule =====

function calculateMortgageAmortization(inputs) {
    const { loanAmount, annualRate, years, paymentsPerYear } = inputs;
    const r = (annualRate / 100) / paymentsPerYear;
    const n = years * paymentsPerYear;

    // Validate periods
    if (n === 0 || !isFinite(n)) {
        throw new Error('Invalid loan term: years and payments per year must be positive');
    }

    // Calculate payment
    let payment;
    if (Math.abs(r) < 1e-10) {
        // Zero interest rate: simple division
        payment = loanAmount / n;
    } else {
        payment = loanAmount * (r * Math.pow(1 + r, n)) / (Math.pow(1 + r, n) - 1);
    }

    const schedule = [];
    let balance = loanAmount;
    let totalInterest = 0;
    let totalPrincipal = 0;

    for (let period = 1; period <= n; period++) {
        const interestPayment = balance * r;
        const principalPayment = payment - interestPayment;
        balance -= principalPayment;
        totalInterest += interestPayment;
        totalPrincipal += principalPayment;

        schedule.push({
            period,
            payment,
            interest: interestPayment,
            principal: principalPayment,
            balance: Math.max(0, balance)
        });
    }

    return {
        payment,
        totalPayments: payment * n,
        totalInterest,
        totalPrincipal,
        schedule
    };
}

// ===== CALCULATOR 6: Mortgage Annual Summary =====

function calculateMortgageAnnualSummary(inputs) {
    const { loanAmount, annualRate, years } = inputs;
    const monthlyAmort = calculateMortgageAmortization({
        loanAmount,
        annualRate,
        years,
        paymentsPerYear: 12
    });

    const annualSummary = [];
    let year = 1;
    let yearlyInterest = 0;
    let yearlyPrincipal = 0;
    let beginningBalance = loanAmount;
    let monthsInYear = 0;

    monthlyAmort.schedule.forEach((month, index) => {
        yearlyInterest += month.interest;
        yearlyPrincipal += month.principal;
        monthsInYear++;

        if ((index + 1) % 12 === 0 || index === monthlyAmort.schedule.length - 1) {
            annualSummary.push({
                year,
                beginningBalance,
                payment: monthlyAmort.payment * monthsInYear,
                interest: yearlyInterest,
                principal: yearlyPrincipal,
                endingBalance: month.balance
            });

            beginningBalance = month.balance;
            year++;
            yearlyInterest = 0;
            yearlyPrincipal = 0;
            monthsInYear = 0;
        }
    });

    return {
        monthlyPayment: monthlyAmort.payment,
        annualPayment: monthlyAmort.payment * 12,
        annualSummary
    };
}

// ===== CALCULATOR 7: Basic Statistical Functions =====

function calculateStatistics(data) {
    const numbers = data.filter(n => !isNaN(n) && isFinite(n)).sort((a, b) => a - b);
    const n = numbers.length;

    if (n === 0) {
        throw new Error('No valid numbers provided for statistical analysis');
    }

    // Mean
    const mean = numbers.reduce((sum, val) => sum + val, 0) / n;

    // Median
    let median;
    if (n % 2 === 0) {
        median = (numbers[n / 2 - 1] + numbers[n / 2]) / 2;
    } else {
        median = numbers[Math.floor(n / 2)];
    }

    // Standard Deviation (requires at least 2 data points for sample)
    let stdDev;
    if (n < 2) {
        stdDev = 0; // Cannot calculate sample standard deviation with fewer than 2 points
    } else {
        const variance = numbers.reduce((sum, val) => sum + Math.pow(val - mean, 2), 0) / (n - 1);
        stdDev = Math.sqrt(variance);
    }

    // Min and Max
    const min = numbers[0];
    const max = numbers[n - 1];

    return { mean, median, stdDev, min, max, count: n };
}

// ===== CALCULATOR 8: Basic Math Functions =====

function calculateMath(operation, values) {
    const { a, b, percentage } = values;

    const operations = {
        'add': a + b,
        'subtract': a - b,
        'multiply': a * b,
        'divide': a / b,
        'addPercent': a * (1 + percentage / 100),
        'subtractPercent': a * (1 - percentage / 100),
        'percentChange': ((b - a) / a) * 100,
        'percentOfTotal': (a / b) * 100,
        'compoundGrowth': ((b / a) > 0 && values.years > 0 && isFinite(values.years)) ? Math.pow(b / a, 1 / values.years) - 1 : NaN
    };

    return operations[operation];
}

// ===== CALCULATOR 9: Capital Accumulation =====

function calculateCapitalAccumulation(inputs) {
    const { initialInvestment, regularContribution, annualReturn, years, contributionFrequency } = inputs;
    const rate = annualReturn / 100;
    const contributionsPerYear = contributionFrequency || 12;
    const periodicRate = rate / contributionsPerYear;
    const totalPeriods = years * contributionsPerYear;

    let balance = initialInvestment;
    const yearlyData = [];
    let totalContributions = initialInvestment;

    for (let year = 1; year <= years; year++) {
        let yearStartBalance = balance;
        let yearContributions = 0;

        for (let period = 1; period <= contributionsPerYear; period++) {
            balance = balance * (1 + periodicRate) + regularContribution;
            yearContributions += regularContribution;
        }

        totalContributions += yearContributions;

        yearlyData.push({
            year,
            startBalance: yearStartBalance,
            contributions: yearContributions,
            growth: balance - yearStartBalance - yearContributions,
            endBalance: balance
        });
    }

    const totalGrowth = balance - totalContributions;

    // Calculate IRR
    const cashFlows = [-initialInvestment];
    for (let i = 0; i < years; i++) {
        cashFlows.push(-regularContribution * contributionsPerYear);
    }
    cashFlows[cashFlows.length - 1] += balance;

    const irr = calculateIRR(cashFlows);

    return {
        finalBalance: balance,
        totalContributions,
        totalGrowth,
        irr,
        yearlyData
    };
}

// ===== CALCULATOR 10: Cap Rate =====

function calculateCapRate(noi, propertyValue, solveFor = 'capRate') {
    if (solveFor === 'capRate') {
        return noi / propertyValue;
    } else if (solveFor === 'propertyValue') {
        return noi / propertyValue; // propertyValue is capRate here
    }
}

// ===== CALCULATOR 11: Cash Flow =====

function calculateCashFlow(inputs) {
    const { grossIncome, vacancyRate, otherIncome, operatingExpenses, debtService } = inputs;

    const vacancyLoss = grossIncome * (vacancyRate / 100);
    const effectiveGrossIncome = grossIncome - vacancyLoss + otherIncome;
    const noi = effectiveGrossIncome - operatingExpenses;
    const beforeTaxCashFlow = noi - debtService;

    return {
        grossIncome,
        vacancyLoss,
        effectiveGrossIncome,
        operatingExpenses,
        noi,
        debtService,
        beforeTaxCashFlow
    };
}

// ===== CALCULATOR 12: Cash-on-Cash Return =====

function calculateCashOnCash(annualCashFlow, totalCashInvested) {
    return annualCashFlow / totalCashInvested;
}

// ===== CALCULATOR 13: Return on Investment (ROI) =====

function calculateROI(inputs) {
    const { totalReturn, totalInvestment, years } = inputs;
    const totalROI = ((totalReturn - totalInvestment) / totalInvestment);
    
    // Annualized ROI requires non-negative ratio and positive years
    const ratio = totalReturn / totalInvestment;
    let annualizedROI;
    
    if (years <= 0 || !isFinite(years)) {
        // Invalid time period
        annualizedROI = NaN;
    } else if (ratio < 0) {
        // For negative ending value (total loss + debt), annualized calculation not applicable
        annualizedROI = NaN;
    } else if (ratio === 0) {
        // Zero return: -100% per year
        annualizedROI = -1;
    } else {
        annualizedROI = Math.pow(ratio, 1 / years) - 1;
    }

    return { totalROI, annualizedROI };
}

// ===== CALCULATOR 14: Gross Rent Multiplier =====

function calculateGRM(propertyValue, grossAnnualRent, solveFor = 'grm') {
    if (solveFor === 'grm') {
        return propertyValue / grossAnnualRent;
    } else if (solveFor === 'propertyValue') {
        return grossAnnualRent * propertyValue; // propertyValue is GRM here
    }
}

// ===== CALCULATOR 15: Price Per Square Foot =====

function calculatePricePerSF(propertyValue, squareFootage, solveFor = 'pricePerSF') {
    if (solveFor === 'pricePerSF') {
        return propertyValue / squareFootage;
    } else if (solveFor === 'propertyValue') {
        return squareFootage * propertyValue; // propertyValue is price/SF here
    }
}

// ===== CALCULATOR 16: Net Operating Income =====

function calculateNOI(inputs) {
    const { baseRent, escalations, percentageRent, expenseReimbursements, 
            physicalVacancy, economicVacancy, collectionLoss, otherIncome, operatingExpenses } = inputs;

    const potentialGrossIncome = baseRent + escalations + percentageRent + expenseReimbursements;
    const vacancyLoss = (physicalVacancy + economicVacancy + collectionLoss);
    const effectiveGrossIncome = potentialGrossIncome - vacancyLoss + otherIncome;
    const noi = effectiveGrossIncome - operatingExpenses;

    return {
        potentialGrossIncome,
        vacancyLoss,
        effectiveGrossIncome,
        operatingExpenses,
        noi
    };
}

// ===== CALCULATOR 17: Operating Expense Ratio =====

function calculateOER(operatingExpenses, effectiveGrossIncome) {
    const oer = operatingExpenses / effectiveGrossIncome;
    const noiMargin = 1 - oer;

    return { oer, noiMargin };
}

// ===== CALCULATOR 20: Equity Multiple =====

function calculateEquityMultiple(totalCashReceived, totalCashInvested, years) {
    const equityMultiple = totalCashReceived / totalCashInvested;
    
    // Annualized return requires non-negative equity multiple and positive years
    let annualizedReturn;
    
    if (years <= 0 || !isFinite(years)) {
        // Invalid time period
        annualizedReturn = NaN;
    } else if (equityMultiple < 0) {
        // For negative cash received (debt/liability), annualized calculation not applicable
        annualizedReturn = NaN;
    } else if (equityMultiple === 0) {
        // Zero return: -100% per year
        annualizedReturn = -1;
    } else {
        annualizedReturn = Math.pow(equityMultiple, 1 / years) - 1;
    }

    return { equityMultiple, annualizedReturn };
}

// ===== CALCULATOR 21: Debt Yield =====

function calculateDebtYield(noi, loanAmount, solveFor = 'debtYield') {
    if (solveFor === 'debtYield') {
        return noi / loanAmount;
    } else if (solveFor === 'maxLoan') {
        return noi / loanAmount; // loanAmount is required debt yield here
    }
}

// ===== CALCULATOR 22: Break-Even Analysis =====

function calculateBreakEven(operatingExpenses, debtService, grossPotentialIncome) {
    const breakEvenOccupancy = (operatingExpenses + debtService) / grossPotentialIncome;
    return breakEvenOccupancy;
}

// ===== CALCULATOR 23: Debt Service Coverage Ratio =====

function calculateDSCR(noi, annualDebtService, solveFor = 'dscr') {
    if (solveFor === 'dscr') {
        return noi / annualDebtService;
    } else if (solveFor === 'maxDebtService') {
        return noi / annualDebtService; // annualDebtService is required DSCR here
    }
}

// ===== CALCULATOR 24: Loan-to-Value =====

function calculateLTV(loanAmount, propertyValue, solveFor = 'ltv') {
    if (solveFor === 'ltv') {
        return loanAmount / propertyValue;
    } else if (solveFor === 'requiredEquity') {
        return propertyValue * (1 - loanAmount); // loanAmount is LTV here
    } else if (solveFor === 'maxLoan') {
        return propertyValue * loanAmount; // loanAmount is LTV here
    }
}

// ===== CALCULATOR 25: Debt-to-Income =====

function calculateDTI(monthlyDebtPayments, grossMonthlyIncome, solveFor = 'dti') {
    if (solveFor === 'dti') {
        return monthlyDebtPayments / grossMonthlyIncome;
    } else if (solveFor === 'maxDebt') {
        return grossMonthlyIncome * monthlyDebtPayments; // monthlyDebtPayments is max DTI here
    }
}

// ===== CALCULATOR 26: Interest-Only Payment =====

function calculateInterestOnly(principal, annualRate, frequency = 'monthly') {
    const rate = annualRate / 100;
    
    if (frequency === 'monthly') {
        return principal * (rate / 12);
    } else {
        return principal * rate;
    }
}
