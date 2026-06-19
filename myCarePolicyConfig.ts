// =============================================================
// myCarePolicyConfig.ts
//
// MyCare Gold Inflation Bundle — PolicyConfig for policyEngine.
//
// Pre-care:  annual gross premium paid, net dividend received.
//            Uses `netDividend` (net scenario) or 0 if toggle off.
// Care:      dollar deductible (inflated at 3%/yr) satisfied first,
//            then min(monthlyBenefit, 80% × cost, lifetimeMax remaining).
// =============================================================

import {
  myCarePolicy,
  goldInflationPolicy,
} from './myCarePolictConstant';

import type {
  PolicyConfig,
  PreCarePaymentFn,
  CareMonthBenefitFn,
} from './policyEngine';


// ----------------------------
// Inputs
// ----------------------------

const BASE_DEDUCTIBLE        = 15_000;
const BENEFIT_PCT_LIMIT      = 0.80;
const CARE_START_AGE         = 82;
const POLICY_START_AGE       = 55;

// Toggle: true = use net (illustrated) dividend; false = no dividend applied
const APPLY_DIVIDEND         = true;


// ----------------------------
// State shape
// ----------------------------

interface MyCarePolicyState {
  deductibleRemaining: number;
  totalBenefitsPaid:   number;
}


// ----------------------------
// Pre-care payment function
// ----------------------------
// Each year: outflow = grossPremium, inflow = netDividend (or 0)

const myCarePreCarePayment: PreCarePaymentFn<MyCarePolicyState> = (
  year, age, state
) => {
  const row = myCarePolicy.find(y => y.age === age);

  if (!row) {
    return { outflow: 0, inflow: 0, label: 'no-data', state };
  }

  const inflow = APPLY_DIVIDEND ? row.netDividend : 0;

  return {
    outflow: row.grossPremium,
    inflow,
    label:  `policyYear ${year} | age ${age}`,
    state,                          // MyCare pre-care has no state mutation
  };
};


// ----------------------------
// Care benefit function
// ----------------------------
// Step 1: satisfy dollar deductible
// Step 2: pay min(monthlyBenefit, 80% × cost, lifetimeMax remaining)

const myCareBenefit: CareMonthBenefitFn<MyCarePolicyState> = (
  residualCost, month, state
) => {
  // Find the policy year from the insured's age at this care month
  const policyYear  = Math.floor(month.age - POLICY_START_AGE) + 1;
  const policyRow   = goldInflationPolicy.find(x => x.policyYear === policyYear);

  if (!policyRow) {
    return { benefit: 0, state };
  }

  const fullCost = month.monthlyCost;   // original care cost for this month

  // ── Deductible period ──────────────────────────────────────
  if (state.deductibleRemaining > 0) {
    const deductiblePayment = Math.min(state.deductibleRemaining, fullCost);
    return {
      benefit: 0,
      state: {
        ...state,
        deductibleRemaining: state.deductibleRemaining - deductiblePayment,
      },
    };
  }

  // ── Benefit period ─────────────────────────────────────────
  const maxByCoinsurance       = fullCost * BENEFIT_PCT_LIMIT;
  const remainingLifetimeBenefit = policyRow.policyLifetimeMaximum - state.totalBenefitsPaid;

  const benefit = Math.min(
    policyRow.maximumMonthlyBenefit,
    maxByCoinsurance,
    remainingLifetimeBenefit,
    residualCost,     // can't pay more than what's left on this month's bill
  );

  return {
    benefit,
    state: {
      ...state,
      totalBenefitsPaid: state.totalBenefitsPaid + benefit,
    },
  };
};


// ----------------------------
// Assemble config
// ----------------------------

// Deductible inflated to care-start age at 3%/yr (CPI-U mechanism)
const inflatedDeductible =
  BASE_DEDUCTIBLE * Math.pow(1.03, CARE_START_AGE - POLICY_START_AGE);

export const myCarePolicyConfig: PolicyConfig<MyCarePolicyState> = {
  name:            `MyCare Gold Inflation Bundle (dividend: ${APPLY_DIVIDEND})`,
  oneTimePayments: [],
  preCarePayments: [myCarePreCarePayment],
  careBenefits:    [myCareBenefit],
  initialState: {
    deductibleRemaining: inflatedDeductible,
    totalBenefitsPaid:   0,
  },
  careStartAge:    CARE_START_AGE,
  policyStartAge:  POLICY_START_AGE,
};
