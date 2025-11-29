// Calculation Execution Functions

function executeDCF() {
    try {
        const inputs = {
            initialInvestment: parseFloat(document.getElementById('initialInvestment').value),
            year1PotentialIncome: parseFloat(document.getElementById('year1PotentialIncome').value),
            year1Expenses: parseFloat(document.getElementById('year1Expenses').value),
            vacancyRate: parseFloat(document.getElementById('vacancyRate').value),
            rentEscalation: parseFloat(document.getElementById('rentEscalation').value),
            expenseEscalation: parseFloat(document.getElementById('expenseEscalation').value),
            dispositionCapRate: parseFloat(document.getElementById('dispositionCapRate').value),
            saleExpensePercent: parseFloat(document.getElementById('saleExpensePercent').value),
            annualDebtService: parseFloat(document.getElementById('annualDebtService').value),
            discountRate: parseFloat(document.getElementById('discountRate').value)
        };

        // Validate critical inputs
        if (isNaN(inputs.initialInvestment) || inputs.initialInvestment <= 0) {
            alert('Please enter a valid initial investment amount greater than zero');
            return;
        }
        
        if (isNaN(inputs.dispositionCapRate) || inputs.dispositionCapRate === 0) {
            alert('Disposition cap rate cannot be zero. Please enter a valid cap rate.');
            return;
        }
        
        if (isNaN(inputs.year1PotentialIncome) || isNaN(inputs.year1Expenses)) {
            alert('Please enter valid numbers for Year 1 income and expenses');
            return;
        }

        const results = calculateDCF(inputs);
        displayDCFResults(results);
    } catch (error) {
        alert('DCF Calculation Error: ' + error.message);
        console.error('DCF Error:', error);
    }
}

function displayDCFResults(results) {
    const container = document.getElementById('resultsContainer');
    container.style.display = 'block';
    
    let yearsTable = '<table><thead><tr><th>Year</th><th>Potential Income</th><th>Effective Income</th><th>Expenses</th><th>NOI</th><th>Debt Service</th><th>BTCF</th></tr></thead><tbody>';
    results.years.forEach(year => {
        yearsTable += `<tr>
            <td>${year.year}</td>
            <td class="number">${formatCurrency(year.potentialIncome)}</td>
            <td class="number">${formatCurrency(year.effectiveIncome)}</td>
            <td class="number">${formatCurrency(year.expenses)}</td>
            <td class="number">${formatCurrency(year.noi)}</td>
            <td class="number">${formatCurrency(year.debtService)}</td>
            <td class="number">${formatCurrency(year.btcf)}</td>
        </tr>`;
    });
    yearsTable += '</tbody></table>';

    container.innerHTML = `
        <div class="results-header">
            <i class="fas fa-check-circle"></i>
            <h3>Before-Tax 5-Year DCF Analysis Results</h3>
        </div>
        
        <h4 style="color: #1a365d; margin: 20px 0 15px 0; font-size: 1.2rem;">Key Performance Metrics</h4>
        
        <div class="result-item">
            <div class="result-label">Before-Tax Internal Rate of Return (IRR)</div>
            <div class="result-value ${results.irr > 0 ? 'positive' : 'negative'}">${formatPercent(results.irr)}</div>
        </div>
        
        <div class="result-item">
            <div class="result-label">Before-Tax Net Present Value (NPV)</div>
            <div class="result-value ${results.npv > 0 ? 'positive' : 'negative'}">${formatCurrency(results.npv)}</div>
        </div>
        
        <div class="result-item">
            <div class="result-label">Average Annual Cash-on-Cash Return</div>
            <div class="result-value ${results.avgAnnualCOC > 0 ? 'positive' : 'negative'}">${formatPercent(results.avgAnnualCOC)}</div>
        </div>
        
        <div class="result-item">
            <div class="result-label">Total Return Multiple</div>
            <div class="result-value positive">${formatNumber(results.totalReturn, 2)}x</div>
        </div>
        
        <h4 style="color: #1a365d; margin: 30px 0 15px 0; font-size: 1.2rem;">Investment Summary</h4>
        
        <div class="result-item">
            <div class="result-label">Initial Investment (December 31, Year 0)</div>
            <div class="result-value">${formatCurrency(results.initialInvestment)}</div>
        </div>
        
        <div class="result-item">
            <div class="result-label">Total Cash Received (Years 1-5)</div>
            <div class="result-value positive">${formatCurrency(results.totalCashReceived)}</div>
        </div>
        
        <div class="result-item">
            <div class="result-label">Annual Debt Service</div>
            <div class="result-value">${formatCurrency(results.annualDebtService)}</div>
        </div>
        
        <h4 style="color: #1a365d; margin: 30px 0 15px 0; font-size: 1.2rem;">Disposition Analysis (January 1, Year 6)</h4>
        
        <div class="result-item">
            <div class="result-label">Year 6 Projected NOI</div>
            <div class="result-value">${formatCurrency(results.year6NOI)}</div>
        </div>
        
        <div class="result-item">
            <div class="result-label">Sale Price (Based on Year 6 NOI)</div>
            <div class="result-value">${formatCurrency(results.salePrice)}</div>
        </div>
        
        <div class="result-item">
            <div class="result-label">Less: Sale Expenses</div>
            <div class="result-value negative">(${formatCurrency(results.saleExpenses)})</div>
        </div>
        
        <div class="result-item">
            <div class="result-label">Net Sale Proceeds (Before-Tax)</div>
            <div class="result-value positive">${formatCurrency(results.netSaleProceeds)}</div>
        </div>
        
        <div class="result-table">
            <h4>5-Year Before-Tax Cash Flow Projection (Years 1-5)</h4>
            ${yearsTable}
        </div>
    `;
    
    container.scrollIntoView({ behavior: 'smooth', block: 'nearest' });
}

function executeTVM() {
    try {
        const solveFor = document.getElementById('solveFor').value;
        
        if (!solveFor || solveFor === '') {
            alert('Please select which variable to solve for by clicking one of the buttons (N, I/YR, PV, PMT, or FV)');
            return;
        }
        
        // Get the n_periods value, or calculate from years
        let n_val = parseFloat(document.getElementById('n_periods').value);
        if (!n_val || n_val === 0) {
            const years = parseFloat(document.getElementById('n').value) || 0;
            const pyr = parseFloat(document.getElementById('pyr').value) || 1;
            n_val = years * pyr;
        }
        
        const pyr = parseFloat(document.getElementById('pyr').value) || 1;
        
        const inputs = {
            n: solveFor === 'N' ? 0 : n_val,
            iyr: solveFor === 'I/YR' ? 0 : (parseFloat(document.getElementById('iyr').value) || 0),
            pv: solveFor === 'PV' ? 0 : (parseFloat(document.getElementById('pv').value) || 0),
            pmt: solveFor === 'PMT' ? 0 : (parseFloat(document.getElementById('pmt').value) || 0),
            fv: solveFor === 'FV' ? 0 : (parseFloat(document.getElementById('fv').value) || 0),
            pyr: pyr,
            mode: parseInt(document.getElementById('mode').value),
            solveFor
        };
        
        // Validate inputs
        if (solveFor !== 'N' && n_val === 0) {
            alert('Please enter either YEARS or N (number of periods)');
            return;
        }
        
        // Only require I/YR when we have payments AND not solving for I/YR AND not a zero-interest scenario
        if (solveFor !== 'I/YR' && inputs.pmt !== 0) {
            // Allow zero interest rate as a valid input
            if (inputs.iyr === 0) {
                // Confirm user wants zero interest
                const confirmZero = confirm('You entered 0% interest rate. Is this correct?\n\nClick OK to continue with 0% interest.\nClick Cancel to enter a different rate.');
                if (!confirmZero) {
                    return;
                }
            }
        }
        
        // Check for at least 3 known values (excluding the one we're solving for)
        const knownValues = [
            solveFor !== 'N' && n_val !== 0,
            solveFor !== 'I/YR' && inputs.iyr !== 0,
            solveFor !== 'PV' && inputs.pv !== 0,
            solveFor !== 'PMT' && inputs.pmt !== 0,
            solveFor !== 'FV' && inputs.fv !== 0
        ].filter(v => v).length;
        
        if (knownValues < 3) {
            alert('Please enter at least 3 known values to solve for the 4th variable.\n\n(Note: You can enter 0 for values that are actually zero, like FV for a fully-paid loan)');
            return;
        }

        const result = calculateTVM(inputs);
        
        if (result.error) {
            alert('Calculation Error: ' + result.error);
            return;
        }
        
        displayTVMResults(result, solveFor, pyr);
    } catch (error) {
        alert('Error: ' + error.message);
        console.error('TVM Execution Error:', error);
    }
}

function displayTVMResults(result, solveFor, pyr) {
    const container = document.getElementById('resultsContainer');
    container.style.display = 'block';
    
    // Get all input values for verification display
    const n_periods = parseFloat(document.getElementById('n_periods').value) || (parseFloat(document.getElementById('n').value) || 0) * pyr;
    const iyr = parseFloat(document.getElementById('iyr').value) || 0;
    const pv = parseFloat(document.getElementById('pv').value) || 0;
    const pmt = parseFloat(document.getElementById('pmt').value) || 0;
    const fv = parseFloat(document.getElementById('fv').value) || 0;
    const mode = parseInt(document.getElementById('mode').value);
    
    let resultLabel, resultValue, additionalInfo = '';
    
    if (solveFor === 'FV') {
        resultLabel = 'Future Value (FV)';
        resultValue = formatCurrency(result.fv);
    } else if (solveFor === 'PV') {
        resultLabel = 'Present Value (PV)';
        resultValue = formatCurrency(result.pv);
    } else if (solveFor === 'PMT') {
        resultLabel = 'Payment (PMT)';
        resultValue = formatCurrency(result.pmt);
        additionalInfo = `
            <div class="result-item">
                <div class="result-label">Payment per Period</div>
                <div class="result-value">${formatCurrency(result.pmt)}</div>
            </div>
            ${pyr > 1 ? `
            <div class="result-item">
                <div class="result-label">Annual Payment (${pyr} periods)</div>
                <div class="result-value">${formatCurrency(result.pmt * pyr)}</div>
            </div>
            ` : ''}
        `;
    } else if (solveFor === 'N') {
        resultLabel = 'Number of Periods (N)';
        resultValue = formatNumber(result.n, 2) + ' periods';
        const years = result.n / pyr;
        additionalInfo = `
            <div class="result-item">
                <div class="result-label">Equivalent Years</div>
                <div class="result-value">${formatNumber(years, 4)} years</div>
            </div>
            ${pyr > 1 ? `
            <div class="result-item">
                <div class="result-label">Payments per Year</div>
                <div class="result-value">${pyr}</div>
            </div>
            ` : ''}
        `;
    } else if (solveFor === 'I/YR') {
        resultLabel = 'Annual Interest Rate (I/YR)';
        resultValue = formatNumber(result.iyr, 4) + '%';
        const periodicRate = result.iyr / pyr;
        additionalInfo = `
            <div class="result-item">
                <div class="result-label">Periodic Rate (per ${pyr === 12 ? 'month' : 'period'})</div>
                <div class="result-value">${formatNumber(periodicRate, 6)}%</div>
            </div>
        `;
    }

    // Create verification table
    const verificationTable = `
        <div style="background: #e8f4f8; padding: 15px; border-radius: 8px; margin-top: 20px;">
            <h4 style="color: #1a365d; margin-bottom: 10px; font-size: 1rem;">Input Values Used:</h4>
            <table style="width: 100%; font-size: 0.9rem;">
                <tr>
                    <td style="padding: 5px;"><strong>N (Periods):</strong></td>
                    <td style="padding: 5px;">${solveFor === 'N' ? '<em>Calculated</em>' : formatNumber(n_periods, 2)}</td>
                </tr>
                <tr>
                    <td style="padding: 5px;"><strong>I/YR:</strong></td>
                    <td style="padding: 5px;">${solveFor === 'I/YR' ? '<em>Calculated</em>' : formatNumber(iyr, 4) + '%'}</td>
                </tr>
                <tr>
                    <td style="padding: 5px;"><strong>PV:</strong></td>
                    <td style="padding: 5px;">${solveFor === 'PV' ? '<em>Calculated</em>' : formatCurrency(pv)}</td>
                </tr>
                <tr>
                    <td style="padding: 5px;"><strong>PMT:</strong></td>
                    <td style="padding: 5px;">${solveFor === 'PMT' ? '<em>Calculated</em>' : formatCurrency(pmt)}</td>
                </tr>
                <tr>
                    <td style="padding: 5px;"><strong>FV:</strong></td>
                    <td style="padding: 5px;">${solveFor === 'FV' ? '<em>Calculated</em>' : formatCurrency(fv)}</td>
                </tr>
                <tr>
                    <td style="padding: 5px;"><strong>P/YR:</strong></td>
                    <td style="padding: 5px;">${pyr}</td>
                </tr>
                <tr>
                    <td style="padding: 5px;"><strong>Mode:</strong></td>
                    <td style="padding: 5px;">${mode === 0 ? 'End of Period' : 'Beginning of Period'}</td>
                </tr>
            </table>
        </div>
    `;

    container.innerHTML = `
        <div class="results-header">
            <i class="fas fa-check-circle"></i>
            <h3>Time Value of Money Results</h3>
        </div>
        
        <div class="result-item">
            <div class="result-label">${resultLabel}</div>
            <div class="result-value positive">${resultValue}</div>
        </div>
        ${additionalInfo}
        
        ${verificationTable}
        
        <div style="background: #fff3cd; padding: 15px; border-radius: 8px; margin-top: 15px; border: 1px solid #ffc107;">
            <p style="color: #856404; font-size: 0.9rem; margin: 0;">
                <strong>⚠️ Sign Convention:</strong> Cash outflows (payments, investments) should be entered as 
                <strong>negative</strong> values. Cash inflows (receipts, loan proceeds) should be 
                <strong>positive</strong>. Example: Investing $1,000 today → enter PV as <strong>-1000</strong>.
            </p>
        </div>
    `;
    
    container.scrollIntoView({ behavior: 'smooth', block: 'nearest' });
}

function executeNPVIRRAnnual() {
    try {
        const holdingPeriod = parseInt(document.getElementById('holdingPeriod').value) || 10;
        
        // Validate discount rate
        const discountRateInput = document.getElementById('discountRate').value;
        if (!discountRateInput || discountRateInput === '') {
            alert('Please enter a discount rate for NPV calculation');
            return;
        }
        
        const discountRate = parseFloat(discountRateInput) / 100;
        if (isNaN(discountRate)) {
            alert('Invalid discount rate. Please enter a valid number.');
            return;
        }
        
        // Collect cash flows from table inputs
        const cashFlows = [];
        let hasNonZero = false;
        
        for (let i = 0; i <= holdingPeriod; i++) {
            const cfInput = document.getElementById(`cf_${i}`);
            const cfValue = cfInput ? parseFloat(cfInput.value) || 0 : 0;
            
            if (cfValue !== 0) hasNonZero = true;
            
            // Add sale proceeds to final year if provided
            if (i === holdingPeriod) {
                const saleProceeds = parseFloat(document.getElementById('saleProceeds').value) || 0;
                if (saleProceeds !== 0) hasNonZero = true;
                cashFlows.push(cfValue + saleProceeds);
            } else {
                cashFlows.push(cfValue);
            }
        }
        
        // Validate at least one non-zero cash flow
        if (!hasNonZero) {
            alert('Please enter at least one non-zero cash flow');
            return;
        }
        
        // Calculate NPV
        const npv = calculateNPV(discountRate, cashFlows);
        
        if (isNaN(npv) || !isFinite(npv)) {
            alert('NPV calculation error. Please check your inputs.');
            return;
        }
        
        // Calculate IRR
        let irr;
        try {
            irr = calculateIRR(cashFlows);
        } catch (error) {
            alert('IRR Calculation Error: ' + error.message);
            // Still display NPV even if IRR fails
            displayNPVIRRResults({ npv, irr: null }, cashFlows);
            return;
        }
        
        displayNPVIRRResults({ npv, irr }, cashFlows);
    } catch (error) {
        alert('Calculation Error: ' + error.message);
        console.error('NPV-IRR Annual Error:', error);
    }
}

function displayNPVIRRResults(results, cashFlows) {
    const container = document.getElementById('resultsContainer');
    container.style.display = 'block';
    
    // Build cash flow table
    let cfTable = '<table><thead><tr><th>Period</th><th>Cash Flow</th></tr></thead><tbody>';
    cashFlows.forEach((cf, index) => {
        cfTable += `<tr><td>${index === 0 ? 'Initial' : index}</td><td class="number">${formatCurrency(cf)}</td></tr>`;
    });
    cfTable += '</tbody></table>';
    
    // Handle cases where IRR couldn't be calculated
    let irrDisplay = '';
    if (results.irr !== null && results.irr !== undefined) {
        irrDisplay = `
            <div class="result-item">
                <div class="result-label">Internal Rate of Return (IRR)</div>
                <div class="result-value ${results.irr > 0 ? 'positive' : 'negative'}">${formatPercent(results.irr)}</div>
            </div>
        `;
    } else {
        irrDisplay = `
            <div class="result-item">
                <div class="result-label">Internal Rate of Return (IRR)</div>
                <div class="result-value" style="color: #856404; background: #fff3cd;">Not Calculable</div>
            </div>
        `;
    }

    container.innerHTML = `
        <div class="results-header">
            <i class="fas fa-check-circle"></i>
            <h3>NPV & IRR Results</h3>
        </div>
        
        ${irrDisplay}
        
        <div class="result-item">
            <div class="result-label">Net Present Value (NPV)</div>
            <div class="result-value ${results.npv > 0 ? 'positive' : 'negative'}">${formatCurrency(results.npv)}</div>
        </div>
        
        <div class="result-table">
            <h4>Cash Flow Schedule</h4>
            ${cfTable}
        </div>
        
        <div style="background: #e8f4f8; padding: 15px; border-radius: 8px; margin-top: 20px;">
            <h4 style="color: #1a365d; margin-bottom: 10px; font-size: 1rem;">Calculation Summary:</h4>
            <table style="width: 100%; font-size: 0.9rem;">
                <tr>
                    <td style="padding: 5px;"><strong>Total Periods:</strong></td>
                    <td style="padding: 5px;">${cashFlows.length}</td>
                </tr>
                <tr>
                    <td style="padding: 5px;"><strong>Total Cash In:</strong></td>
                    <td style="padding: 5px;">${formatCurrency(cashFlows.filter(cf => cf > 0).reduce((sum, cf) => sum + cf, 0))}</td>
                </tr>
                <tr>
                    <td style="padding: 5px;"><strong>Total Cash Out:</strong></td>
                    <td style="padding: 5px;">${formatCurrency(Math.abs(cashFlows.filter(cf => cf < 0).reduce((sum, cf) => sum + cf, 0)))}</td>
                </tr>
                <tr>
                    <td style="padding: 5px;"><strong>Net Cash Flow:</strong></td>
                    <td style="padding: 5px;">${formatCurrency(cashFlows.reduce((sum, cf) => sum + cf, 0))}</td>
                </tr>
            </table>
        </div>
        
        <div style="background: #fff3cd; padding: 15px; border-radius: 8px; margin-top: 15px; border: 1px solid #ffc107;">
            <p style="color: #856404; font-size: 0.9rem; margin: 0;">
                <strong>💡 Understanding the Results:</strong><br>
                • <strong>NPV > 0</strong>: Investment returns more than the discount rate (good)<br>
                • <strong>NPV < 0</strong>: Investment returns less than the discount rate (poor)<br>
                • <strong>IRR</strong>: The discount rate that makes NPV = 0 (breakeven rate)<br>
                • <strong>IRR > Discount Rate</strong>: Investment exceeds required return
            </p>
        </div>
    `;
    
    container.scrollIntoView({ behavior: 'smooth', block: 'nearest' });
}

function executeNPVIRRAnnuities() {
    try {
        // Validate required inputs
        const paymentInput = document.getElementById('payment').value;
        if (!paymentInput || paymentInput === '') {
            alert('Please enter a payment amount');
            return;
        }
        const payment = parseFloat(paymentInput);
        if (isNaN(payment)) {
            alert('Invalid payment amount. Please enter a valid number.');
            return;
        }
        
        const rateInput = document.getElementById('rate').value;
        if (!rateInput || rateInput === '') {
            alert('Please enter a discount rate');
            return;
        }
        const rate = parseFloat(rateInput);
        if (isNaN(rate)) {
            alert('Invalid rate. Please enter a valid number.');
            return;
        }
        
        const periodsInput = document.getElementById('periods').value;
        if (!periodsInput || periodsInput === '') {
            alert('Please enter the number of periods');
            return;
        }
        const periods = parseInt(periodsInput);
        if (isNaN(periods) || periods <= 0) {
            alert('Invalid number of periods. Please enter a positive integer.');
            return;
        }
        
        const cf0 = parseFloat(document.getElementById('cf0').value) || 0;
        const periodsPerYear = parseInt(document.getElementById('periodsPerYear').value) || 1;
        const mode = parseInt(document.getElementById('timing').value);
        
        // Adjust rate for periods per year
        const periodicRate = rate / 100 / periodsPerYear;
        
        // Calculate PV and FV with proper mode handling
        let pv, fv;
        if (Math.abs(periodicRate) < 1e-10) {
            // Zero rate: simple sum
            pv = cf0 + payment * periods;
            fv = cf0 + payment * periods;  // FIX: Include CF0 in FV at zero rate
        } else {
            const pvFactor = (1 - Math.pow(1 + periodicRate, -periods)) / periodicRate;
            const fvFactor = (Math.pow(1 + periodicRate, periods) - 1) / periodicRate;
            
            // Calculate future value of CF0
            const fvOfCF0 = cf0 * Math.pow(1 + periodicRate, periods);
            
            pv = cf0 + (payment * pvFactor * (1 + periodicRate * mode));
            fv = fvOfCF0 + (payment * fvFactor * (1 + periodicRate * mode));  // FIX: Include CF0's future value
        }
        
        // Validate calculations
        if (isNaN(pv) || !isFinite(pv) || isNaN(fv) || !isFinite(fv)) {
            alert('Calculation error. Please check your inputs.');
            return;
        }
        
        // Build cash flow series for IRR
        // Important: mode affects when payments occur
        const cashFlows = [];
        
        if (mode === 1) {
            // Beginning of period: first payment is at t=0
            cashFlows.push(cf0 + payment);
            for (let i = 1; i < periods; i++) {
                cashFlows.push(payment);
            }
        } else {
            // End of period: first payment is at t=1
            cashFlows.push(cf0);
            for (let i = 0; i < periods; i++) {
                cashFlows.push(payment);
            }
        }
        
        // Calculate IRR
        let irr = null;
        try {
            irr = calculateIRR(cashFlows);
        } catch (error) {
            // IRR might not exist (e.g., all positive cash flows)
            console.log('IRR calculation note:', error.message);
        }
        
        displayAnnuitiesResults({ pv, fv, payment, rate: periodicRate, periods, irr, mode, periodsPerYear, annualRate: rate });
    } catch (error) {
        alert('Calculation Error: ' + error.message);
        console.error('Annuities Error:', error);
    }
}

function displayAnnuitiesResults(results) {
    const container = document.getElementById('resultsContainer');
    container.style.display = 'block';
    
    // Handle IRR display
    let irrDisplay = '';
    if (results.irr !== null && results.irr !== undefined) {
        // FIX: Convert periodic IRR to effective annual rate using COMPOUND formula
        // Formula: (1 + periodic_rate)^periods_per_year - 1
        const annualIRR = Math.pow(1 + results.irr, results.periodsPerYear) - 1;
        
        irrDisplay = `
            <div class="result-item">
                <div class="result-label">Internal Rate of Return (Annual)</div>
                <div class="result-value ${annualIRR > 0 ? 'positive' : 'negative'}">${formatPercent(annualIRR)}</div>
            </div>
            <div class="result-item">
                <div class="result-label">IRR per Period</div>
                <div class="result-value">${formatPercent(results.irr)}</div>
            </div>
        `;
    } else {
        irrDisplay = `
            <div class="result-item">
                <div class="result-label">Internal Rate of Return (IRR)</div>
                <div class="result-value" style="color: #856404; background: #fff3cd;">Not Calculable</div>
            </div>
        `;
    }

    container.innerHTML = `
        <div class="results-header">
            <i class="fas fa-check-circle"></i>
            <h3>Annuities NPV and IRR Results</h3>
        </div>
        
        <div class="result-item">
            <div class="result-label">Net Present Value (PV)</div>
            <div class="result-value ${results.pv > 0 ? 'positive' : 'negative'}">${formatCurrency(results.pv)}</div>
        </div>
        
        ${irrDisplay}
        
        <div class="result-item">
            <div class="result-label">Future Value of Annuity (FV)</div>
            <div class="result-value positive">${formatCurrency(results.fv)}</div>
        </div>
        
        <div class="result-item">
            <div class="result-label">Total of All Payments</div>
            <div class="result-value">${formatCurrency(results.payment * results.periods)}</div>
        </div>
        
        <div style="background: #e8f4f8; padding: 15px; border-radius: 8px; margin-top: 20px;">
            <h4 style="color: #1a365d; margin-bottom: 10px; font-size: 1rem;">Calculation Inputs:</h4>
            <table style="width: 100%; font-size: 0.9rem;">
                <tr>
                    <td style="padding: 5px;"><strong>Payment per Period:</strong></td>
                    <td style="padding: 5px;">${formatCurrency(results.payment)}</td>
                </tr>
                <tr>
                    <td style="padding: 5px;"><strong>Number of Periods:</strong></td>
                    <td style="padding: 5px;">${results.periods}</td>
                </tr>
                <tr>
                    <td style="padding: 5px;"><strong>Periods per Year:</strong></td>
                    <td style="padding: 5px;">${results.periodsPerYear}</td>
                </tr>
                <tr>
                    <td style="padding: 5px;"><strong>Annual Rate:</strong></td>
                    <td style="padding: 5px;">${formatPercent(results.annualRate / 100)}</td>
                </tr>
                <tr>
                    <td style="padding: 5px;"><strong>Periodic Rate:</strong></td>
                    <td style="padding: 5px;">${formatPercent(results.rate)}</td>
                </tr>
                <tr>
                    <td style="padding: 5px;"><strong>Payment Timing:</strong></td>
                    <td style="padding: 5px;">${results.mode === 1 ? 'Beginning of Period' : 'End of Period'}</td>
                </tr>
            </table>
        </div>
        
        <div style="background: #fff3cd; padding: 15px; border-radius: 8px; margin-top: 15px; border: 1px solid #ffc107;">
            <p style="color: #856404; font-size: 0.9rem; margin: 0;">
                <strong>💡 Understanding Annuities:</strong><br>
                • <strong>PV</strong>: Present value of all future payments discounted to today<br>
                • <strong>FV</strong>: Future value if payments are reinvested at the given rate<br>
                • <strong>Beginning vs End</strong>: Payments at period start earn one extra period of interest<br>
                • <strong>IRR</strong>: Effective return rate considering all cash flows
            </p>
        </div>
    `;
    
    container.scrollIntoView({ behavior: 'smooth', block: 'nearest' });
}

function executeMortgageAmortization() {
    try {
        const inputs = {
            loanAmount: parseFloat(document.getElementById('loanAmount').value),
            annualRate: parseFloat(document.getElementById('annualRate').value),
            years: parseFloat(document.getElementById('years').value),
            paymentsPerYear: parseInt(document.getElementById('paymentsPerYear').value)
        };

        const results = calculateMortgageAmortization(inputs);
        displayMortgageAmortizationResults(results);
    } catch (error) {
        alert('Mortgage Calculation Error: ' + error.message);
        console.error('Mortgage Amortization Error:', error);
    }
}

function displayMortgageAmortizationResults(results) {
    const container = document.getElementById('resultsContainer');
    container.style.display = 'block';
    
    let scheduleTable = '<table><thead><tr><th>Period</th><th>Payment</th><th>Interest</th><th>Principal</th><th>Balance</th></tr></thead><tbody>';
    
    // Show first 12 periods and last 12 periods for brevity
    const firstPeriods = results.schedule.slice(0, 12);
    const lastPeriods = results.schedule.slice(-12);
    
    firstPeriods.forEach(period => {
        scheduleTable += `<tr>
            <td>${period.period}</td>
            <td class="number">${formatCurrency(period.payment)}</td>
            <td class="number">${formatCurrency(period.interest)}</td>
            <td class="number">${formatCurrency(period.principal)}</td>
            <td class="number">${formatCurrency(period.balance)}</td>
        </tr>`;
    });
    
    if (results.schedule.length > 24) {
        scheduleTable += '<tr><td colspan="5" style="text-align: center; font-style: italic;">... middle periods omitted ...</td></tr>';
    }
    
    lastPeriods.forEach(period => {
        scheduleTable += `<tr>
            <td>${period.period}</td>
            <td class="number">${formatCurrency(period.payment)}</td>
            <td class="number">${formatCurrency(period.interest)}</td>
            <td class="number">${formatCurrency(period.principal)}</td>
            <td class="number">${formatCurrency(period.balance)}</td>
        </tr>`;
    });
    
    scheduleTable += '</tbody></table>';

    container.innerHTML = `
        <div class="results-header">
            <i class="fas fa-check-circle"></i>
            <h3>Mortgage Amortization Schedule</h3>
        </div>
        
        <div class="result-item">
            <div class="result-label">Payment Amount</div>
            <div class="result-value positive">${formatCurrency(results.payment)}</div>
        </div>
        
        <div class="result-item">
            <div class="result-label">Total Payments</div>
            <div class="result-value">${formatCurrency(results.totalPayments)}</div>
        </div>
        
        <div class="result-item">
            <div class="result-label">Total Interest Paid</div>
            <div class="result-value">${formatCurrency(results.totalInterest)}</div>
        </div>
        
        <div class="result-item">
            <div class="result-label">Total Principal Paid</div>
            <div class="result-value">${formatCurrency(results.totalPrincipal)}</div>
        </div>
        
        <div class="result-table">
            <h4>Amortization Schedule (First & Last Year Shown)</h4>
            ${scheduleTable}
        </div>
    `;
    
    container.scrollIntoView({ behavior: 'smooth', block: 'nearest' });
}

function executeMortgageAnnual() {
    try {
        const inputs = {
            loanAmount: parseFloat(document.getElementById('loanAmount').value),
            annualRate: parseFloat(document.getElementById('annualRate').value),
            years: parseFloat(document.getElementById('years').value)
        };

        const results = calculateMortgageAnnualSummary(inputs);
        displayMortgageAnnualResults(results);
    } catch (error) {
        alert('Mortgage Calculation Error: ' + error.message);
        console.error('Mortgage Annual Summary Error:', error);
    }
}

function displayMortgageAnnualResults(results) {
    const container = document.getElementById('resultsContainer');
    container.style.display = 'block';
    
    let annualTable = '<table><thead><tr><th>Year</th><th>Beginning Balance</th><th>Annual Payment</th><th>Interest</th><th>Principal</th><th>Ending Balance</th></tr></thead><tbody>';
    
    results.annualSummary.forEach(year => {
        annualTable += `<tr>
            <td>${year.year}</td>
            <td class="number">${formatCurrency(year.beginningBalance)}</td>
            <td class="number">${formatCurrency(year.payment)}</td>
            <td class="number">${formatCurrency(year.interest)}</td>
            <td class="number">${formatCurrency(year.principal)}</td>
            <td class="number">${formatCurrency(year.endingBalance)}</td>
        </tr>`;
    });
    
    annualTable += '</tbody></table>';

    container.innerHTML = `
        <div class="results-header">
            <i class="fas fa-check-circle"></i>
            <h3>Annual Mortgage Summary</h3>
        </div>
        
        <div class="result-item">
            <div class="result-label">Monthly Payment</div>
            <div class="result-value positive">${formatCurrency(results.monthlyPayment)}</div>
        </div>
        
        <div class="result-item">
            <div class="result-label">Annual Payment</div>
            <div class="result-value positive">${formatCurrency(results.annualPayment)}</div>
        </div>
        
        <div class="result-table">
            <h4>Annual Summary</h4>
            ${annualTable}
        </div>
    `;
    
    container.scrollIntoView({ behavior: 'smooth', block: 'nearest' });
}

function executeStatistics() {
    try {
        const dataText = document.getElementById('dataPoints').value;
        const data = dataText.split(',').map(d => parseFloat(d.trim()));
        
        const results = calculateStatistics(data);
        displayStatisticsResults(results);
    } catch (error) {
        alert('Statistics Calculation Error: ' + error.message);
        console.error('Statistics Error:', error);
    }
}

function displayStatisticsResults(results) {
    const container = document.getElementById('resultsContainer');
    container.style.display = 'block';

    container.innerHTML = `
        <div class="results-header">
            <i class="fas fa-check-circle"></i>
            <h3>Statistical Analysis Results</h3>
        </div>
        
        <div class="result-item">
            <div class="result-label">Count</div>
            <div class="result-value">${results.count}</div>
        </div>
        
        <div class="result-item">
            <div class="result-label">Mean (Average)</div>
            <div class="result-value positive">${formatNumber(results.mean)}</div>
        </div>
        
        <div class="result-item">
            <div class="result-label">Median</div>
            <div class="result-value positive">${formatNumber(results.median)}</div>
        </div>
        
        <div class="result-item">
            <div class="result-label">Standard Deviation</div>
            <div class="result-value">${formatNumber(results.stdDev)}</div>
        </div>
        
        <div class="result-item">
            <div class="result-label">Minimum Value</div>
            <div class="result-value">${formatNumber(results.min)}</div>
        </div>
        
        <div class="result-item">
            <div class="result-label">Maximum Value</div>
            <div class="result-value">${formatNumber(results.max)}</div>
        </div>
    `;
    
    container.scrollIntoView({ behavior: 'smooth', block: 'nearest' });
}

function executeMath() {
    const operation = document.getElementById('operation').value;
    const a = parseFloat(document.getElementById('valueA').value);
    const b = parseFloat(document.getElementById('valueB').value) || 0;
    const percentage = parseFloat(document.getElementById('percentage').value) || 0;
    const years = parseFloat(document.getElementById('mathYears').value) || 1;
    
    const result = calculateMath(operation, { a, b, percentage, years });
    displayMathResults(result, operation);
}

function displayMathResults(result, operation) {
    const container = document.getElementById('resultsContainer');
    container.style.display = 'block';
    
    const operationNames = {
        'add': 'Addition Result',
        'subtract': 'Subtraction Result',
        'multiply': 'Multiplication Result',
        'divide': 'Division Result',
        'addPercent': 'Result After Adding Percentage',
        'subtractPercent': 'Result After Subtracting Percentage',
        'percentChange': 'Percentage Change',
        'percentOfTotal': 'Percentage of Total',
        'compoundGrowth': 'Compound Annual Growth Rate (CAGR)'
    };
    
    let displayValue = result;
    if (operation === 'percentChange' || operation === 'percentOfTotal') {
        displayValue = formatPercent(result / 100);
    } else if (operation === 'compoundGrowth') {
        displayValue = formatPercent(result);
    } else {
        displayValue = formatNumber(result);
    }

    container.innerHTML = `
        <div class="results-header">
            <i class="fas fa-check-circle"></i>
            <h3>Math Calculation Result</h3>
        </div>
        
        <div class="result-item">
            <div class="result-label">${operationNames[operation]}</div>
            <div class="result-value positive">${displayValue}</div>
        </div>
    `;
    
    container.scrollIntoView({ behavior: 'smooth', block: 'nearest' });
}

function executeCapitalAccumulation() {
    try {
        const inputs = {
            initialInvestment: parseFloat(document.getElementById('initialInvestment').value),
            regularContribution: parseFloat(document.getElementById('regularContribution').value),
            annualReturn: parseFloat(document.getElementById('annualReturn').value),
            years: parseInt(document.getElementById('years').value),
            contributionFrequency: parseInt(document.getElementById('contributionFrequency').value)
        };

        const results = calculateCapitalAccumulation(inputs);
        displayCapitalAccumulationResults(results);
    } catch (error) {
        alert('Capital Accumulation Calculation Error: ' + error.message);
        console.error('Capital Accumulation Error:', error);
    }
}

function displayCapitalAccumulationResults(results) {
    const container = document.getElementById('resultsContainer');
    container.style.display = 'block';
    
    let yearlyTable = '<table><thead><tr><th>Year</th><th>Start Balance</th><th>Contributions</th><th>Growth</th><th>End Balance</th></tr></thead><tbody>';
    
    results.yearlyData.forEach(year => {
        yearlyTable += `<tr>
            <td>${year.year}</td>
            <td class="number">${formatCurrency(year.startBalance)}</td>
            <td class="number">${formatCurrency(year.contributions)}</td>
            <td class="number">${formatCurrency(year.growth)}</td>
            <td class="number">${formatCurrency(year.endBalance)}</td>
        </tr>`;
    });
    
    yearlyTable += '</tbody></table>';

    container.innerHTML = `
        <div class="results-header">
            <i class="fas fa-check-circle"></i>
            <h3>Capital Accumulation Results</h3>
        </div>
        
        <div class="result-item">
            <div class="result-label">Final Balance</div>
            <div class="result-value positive">${formatCurrency(results.finalBalance)}</div>
        </div>
        
        <div class="result-item">
            <div class="result-label">Total Contributions</div>
            <div class="result-value">${formatCurrency(results.totalContributions)}</div>
        </div>
        
        <div class="result-item">
            <div class="result-label">Total Growth</div>
            <div class="result-value positive">${formatCurrency(results.totalGrowth)}</div>
        </div>
        
        <div class="result-item">
            <div class="result-label">Internal Rate of Return (IRR)</div>
            <div class="result-value positive">${formatPercent(results.irr)}</div>
        </div>
        
        <div class="result-table">
            <h4>Year-by-Year Accumulation</h4>
            ${yearlyTable}
        </div>
    `;
    
    container.scrollIntoView({ behavior: 'smooth', block: 'nearest' });
}

function executeCapRate() {
    const solveFor = document.getElementById('solveFor').value;
    const noi = parseFloat(document.getElementById('noi').value);
    const propertyValue = parseFloat(document.getElementById('propertyValue').value);
    
    // Validate inputs
    if (isNaN(noi) || isNaN(propertyValue)) {
        alert('Please enter valid numbers for all fields');
        return;
    }
    
    let result;
    if (solveFor === 'capRate') {
        if (propertyValue === 0) {
            alert('Property value cannot be zero when calculating Cap Rate');
            return;
        }
        result = calculateCapRate(noi, propertyValue);
        displaySimpleResult('Cap Rate', formatPercent(result), 'Cap Rate Result');
    } else {
        if (propertyValue === 0) {
            alert('Cap Rate cannot be zero when calculating Property Value');
            return;
        }
        result = noi / (propertyValue / 100);
        displaySimpleResult('Property Value', formatCurrency(result), 'Property Value Result');
    }
}

function executeCashFlow() {
    const inputs = {
        grossIncome: parseFloat(document.getElementById('grossIncome').value),
        vacancyRate: parseFloat(document.getElementById('vacancyRate').value),
        otherIncome: parseFloat(document.getElementById('otherIncome').value),
        operatingExpenses: parseFloat(document.getElementById('operatingExpenses').value),
        debtService: parseFloat(document.getElementById('debtService').value)
    };

    const results = calculateCashFlow(inputs);
    displayCashFlowResults(results);
}

function displayCashFlowResults(results) {
    const container = document.getElementById('resultsContainer');
    container.style.display = 'block';

    container.innerHTML = `
        <div class="results-header">
            <i class="fas fa-check-circle"></i>
            <h3>Cash Flow Analysis</h3>
        </div>
        
        <div class="result-item">
            <div class="result-label">Gross Potential Income</div>
            <div class="result-value">${formatCurrency(results.grossIncome)}</div>
        </div>
        
        <div class="result-item">
            <div class="result-label">Vacancy Loss</div>
            <div class="result-value negative">(${formatCurrency(results.vacancyLoss)})</div>
        </div>
        
        <div class="result-item">
            <div class="result-label">Effective Gross Income</div>
            <div class="result-value positive">${formatCurrency(results.effectiveGrossIncome)}</div>
        </div>
        
        <div class="result-item">
            <div class="result-label">Operating Expenses</div>
            <div class="result-value negative">(${formatCurrency(results.operatingExpenses)})</div>
        </div>
        
        <div class="result-item">
            <div class="result-label">Net Operating Income (NOI)</div>
            <div class="result-value positive">${formatCurrency(results.noi)}</div>
        </div>
        
        <div class="result-item">
            <div class="result-label">Annual Debt Service</div>
            <div class="result-value negative">(${formatCurrency(results.debtService)})</div>
        </div>
        
        <div class="result-item">
            <div class="result-label">Before-Tax Cash Flow</div>
            <div class="result-value ${results.beforeTaxCashFlow > 0 ? 'positive' : 'negative'}">${formatCurrency(results.beforeTaxCashFlow)}</div>
        </div>
    `;
    
    container.scrollIntoView({ behavior: 'smooth', block: 'nearest' });
}

function executeCoC() {
    const annualCashFlow = parseFloat(document.getElementById('annualCashFlow').value);
    const totalCashInvested = parseFloat(document.getElementById('totalCashInvested').value);
    
    // Validate inputs
    if (isNaN(annualCashFlow) || isNaN(totalCashInvested)) {
        alert('Please enter valid numbers for all fields');
        return;
    }
    
    if (totalCashInvested === 0) {
        alert('Total cash invested cannot be zero');
        return;
    }
    
    const result = calculateCashOnCash(annualCashFlow, totalCashInvested);
    displaySimpleResult('Cash-on-Cash Return', formatPercent(result), 'CoC Return Result');
}

function executeROI() {
    const inputs = {
        totalReturn: parseFloat(document.getElementById('totalReturn').value),
        totalInvestment: parseFloat(document.getElementById('totalInvestment').value),
        years: parseInt(document.getElementById('years').value)
    };

    // Validate inputs
    if (isNaN(inputs.totalReturn) || isNaN(inputs.totalInvestment) || isNaN(inputs.years)) {
        alert('Please enter valid numbers for all fields');
        return;
    }
    
    if (inputs.totalInvestment === 0) {
        alert('Total investment cannot be zero');
        return;
    }
    
    if (inputs.years <= 0) {
        alert('Years must be greater than zero');
        return;
    }

    const results = calculateROI(inputs);
    displayROIResults(results);
}

function displayROIResults(results) {
    const container = document.getElementById('resultsContainer');
    container.style.display = 'block';

    container.innerHTML = `
        <div class="results-header">
            <i class="fas fa-check-circle"></i>
            <h3>ROI Results</h3>
        </div>
        
        <div class="result-item">
            <div class="result-label">Total Return on Investment</div>
            <div class="result-value positive">${formatPercent(results.totalROI)}</div>
        </div>
        
        <div class="result-item">
            <div class="result-label">Annualized Return on Investment</div>
            <div class="result-value positive">${formatPercent(results.annualizedROI)}</div>
        </div>
    `;
    
    container.scrollIntoView({ behavior: 'smooth', block: 'nearest' });
}

function executeGRM() {
    const solveFor = document.getElementById('solveFor').value;
    const propertyValue = parseFloat(document.getElementById('propertyValue').value);
    const grossAnnualRent = parseFloat(document.getElementById('grossAnnualRent').value);
    
    // Validate inputs
    if (isNaN(propertyValue) || isNaN(grossAnnualRent)) {
        alert('Please enter valid numbers for all fields');
        return;
    }
    
    let result;
    if (solveFor === 'grm') {
        if (grossAnnualRent === 0) {
            alert('Gross annual rent cannot be zero when calculating GRM');
            return;
        }
        result = calculateGRM(propertyValue, grossAnnualRent);
        displaySimpleResult('Gross Rent Multiplier (GRM)', formatNumber(result), 'GRM Result');
    } else {
        result = grossAnnualRent * propertyValue;
        displaySimpleResult('Property Value', formatCurrency(result), 'Property Value Result');
    }
}

function executePricePerSF() {
    const solveFor = document.getElementById('solveFor').value;
    const propertyValue = parseFloat(document.getElementById('propertyValue').value);
    const squareFootage = parseFloat(document.getElementById('squareFootage').value);
    
    // Validate inputs
    if (isNaN(propertyValue) || isNaN(squareFootage)) {
        alert('Please enter valid numbers for all fields');
        return;
    }
    
    let result;
    if (solveFor === 'pricePerSF') {
        if (squareFootage === 0) {
            alert('Square footage cannot be zero when calculating price per SF');
            return;
        }
        result = calculatePricePerSF(propertyValue, squareFootage);
        displaySimpleResult('Price Per Square Foot', formatCurrency(result), 'Price/SF Result');
    } else {
        result = squareFootage * propertyValue;
        displaySimpleResult('Property Value', formatCurrency(result), 'Property Value Result');
    }
}

function executeNOI() {
    const inputs = {
        baseRent: parseFloat(document.getElementById('baseRent').value),
        escalations: parseFloat(document.getElementById('escalations').value),
        percentageRent: parseFloat(document.getElementById('percentageRent').value),
        expenseReimbursements: parseFloat(document.getElementById('expenseReimbursements').value),
        physicalVacancy: parseFloat(document.getElementById('physicalVacancy').value),
        economicVacancy: parseFloat(document.getElementById('economicVacancy').value),
        collectionLoss: parseFloat(document.getElementById('collectionLoss').value),
        otherIncome: parseFloat(document.getElementById('otherIncome').value),
        operatingExpenses: parseFloat(document.getElementById('operatingExpenses').value)
    };

    const results = calculateNOI(inputs);
    displayNOIResults(results);
}

function displayNOIResults(results) {
    const container = document.getElementById('resultsContainer');
    container.style.display = 'block';

    container.innerHTML = `
        <div class="results-header">
            <i class="fas fa-check-circle"></i>
            <h3>Net Operating Income Results</h3>
        </div>
        
        <div class="result-item">
            <div class="result-label">Potential Gross Income</div>
            <div class="result-value">${formatCurrency(results.potentialGrossIncome)}</div>
        </div>
        
        <div class="result-item">
            <div class="result-label">Vacancy & Credit Loss</div>
            <div class="result-value negative">(${formatCurrency(results.vacancyLoss)})</div>
        </div>
        
        <div class="result-item">
            <div class="result-label">Effective Gross Income</div>
            <div class="result-value positive">${formatCurrency(results.effectiveGrossIncome)}</div>
        </div>
        
        <div class="result-item">
            <div class="result-label">Operating Expenses</div>
            <div class="result-value negative">(${formatCurrency(results.operatingExpenses)})</div>
        </div>
        
        <div class="result-item">
            <div class="result-label">Net Operating Income (NOI)</div>
            <div class="result-value positive">${formatCurrency(results.noi)}</div>
        </div>
    `;
    
    container.scrollIntoView({ behavior: 'smooth', block: 'nearest' });
}

function executeOER() {
    const operatingExpenses = parseFloat(document.getElementById('operatingExpenses').value);
    const effectiveGrossIncome = parseFloat(document.getElementById('effectiveGrossIncome').value);
    
    // Validate inputs
    if (isNaN(operatingExpenses) || isNaN(effectiveGrossIncome)) {
        alert('Please enter valid numbers for all fields');
        return;
    }
    
    if (effectiveGrossIncome === 0) {
        alert('Effective gross income cannot be zero');
        return;
    }
    
    const results = calculateOER(operatingExpenses, effectiveGrossIncome);
    displayOERResults(results);
}

function displayOERResults(results) {
    const container = document.getElementById('resultsContainer');
    container.style.display = 'block';

    container.innerHTML = `
        <div class="results-header">
            <i class="fas fa-check-circle"></i>
            <h3>Operating Expense Ratio Results</h3>
        </div>
        
        <div class="result-item">
            <div class="result-label">Operating Expense Ratio (OER)</div>
            <div class="result-value">${formatPercent(results.oer)}</div>
        </div>
        
        <div class="result-item">
            <div class="result-label">NOI Margin</div>
            <div class="result-value positive">${formatPercent(results.noiMargin)}</div>
        </div>
    `;
    
    container.scrollIntoView({ behavior: 'smooth', block: 'nearest' });
}

function executeIRR() {
    const initialInvestment = parseFloat(document.getElementById('initialInvestment').value);
    const cashFlowsText = document.getElementById('cashFlows').value;
    
    const cashFlows = [initialInvestment, ...cashFlowsText.split(',').map(cf => parseFloat(cf.trim()))];
    const irr = calculateIRR(cashFlows);
    
    displaySimpleResult('Internal Rate of Return (IRR)', formatPercent(irr), 'IRR Result');
}

function executeNPV() {
    const initialInvestment = parseFloat(document.getElementById('initialInvestment').value);
    const cashFlowsText = document.getElementById('cashFlows').value;
    const discountRate = parseFloat(document.getElementById('discountRate').value) / 100;
    
    const cashFlows = [initialInvestment, ...cashFlowsText.split(',').map(cf => parseFloat(cf.trim()))];
    const npv = calculateNPV(discountRate, cashFlows);
    
    displaySimpleResult('Net Present Value (NPV)', formatCurrency(npv), 'NPV Result');
}

function executeEquityMultiple() {
    const totalCashReceived = parseFloat(document.getElementById('totalCashReceived').value);
    const totalCashInvested = parseFloat(document.getElementById('totalCashInvested').value);
    const years = parseInt(document.getElementById('years').value);
    
    // Validate inputs
    if (isNaN(totalCashReceived) || isNaN(totalCashInvested) || isNaN(years)) {
        alert('Please enter valid numbers for all fields');
        return;
    }
    
    if (totalCashInvested === 0) {
        alert('Total cash invested cannot be zero');
        return;
    }
    
    if (years <= 0) {
        alert('Years must be greater than zero');
        return;
    }
    
    const results = calculateEquityMultiple(totalCashReceived, totalCashInvested, years);
    displayEquityMultipleResults(results);
}

function displayEquityMultipleResults(results) {
    const container = document.getElementById('resultsContainer');
    container.style.display = 'block';

    container.innerHTML = `
        <div class="results-header">
            <i class="fas fa-check-circle"></i>
            <h3>Equity Multiple Results</h3>
        </div>
        
        <div class="result-item">
            <div class="result-label">Equity Multiple</div>
            <div class="result-value positive">${formatNumber(results.equityMultiple)}x</div>
        </div>
        
        <div class="result-item">
            <div class="result-label">Annualized Return Equivalent</div>
            <div class="result-value positive">${formatPercent(results.annualizedReturn)}</div>
        </div>
    `;
    
    container.scrollIntoView({ behavior: 'smooth', block: 'nearest' });
}

function executeDebtYield() {
    const solveFor = document.getElementById('solveFor').value;
    const noi = parseFloat(document.getElementById('noi').value);
    const loanAmount = parseFloat(document.getElementById('loanAmount').value);
    
    // Validate inputs
    if (isNaN(noi) || isNaN(loanAmount)) {
        alert('Please enter valid numbers for all fields');
        return;
    }
    
    let result;
    if (solveFor === 'debtYield') {
        if (loanAmount === 0) {
            alert('Loan amount cannot be zero when calculating debt yield');
            return;
        }
        result = calculateDebtYield(noi, loanAmount);
        displaySimpleResult('Debt Yield', formatPercent(result), 'Debt Yield Result');
    } else {
        if (loanAmount === 0) {
            alert('Required debt yield cannot be zero when calculating maximum loan');
            return;
        }
        result = noi / (loanAmount / 100);
        displaySimpleResult('Maximum Loan Amount', formatCurrency(result), 'Maximum Loan Result');
    }
}

function executeBreakEven() {
    const operatingExpenses = parseFloat(document.getElementById('operatingExpenses').value);
    const debtService = parseFloat(document.getElementById('debtService').value);
    const grossPotentialIncome = parseFloat(document.getElementById('grossPotentialIncome').value);
    
    // Validate inputs
    if (isNaN(operatingExpenses) || isNaN(debtService) || isNaN(grossPotentialIncome)) {
        alert('Please enter valid numbers for all fields');
        return;
    }
    
    if (grossPotentialIncome === 0) {
        alert('Gross potential income cannot be zero');
        return;
    }
    
    const result = calculateBreakEven(operatingExpenses, debtService, grossPotentialIncome);
    displaySimpleResult('Break-Even Occupancy', formatPercent(result), 'Break-Even Analysis Result');
}

function executeDSCR() {
    const solveFor = document.getElementById('solveFor').value;
    const noi = parseFloat(document.getElementById('noi').value);
    const annualDebtService = parseFloat(document.getElementById('annualDebtService').value);
    
    // Validate inputs
    if (isNaN(noi) || isNaN(annualDebtService)) {
        alert('Please enter valid numbers for all fields');
        return;
    }
    
    let result;
    if (solveFor === 'dscr') {
        if (annualDebtService === 0) {
            alert('Annual debt service cannot be zero when calculating DSCR');
            return;
        }
        result = calculateDSCR(noi, annualDebtService);
        displaySimpleResult('Debt Service Coverage Ratio (DSCR)', formatNumber(result) + 'x', 'DSCR Result');
    } else {
        if (annualDebtService === 0) {
            alert('Required DSCR cannot be zero when calculating maximum debt service');
            return;
        }
        result = noi / annualDebtService;
        displaySimpleResult('Maximum Annual Debt Service', formatCurrency(result), 'Maximum Debt Service Result');
    }
}

function executeLTV() {
    const solveFor = document.getElementById('solveFor').value;
    const loanAmount = parseFloat(document.getElementById('loanAmount').value);
    const propertyValue = parseFloat(document.getElementById('propertyValue').value);
    
    // Validate inputs
    if (isNaN(loanAmount) || isNaN(propertyValue)) {
        alert('Please enter valid numbers for all fields');
        return;
    }
    
    let result;
    if (solveFor === 'ltv') {
        if (propertyValue === 0) {
            alert('Property value cannot be zero when calculating LTV');
            return;
        }
        result = calculateLTV(loanAmount, propertyValue);
        displaySimpleResult('Loan-to-Value (LTV)', formatPercent(result), 'LTV Result');
    } else if (solveFor === 'requiredEquity') {
        result = propertyValue * (1 - loanAmount / 100);
        displaySimpleResult('Required Equity', formatCurrency(result), 'Required Equity Result');
    } else {
        result = propertyValue * (loanAmount / 100);
        displaySimpleResult('Maximum Loan Amount', formatCurrency(result), 'Maximum Loan Result');
    }
}

function executeDTI() {
    const solveFor = document.getElementById('solveFor').value;
    const monthlyDebtPayments = parseFloat(document.getElementById('monthlyDebtPayments').value);
    const grossMonthlyIncome = parseFloat(document.getElementById('grossMonthlyIncome').value);
    
    // Validate inputs
    if (isNaN(monthlyDebtPayments) || isNaN(grossMonthlyIncome)) {
        alert('Please enter valid numbers for all fields');
        return;
    }
    
    let result;
    if (solveFor === 'dti') {
        if (grossMonthlyIncome === 0) {
            alert('Gross monthly income cannot be zero when calculating DTI');
            return;
        }
        result = calculateDTI(monthlyDebtPayments, grossMonthlyIncome);
        displaySimpleResult('Debt-to-Income (DTI)', formatPercent(result), 'DTI Result');
    } else {
        result = grossMonthlyIncome * (monthlyDebtPayments / 100);
        displaySimpleResult('Maximum Debt Payment', formatCurrency(result), 'Maximum Debt Payment Result');
    }
}

function executeInterestOnly() {
    const principal = parseFloat(document.getElementById('principal').value);
    const annualRate = parseFloat(document.getElementById('annualRate').value);
    const frequency = document.getElementById('frequency').value;
    
    const result = calculateInterestOnly(principal, annualRate, frequency);
    const label = frequency === 'monthly' ? 'Monthly Interest-Only Payment' : 'Annual Interest-Only Payment';
    displaySimpleResult(label, formatCurrency(result), 'Interest-Only Payment Result');
}

function displaySimpleResult(label, value, title) {
    const container = document.getElementById('resultsContainer');
    container.style.display = 'block';

    container.innerHTML = `
        <div class="results-header">
            <i class="fas fa-check-circle"></i>
            <h3>${title}</h3>
        </div>
        
        <div class="result-item">
            <div class="result-label">${label}</div>
            <div class="result-value positive">${value}</div>
        </div>
    `;
    
    container.scrollIntoView({ behavior: 'smooth', block: 'nearest' });
}
