# Second Audit - Bugs Found & Analysis

**Date**: 2025-11-04  
**Status**: 🔴 **BUGS DISCOVERED IN SECOND PASS**

---

## Summary

Rigorous second-pass audit discovered **1 critical bug** and **multiple issues** with calculator function design.

---

## 🔴 CRITICAL BUG: DSCR Max Debt Service Wrong

**Location**: `js/executors.js`, line 1299

**Current Code**:
```javascript
function executeDSCR() {
    const solveFor = document.getElementById('solveFor').value;
    const noi = parseFloat(document.getElementById('noi').value);
    const annualDebtService = parseFloat(document.getElementById('annualDebtService').value);
    
    let result;
    if (solveFor === 'dscr') {
        result = calculateDSCR(noi, annualDebtService);
        displaySimpleResult('Debt Service Coverage Ratio (DSCR)', formatNumber(result) + 'x', 'DSCR Result');
    } else {
        result = noi / annualDebtService;  // ❌ WRONG!
        displaySimpleResult('Maximum Annual Debt Service', formatCurrency(result), 'Maximum Debt Service Result');
    }
}
```

**Problem**: When solving for max debt service, it's dividing NOI by the debt service input, which gives the DSCR ratio again, not the max debt service amount!

**Example of Error**:
```
User scenario: What's the max debt service at 1.25 DSCR?
Input NOI: $150,000
Input Required DSCR: 1.25 (but labeled as "Annual Debt Service")

Current code does: $150,000 / 1.25 = $120,000 ✓ (accidentally correct!)

BUT the UI probably asks for "Annual Debt Service" not "Required DSCR"
If user enters $100,000 as current debt service:
Current code: $150,000 / $100,000 = 1.5 (returns DSCR ratio!) ❌

Correct: $150,000 / 1.25 = $120,000
```

**The Real Issue**: The parameter is named `annualDebtService` but when solving for max debt service, it should be the REQUIRED DSCR, not an actual debt service amount.

**Correct Formula**:
```
Max Debt Service = NOI / Required DSCR
```

**Fix Required**: Need to check what the UI actually collects as input!

---

## 🟡 DESIGN ISSUE: Unused "solveFor" Parameters

**Locations**: Multiple calculator functions

**Functions Affected**:
1. `calculateCapRate()` - solveFor parameter ignored by executor
2. `calculateGRM()` - solveFor parameter ignored by executor  
3. `calculatePricePerSF()` - solveFor parameter ignored by executor
4. `calculateDebtYield()` - solveFor parameter ignored by executor
5. `calculateDSCR()` - solveFor parameter ignored by executor
6. `calculateLTV()` - solveFor parameter ignored by executor
7. `calculateDTI()` - solveFor parameter ignored by executor

**Issue**: These calculator functions have "solveFor" parameters and inverse calculation logic, but the executors never use them! The executors do their own calculations.

**Example - Cap Rate**:
```javascript
// Calculator function (NOT USED for inverse):
function calculateCapRate(noi, propertyValue, solveFor = 'capRate') {
    if (solveFor === 'capRate') {
        return noi / propertyValue;
    } else if (solveFor === 'propertyValue') {
        return noi / propertyValue;  // Wrong anyway
    }
}

// Executor (ACTUALLY USED):
if (solveFor === 'capRate') {
    result = calculateCapRate(noi, propertyValue);  // Only calls default
} else {
    result = noi / (propertyValue / 100);  // Does own calculation
}
```

**Impact**: 
- Code duplication (calculation logic in two places)
- Confusing code (unused parameters)
- Maintenance risk (need to update both places)
- The calculator functions' inverse logic is DEAD CODE

**Severity**: LOW (doesn't affect functionality since executors work correctly)

---

## Let Me Check the Form Inputs

I need to verify what the DSCR form actually collects as inputs:

