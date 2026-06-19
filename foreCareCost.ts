// Interest Rate Guarantee

// Guaranteed Rate Period 1 Year
// Contract Year 1 Total Annual Interest Rate 4.50%
// Minimum Guaranteed Rate (years 2-9) 1.00%
// Minimum Guaranteed Rate (years 10+) 0.10%



// Coverage Summary

// LTC Coverage Single Life - Premier (3X contract value)
// Scheduled Accelerated Benefit Period 1 24 months
// Scheduled Extended Benefit Period 1 48 months
// Total Scheduled Benefit Period 1 72 months


// One time payment: 100,000
// Withdrawal Charge Period: 9 Year = 1%
// Guaranteed Rate Period: 1 Year
// LTC Rider Monthly Charge (per $1 of Contract Value): $0.00080
// No inflation check

// Assuming bracket 79-83

// My benefits:
// Accelerated [24months] $103,788, Extended [48months] $200,000, [Maximum I can get from policy] $303,788, [Maximum each month] $4,167

// Months dont matter because I am living less than allowed months


// Accelerted Benefits:
// Money you get early but gets reducred from later payments

// Contract Value, money you get at the end of each year
// Contract withdrawal incase of surrender the money you get after surrender deduction

// Pseudo code:
// First we calculate payments time:
// We pay 100000 one time and then each month we pay the rider delivery charges, 0.0008 per dollar until we become eligible



// What we get at the end:
// One we reach maturity we also get annuity which starts at 70 and then goes on for 10 years giving us 5610$ in case of guarantee and 762$ incase of non-guarentee
// Then we can get depending on our age the fixed amount of benefit guaranteed or not guaranteed


import { projection } from './costProjection';
import {
  guaranteedInterestPolicy,
  nonGuaranteedPolicy
} from './foreCareConstants';


// ----------------------------
// INPUTS
// ----------------------------

const oneTimePayment = 100_000;
const careStartAge   = 82;
const policyStartAge = 55;

// Annuity income option (PDF p.10): monthly income if annuitized at age 70 instead of using LTC.
// This is an ALTERNATIVE to LTC benefits — not income received during accumulation.
// Guaranteed scenario: withdrawalValue $123,393 × $4.55 per $1,000 = $561/month
// Non-guaranteed scenario: withdrawalValue $167,564 × $4.55 per $1,000 = $762/month
const annuityMonthlyGuaranteed    = 561;
const annuityMonthlyNonGuaranteed = 762;


// ----------------------------
// INTERFACES
// ----------------------------

interface PreCareYearResult {
  policyYear:             number;
  insuredAge:             string;
  riderCharge:            number;
  contractValue:          number;
  cumulativeRiderCharges: number;
  cumulativeTotalCost:    number;
}

interface CareMonthResult {
  month:                   number;
  age:                     number;
  phase:                   string;
  careCost:                number;
  fromAccelerated:         number;
  fromExtended:            number;
  insuranceBenefit:        number;
  outOfPocket:             number;
  acceleratedRemaining:    number;
  extendedRemaining:       number;
  cumulativeBenefit:       number;
  cumulativeOutOfPocket:   number;
}


// ----------------------------
// HELPERS
// ----------------------------

type PolicyData = typeof guaranteedInterestPolicy;

function lookup(
  policy: PolicyData,
  targetYear: number,
  field: 'riderCharges' | 'contractValue' | 'acceleratedBenefit' | 'maximumExtendedBenefit' | 'maximumMonthlyBenefit'
): number {
  const sorted = [...policy].sort((a, b) => a.contractYear - b.contractYear);
  const loArr  = sorted.filter(y => y.contractYear <= targetYear);
  const hiArr  = sorted.filter(y => y.contractYear >= targetYear);
  const lo     = loArr[loArr.length - 1];
  const hi     = hiArr[0];
  if (!lo) return hi[field];
  if (!hi || hi.contractYear === lo.contractYear) return lo[field];
  const t = (targetYear - lo.contractYear) / (hi.contractYear - lo.contractYear);
  return Math.round(lo[field] + t * (hi[field] - lo[field]));
}


// ----------------------------
// SIMULATION ENGINE
// ----------------------------

function runSimulation(
  policy: PolicyData,
  policyName: string,
  annuityMonthly: number
): { preCareResults: PreCareYearResult[]; careResults: CareMonthResult[] } {

  const careStartYear = careStartAge - policyStartAge + 1;  // 28


  // ----------------------------
  // PHASE 1 — Pre-care accumulation
  // Pay annual rider charges from policy start until care begins.
  // Rider charges are waived once LTC benefits begin (PDF p.12).
  // ----------------------------

  const preCareResults: PreCareYearResult[] = [];
  let cumulativeRiderCharges = 0;

  for (let yr = 1; yr < careStartYear; yr++) {
    const riderCharge   = lookup(policy, yr, 'riderCharges');
    const contractValue = lookup(policy, yr, 'contractValue');

    cumulativeRiderCharges += riderCharge;

    preCareResults.push({
      policyYear:             yr,
      insuredAge:             `${policyStartAge + yr - 1}-${policyStartAge + yr}`,
      riderCharge,
      contractValue,
      cumulativeRiderCharges,
      cumulativeTotalCost:    oneTimePayment + cumulativeRiderCharges,
    });
  }


  // ----------------------------
  // PHASE 2 — Care phase (monthly)
  // Benefits pay out of Accelerated Benefit (contract value) first.
  // Once exhausted, Extended Benefit ($200K fixed pool) takes over.
  // Rider charges are waived during this entire period (PDF p.12).
  // ----------------------------

  const acceleratedBenefitStart = lookup(policy, careStartYear, 'acceleratedBenefit');
  const extendedBenefitStart    = lookup(policy, careStartYear, 'maximumExtendedBenefit');
  const maxMonthlyBenefit       = lookup(policy, careStartYear, 'maximumMonthlyBenefit');

  const careResults: CareMonthResult[] = [];
  let acceleratedRemaining = acceleratedBenefitStart;
  let extendedRemaining    = extendedBenefitStart;
  let totalBenefitsPaid    = 0;
  let cumulativeCareOOP    = 0;
  let cumulativeBenefit    = 0;

  for (const month of projection) {

    const totalPoolRemaining = acceleratedRemaining + extendedRemaining;
    const benefit     = Math.min(maxMonthlyBenefit, month.monthlyCost, totalPoolRemaining);

    // Draw from Accelerated Benefit first, then Extended
    const fromAccelerated = Math.min(benefit, acceleratedRemaining);
    const fromExtended    = benefit - fromAccelerated;

    acceleratedRemaining -= fromAccelerated;
    extendedRemaining    -= fromExtended;
    totalBenefitsPaid    += benefit;
    cumulativeCareOOP    += month.monthlyCost - benefit;
    cumulativeBenefit    += benefit;

    careResults.push({
      month:                 month.month,
      age:                   month.age,
      phase:                 month.phase,
      careCost:              month.monthlyCost,
      fromAccelerated,
      fromExtended,
      insuranceBenefit:      benefit,
      outOfPocket:           month.monthlyCost - benefit,
      acceleratedRemaining,
      extendedRemaining,
      cumulativeBenefit,
      cumulativeOutOfPocket: cumulativeCareOOP,
    });
  }


  // ----------------------------
  // SUMMARY CALCULATIONS
  // ----------------------------

  const totalRiderChargesPaid = cumulativeRiderCharges;
  const totalInsuranceCost    = oneTimePayment + totalRiderChargesPaid;
  const careOutOfPocket       = cumulativeCareOOP;
  const totalCareCost         = projection[projection.length - 1].cumulativeCost;

  // Total out-of-pocket with insurance = what you paid in (premium + riders) + unpaid care
  const insuranceTotalOOP = totalInsuranceCost + careOutOfPocket;

  // Self-fund comparison: same insurance cost baseline + paying full care bill yourself
  const selfFundCost = totalInsuranceCost + totalCareCost;

  // Savings = care costs the insurance covered (= totalBenefitsPaid)
  const savings = selfFundCost - insuranceTotalOOP;

  // ROI = LTC benefits received / total invested (premium + riders)
  const roi = (totalBenefitsPaid / totalInsuranceCost) * 100;


  // ----------------------------
  // OUTPUT
  // ----------------------------

  console.log(
`
==============================
ForeCare Analysis — ${policyName}
==============================

--- Money Spent (pre-care, ${careStartYear - 1} years) ---

One-Time Premium:
$${oneTimePayment.toLocaleString()}

Total Rider Charges (ages ${policyStartAge}–${careStartAge - 1}):
$${totalRiderChargesPaid.toLocaleString()}

Total Insurance Cost:
$${totalInsuranceCost.toLocaleString()}

Note: Rider charges are waived once LTC benefits begin.


--- Benefits Available at Care Start (Age ${careStartAge}, Policy Year ${careStartYear}) ---

Accelerated Benefit (contract value):
$${acceleratedBenefitStart.toLocaleString()}

Maximum Extended Benefit (fixed pool):
$${extendedBenefitStart.toLocaleString()}

Total LTC Benefit Pool:
$${(acceleratedBenefitStart + extendedBenefitStart).toLocaleString()}

Maximum Monthly Benefit:
$${maxMonthlyBenefit.toLocaleString()}


--- Care Phase (${projection.length} months) ---

Total Care Cost:
$${totalCareCost.toLocaleString()}

Paid from Accelerated Benefit:
$${Math.round(acceleratedBenefitStart - acceleratedRemaining).toLocaleString()}

Paid from Extended Benefit:
$${Math.round(extendedBenefitStart - extendedRemaining).toLocaleString()}

Total Insurance Benefits Paid:
$${Math.round(totalBenefitsPaid).toLocaleString()}

Accelerated Benefit Remaining (death benefit):
$${Math.round(acceleratedRemaining).toLocaleString()}

Extended Benefit Remaining (unused):
$${Math.round(extendedRemaining).toLocaleString()}

Care Out-of-Pocket:
$${Math.round(careOutOfPocket).toLocaleString()}


--- Net Comparison ---

Insurance Total Out-of-Pocket:
$${Math.round(insuranceTotalOOP).toLocaleString()}

Self-Fund Total Cost (insurance cost + full care bill):
$${Math.round(selfFundCost).toLocaleString()}

Savings vs Self-Funding:
$${Math.round(savings).toLocaleString()}


--- ROI ---

${roi.toFixed(2)}%


--- Annuity Alternative (if annuitized at age 70 instead of LTC use) ---

Monthly income (Life annuity, 10-yr guaranteed payments):
$${annuityMonthly.toLocaleString()}/month

Note: Annuitizing would surrender the LTC benefit. These are
mutually exclusive options per the policy illustration (PDF p.10).

==============================
`
  );

  return { preCareResults, careResults };
}


// ----------------------------
// RUN BOTH SCENARIOS
// ----------------------------

runSimulation(guaranteedInterestPolicy, 'Guaranteed Interest',   annuityMonthlyGuaranteed);
runSimulation(nonGuaranteedPolicy,      'Non-Guaranteed (4.5%)', annuityMonthlyNonGuaranteed);

