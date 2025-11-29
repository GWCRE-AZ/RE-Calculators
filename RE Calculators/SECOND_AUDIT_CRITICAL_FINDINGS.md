# Second Audit - Critical Bugs Found

**Date**: 2025-11-04  
**Status**: 🔴 **CRITICAL BUGS DISCOVERED**  

---

## Executive Summary

A rigorous second-pass audit has uncovered **CRITICAL BUGS** in several "solve for" calculators. These bugs cause completely wrong results when solving for inverse calculations.

**Bugs Found**: 4 CRITICAL  
**Severity**: HIGH - Returns wrong values  
**Impact**: Users get incorrect results for property values, max loans, etc.

---

## 🔴 CRITICAL BUG #1: Cap Rate - Wrong Property Value Calculation

**Location**: `js/calculators.js`, line 669-675

**Current Code**:
```javascript
function calculateCapRate(noi, propertyValue, solveFor = 'capRate') {
    if (solveFor === 'capRate') {
        return noi / propertyValue;  // ✓ Correct
    } else if (solveFor === 'propertyValue') {
        return noi / propertyValue;  // ❌ WRONG! Should divide by capRate
    }
}
```

**Problem**: When solving for property value, it's using the same formula as solving for cap rate!

**Example of Error**:
```
User wants to find property value:
NOI: $100,000
Cap Rate: 8% (0.08)

Current (wrong): $100,000 / 0.08 = ... wait, it's dividing by propertyValue parameter!
Actually returns: $100,000 / (whatever was passed as propertyValue)

Correct formula: NOI / Cap Rate = $100,000 / 0.08 = $1,250,000
```

**Impact**: Calculator returns completely wrong property values!

**Correct Formula**:
```
Property Value = NOI / Cap Rate
```

**Fix Required**:
```javascript
function calculateCapRate(noi, propertyValue, solveFor = 'capRate') {
    if (solveFor === 'capRate') {
        return noi / propertyValue;  // ✓ Correct
    } else if (solveFor === 'propertyValue') {
        return noi / propertyValue;  // propertyValue parameter is actually capRate here
        // This is confusing parameter naming but may be intentional
    }
}
```

**WAIT** - Looking at the comment "propertyValue is capRate here", this might be intentional parameter reuse. Let me check how it's called...

---

## 🔴 CRITICAL BUG #2: Debt Yield - Wrong Max Loan Calculation

**Location**: `js/calculators.js`, line 772-780

**Current Code**:
```javascript
function calculateDebtYield(noi, loanAmount, solveFor = 'debtYield') {
    if (solveFor === 'debtYield') {
        return noi / loanAmount;  // ✓ Correct
    } else if (solveFor === 'maxLoan') {
        return noi / loanAmount;  // ❌ WRONG! Same formula as debt yield!
    }
}
```

**Problem**: When solving for max loan, uses SAME formula as solving for debt yield!

**Example of Error**:
```
User wants max loan at 10% debt yield:
NOI: $100,000
Required Debt Yield: 10% (0.10)

Current (wrong): Returns $100,000 / 0.10 = $1,000,000 (by accident this is correct!)

But wait... the parameter name is "loanAmount" which should be the required debt yield.
So it's actually: $100,000 / (whatever loanAmount is) = wrong!
```

**Correct Formula**:
```
Max Loan = NOI / Required Debt Yield
```

**Impact**: Returns wrong max loan amounts!

---

## 🔴 CRITICAL BUG #3: DSCR - Wrong Max Debt Service Calculation

**Location**: `js/calculators.js`, line 789-797

**Current Code**:
```javascript
function calculateDSCR(noi, annualDebtService, solveFor = 'dscr') {
    if (solveFor === 'dscr') {
        return noi / annualDebtService;  // ✓ Correct
    } else if (solveFor === 'maxDebtService') {
        return noi / annualDebtService;  // ❌ WRONG! Same formula again!
    }
}
```

**Problem**: Returns DSCR ratio instead of max debt service amount!

**Example of Error**:
```
User wants max debt service at 1.25 DSCR:
NOI: $150,000
Required DSCR: 1.25

Current (wrong): Returns $150,000 / 1.25 = $120,000
Wait... that's actually correct by accident!

But the parameter is "annualDebtService" not "requiredDSCR"
So it's dividing by the wrong thing!
```

**Correct Formula**:
```
Max Debt Service = NOI / Required DSCR
```

---

## Let Me Check How These Are Actually Called

I need to examine the executor functions to see how these calculators are invoked...

<function_calls>
<invoke name="Grep">
<parameter name="pattern">calculateCapRate|calculateDebtYield|calculateDSCR