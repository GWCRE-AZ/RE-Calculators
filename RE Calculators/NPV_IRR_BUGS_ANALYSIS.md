# NPV-IRR Calculator Bug Analysis

## CRITICAL BUGS IDENTIFIED

### 🔴 BUG #1: Missing Error Handling in calculateIRR
**Location**: `js/calculators.js`, lines 370-394  
**Severity**: CRITICAL

**Issue**: 
The `calculateIRR()` function lacks proper error handling for:
1. No sign change in cash flows (cannot calculate IRR)
2. NaN or Infinity results
3. Failed convergence
4. Division by zero when derivative is zero

**Current Code**:
```javascript
function calculateIRR(cashFlows) {
    const maxIterations = 100;
    const tolerance = 0.00001;
    let rate = 0.1; // Initial guess

    for (let i = 0; i < maxIterations; i++) {
        let npv = 0;
        let dnpv = 0;

        for (let t = 0; t < cashFlows.length; t++) {
            npv += cashFlows[t] / Math.pow(1 + rate, t);
            dnpv -= t * cashFlows[t] / Math.pow(1 + rate, t + 1);
        }

        const newRate = rate - npv / dnpv;  // ❌ No check if dnpv is zero!

        if (Math.abs(newRate - rate) < tolerance) {
            return newRate;  // ❌ No validation if result is valid!
        }

        rate = newRate;  // ❌ No bounds checking!
    }

    return rate;  // ❌ Returns unconverged value without warning!
}
```

**Problems**:
1. If `dnpv` is zero or near-zero, division causes Infinity or huge jumps
2. No validation that result is a real number (not NaN/Infinity)
3. No check for sign changes in cash flows (required for valid IRR)
4. Returns last iteration value even if it didn't converge
5. No bounds checking - rate can become extreme values

**Impact**: 
- Returns incorrect IRR values
- May return NaN or Infinity silently
- Crashes on invalid cash flow patterns

---

### 🔴 BUG #2: Incorrect Initial Guess for IRR
**Location**: `js/calculators.js`, line 373  
**Severity**: MEDIUM-HIGH

**Issue**:
Fixed initial guess of 0.1 (10%) may be far from actual IRR, causing:
- Slow convergence
- Convergence to wrong root in multi-IRR scenarios
- Divergence for extreme cases

**Better Approach**:
Use simple approximation based on cash flows:
```javascript
// Better initial guess
const totalCashFlow = cashFlows.reduce((sum, cf) => sum + cf, 0);
const initialInvestment = Math.abs(cashFlows[0]);
const avgReturn = totalCashFlow / initialInvestment;
let rate = avgReturn / (cashFlows.length - 1);
rate = Math.max(-0.5, Math.min(rate, 1.0)); // Bound it reasonably
```

---

### 🔴 BUG #3: Missing Validation for No Sign Changes
**Location**: `js/executors.js`, lines 317-340  
**Severity**: HIGH

**Issue**:
Before calling `calculateIRR()`, there's no check if cash flows have at least one sign change.

**Problem**:
IRR only exists when cash flows change sign (e.g., negative initial investment, then positive returns). Without this check:
- All positive flows: IRR is infinite or undefined
- All negative flows: IRR is infinite or undefined

**Required Fix**:
```javascript
function validateCashFlowsForIRR(cashFlows) {
    if (cashFlows.length < 2) {
        throw new Error('At least 2 cash flows required for IRR calculation');
    }
    
    let hasPositive = false;
    let hasNegative = false;
    
    for (let cf of cashFlows) {
        if (cf > 0) hasPositive = true;
        if (cf < 0) hasNegative = true;
    }
    
    if (!hasPositive || !hasNegative) {
        throw new Error('IRR requires both positive and negative cash flows (at least one sign change)');
    }
}
```

---

### 🔴 BUG #4: Zero Discount Rate Not Handled in NPV
**Location**: `js/calculators.js`, lines 362-368  
**Severity**: MEDIUM

**Issue**:
When discount rate is exactly 0, the formula `1 / Math.pow(1 + rate, t)` works but is inefficient. Should use simple sum.

**Current Code**:
```javascript
function calculateNPV(rate, cashFlows) {
    let npv = 0;
    for (let t = 0; t < cashFlows.length; t++) {
        npv += cashFlows[t] / Math.pow(1 + rate, t);
    }
    return npv;
}
```

**Better Implementation**:
```javascript
function calculateNPV(rate, cashFlows) {
    if (Math.abs(rate) < 1e-10) {
        // Zero rate: NPV is just sum of all cash flows
        return cashFlows.reduce((sum, cf) => sum + cf, 0);
    }
    
    let npv = 0;
    for (let t = 0; t < cashFlows.length; t++) {
        npv += cashFlows[t] / Math.pow(1 + rate, t);
    }
    return npv;
}
```

---

### 🔴 BUG #5: Missing NaN/Infinity Validation in Results
**Location**: `js/executors.js`, lines 336-339  
**Severity**: HIGH

**Issue**:
Results from `calculateNPV()` and `calculateIRR()` are displayed without validation.

**Current Code**:
```javascript
const npv = calculateNPV(discountRate, cashFlows);
const irr = calculateIRR(cashFlows);

displayNPVIRRResults({ npv, irr }, cashFlows);  // ❌ No validation!
```

**Required Fix**:
```javascript
const npv = calculateNPV(discountRate, cashFlows);

if (isNaN(npv) || !isFinite(npv)) {
    alert('NPV calculation error. Please check your inputs.');
    return;
}

let irr;
try {
    irr = calculateIRR(cashFlows);
    if (isNaN(irr) || !isFinite(irr)) {
        throw new Error('IRR calculation produced invalid result');
    }
} catch (error) {
    alert('IRR calculation error: ' + error.message);
    return;
}

displayNPVIRRResults({ npv, irr }, cashFlows);
```

---

### 🟡 BUG #6: Annuities IRR Calculation Issue
**Location**: `js/executors.js`, lines 377-400  
**Severity**: MEDIUM

**Issue**:
When building cash flows for annuities IRR:
```javascript
const cashFlows = [cf0];
for (let i = 0; i < periods; i++) {
    cashFlows.push(payment);
}

const irr = calculateIRR(cashFlows);
```

**Problems**:
1. Doesn't account for `mode` (beginning vs end of period) in IRR calculation
2. The PV formula uses `mode`, but IRR uses raw payments
3. May give incorrect IRR when mode = 1 (beginning of period)

**Better Approach**:
IRR should match the actual cash flow timing:
- If mode = 0 (end): First payment at t=1
- If mode = 1 (beginning): First payment at t=0, so add it to CF0

---

### 🟡 BUG #7: Annuities Formula May Be Wrong for Mode=1
**Location**: `js/executors.js`, lines 388-389  
**Severity**: MEDIUM-HIGH

**Current Formula**:
```javascript
const pv = cf0 + (payment * ((1 - Math.pow(1 + periodicRate, -periods)) / periodicRate) * (1 + periodicRate * mode));
const fv = payment * ((Math.pow(1 + periodicRate, periods) - 1) / periodicRate) * (1 + periodicRate * mode);
```

**Issue**:
The mode adjustment `(1 + periodicRate * mode)` is applied incorrectly.

**Correct Formula**:
For annuity due (mode=1), multiply by `(1 + periodicRate)`, not `(1 + periodicRate * mode)`:

```javascript
const factor = mode === 1 ? (1 + periodicRate) : 1;
const pv = cf0 + (payment * ((1 - Math.pow(1 + periodicRate, -periods)) / periodicRate) * factor);
const fv = payment * ((Math.pow(1 + periodicRate, periods) - 1) / periodicRate) * factor;
```

The current formula when mode=1:
- Multiplies by `(1 + rate * 1) = (1 + rate)` ✓ This is actually correct!

Wait, let me verify: If mode = 0: factor = 1 + rate * 0 = 1 ✓
If mode = 1: factor = 1 + rate * 1 = 1 + rate ✓

**Actually, this is correct!** Not a bug. Cancel this one.

---

### 🟡 BUG #8: Poor IRR Convergence Message
**Location**: `js/calculators.js`, line 393  
**Severity**: LOW

**Issue**:
When IRR doesn't converge in 100 iterations, it silently returns the last attempted value without any indication it didn't converge.

**Fix**:
```javascript
throw new Error('IRR calculation did not converge after 100 iterations. Cash flows may not have a unique IRR.');
```

---

### 🟡 BUG #9: Missing Input Validation in executeNPVIRRAnnual
**Location**: `js/executors.js`, lines 317-340  
**Severity**: MEDIUM

**Issue**:
No validation that:
1. At least initial investment (CF0) is provided
2. Discount rate is provided
3. At least one non-zero cash flow exists

**Required Validation**:
```javascript
function executeNPVIRRAnnual() {
    const holdingPeriod = parseInt(document.getElementById('holdingPeriod').value) || 10;
    const discountRateInput = document.getElementById('discountRate').value;
    
    if (!discountRateInput || discountRateInput === '') {
        alert('Please enter a discount rate for NPV calculation');
        return;
    }
    
    const discountRate = parseFloat(discountRateInput) / 100;
    
    // Collect cash flows
    const cashFlows = [];
    let hasNonZero = false;
    
    for (let i = 0; i <= holdingPeriod; i++) {
        const cfInput = document.getElementById(`cf_${i}`);
        const cfValue = cfInput ? parseFloat(cfInput.value) || 0 : 0;
        
        if (cfValue !== 0) hasNonZero = true;
        
        if (i === holdingPeriod) {
            const saleProceeds = parseFloat(document.getElementById('saleProceeds').value) || 0;
            cashFlows.push(cfValue + saleProceeds);
            if (saleProceeds !== 0) hasNonZero = true;
        } else {
            cashFlows.push(cfValue);
        }
    }
    
    if (!hasNonZero) {
        alert('Please enter at least one non-zero cash flow');
        return;
    }
    
    // Continue with calculation...
}
```

---

### 🟡 BUG #10: Annuities Validation Missing
**Location**: `js/executors.js`, lines 377-400  
**Severity**: MEDIUM

**Issue**:
No validation that required fields are filled:
```javascript
const payment = parseFloat(document.getElementById('payment').value);
const rate = parseFloat(document.getElementById('rate').value) / 100;
const periods = parseInt(document.getElementById('periods').value);
```

If these are empty or invalid, NaN propagates through calculations.

**Fix**:
```javascript
const payment = parseFloat(document.getElementById('payment').value);
if (!payment || isNaN(payment)) {
    alert('Please enter a payment amount');
    return;
}

const rate = parseFloat(document.getElementById('rate').value);
if (isNaN(rate)) {
    alert('Please enter a discount rate');
    return;
}

const periods = parseInt(document.getElementById('periods').value);
if (!periods || periods <= 0) {
    alert('Please enter a positive number of periods');
    return;
}
```

---

## SUMMARY OF CRITICAL BUGS

### High Priority (Must Fix):
1. ✅ **Bug #1**: Missing error handling in calculateIRR (CRITICAL)
2. ✅ **Bug #3**: No validation for sign changes in cash flows (HIGH)
3. ✅ **Bug #5**: No NaN/Infinity validation in results (HIGH)

### Medium Priority (Should Fix):
4. ✅ **Bug #2**: Poor initial guess for IRR convergence (MEDIUM-HIGH)
5. ✅ **Bug #4**: Zero rate not optimized in NPV (MEDIUM)
6. ✅ **Bug #6**: Annuities IRR doesn't match timing mode (MEDIUM)
7. ✅ **Bug #9**: Missing input validation in Annual NPV/IRR (MEDIUM)
8. ✅ **Bug #10**: Missing validation in Annuities (MEDIUM)

### Low Priority (Nice to Fix):
9. ✅ **Bug #8**: Poor convergence error message (LOW)

---

## ADDITIONAL IMPROVEMENTS NEEDED

### Improvement #1: Better IRR Initial Guess
Use cash flow analysis to get smarter initial guess

### Improvement #2: Add Verification Display
Like TVM calculator, show all inputs used in calculation

### Improvement #3: Add Warning for Multiple IRRs
Detect non-conventional cash flows and warn user

### Improvement #4: Performance Optimization
Cache Math.pow results in loops

### Improvement #5: Better Error Messages
Provide actionable guidance to users
