// =============================================================
// foreCarePolicyConfig.ts
//
// ForeCare Annuity-LTC Hybrid — PolicyConfig for policyEngine.
//
// Pre-care:  annual rider charge looked up from the illustration table.
//            One-time premium of $100,000 at inception.
// Care:      dual-pool benefit: Accelerated Benefit (contract value)
//            drains first, then Extended Benefit ($200K fixed pool).
//            Monthly cap: maximumMonthlyBenefit from the table.
//            No deductible; no coinsurance percentage.
//            Rider charges are waived during care (PDF p.12).
// =============================================================

import {
  guaranteedInterestPolicy,
  nonGuaranteedPolicy,
} from './foreCareConstants';

import type {
  PolicyConfig,
  PreCarePaymentFn,
  CareMonthBenefitFn,
} from './policyEngine';


// ----------------------------
// Inputs
// ----------------------------

const ONE_TIME_PAYMENT  = 100_000;
const CARE_START_AGE    = 82;
const POLICY_START_AGE  = 55;


// ----------------------------
// State shape
// ----------------------------

interface ForeCarePolicyState {
  acceleratedRemaining: number;
  extendedRemaining:    number;
  totalBenefitsPaid:    number;
}


// ----------------------------
// Lookup helper
// ----------------------------
// ForeCare illustrations only provide data for selected years (e.g. 25, 30, 35…),
// so we interpolate linearly between the two nearest bracketing rows.

type ForeCareTable = typeof guaranteedInterestPolicy;
type ForeCareField = 'riderCharges' | 'contractValue' | 'acceleratedBenefit' | 'maximumExtendedBenefit' | 'maximumMonthlyBenefit';

function lookup(table: ForeCareTable, targetYear: number, field: ForeCareField): number {
  const sorted = [...table].sort((a, b) => a.contractYear - b.contractYear);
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
// Config factory
// ----------------------------
// Returns a PolicyConfig for a given ForeCare illustration table.
// Used to produce both Guaranteed and Non-Guaranteed scenarios.

function makeForeCareConfig(
  table:         ForeCareTable,
  name:          string,
  annuityNote:   string,
): PolicyConfig<ForeCarePolicyState> {

  const careStartYear = CARE_START_AGE - POLICY_START_AGE + 1;   // 28

  // ── Pre-care: annual rider charge ─────────────────────────
  const foreCarerRiderCharge: PreCarePaymentFn<ForeCarePolicyState> = (
    year, _age, state
  ) => ({
    outflow: lookup(table, year, 'riderCharges'),
    inflow:  0,                         // no inflow during accumulation phase
    label:  `riderCharge year ${year}`,
    state,                              // ForeCare pre-care has no state mutation
  });


  // ── Care: dual-pool benefit ───────────────────────────────
  // Draw from Accelerated Benefit first; once exhausted, draw from Extended.
  const foreCareBenefit: CareMonthBenefitFn<ForeCarePolicyState> = (
    residualCost, month, state
  ) => {
    const maxMonthly         = lookup(table, careStartYear, 'maximumMonthlyBenefit');
    const totalPoolRemaining = state.acceleratedRemaining + state.extendedRemaining;

    const benefit       = Math.min(maxMonthly, residualCost, totalPoolRemaining);
    const fromAccel     = Math.min(benefit, state.acceleratedRemaining);
    const fromExtended  = benefit - fromAccel;

    return {
      benefit,
      state: {
        acceleratedRemaining: state.acceleratedRemaining - fromAccel,
        extendedRemaining:    state.extendedRemaining    - fromExtended,
        totalBenefitsPaid:    state.totalBenefitsPaid    + benefit,
      },
    };
  };


  // ── Initial state: benefit pools at care-start year ───────
  const acceleratedStart = lookup(table, careStartYear, 'acceleratedBenefit');
  const extendedStart    = lookup(table, careStartYear, 'maximumExtendedBenefit');

  return {
    name,
    oneTimePayments: [ONE_TIME_PAYMENT],
    preCarePayments: [foreCarerRiderCharge],
    careBenefits:    [foreCareBenefit],
    initialState: {
      acceleratedRemaining: acceleratedStart,
      extendedRemaining:    extendedStart,
      totalBenefitsPaid:    0,
    },
    careStartAge:   CARE_START_AGE,
    policyStartAge: POLICY_START_AGE,
  };
}


// ----------------------------
// Exported configs
// ----------------------------

export const foreCarePolicyConfigGuaranteed = makeForeCareConfig(
  guaranteedInterestPolicy,
  'ForeCare — Guaranteed Interest Scenario',
  'Monthly annuity (life, 10-yr guaranteed) if annuitized at 70: $561/month',
);

export const foreCarePolicyConfigNonGuaranteed = makeForeCareConfig(
  nonGuaranteedPolicy,
  'ForeCare — Non-Guaranteed (4.5%) Scenario',
  'Monthly annuity (life, 10-yr guaranteed) if annuitized at 70: $762/month',
);
