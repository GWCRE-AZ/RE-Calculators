# Third-Pass Audit - Deep Analysis

**Date**: 2025-11-04  
**Status**: 🔍 CRITICAL EXAMINATION IN PROGRESS

---

## Methodology

This third audit employs:
1. **Line-by-line code review** - Every calculation scrutinized
2. **Real-world test scenarios** - Actual commercial RE deals
3. **Mathematical proof verification** - Formula derivations checked
4. **Boundary testing** - Edge cases and limits
5. **Precision analysis** - Rounding and floating-point errors

---

## Calculator 1: Before-Tax DCF Analysis - Deep Dive

### Manual Test Case

**Scenario**: Tucson multifamily acquisition
```
Initial Investment: $1,000,000
Year 1 Potential Income: $150,000
Year 1 Expenses: $50,000
Vacancy Rate: 7%
Rent Escalation: 3% annually
Expense Escalation: 2% annually
Annual Debt Service: $60,000
Disposition Cap Rate: 6.5%
Sale Expense: 7%
Discount Rate: 10%
```

### Manual Calculation - Year 1:

```
Potential Income = $150,000 × (1.03)^(1-1) = $150,000 × 1 = $150,000 ✓
Effective Income = $150,000 × (1 - 0.07) = $150,000 × 0.93 = $139,500 ✓
Expenses = $50,000 × (1.02)^(1-1) = $50,000 × 1 = $50,000 ✓
NOI = $139,500 - $50,000 = $89,500 ✓
BTCF = $89,500 - $60,000 = $29,500 ✓
```

### Manual Calculation - Year 5:

```
Potential Income = $150,000 × (1.03)^4 = $150,000 × 1.1255 = $168,825 ✓
Effective Income = $168,825 × 0.93 = $157,007 ✓
Expenses = $50,000 × (1.02)^4 = $50,000 × 1.0824 = $54,121 ✓
NOI = $157,007 - $54,121 = $102,886 ✓
BTCF = $102,886 - $60,000 = $42,886 ✓
```

### Manual Calculation - Year 6 NOI (for sale):

```
Potential Income = $168,825 × 1.03 = $173,890 ✓
Effective Income = $173,890 × 0.93 = $161,718 ✓
Expenses = $54,121 × 1.02 = $55,203 ✓
Year 6 NOI = $161,718 - $55,203 = $106,515 ✓
```

### Manual Calculation - Disposition:

```
Sale Price = $106,515 / 0.065 = $1,638,692 ✓
Sale Expenses = $1,638,692 × 0.07 = $114,708 ✓
Net Sale Proceeds = $1,638,692 - $114,708 = $1,523,984 ✓
Year 5 Total CF = $42,886 + $1,523,984 = $1,566,870 ✓
```

### Cash Flow Series:
```
Year 0: -$1,000,000
Year 1: $29,500
Year 2: Calculate...
Year 3: Calculate...
Year 4: Calculate...
Year 5: $1,566,870
```

**Assessment**: DCF formula appears correct. ✅

---

## Checking for Potential Issues

### Issue 1: Array Indexing

**Code**: `years[4]` (line 78, 80, 93)

**Question**: Is this correct? Arrays are zero-indexed!

**Analysis**:
```javascript
for (let year = 1; year <= 5; year++) {
    years.push({
        year,
        ...
    });
}
```

After loop:
- `years[0]` = Year 1 data
- `years[1]` = Year 2 data
- `years[2]` = Year 3 data
- `years[3]` = Year 4 data
- `years[4]` = Year 5 data ✓

So `years[4]` correctly refers to Year 5. ✅

---

### Issue 2: Cash Flow Series Construction

**Code**:
```javascript
// Years 1-4 get BTCF only
if (year < 5) {
    cashFlows.push(btcf);
}
// ...later...
cashFlows.push(year5TotalCF);
```

**Question**: Are all 5 years included?

**Analysis**:
- Year 1: `year = 1`, `year < 5` = true → pushes BTCF ✓
- Year 2: `year = 2`, `year < 5` = true → pushes BTCF ✓
- Year 3: `year = 3`, `year < 5` = true → pushes BTCF ✓
- Year 4: `year = 4`, `year < 5` = true → pushes BTCF ✓
- Year 5: `year = 5`, `year < 5` = false → does NOT push BTCF ✓
- After loop: Manually pushes Year 5 total CF (BTCF + sale) ✓

Cash flow series will be:
```
[
  -1000000,      // Year 0 (initial)
  btcf_y1,       // Year 1
  btcf_y2,       // Year 2
  btcf_y3,       // Year 3
  btcf_y4,       // Year 4
  btcf_y5+sale   // Year 5
]
```

This is correct! ✅

---

### Issue 3: Growth Calculation Exponent

**Code**: `Math.pow(1 + rentEscalation / 100, year - 1)`

**Question**: Why `year - 1`?

**Analysis**:
- Year 1: `1.03^(1-1)` = `1.03^0` = 1.0 → No growth in Year 1 ✓
- Year 2: `1.03^(2-1)` = `1.03^1` = 1.03 → 3% growth from Year 1 ✓
- Year 3: `1.03^(3-1)` = `1.03^2` = 1.0609 → Compound growth ✓
- Year 4: `1.03^(4-1)` = `1.03^3` = 1.0927 ✓
- Year 5: `1.03^(5-1)` = `1.03^4` = 1.1255 ✓

This is correct! Year 1 uses the input value with no growth. ✅

---

## Checking Statistical Functions

Let me examine the statistical calculator for precision:

