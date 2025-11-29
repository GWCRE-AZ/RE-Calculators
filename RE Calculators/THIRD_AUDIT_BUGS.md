# Third Audit - Potential Bug Found

**Date**: 2025-11-04  
**Status**: 🔴 INVESTIGATING POTENTIAL ISSUE

---

## Potential Issue: Mode Calculation Missing!

**Location**: `js/calculators.js`, function `calculateStatistics`

**Code Review**:
```javascript
function calculateStatistics(data) {
    const numbers = data.filter(n => !isNaN(n)).sort((a, b) => a - b);
    const n = numbers.length;

    // Mean
    const mean = numbers.reduce((sum, val) => sum + val, 0) / n;

    // Median
    let median;
    if (n % 2 === 0) {
        median = (numbers[n / 2 - 1] + numbers[n / 2]) / 2;
    } else {
        median = numbers[Math.floor(n / 2)];
    }

    // Standard Deviation
    const variance = numbers.reduce((sum, val) => sum + Math.pow(val - mean, 2), 0) / (n - 1);
    const stdDev = Math.sqrt(variance);

    // Min and Max
    const min = numbers[0];
    const max = numbers[n - 1];

    return { mean, median, stdDev, min, max, count: n };
    //                     ❌ WHERE IS MODE?
}
```

**Issue**: The function calculates mean, median, std dev, min, max - but NOT mode!

**Impact**: If the UI or documentation claims to calculate mode, users will not get that result.

Let me check if mode is actually used anywhere...

---

## Checking Mode Usage

Need to check:
1. Does the UI show mode?
2. Is mode displayed to users?
3. Is this advertised as a feature?

Let me search for "mode" in the codebase...

---

## Deeper Analysis - Median Calculation

Let me verify the median calculation is correct:

### Test Case 1: Even count
```
Data: [1, 2, 3, 4]
n = 4
n % 2 === 0 (true)
median = (numbers[4/2 - 1] + numbers[4/2]) / 2
       = (numbers[1] + numbers[2]) / 2
       = (2 + 3) / 2
       = 2.5 ✓ Correct!
```

### Test Case 2: Odd count
```
Data: [1, 2, 3, 4, 5]
n = 5
n % 2 === 0 (false)
median = numbers[Math.floor(5/2)]
       = numbers[Math.floor(2.5)]
       = numbers[2]
       = 3 ✓ Correct!
```

**Median calculation is CORRECT** ✅

---

## Checking Standard Deviation Formula

```javascript
const variance = numbers.reduce((sum, val) => sum + Math.pow(val - mean, 2), 0) / (n - 1);
const stdDev = Math.sqrt(variance);
```

### Formula Check:

**Sample Standard Deviation**:
```
s = √[Σ(x - x̄)² / (n-1)]
```

**Code**:
- Σ(x - x̄)²: `numbers.reduce((sum, val) => sum + Math.pow(val - mean, 2), 0)` ✓
- Divide by (n-1): `/ (n - 1)` ✓ (sample std dev, not population)
- Square root: `Math.sqrt(variance)` ✓

**Assessment**: Standard deviation formula is CORRECT ✅

---

## Edge Case: What if n = 1?

```javascript
const variance = numbers.reduce(...) / (n - 1);
```

If n = 1, this becomes division by zero!
```
variance = something / (1 - 1) = something / 0 = Infinity
stdDev = Math.sqrt(Infinity) = Infinity
```

**Potential Issue**: 🟡 Standard deviation returns Infinity for single value

**Is this a bug?** Debatable:
- Mathematically: Standard deviation is undefined for n=1
- Returning Infinity is not ideal but indicates the issue
- Should probably return null or throw error

**Severity**: LOW (rare edge case, mathematically ambiguous)

---

## Checking Min/Max

```javascript
const min = numbers[0];
const max = numbers[n - 1];
```

**Analysis**:
- Array is sorted: `data.filter(n => !isNaN(n)).sort((a, b) => a - b)`
- `numbers[0]` is the smallest value ✓
- `numbers[n - 1]` is the largest value ✓

**Assessment**: Min/Max are CORRECT ✅

---

## Summary of Statistics Calculator

| Function | Status | Notes |
|----------|--------|-------|
| Mean | ✅ CORRECT | Standard average formula |
| Median | ✅ CORRECT | Handles even/odd correctly |
| Mode | ❌ MISSING | Not calculated at all! |
| Std Dev | ✅ CORRECT | Sample std dev (n-1) |
| Min | ✅ CORRECT | First element of sorted array |
| Max | ✅ CORRECT | Last element of sorted array |
| Edge: n=1 | 🟡 ISSUE | StdDev returns Infinity |

**Critical Finding**: MODE IS NOT CALCULATED!

This is only a bug if:
1. Documentation or UI claims to calculate mode
2. Users expect mode in results

Need to check the UI...

