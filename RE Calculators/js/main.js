// Main JavaScript for Calculator UI and Interactions

document.addEventListener('DOMContentLoaded', function() {
    const calculatorSelect = document.getElementById('calculatorSelect');
    const calculatorContainer = document.getElementById('calculatorContainer');
    const resultsContainer = document.getElementById('resultsContainer');

    calculatorSelect.addEventListener('change', function() {
        const selectedCalculator = this.value;
        if (selectedCalculator) {
            loadCalculator(selectedCalculator);
            resultsContainer.style.display = 'none';
        } else {
            showWelcomeMessage();
            resultsContainer.style.display = 'none';
        }
    });

    function showWelcomeMessage() {
        calculatorContainer.innerHTML = `
            <div class="welcome-message">
                <h2>Available Calculators</h2>
                <p>Select a calculator from the dropdown menu above to begin your analysis.</p>
                
                <div class="category-guide">
                    <div class="category-item">
                        <h3>Advanced Analysis</h3>
                        <p>Comprehensive investment analysis tools including discounted cash flow, time value of money, and NPV-IRR calculations for multi-year projections.</p>
                    </div>
                    
                    <div class="category-item">
                        <h3>Loan Analysis</h3>
                        <p>Mortgage amortization schedules and payment calculations to analyze loan structures and debt service requirements.</p>
                    </div>
                    
                    <div class="category-item">
                        <h3>Property Valuation</h3>
                        <p>Quick valuation tools including cap rate, gross rent multiplier, and price per square foot calculations for property assessment.</p>
                    </div>
                    
                    <div class="category-item">
                        <h3>Income & Cash Flow</h3>
                        <p>Calculate net operating income, cash flow, and operating expense ratios to evaluate property performance.</p>
                    </div>
                    
                    <div class="category-item">
                        <h3>Return Metrics</h3>
                        <p>Measure investment performance with cash-on-cash return, ROI, IRR, NPV, and equity multiple calculations.</p>
                    </div>
                    
                    <div class="category-item">
                        <h3>Lender Metrics</h3>
                        <p>Underwriting and qualification tools including debt yield, DSCR, loan-to-value, and debt-to-income ratios.</p>
                    </div>
                    
                    <div class="category-item">
                        <h3>Risk Analysis</h3>
                        <p>Break-even analysis to determine minimum occupancy levels and assess operational risk tolerance.</p>
                    </div>
                    
                    <div class="category-item">
                        <h3>Statistical & Mathematical</h3>
                        <p>Basic statistical functions, mathematical operations, and capital accumulation modeling for supporting analysis.</p>
                    </div>
                </div>
            </div>
        `;
    }

    function loadCalculator(type) {
        const calculatorForms = {
            'dcf': createDCFForm,
            'tvm': createTVMForm,
            'npv-irr-annual': createNPVIRRAnnualForm,
            'npv-irr-annuities': createNPVIRRAnnuitiesForm,
            'mortgage-amortization': createMortgageAmortizationForm,
            'mortgage-annual': createMortgageAnnualForm,
            'statistics': createStatisticsForm,
            'math': createMathForm,
            'capital-accumulation': createCapitalAccumulationForm,
            'cap-rate': createCapRateForm,
            'cash-flow': createCashFlowForm,
            'coc': createCoCForm,
            'roi': createROIForm,
            'grm': createGRMForm,
            'price-per-sf': createPricePerSFForm,
            'noi': createNOIForm,
            'oer': createOERForm,
            'irr': createIRRForm,
            'npv': createNPVForm,
            'equity-multiple': createEquityMultipleForm,
            'debt-yield': createDebtYieldForm,
            'break-even': createBreakEvenForm,
            'dscr': createDSCRForm,
            'ltv': createLTVForm,
            'dti': createDTIForm,
            'interest-only': createInterestOnlyForm
        };

        const formCreator = calculatorForms[type];
        if (formCreator) {
            calculatorContainer.innerHTML = formCreator();
            attachCalculateListener(type);
        }
    }

    function attachCalculateListener(type) {
        const form = document.getElementById('calculatorForm');
        if (form) {
            form.addEventListener('submit', function(e) {
                e.preventDefault();
                executeCalculation(type);
            });
        }
        
        // Add TVM button listeners
        if (type === 'tvm') {
            const solveButtons = document.querySelectorAll('.btn-tvm-solve');
            const solveForInput = document.getElementById('solveFor');
            
            solveButtons.forEach(button => {
                button.addEventListener('click', function() {
                    // Remove active class from all buttons
                    solveButtons.forEach(btn => btn.classList.remove('active'));
                    // Add active class to clicked button
                    this.classList.add('active');
                    // Set the solve for value
                    solveForInput.value = this.getAttribute('data-solve');
                });
            });
        }
    }

    function executeCalculation(type) {
        const calculationFunctions = {
            'dcf': executeDCF,
            'tvm': executeTVM,
            'npv-irr-annual': executeNPVIRRAnnual,
            'npv-irr-annuities': executeNPVIRRAnnuities,
            'mortgage-amortization': executeMortgageAmortization,
            'mortgage-annual': executeMortgageAnnual,
            'statistics': executeStatistics,
            'math': executeMath,
            'capital-accumulation': executeCapitalAccumulation,
            'cap-rate': executeCapRate,
            'cash-flow': executeCashFlow,
            'coc': executeCoC,
            'roi': executeROI,
            'grm': executeGRM,
            'price-per-sf': executePricePerSF,
            'noi': executeNOI,
            'oer': executeOER,
            'irr': executeIRR,
            'npv': executeNPV,
            'equity-multiple': executeEquityMultiple,
            'debt-yield': executeDebtYield,
            'break-even': executeBreakEven,
            'dscr': executeDSCR,
            'ltv': executeLTV,
            'dti': executeDTI,
            'interest-only': executeInterestOnly
        };

        const executor = calculationFunctions[type];
        if (executor) {
            executor();
        }
    }

    // ===== FORM CREATORS =====

    function createDCFForm() {
        return `
            <div class="calculator-form">
                <div class="calculator-header">
                    <h2><i class="fas fa-chart-line"></i> Before-Tax 5-Year Discounted Cash Flow Analysis</h2>
                    <p>5-Year Master DCF Workbook | Acquisition: Dec 31, Year 0 | Operations: Years 1-5 | Disposition: Jan 1, Year 6</p>
                </div>
                <form id="calculatorForm">
                    <div class="form-group">
                        <label><i class="fas fa-dollar-sign"></i> Initial Investment (Acquisition Cost)</label>
                        <input type="number" id="initialInvestment" step="0.01" required>
                        <span class="input-help">Total acquisition cost at December 31, Year 0</span>
                    </div>
                    
                    <h3 style="margin-top: 30px; color: #1a365d; border-bottom: 2px solid #e2e8f0; padding-bottom: 10px;">Income Projections</h3>
                    <div class="form-row">
                        <div class="form-group">
                            <label><i class="fas fa-money-bill-wave"></i> Year 1 Potential Rental Income</label>
                            <input type="number" id="year1PotentialIncome" step="0.01" required>
                            <span class="input-help">Base rental income for Year 1</span>
                        </div>
                        <div class="form-group">
                            <label><i class="fas fa-percentage"></i> Vacancy/Credit Loss Rate (%)</label>
                            <input type="number" id="vacancyRate" step="0.01" value="7" required>
                            <span class="input-help">Applied annually to potential income</span>
                        </div>
                    </div>
                    <div class="form-group">
                        <label><i class="fas fa-arrow-up"></i> Annual Rent Escalation (%)</label>
                        <input type="number" id="rentEscalation" step="0.01" value="3" required>
                        <span class="input-help">Compound growth rate starting Year 2</span>
                    </div>
                    
                    <h3 style="margin-top: 30px; color: #1a365d; border-bottom: 2px solid #e2e8f0; padding-bottom: 10px;">Operating Expenses</h3>
                    <div class="form-row">
                        <div class="form-group">
                            <label><i class="fas fa-receipt"></i> Year 1 Operating Expenses</label>
                            <input type="number" id="year1Expenses" step="0.01" required>
                            <span class="input-help">Total operating expenses for Year 1</span>
                        </div>
                        <div class="form-group">
                            <label><i class="fas fa-arrow-up"></i> Annual Expense Escalation (%)</label>
                            <input type="number" id="expenseEscalation" step="0.01" value="2" required>
                            <span class="input-help">Compound growth rate starting Year 2</span>
                        </div>
                    </div>
                    
                    <h3 style="margin-top: 30px; color: #1a365d; border-bottom: 2px solid #e2e8f0; padding-bottom: 10px;">Debt Service</h3>
                    <div class="form-group">
                        <label><i class="fas fa-hand-holding-usd"></i> Annual Debt Service</label>
                        <input type="number" id="annualDebtService" step="0.01" value="0" required>
                        <span class="input-help">Total annual mortgage payments (enter 0 for debt-free scenario)</span>
                    </div>
                    
                    <h3 style="margin-top: 30px; color: #1a365d; border-bottom: 2px solid #e2e8f0; padding-bottom: 10px;">Disposition Analysis (January 1, Year 6)</h3>
                    <div class="form-row">
                        <div class="form-group">
                            <label><i class="fas fa-percentage"></i> Disposition Cap Rate (%)</label>
                            <input type="number" id="dispositionCapRate" step="0.01" value="7" required>
                            <span class="input-help">Terminal cap rate for sale price calculation</span>
                        </div>
                        <div class="form-group">
                            <label><i class="fas fa-percentage"></i> Sale Expense (%)</label>
                            <input type="number" id="saleExpensePercent" step="0.01" value="7" required>
                            <span class="input-help">Percentage of gross sale price</span>
                        </div>
                    </div>
                    
                    <h3 style="margin-top: 30px; color: #1a365d; border-bottom: 2px solid #e2e8f0; padding-bottom: 10px;">Return Analysis</h3>
                    <div class="form-group">
                        <label><i class="fas fa-percentage"></i> Discount Rate (%) for NPV</label>
                        <input type="number" id="discountRate" step="0.01" value="10" required>
                        <span class="input-help">Required rate of return for NPV calculation</span>
                    </div>
                    
                    <div class="button-group">
                        <button type="submit" class="btn btn-primary">
                            <i class="fas fa-calculator"></i> Calculate Before-Tax DCF
                        </button>
                        <button type="reset" class="btn btn-secondary">
                            <i class="fas fa-redo"></i> Reset
                        </button>
                    </div>
                </form>
            </div>
        `;
    }

    function createTVMForm() {
        return `
            <div class="calculator-form">
                <div class="calculator-header">
                    <h2><i class="fas fa-clock"></i> Time Value of Money Calculations</h2>
                    <p>Solve for any variable when the other four are known</p>
                </div>
                <form id="calculatorForm">
                    <div style="background: #e8f4f8; padding: 20px; border-radius: 8px; margin-bottom: 30px;">
                        <h3 style="color: #1a365d; margin-bottom: 15px; font-size: 1.1rem;">Input</h3>
                        <div style="background: #fff3cd; padding: 10px; border-radius: 4px; margin-bottom: 15px;">
                            <p style="margin: 0; font-size: 0.85rem; color: #856404;">
                                <strong>Important:</strong> Enter cash outflows as negative (-), cash inflows as positive (+). 
                                Enter 4 of the 5 values, then click the button for the value you want to calculate.
                            </p>
                        </div>
                        <div class="form-row">
                            <div class="form-group">
                                <label><strong>YEARS</strong></label>
                                <input type="number" id="n" step="0.01" placeholder="e.g., 5">
                                <span class="input-help">Number of years (optional if N is entered)</span>
                            </div>
                            <div class="form-group">
                                <label><strong>P/YR</strong></label>
                                <input type="number" id="pyr" value="1" required>
                                <span class="input-help">Payments per year (12=monthly, 1=annual)</span>
                            </div>
                        </div>
                        <div class="form-row">
                            <div class="form-group">
                                <label><strong>N</strong></label>
                                <input type="number" id="n_periods" step="0.01" placeholder="e.g., 60">
                                <span class="input-help">Total periods (calculated from YEARS × P/YR)</span>
                            </div>
                            <div class="form-group">
                                <label><strong>I/YR</strong></label>
                                <input type="number" id="iyr" step="0.01" placeholder="e.g., 5.5">
                                <span class="input-help">Annual interest rate % (not decimal)</span>
                            </div>
                        </div>
                        <div class="form-row">
                            <div class="form-group">
                                <label><strong>PV</strong></label>
                                <input type="number" id="pv" step="0.01" placeholder="e.g., -350000">
                                <span class="input-help">Present Value (negative for cash outflow)</span>
                            </div>
                            <div class="form-group">
                                <label><strong>PMT</strong></label>
                                <input type="number" id="pmt" step="0.01" placeholder="e.g., -369250">
                                <span class="input-help">Payment amount (negative for payments made)</span>
                            </div>
                        </div>
                        <div class="form-row">
                            <div class="form-group">
                                <label><strong>FV</strong></label>
                                <input type="number" id="fv" step="0.01" placeholder="e.g., 0">
                                <span class="input-help">Future Value (positive for cash received)</span>
                            </div>
                            <div class="form-group">
                                <label><strong>Beg 1/End 0</strong></label>
                                <select id="mode" required>
                                    <option value="0">End of Period (0)</option>
                                    <option value="1">Beginning of Period (1)</option>
                                </select>
                                <span class="input-help">When payments occur</span>
                            </div>
                        </div>
                    </div>
                    
                    <div style="background: #fff; padding: 20px; border-radius: 8px; margin-bottom: 20px; text-align: center;">
                        <h3 style="color: #1a365d; margin-bottom: 15px;">Solve For</h3>
                        <div style="display: flex; gap: 10px; justify-content: center; flex-wrap: wrap;">
                            <button type="button" class="btn-tvm-solve" data-solve="N">N</button>
                            <button type="button" class="btn-tvm-solve" data-solve="I/YR">I/YR</button>
                            <button type="button" class="btn-tvm-solve" data-solve="PV">PV</button>
                            <button type="button" class="btn-tvm-solve" data-solve="PMT">PMT</button>
                            <button type="button" class="btn-tvm-solve" data-solve="FV">FV</button>
                        </div>
                        <input type="hidden" id="solveFor" value="FV">
                    </div>
                    
                    <div class="button-group">
                        <button type="submit" class="btn btn-primary">
                            <i class="fas fa-calculator"></i> Calculate
                        </button>
                        <button type="reset" class="btn btn-secondary">
                            <i class="fas fa-redo"></i> Clear and Reset
                        </button>
                    </div>
                </form>
            </div>
        `;
    }

    function createNPVIRRAnnualForm() {
        return `
            <div class="calculator-form">
                <div class="calculator-header">
                    <h2><i class="fas fa-chart-bar"></i> Annual NPV and IRR Calculations</h2>
                    <p>Enter annual cash flows to calculate Net Present Value and Internal Rate of Return</p>
                </div>
                <form id="calculatorForm">
                    <div style="background: #e8f4f8; padding: 20px; border-radius: 8px; margin-bottom: 20px;">
                        <div class="form-row">
                            <div class="form-group">
                                <label><strong>Holding Period (Years)</strong></label>
                                <input type="number" id="holdingPeriod" min="1" max="20" value="10" required>
                            </div>
                        </div>
                    </div>
                    
                    <div style="background: white; border: 2px solid #b0bec5; border-radius: 8px; overflow: hidden; margin-bottom: 20px;">
                        <table class="cash-flow-table">
                            <thead>
                                <tr style="background: #90caf9;">
                                    <th style="padding: 12px; text-align: center; font-weight: 600;">EOY</th>
                                    <th style="padding: 12px; text-align: center; font-weight: 600;">Cash Flows</th>
                                    <th style="padding: 12px; text-align: center; font-weight: 600;">+</th>
                                    <th style="padding: 12px; text-align: center; font-weight: 600;">Sale Proceeds</th>
                                </tr>
                            </thead>
                            <tbody id="cashFlowRows">
                                <tr>
                                    <td class="cf-label">0</td>
                                    <td><input type="number" step="0.01" id="cf_0" placeholder="Initial Investment (negative)" required></td>
                                    <td></td>
                                    <td style="background: #f5f5f5;"></td>
                                </tr>
                                <tr>
                                    <td class="cf-label">1</td>
                                    <td><input type="number" step="0.01" id="cf_1" placeholder="Year 1 cash flow"></td>
                                    <td></td>
                                    <td style="background: #f5f5f5;"></td>
                                </tr>
                                <tr>
                                    <td class="cf-label">2</td>
                                    <td><input type="number" step="0.01" id="cf_2" placeholder="Year 2 cash flow"></td>
                                    <td></td>
                                    <td style="background: #f5f5f5;"></td>
                                </tr>
                                <tr>
                                    <td class="cf-label">3</td>
                                    <td><input type="number" step="0.01" id="cf_3" placeholder="Year 3 cash flow"></td>
                                    <td></td>
                                    <td style="background: #f5f5f5;"></td>
                                </tr>
                                <tr>
                                    <td class="cf-label">4</td>
                                    <td><input type="number" step="0.01" id="cf_4" placeholder="Year 4 cash flow"></td>
                                    <td></td>
                                    <td style="background: #f5f5f5;"></td>
                                </tr>
                                <tr>
                                    <td class="cf-label">5</td>
                                    <td><input type="number" step="0.01" id="cf_5" placeholder="Year 5 cash flow"></td>
                                    <td></td>
                                    <td style="background: #f5f5f5;"></td>
                                </tr>
                                <tr>
                                    <td class="cf-label">6</td>
                                    <td><input type="number" step="0.01" id="cf_6" placeholder="Year 6 cash flow"></td>
                                    <td></td>
                                    <td style="background: #f5f5f5;"></td>
                                </tr>
                                <tr>
                                    <td class="cf-label">7</td>
                                    <td><input type="number" step="0.01" id="cf_7" placeholder="Year 7 cash flow"></td>
                                    <td></td>
                                    <td style="background: #f5f5f5;"></td>
                                </tr>
                                <tr>
                                    <td class="cf-label">8</td>
                                    <td><input type="number" step="0.01" id="cf_8" placeholder="Year 8 cash flow"></td>
                                    <td></td>
                                    <td style="background: #f5f5f5;"></td>
                                </tr>
                                <tr>
                                    <td class="cf-label">9</td>
                                    <td><input type="number" step="0.01" id="cf_9" placeholder="Year 9 cash flow"></td>
                                    <td></td>
                                    <td style="background: #f5f5f5;"></td>
                                </tr>
                                <tr>
                                    <td class="cf-label">10</td>
                                    <td><input type="number" step="0.01" id="cf_10" placeholder="Year 10 cash flow"></td>
                                    <td style="font-size: 1.2rem;">+</td>
                                    <td><input type="number" step="0.01" id="saleProceeds" placeholder="Sale proceeds"></td>
                                </tr>
                            </tbody>
                        </table>
                    </div>
                    
                    <div style="background: #c8e6c9; padding: 20px; border-radius: 8px; margin-bottom: 20px;">
                        <div class="form-group">
                            <label><strong>NPV Discount Rate (%)</strong></label>
                            <input type="number" id="discountRate" step="0.01" placeholder="Enter discount rate" required>
                        </div>
                    </div>
                    
                    <div class="button-group">
                        <button type="submit" class="btn btn-primary">
                            <i class="fas fa-calculator"></i> Calculate NPV & IRR
                        </button>
                        <button type="reset" class="btn btn-secondary">
                            <i class="fas fa-redo"></i> Clear and Reset
                        </button>
                    </div>
                </form>
            </div>
        `;
    }

    function createNPVIRRAnnuitiesForm() {
        return `
            <div class="calculator-form">
                <div class="calculator-header">
                    <h2><i class="fas fa-stream"></i> Annuities NPV and IRR Calculations</h2>
                    <p>Calculate present value, future value, and returns for regular payment streams</p>
                </div>
                <form id="calculatorForm">
                    <div style="background: white; border: 2px solid #b0bec5; border-radius: 8px; overflow: hidden; margin-bottom: 20px;">
                        <table class="cash-flow-table" style="width: 100%;">
                            <thead>
                                <tr style="background: #90caf9;">
                                    <th style="padding: 12px; text-align: left; font-weight: 600;">Cash Flows</th>
                                    <th style="padding: 12px; text-align: center; font-weight: 600;">Amount</th>
                                    <th style="padding: 12px; text-align: center; font-weight: 600;"># of Times</th>
                                </tr>
                            </thead>
                            <tbody>
                                <tr>
                                    <td class="cf-label">CF 0</td>
                                    <td><input type="number" step="0.01" id="cf0" placeholder="Initial cash flow"></td>
                                    <td style="text-align: center; background: #f5f5f5;">1</td>
                                </tr>
                                <tr>
                                    <td class="cf-label">CF 1</td>
                                    <td><input type="number" step="0.01" id="payment" placeholder="Regular payment" required></td>
                                    <td><input type="number" step="1" id="periods" placeholder="Number" required></td>
                                </tr>
                            </tbody>
                        </table>
                    </div>
                    
                    <div style="background: #e8f4f8; padding: 20px; border-radius: 8px; margin-bottom: 20px;">
                        <div class="form-group">
                            <label><strong>Periods Per Year</strong></label>
                            <input type="number" id="periodsPerYear" value="1" required>
                            <span class="input-help">12 for monthly, 1 for annual</span>
                        </div>
                    </div>
                    
                    <div style="background: #c8e6c9; padding: 20px; border-radius: 8px; margin-bottom: 20px;">
                        <div class="form-row">
                            <div class="form-group">
                                <label><strong>NPV Discount Rate (%)</strong></label>
                                <input type="number" id="rate" step="0.01" placeholder="Discount rate" required>
                            </div>
                            <div class="form-group">
                                <label><strong>Payment Timing</strong></label>
                                <select id="timing" required style="padding: 12px;">
                                    <option value="0">End of Period</option>
                                    <option value="1">Beginning of Period</option>
                                </select>
                            </div>
                        </div>
                    </div>
                    
                    <div class="button-group">
                        <button type="submit" class="btn btn-primary">
                            <i class="fas fa-calculator"></i> Calculate
                        </button>
                        <button type="reset" class="btn btn-secondary">
                            <i class="fas fa-redo"></i> Clear and Reset
                        </button>
                    </div>
                </form>
            </div>
        `;
    }

    function createMortgageAmortizationForm() {
        return `
            <div class="calculator-form">
                <div class="calculator-header">
                    <h2><i class="fas fa-home"></i> Mortgage Periodic Amortization Schedule</h2>
                    <p>Period-by-period breakdown of loan payments</p>
                </div>
                <form id="calculatorForm">
                    <div class="form-row">
                        <div class="form-group">
                            <label><i class="fas fa-dollar-sign"></i> Loan Amount</label>
                            <input type="number" id="loanAmount" step="0.01" required>
                        </div>
                        <div class="form-group">
                            <label><i class="fas fa-percentage"></i> Annual Interest Rate (%)</label>
                            <input type="number" id="annualRate" step="0.01" required>
                        </div>
                    </div>
                    <div class="form-row">
                        <div class="form-group">
                            <label><i class="fas fa-calendar"></i> Loan Term (Years)</label>
                            <input type="number" id="years" value="30" required>
                        </div>
                        <div class="form-group">
                            <label><i class="fas fa-calendar-check"></i> Payments Per Year</label>
                            <input type="number" id="paymentsPerYear" value="12" required>
                        </div>
                    </div>
                    <div class="button-group">
                        <button type="submit" class="btn btn-primary">
                            <i class="fas fa-calculator"></i> Generate Schedule
                        </button>
                        <button type="reset" class="btn btn-secondary">
                            <i class="fas fa-redo"></i> Reset
                        </button>
                    </div>
                </form>
            </div>
        `;
    }

    function createMortgageAnnualForm() {
        return `
            <div class="calculator-form">
                <div class="calculator-header">
                    <h2><i class="fas fa-calendar-alt"></i> Mortgage Amortization Annual Summary</h2>
                    <p>Annual summary of loan payments and balances</p>
                </div>
                <form id="calculatorForm">
                    <div class="form-row">
                        <div class="form-group">
                            <label><i class="fas fa-dollar-sign"></i> Loan Amount</label>
                            <input type="number" id="loanAmount" step="0.01" required>
                        </div>
                        <div class="form-group">
                            <label><i class="fas fa-percentage"></i> Annual Interest Rate (%)</label>
                            <input type="number" id="annualRate" step="0.01" required>
                        </div>
                    </div>
                    <div class="form-group">
                        <label><i class="fas fa-calendar"></i> Loan Term (Years)</label>
                        <input type="number" id="years" value="30" required>
                    </div>
                    <div class="button-group">
                        <button type="submit" class="btn btn-primary">
                            <i class="fas fa-calculator"></i> Generate Annual Summary
                        </button>
                        <button type="reset" class="btn btn-secondary">
                            <i class="fas fa-redo"></i> Reset
                        </button>
                    </div>
                </form>
            </div>
        `;
    }

    function createStatisticsForm() {
        return `
            <div class="calculator-form">
                <div class="calculator-header">
                    <h2><i class="fas fa-chart-pie"></i> Basic Statistical Functions</h2>
                    <p>Calculate mean, median, and standard deviation</p>
                </div>
                <form id="calculatorForm">
                    <div class="form-group">
                        <label><i class="fas fa-list-ol"></i> Data Points (Comma-separated)</label>
                        <textarea id="dataPoints" rows="4" placeholder="Example: 100, 150, 200, 175, 225, 300" required></textarea>
                        <span class="input-help">Enter numbers separated by commas</span>
                    </div>
                    <div class="button-group">
                        <button type="submit" class="btn btn-primary">
                            <i class="fas fa-calculator"></i> Calculate Statistics
                        </button>
                        <button type="reset" class="btn btn-secondary">
                            <i class="fas fa-redo"></i> Reset
                        </button>
                    </div>
                </form>
            </div>
        `;
    }

    function createMathForm() {
        return `
            <div class="calculator-form">
                <div class="calculator-header">
                    <h2><i class="fas fa-calculator"></i> Basic Math Functions</h2>
                    <p>Perform arithmetic and percentage calculations</p>
                </div>
                <form id="calculatorForm">
                    <div class="form-group">
                        <label><i class="fas fa-function"></i> Operation</label>
                        <select id="operation" required>
                            <option value="add">Add</option>
                            <option value="subtract">Subtract</option>
                            <option value="multiply">Multiply</option>
                            <option value="divide">Divide</option>
                            <option value="addPercent">Add Percentage</option>
                            <option value="subtractPercent">Subtract Percentage</option>
                            <option value="percentChange">Percentage Change</option>
                            <option value="percentOfTotal">Percentage of Total</option>
                            <option value="compoundGrowth">Compound Growth Rate</option>
                        </select>
                    </div>
                    <div class="form-row">
                        <div class="form-group">
                            <label><i class="fas fa-sort-numeric-up"></i> Value A</label>
                            <input type="number" id="valueA" step="0.01" required>
                        </div>
                        <div class="form-group">
                            <label><i class="fas fa-sort-numeric-up"></i> Value B</label>
                            <input type="number" id="valueB" step="0.01">
                        </div>
                    </div>
                    <div class="form-group">
                        <label><i class="fas fa-percentage"></i> Percentage (if applicable)</label>
                        <input type="number" id="percentage" step="0.01">
                    </div>
                    <div class="form-group">
                        <label><i class="fas fa-calendar"></i> Years (for compound growth)</label>
                        <input type="number" id="mathYears" step="1">
                    </div>
                    <div class="button-group">
                        <button type="submit" class="btn btn-primary">
                            <i class="fas fa-calculator"></i> Calculate
                        </button>
                        <button type="reset" class="btn btn-secondary">
                            <i class="fas fa-redo"></i> Reset
                        </button>
                    </div>
                </form>
            </div>
        `;
    }

    function createCapitalAccumulationForm() {
        return `
            <div class="calculator-form">
                <div class="calculator-header">
                    <h2><i class="fas fa-piggy-bank"></i> Capital Accumulation Calculator</h2>
                    <p>Model capital growth through regular investments</p>
                </div>
                <form id="calculatorForm">
                    <div class="form-row">
                        <div class="form-group">
                            <label><i class="fas fa-dollar-sign"></i> Initial Investment</label>
                            <input type="number" id="initialInvestment" step="0.01" required>
                        </div>
                        <div class="form-group">
                            <label><i class="fas fa-money-bill-wave"></i> Regular Contribution</label>
                            <input type="number" id="regularContribution" step="0.01" required>
                        </div>
                    </div>
                    <div class="form-row">
                        <div class="form-group">
                            <label><i class="fas fa-percentage"></i> Annual Return (%)</label>
                            <input type="number" id="annualReturn" step="0.01" required>
                        </div>
                        <div class="form-group">
                            <label><i class="fas fa-calendar"></i> Years</label>
                            <input type="number" id="years" required>
                        </div>
                    </div>
                    <div class="form-group">
                        <label><i class="fas fa-redo"></i> Contribution Frequency (per year)</label>
                        <input type="number" id="contributionFrequency" value="12" required>
                    </div>
                    <div class="button-group">
                        <button type="submit" class="btn btn-primary">
                            <i class="fas fa-calculator"></i> Calculate Accumulation
                        </button>
                        <button type="reset" class="btn btn-secondary">
                            <i class="fas fa-redo"></i> Reset
                        </button>
                    </div>
                </form>
            </div>
        `;
    }

    function createCapRateForm() {
        return `
            <div class="calculator-form">
                <div class="calculator-header">
                    <h2><i class="fas fa-percentage"></i> Cap Rate Calculator</h2>
                    <p>Calculate capitalization rate or property value</p>
                </div>
                <form id="calculatorForm">
                    <div class="form-group">
                        <label><i class="fas fa-question-circle"></i> Solve For</label>
                        <select id="solveFor" required>
                            <option value="capRate">Cap Rate</option>
                            <option value="propertyValue">Property Value</option>
                        </select>
                    </div>
                    <div class="form-row">
                        <div class="form-group">
                            <label><i class="fas fa-dollar-sign"></i> Net Operating Income (NOI)</label>
                            <input type="number" id="noi" step="0.01" required>
                        </div>
                        <div class="form-group">
                            <label><i class="fas fa-building"></i> Property Value or Cap Rate</label>
                            <input type="number" id="propertyValue" step="0.01" required>
                            <span class="input-help">Enter property value or cap rate % depending on what you're solving for</span>
                        </div>
                    </div>
                    <div class="button-group">
                        <button type="submit" class="btn btn-primary">
                            <i class="fas fa-calculator"></i> Calculate
                        </button>
                        <button type="reset" class="btn btn-secondary">
                            <i class="fas fa-redo"></i> Reset
                        </button>
                    </div>
                </form>
            </div>
        `;
    }

    function createCashFlowForm() {
        return `
            <div class="calculator-form">
                <div class="calculator-header">
                    <h2><i class="fas fa-money-bill-wave"></i> Cash Flow Calculator</h2>
                    <p>Calculate before-tax cash flow from property operations</p>
                </div>
                <form id="calculatorForm">
                    <div class="form-row">
                        <div class="form-group">
                            <label><i class="fas fa-dollar-sign"></i> Gross Potential Income</label>
                            <input type="number" id="grossIncome" step="0.01" required>
                        </div>
                        <div class="form-group">
                            <label><i class="fas fa-percentage"></i> Vacancy Rate (%)</label>
                            <input type="number" id="vacancyRate" step="0.01" value="5" required>
                        </div>
                    </div>
                    <div class="form-row">
                        <div class="form-group">
                            <label><i class="fas fa-plus-circle"></i> Other Income</label>
                            <input type="number" id="otherIncome" step="0.01" value="0" required>
                        </div>
                        <div class="form-group">
                            <label><i class="fas fa-receipt"></i> Operating Expenses</label>
                            <input type="number" id="operatingExpenses" step="0.01" required>
                        </div>
                    </div>
                    <div class="form-group">
                        <label><i class="fas fa-hand-holding-usd"></i> Annual Debt Service</label>
                        <input type="number" id="debtService" step="0.01" required>
                    </div>
                    <div class="button-group">
                        <button type="submit" class="btn btn-primary">
                            <i class="fas fa-calculator"></i> Calculate Cash Flow
                        </button>
                        <button type="reset" class="btn btn-secondary">
                            <i class="fas fa-redo"></i> Reset
                        </button>
                    </div>
                </form>
            </div>
        `;
    }

    function createCoCForm() {
        return `
            <div class="calculator-form">
                <div class="calculator-header">
                    <h2><i class="fas fa-percent"></i> Cash-on-Cash Return Calculator</h2>
                    <p>Measure annual return on cash invested</p>
                </div>
                <form id="calculatorForm">
                    <div class="form-row">
                        <div class="form-group">
                            <label><i class="fas fa-money-bill-wave"></i> Annual Before-Tax Cash Flow</label>
                            <input type="number" id="annualCashFlow" step="0.01" required>
                        </div>
                        <div class="form-group">
                            <label><i class="fas fa-dollar-sign"></i> Total Cash Invested</label>
                            <input type="number" id="totalCashInvested" step="0.01" required>
                            <span class="input-help">Down payment + closing costs + improvements</span>
                        </div>
                    </div>
                    <div class="button-group">
                        <button type="submit" class="btn btn-primary">
                            <i class="fas fa-calculator"></i> Calculate CoC Return
                        </button>
                        <button type="reset" class="btn btn-secondary">
                            <i class="fas fa-redo"></i> Reset
                        </button>
                    </div>
                </form>
            </div>
        `;
    }

    function createROIForm() {
        return `
            <div class="calculator-form">
                <div class="calculator-header">
                    <h2><i class="fas fa-chart-line"></i> Return on Investment (ROI) Calculator</h2>
                    <p>Calculate total and annualized ROI</p>
                </div>
                <form id="calculatorForm">
                    <div class="form-row">
                        <div class="form-group">
                            <label><i class="fas fa-dollar-sign"></i> Total Return</label>
                            <input type="number" id="totalReturn" step="0.01" required>
                            <span class="input-help">Cash flows + appreciation + equity buildup</span>
                        </div>
                        <div class="form-group">
                            <label><i class="fas fa-dollar-sign"></i> Total Investment</label>
                            <input type="number" id="totalInvestment" step="0.01" required>
                        </div>
                    </div>
                    <div class="form-group">
                        <label><i class="fas fa-calendar"></i> Holding Period (Years)</label>
                        <input type="number" id="years" step="1" required>
                    </div>
                    <div class="button-group">
                        <button type="submit" class="btn btn-primary">
                            <i class="fas fa-calculator"></i> Calculate ROI
                        </button>
                        <button type="reset" class="btn btn-secondary">
                            <i class="fas fa-redo"></i> Reset
                        </button>
                    </div>
                </form>
            </div>
        `;
    }

    function createGRMForm() {
        return `
            <div class="calculator-form">
                <div class="calculator-header">
                    <h2><i class="fas fa-building"></i> Gross Rent Multiplier (GRM) Calculator</h2>
                    <p>Quick valuation based on gross rental income</p>
                </div>
                <form id="calculatorForm">
                    <div class="form-group">
                        <label><i class="fas fa-question-circle"></i> Solve For</label>
                        <select id="solveFor" required>
                            <option value="grm">Gross Rent Multiplier</option>
                            <option value="propertyValue">Property Value</option>
                        </select>
                    </div>
                    <div class="form-row">
                        <div class="form-group">
                            <label><i class="fas fa-dollar-sign"></i> Property Value or GRM</label>
                            <input type="number" id="propertyValue" step="0.01" required>
                        </div>
                        <div class="form-group">
                            <label><i class="fas fa-money-bill-wave"></i> Gross Annual Rent</label>
                            <input type="number" id="grossAnnualRent" step="0.01" required>
                        </div>
                    </div>
                    <div class="button-group">
                        <button type="submit" class="btn btn-primary">
                            <i class="fas fa-calculator"></i> Calculate
                        </button>
                        <button type="reset" class="btn btn-secondary">
                            <i class="fas fa-redo"></i> Reset
                        </button>
                    </div>
                </form>
            </div>
        `;
    }

    function createPricePerSFForm() {
        return `
            <div class="calculator-form">
                <div class="calculator-header">
                    <h2><i class="fas fa-ruler-combined"></i> Price Per Square Foot Calculator</h2>
                    <p>Standardize property pricing for comparison</p>
                </div>
                <form id="calculatorForm">
                    <div class="form-group">
                        <label><i class="fas fa-question-circle"></i> Solve For</label>
                        <select id="solveFor" required>
                            <option value="pricePerSF">Price Per Square Foot</option>
                            <option value="propertyValue">Property Value</option>
                        </select>
                    </div>
                    <div class="form-row">
                        <div class="form-group">
                            <label><i class="fas fa-dollar-sign"></i> Property Value or Price/SF</label>
                            <input type="number" id="propertyValue" step="0.01" required>
                        </div>
                        <div class="form-group">
                            <label><i class="fas fa-expand"></i> Square Footage</label>
                            <input type="number" id="squareFootage" step="0.01" required>
                        </div>
                    </div>
                    <div class="button-group">
                        <button type="submit" class="btn btn-primary">
                            <i class="fas fa-calculator"></i> Calculate
                        </button>
                        <button type="reset" class="btn btn-secondary">
                            <i class="fas fa-redo"></i> Reset
                        </button>
                    </div>
                </form>
            </div>
        `;
    }

    function createNOIForm() {
        return `
            <div class="calculator-form">
                <div class="calculator-header">
                    <h2><i class="fas fa-file-invoice-dollar"></i> Net Operating Income (NOI) Calculator</h2>
                    <p>Calculate income available after operating expenses</p>
                </div>
                <form id="calculatorForm">
                    <div class="form-row">
                        <div class="form-group">
                            <label><i class="fas fa-dollar-sign"></i> Base Rent</label>
                            <input type="number" id="baseRent" step="0.01" required>
                        </div>
                        <div class="form-group">
                            <label><i class="fas fa-arrow-up"></i> Escalations</label>
                            <input type="number" id="escalations" step="0.01" value="0" required>
                        </div>
                    </div>
                    <div class="form-row">
                        <div class="form-group">
                            <label><i class="fas fa-percentage"></i> Percentage Rent</label>
                            <input type="number" id="percentageRent" step="0.01" value="0" required>
                        </div>
                        <div class="form-group">
                            <label><i class="fas fa-file-invoice"></i> Expense Reimbursements</label>
                            <input type="number" id="expenseReimbursements" step="0.01" value="0" required>
                        </div>
                    </div>
                    <div class="form-row">
                        <div class="form-group">
                            <label><i class="fas fa-minus-circle"></i> Physical Vacancy</label>
                            <input type="number" id="physicalVacancy" step="0.01" value="0" required>
                        </div>
                        <div class="form-group">
                            <label><i class="fas fa-minus-circle"></i> Economic Vacancy</label>
                            <input type="number" id="economicVacancy" step="0.01" value="0" required>
                        </div>
                    </div>
                    <div class="form-row">
                        <div class="form-group">
                            <label><i class="fas fa-minus-circle"></i> Collection Loss</label>
                            <input type="number" id="collectionLoss" step="0.01" value="0" required>
                        </div>
                        <div class="form-group">
                            <label><i class="fas fa-plus-circle"></i> Other Income</label>
                            <input type="number" id="otherIncome" step="0.01" value="0" required>
                        </div>
                    </div>
                    <div class="form-group">
                        <label><i class="fas fa-receipt"></i> Operating Expenses</label>
                        <input type="number" id="operatingExpenses" step="0.01" required>
                    </div>
                    <div class="button-group">
                        <button type="submit" class="btn btn-primary">
                            <i class="fas fa-calculator"></i> Calculate NOI
                        </button>
                        <button type="reset" class="btn btn-secondary">
                            <i class="fas fa-redo"></i> Reset
                        </button>
                    </div>
                </form>
            </div>
        `;
    }

    function createOERForm() {
        return `
            <div class="calculator-form">
                <div class="calculator-header">
                    <h2><i class="fas fa-chart-pie"></i> Operating Expense Ratio Calculator</h2>
                    <p>Measure operational efficiency</p>
                </div>
                <form id="calculatorForm">
                    <div class="form-row">
                        <div class="form-group">
                            <label><i class="fas fa-receipt"></i> Total Operating Expenses</label>
                            <input type="number" id="operatingExpenses" step="0.01" required>
                        </div>
                        <div class="form-group">
                            <label><i class="fas fa-dollar-sign"></i> Effective Gross Income</label>
                            <input type="number" id="effectiveGrossIncome" step="0.01" required>
                        </div>
                    </div>
                    <div class="button-group">
                        <button type="submit" class="btn btn-primary">
                            <i class="fas fa-calculator"></i> Calculate OER
                        </button>
                        <button type="reset" class="btn btn-secondary">
                            <i class="fas fa-redo"></i> Reset
                        </button>
                    </div>
                </form>
            </div>
        `;
    }

    function createIRRForm() {
        return `
            <div class="calculator-form">
                <div class="calculator-header">
                    <h2><i class="fas fa-chart-line"></i> Internal Rate of Return (IRR) Calculator</h2>
                    <p>Calculate annualized return rate</p>
                </div>
                <form id="calculatorForm">
                    <div class="form-group">
                        <label><i class="fas fa-dollar-sign"></i> Initial Investment (Negative number)</label>
                        <input type="number" id="initialInvestment" step="0.01" required>
                    </div>
                    <div class="form-group">
                        <label><i class="fas fa-money-bill-wave"></i> Cash Flows (Comma-separated)</label>
                        <textarea id="cashFlows" rows="4" placeholder="Example: 10000, 12000, 15000, 18000, 120000" required></textarea>
                        <span class="input-help">Enter annual cash flows separated by commas</span>
                    </div>
                    <div class="button-group">
                        <button type="submit" class="btn btn-primary">
                            <i class="fas fa-calculator"></i> Calculate IRR
                        </button>
                        <button type="reset" class="btn btn-secondary">
                            <i class="fas fa-redo"></i> Reset
                        </button>
                    </div>
                </form>
            </div>
        `;
    }

    function createNPVForm() {
        return `
            <div class="calculator-form">
                <div class="calculator-header">
                    <h2><i class="fas fa-dollar-sign"></i> Net Present Value (NPV) Calculator</h2>
                    <p>Calculate present value of investment</p>
                </div>
                <form id="calculatorForm">
                    <div class="form-group">
                        <label><i class="fas fa-dollar-sign"></i> Initial Investment (Negative number)</label>
                        <input type="number" id="initialInvestment" step="0.01" required>
                    </div>
                    <div class="form-group">
                        <label><i class="fas fa-money-bill-wave"></i> Cash Flows (Comma-separated)</label>
                        <textarea id="cashFlows" rows="4" placeholder="Example: 10000, 12000, 15000, 18000, 120000" required></textarea>
                        <span class="input-help">Enter annual cash flows separated by commas</span>
                    </div>
                    <div class="form-group">
                        <label><i class="fas fa-percentage"></i> Discount Rate (%)</label>
                        <input type="number" id="discountRate" step="0.01" value="10" required>
                    </div>
                    <div class="button-group">
                        <button type="submit" class="btn btn-primary">
                            <i class="fas fa-calculator"></i> Calculate NPV
                        </button>
                        <button type="reset" class="btn btn-secondary">
                            <i class="fas fa-redo"></i> Reset
                        </button>
                    </div>
                </form>
            </div>
        `;
    }

    function createEquityMultipleForm() {
        return `
            <div class="calculator-form">
                <div class="calculator-header">
                    <h2><i class="fas fa-times"></i> Equity Multiple Calculator</h2>
                    <p>Measure total cash returned relative to cash invested</p>
                </div>
                <form id="calculatorForm">
                    <div class="form-row">
                        <div class="form-group">
                            <label><i class="fas fa-dollar-sign"></i> Total Cash Received</label>
                            <input type="number" id="totalCashReceived" step="0.01" required>
                        </div>
                        <div class="form-group">
                            <label><i class="fas fa-dollar-sign"></i> Total Cash Invested</label>
                            <input type="number" id="totalCashInvested" step="0.01" required>
                        </div>
                    </div>
                    <div class="form-group">
                        <label><i class="fas fa-calendar"></i> Holding Period (Years)</label>
                        <input type="number" id="years" step="1" required>
                    </div>
                    <div class="button-group">
                        <button type="submit" class="btn btn-primary">
                            <i class="fas fa-calculator"></i> Calculate Equity Multiple
                        </button>
                        <button type="reset" class="btn btn-secondary">
                            <i class="fas fa-redo"></i> Reset
                        </button>
                    </div>
                </form>
            </div>
        `;
    }

    function createDebtYieldForm() {
        return `
            <div class="calculator-form">
                <div class="calculator-header">
                    <h2><i class="fas fa-hand-holding-usd"></i> Debt Yield Calculator</h2>
                    <p>Lender metric for property income relative to loan</p>
                </div>
                <form id="calculatorForm">
                    <div class="form-group">
                        <label><i class="fas fa-question-circle"></i> Solve For</label>
                        <select id="solveFor" required>
                            <option value="debtYield">Debt Yield</option>
                            <option value="maxLoan">Maximum Loan Amount</option>
                        </select>
                    </div>
                    <div class="form-row">
                        <div class="form-group">
                            <label><i class="fas fa-dollar-sign"></i> Net Operating Income</label>
                            <input type="number" id="noi" step="0.01" required>
                        </div>
                        <div class="form-group">
                            <label><i class="fas fa-building"></i> Loan Amount or Required Yield</label>
                            <input type="number" id="loanAmount" step="0.01" required>
                            <span class="input-help">Enter loan amount or required debt yield % depending on what you're solving for</span>
                        </div>
                    </div>
                    <div class="button-group">
                        <button type="submit" class="btn btn-primary">
                            <i class="fas fa-calculator"></i> Calculate
                        </button>
                        <button type="reset" class="btn btn-secondary">
                            <i class="fas fa-redo"></i> Reset
                        </button>
                    </div>
                </form>
            </div>
        `;
    }

    function createBreakEvenForm() {
        return `
            <div class="calculator-form">
                <div class="calculator-header">
                    <h2><i class="fas fa-balance-scale"></i> Break-Even Analysis Calculator</h2>
                    <p>Determine minimum occupancy needed</p>
                </div>
                <form id="calculatorForm">
                    <div class="form-row">
                        <div class="form-group">
                            <label><i class="fas fa-receipt"></i> Operating Expenses</label>
                            <input type="number" id="operatingExpenses" step="0.01" required>
                        </div>
                        <div class="form-group">
                            <label><i class="fas fa-hand-holding-usd"></i> Annual Debt Service</label>
                            <input type="number" id="debtService" step="0.01" required>
                        </div>
                    </div>
                    <div class="form-group">
                        <label><i class="fas fa-dollar-sign"></i> Gross Potential Income</label>
                        <input type="number" id="grossPotentialIncome" step="0.01" required>
                    </div>
                    <div class="button-group">
                        <button type="submit" class="btn btn-primary">
                            <i class="fas fa-calculator"></i> Calculate Break-Even
                        </button>
                        <button type="reset" class="btn btn-secondary">
                            <i class="fas fa-redo"></i> Reset
                        </button>
                    </div>
                </form>
            </div>
        `;
    }

    function createDSCRForm() {
        return `
            <div class="calculator-form">
                <div class="calculator-header">
                    <h2><i class="fas fa-shield-alt"></i> Debt Service Coverage Ratio (DSCR) Calculator</h2>
                    <p>Measure ability to service debt obligations</p>
                </div>
                <form id="calculatorForm">
                    <div class="form-group">
                        <label><i class="fas fa-question-circle"></i> Solve For</label>
                        <select id="solveFor" required>
                            <option value="dscr">DSCR</option>
                            <option value="maxDebtService">Maximum Debt Service</option>
                        </select>
                    </div>
                    <div class="form-row">
                        <div class="form-group">
                            <label><i class="fas fa-dollar-sign"></i> Net Operating Income</label>
                            <input type="number" id="noi" step="0.01" required>
                        </div>
                        <div class="form-group">
                            <label><i class="fas fa-hand-holding-usd"></i> Annual Debt Service or Required DSCR</label>
                            <input type="number" id="annualDebtService" step="0.01" required>
                        </div>
                    </div>
                    <div class="button-group">
                        <button type="submit" class="btn btn-primary">
                            <i class="fas fa-calculator"></i> Calculate
                        </button>
                        <button type="reset" class="btn btn-secondary">
                            <i class="fas fa-redo"></i> Reset
                        </button>
                    </div>
                </form>
            </div>
        `;
    }

    function createLTVForm() {
        return `
            <div class="calculator-form">
                <div class="calculator-header">
                    <h2><i class="fas fa-percentage"></i> Loan-to-Value (LTV) Calculator</h2>
                    <p>Calculate loan as percentage of property value</p>
                </div>
                <form id="calculatorForm">
                    <div class="form-group">
                        <label><i class="fas fa-question-circle"></i> Solve For</label>
                        <select id="solveFor" required>
                            <option value="ltv">LTV Ratio</option>
                            <option value="requiredEquity">Required Equity</option>
                            <option value="maxLoan">Maximum Loan Amount</option>
                        </select>
                    </div>
                    <div class="form-row">
                        <div class="form-group">
                            <label><i class="fas fa-dollar-sign"></i> Loan Amount or LTV %</label>
                            <input type="number" id="loanAmount" step="0.01" required>
                        </div>
                        <div class="form-group">
                            <label><i class="fas fa-building"></i> Property Value</label>
                            <input type="number" id="propertyValue" step="0.01" required>
                        </div>
                    </div>
                    <div class="button-group">
                        <button type="submit" class="btn btn-primary">
                            <i class="fas fa-calculator"></i> Calculate
                        </button>
                        <button type="reset" class="btn btn-secondary">
                            <i class="fas fa-redo"></i> Reset
                        </button>
                    </div>
                </form>
            </div>
        `;
    }

    function createDTIForm() {
        return `
            <div class="calculator-form">
                <div class="calculator-header">
                    <h2><i class="fas fa-percentage"></i> Debt-to-Income (DTI) Calculator</h2>
                    <p>Measure debt obligations relative to income</p>
                </div>
                <form id="calculatorForm">
                    <div class="form-group">
                        <label><i class="fas fa-question-circle"></i> Solve For</label>
                        <select id="solveFor" required>
                            <option value="dti">DTI Ratio</option>
                            <option value="maxDebt">Maximum Debt Payment</option>
                        </select>
                    </div>
                    <div class="form-row">
                        <div class="form-group">
                            <label><i class="fas fa-dollar-sign"></i> Monthly Debt Payments or Max DTI %</label>
                            <input type="number" id="monthlyDebtPayments" step="0.01" required>
                        </div>
                        <div class="form-group">
                            <label><i class="fas fa-money-bill-wave"></i> Gross Monthly Income</label>
                            <input type="number" id="grossMonthlyIncome" step="0.01" required>
                        </div>
                    </div>
                    <div class="button-group">
                        <button type="submit" class="btn btn-primary">
                            <i class="fas fa-calculator"></i> Calculate
                        </button>
                        <button type="reset" class="btn btn-secondary">
                            <i class="fas fa-redo"></i> Reset
                        </button>
                    </div>
                </form>
            </div>
        `;
    }

    function createInterestOnlyForm() {
        return `
            <div class="calculator-form">
                <div class="calculator-header">
                    <h2><i class="fas fa-percentage"></i> Interest-Only Payment Calculator</h2>
                    <p>Calculate payments during interest-only period</p>
                </div>
                <form id="calculatorForm">
                    <div class="form-row">
                        <div class="form-group">
                            <label><i class="fas fa-dollar-sign"></i> Principal Amount</label>
                            <input type="number" id="principal" step="0.01" required>
                        </div>
                        <div class="form-group">
                            <label><i class="fas fa-percentage"></i> Annual Interest Rate (%)</label>
                            <input type="number" id="annualRate" step="0.01" required>
                        </div>
                    </div>
                    <div class="form-group">
                        <label><i class="fas fa-calendar"></i> Payment Frequency</label>
                        <select id="frequency" required>
                            <option value="monthly">Monthly</option>
                            <option value="annual">Annual</option>
                        </select>
                    </div>
                    <div class="button-group">
                        <button type="submit" class="btn btn-primary">
                            <i class="fas fa-calculator"></i> Calculate Payment
                        </button>
                        <button type="reset" class="btn btn-secondary">
                            <i class="fas fa-redo"></i> Reset
                        </button>
                    </div>
                </form>
            </div>
        `;
    }

});

