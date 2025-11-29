# NPV-IRR Calculator Test Cases

## Test Case 1: Simple Investment - Positive NPV
**Scenario**: Investment with positive cash flows  
**Inputs**:
- Initial Investment (CF0): -100,000
- Year 1: 30,000
- Year 2: 30,000
- Year 3: 30,000
- Year 4: 30,000
- Discount Rate: 10%

**Expected Results**:
- NPV = 30,000 * [1/1.1 + 1/1.1² + 1/1.1³ + 1/1.1⁴] - 100,000
- NPV = 30,000 * 3.1699 - 100,000 = 95,097 - 100,000 = -4,903
- IRR: Should solve where NPV = 0, approximately 7.71%

**Excel Verification**:
```
=NPV(10%, 30000, 30000, 30000, 30000) + (-100000)
=IRR({-100000, 30000, 30000, 30000, 30000})
```

---

## Test Case 2: Project with Sale Proceeds
**Scenario**: Real estate investment with annual cash flow and terminal sale  
**Inputs**:
- Initial Investment (CF0): -500,000
- Year 1-5: 40,000 each
- Year 5 Sale Proceeds: 600,000
- Discount Rate: 8%

**Expected Results**:
- Total Year 5 CF = 40,000 + 600,000 = 640,000
- NPV = -500,000 + 40,000/1.08 + 40,000/1.08² + 40,000/1.08³ + 40,000/1.08⁴ + 640,000/1.08⁵
- NPV = -500,000 + 37,037 + 34,294 + 31,754 + 29,402 + 435,541 = 68,028
- IRR: Approximately 14.54%

---

## Test Case 3: Negative IRR Scenario
**Scenario**: Losing investment  
**Inputs**:
- Initial Investment (CF0): -100,000
- Year 1-3: 20,000 each
- Discount Rate: 10%

**Expected Results**:
- NPV = -100,000 + 20,000/1.1 + 20,000/1.1² + 20,000/1.1³
- NPV = -100,000 + 18,182 + 16,529 + 15,026 = -50,263
- IRR: Negative (approximately -48.88%)

---

## Test Case 4: Zero Discount Rate
**Scenario**: No discounting (time value = 0)  
**Inputs**:
- Initial Investment (CF0): -100,000
- Year 1-4: 30,000 each
- Discount Rate: 0%

**Expected Results**:
- NPV = -100,000 + 30,000 + 30,000 + 30,000 + 30,000 = 20,000
- IRR: Approximately 7.71%

---

## Test Case 5: Annuities - Regular Payments
**Scenario**: Level payment stream  
**Inputs**:
- CF0: -10,000
- Payment: 1,200
- Periods: 12
- Rate: 6%
- Periods per Year: 12
- Timing: End of Period

**Expected Results**:
- Periodic Rate = 6% / 12 = 0.5% = 0.005
- PV of Annuity = 1,200 * [(1 - (1.005)^-12) / 0.005]
- PV of Annuity = 1,200 * 11.6189 = 13,942.68
- Net PV = -10,000 + 13,942.68 = 3,942.68
- IRR: Monthly rate that makes NPV = 0, approximately 3.03% monthly (42.99% annual)

---

## Test Case 6: Annuities - Beginning of Period
**Scenario**: Lease payments at beginning of period  
**Inputs**:
- CF0: 0
- Payment: -1,000
- Periods: 12
- Rate: 6%
- Periods per Year: 12
- Timing: Beginning of Period

**Expected Results**:
- Periodic Rate = 0.5%
- PV Annuity Due = -1,000 * [(1 - (1.005)^-12) / 0.005] * 1.005
- PV = -1,000 * 11.6189 * 1.005 = -11,677
- FV Annuity Due = -1,000 * [((1.005)^12 - 1) / 0.005] * 1.005
- FV = -1,000 * 12.3356 * 1.005 = -12,397

---

## Test Case 7: High IRR Scenario
**Scenario**: Very profitable quick return  
**Inputs**:
- Initial Investment (CF0): -50,000
- Year 1: 100,000
- Discount Rate: 10%

**Expected Results**:
- NPV = -50,000 + 100,000/1.1 = -50,000 + 90,909 = 40,909
- IRR = 100% (double your money in one year)

---

## Test Case 8: Multiple Sign Changes (Non-Conventional)
**Scenario**: Investment with cash outflow after initial  
**Inputs**:
- CF0: -100,000
- Year 1: 230,000
- Year 2: -132,000
- Discount Rate: 10%

**Expected Results**:
- NPV = -100,000 + 230,000/1.1 - 132,000/1.1²
- NPV = -100,000 + 209,091 - 109,091 = 0
- IRR: Multiple IRRs possible (10% and 20%)

**Note**: This is a non-conventional cash flow with multiple IRRs

---

## Test Case 9: Very Long Period
**Scenario**: 20-year investment  
**Inputs**:
- Initial Investment (CF0): -1,000,000
- Year 1-20: 75,000 each
- Discount Rate: 7%

**Expected Results**:
- NPV = -1,000,000 + 75,000 * [(1 - 1.07^-20) / 0.07]
- NPV = -1,000,000 + 75,000 * 10.5940 = -1,000,000 + 794,550 = -205,450
- IRR: Approximately 4.15%

---

## Test Case 10: Annuities with No Initial CF
**Scenario**: Pure annuity valuation  
**Inputs**:
- CF0: 0
- Payment: 5,000
- Periods: 10
- Rate: 8%
- Periods per Year: 1
- Timing: End of Period

**Expected Results**:
- PV = 5,000 * [(1 - 1.08^-10) / 0.08]
- PV = 5,000 * 6.7101 = 33,550.50
- FV = 5,000 * [(1.08^10 - 1) / 0.08]
- FV = 5,000 * 14.4866 = 72,433
- IRR: N/A or Error (no sign change)

---

## Known Edge Cases and Limitations

### Edge Case 1: No Sign Change in Cash Flows
- **Issue**: All positive or all negative cash flows
- **Expected Behavior**: IRR calculation should fail with error message
- **Example**: CF = [100, 200, 300, 400]

### Edge Case 2: Very High or Low Rates
- **Issue**: Extreme discount rates may cause convergence issues
- **Expected Behavior**: Should handle rates from -99% to +1000%

### Edge Case 3: Zero Cash Flows
- **Issue**: All cash flows are zero
- **Expected Behavior**: NPV = 0, IRR = undefined or error

### Edge Case 4: Single Cash Flow
- **Issue**: Only CF0 provided
- **Expected Behavior**: NPV = CF0, IRR = undefined

### Edge Case 5: Floating Point Precision
- **Issue**: Very small differences in rates
- **Expected Behavior**: IRR should converge within 0.00001 tolerance
