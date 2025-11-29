# DCF Calculator Update Summary

## Overview of Changes

The Before-Tax 5-Year Discounted Cash Flow Analysis calculator has been completely redesigned to follow the 5-Year Master DCF Workbook methodology with precise adherence to professional commercial real estate analysis standards.

---

## Key Methodology Changes

### Timeline Structure
**Previous**: Generic acquisition and disposition dates  
**Current**: 
- **Acquisition**: December 31, Year 0 (end-of-year purchase)
- **Operations**: Full Years 1-5 (complete calendar years)
- **Disposition**: January 1, Year 6 (beginning of sixth year)

### Analysis Focus
**Previous**: Mixed tax consideration options  
**Current**: **Before-Tax Operations Only** - Clean analysis without tax considerations, depreciation, or after-tax adjustments

---

## Input Structure Changes

### Simplified Investment Inputs

| Previous Inputs | Current Inputs |
|----------------|----------------|
| Purchase Price | Initial Investment (total acquisition cost) |
| Closing Costs | (Included in Initial Investment) |
| Down Payment % | (Not separate - debt handled via Annual Debt Service) |
| Interest Rate | (Not separate - use Annual Debt Service field) |
| Loan Term | (Not separate - use Annual Debt Service field) |

### Income & Expense Inputs

| Input Field | Default Value | Purpose |
|-------------|---------------|---------|
| Year 1 Potential Rental Income | (User input) | Base rental income for first full year |
| Vacancy/Credit Loss Rate | 7.00% | Annual vacancy and collection loss |
| Annual Rent Escalation | 3.00% | Compound growth starting Year 2 |
| Year 1 Operating Expenses | (User input) | Base operating expenses |
| Annual Expense Escalation | 2.00% | Compound growth starting Year 2 |

### Debt Service
**New Approach**: Single input for Annual Debt Service
- Supports leveraged scenarios with annual mortgage payment
- Supports debt-free scenarios (enter $0)
- No need to calculate loan terms separately

### Disposition Inputs

| Input Field | Default Value | Purpose |
|-------------|---------------|---------|
| Disposition Cap Rate | 7.00% | Terminal cap rate for sale price |
| Sale Expense % | 7.00% | Percentage of gross sale price |

---

## Calculation Process

### Annual Operating Cash Flow (Years 1-5)

**Step 1: Potential Rental Income**
```
Year N PRI = Year 1 PRI × (1 + 3%)^(n-1)
```

**Step 2: Effective Rental Income**
```
Effective Income = Potential Income × (1 - Vacancy %)
```

**Step 3: Operating Expenses**
```
Year N Expenses = Year 1 Expenses × (1 + 2%)^(n-1)
```

**Step 4: Net Operating Income**
```
NOI = Effective Income - Operating Expenses
```

**Step 5: Before-Tax Cash Flow**
```
BTCF = NOI - Annual Debt Service
```

### Disposition Analysis (January 1, Year 6)

**Year 6 NOI Calculation**
```
Year 6 PRI = Year 5 PRI × 1.03
Year 6 Effective Income = Year 6 PRI × (1 - Vacancy %)
Year 6 Expenses = Year 5 Expenses × 1.02
Year 6 NOI = Year 6 Effective Income - Year 6 Expenses
```

**Sale Price**
```
Sale Price = Year 6 NOI ÷ Disposition Cap Rate
```

**Net Sale Proceeds**
```
Sale Expenses = Sale Price × Sale Expense %
Net Sale Proceeds = Sale Price - Sale Expenses
```

---

## Output Enhancements

### New Performance Metrics

1. **Before-Tax IRR** - Annualized return solving for NPV = 0
2. **Before-Tax NPV** - Present value at specified discount rate
3. **Average Annual Cash-on-Cash Return** - Average BTCF ÷ Initial Investment
4. **Total Return Multiple** - Total cash received ÷ Initial investment

### Organized Results Display

Results now organized into clear sections:
1. **Key Performance Metrics** - IRR, NPV, CoC, Return Multiple
2. **Investment Summary** - Initial investment, total cash received, debt service
3. **Disposition Analysis** - Year 6 NOI, sale price, expenses, net proceeds
4. **5-Year Cash Flow Projection** - Year-by-year table

---

## UI/UX Improvements

### Form Organization
- Grouped inputs by logical sections with visual headers:
  - Income Projections
  - Operating Expenses
  - Debt Service
  - Disposition Analysis
  - Return Analysis

### Help Text
- Added contextual help text under key inputs
- Clarified default values and their meaning
- Explained calculation methodology directly in form

### Header Description
Updated calculator subtitle to show methodology:
```
"5-Year Master DCF Workbook | Acquisition: Dec 31, Year 0 | 
Operations: Years 1-5 | Disposition: Jan 1, Year 6"
```

---

## Documentation Updates

### New Documentation Files

1. **DCF_SAMPLE_CALCULATION.md**
   - Complete step-by-step example
   - Shows all formulas with actual numbers
   - Demonstrates Year 1-5 calculations
   - Includes disposition analysis
   - Shows scenario analysis with different cap rates

2. **Updated CALCULATOR_GUIDE.md**
   - New methodology description
   - Standard assumptions clearly listed
   - Updated input/output descriptions

3. **Updated README.md**
   - Reflects new DCF methodology
   - Lists new features and metrics

---

## Standard Assumptions (Defaults)

Based on industry standards:

| Parameter | Default Value | Reasoning |
|-----------|---------------|-----------|
| Vacancy/Credit Loss | 7.00% | Conservative estimate for stabilized properties |
| Rent Escalation | 3.00% | Typical annual growth for commercial properties |
| Expense Escalation | 2.00% | Inflation-adjusted operating expense growth |
| Disposition Cap Rate | 7.00% | Mid-range cap rate (scenario testing: 6.5%, 7.0%, 7.5%) |
| Sale Expense | 7.00% | Standard brokerage and closing costs |
| Discount Rate | 10.00% | Typical hurdle rate for commercial investments |

---

## Benefits of New Structure

### 1. **Simplified Input Process**
- Fewer fields to complete
- More intuitive for CRE professionals
- Direct entry of known values (like total annual debt service)

### 2. **Professional Methodology**
- Follows 5-Year Master Workbook standards
- Clear acquisition and disposition dates
- Before-tax focus is standard for initial screening

### 3. **Better Decision Support**
- Multiple return metrics for comprehensive analysis
- Clear presentation of results
- Easy scenario comparison capability

### 4. **Educational Value**
- Shows methodology directly in interface
- Sample calculation document available
- Transparent formulas and process

### 5. **Flexibility**
- Works for debt-free scenarios (enter $0 debt service)
- Works for leveraged scenarios (enter annual payment)
- Customizable growth rates and assumptions
- Variable cap rate scenario testing

---

## Use Cases

### Scenario 1: Debt-Free Purchase Analysis
```
Initial Investment: $303,000
Year 1 Income: $34,200
Year 1 Expenses: $15,000
Annual Debt Service: $0
```
*Perfect for all-cash buyers or estate investors*

### Scenario 2: Leveraged Acquisition
```
Initial Investment: $100,000 (down payment + closing)
Year 1 Income: $120,000
Year 1 Expenses: $45,000
Annual Debt Service: $42,000
```
*Standard leveraged investment analysis*

### Scenario 3: Value-Add Property
```
Initial Investment: $500,000
Year 1 Income: $60,000 (current underperforming)
Rent Escalation: 8% (aggressive repositioning)
Expense Escalation: 3% (stabilization period)
```
*Higher growth assumptions for repositioning plays*

---

## Removed Features (Intentional)

These features were removed to simplify and focus the analysis:

1. **Separate Loan Inputs** - Now use single Annual Debt Service field
2. **Loan Balance Tracking** - Not needed for before-tax cash flow focus
3. **Complex Financing Terms** - Use separate mortgage calculators if needed
4. **After-Tax Considerations** - Pure before-tax analysis only
5. **Purchase Price Breakdown** - Use total Initial Investment

*These simplifications make the calculator faster to use while maintaining accuracy for its core purpose: before-tax investment screening and analysis.*

---

## Testing Recommendations

### Test Case 1: Sample Property
Use the values from `DCF_SAMPLE_CALCULATION.md`:
- Initial Investment: $303,000
- Year 1 PRI: $34,200
- Year 1 Expenses: $15,000
- Vacancy: 7%
- Rent Escalation: 3%
- Expense Escalation: 2%
- Debt Service: $0
- Disposition Cap: 7%
- Sale Expense: 7%

**Expected Results:**
- IRR: ~3.58%
- NPV @ 10%: ~($67,064)
- Total Return: 1.19x
- Avg CoC: ~5.99%

### Test Case 2: Higher Return Property
Adjust to improve returns:
- Initial Investment: $250,000
- Keep all other inputs the same

**Expected Results:**
- Higher IRR
- Less negative (or positive) NPV
- Higher return multiple

---

## Migration Notes

For users of the previous calculator:
1. Add Closing Costs to Purchase Price to get Initial Investment
2. Calculate annual debt service separately (or use mortgage calculator)
3. Default escalation rates are now 3% rent, 2% expense
4. Sale expense default is now 7% (was 3%)
5. Vacancy default is now 7% (was 5%)

---

## Summary

The updated DCF calculator now provides a clean, professional, before-tax 5-year investment analysis tool that follows industry-standard methodology. It's faster to use, easier to understand, and produces comprehensive results for investment decision-making.

**Key Principle**: Simplify inputs, enhance outputs, follow professional standards.

---

**Version**: 2.0  
**Updated**: January 2025  
**Methodology**: 5-Year Master DCF Workbook (Before-Tax Operations)
