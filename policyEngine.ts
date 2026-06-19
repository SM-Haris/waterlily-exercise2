// =============================================================
// policyEngine.ts
// Generic two-phase LTC insurance simulation engine.
//
// Phase 1 — Pre-care:  iterate years, call payment fns
// Phase 2 — Care:      iterate projection months, call benefit fns
//
// The engine is generic over state S so each policy can carry
// its own mutable tracking object without the engine knowing
// what it contains.
// =============================================================

import { projection, ProjectionResult } from './costProjection';

export type { ProjectionResult };


// -------------------------------------------------------------
// Core types
// -------------------------------------------------------------

/**
 * A single month from the LTC projection.
 * Re-exported so config files can type their functions against it.
 */
export type ProjectionMonth = ProjectionResult;


/**
 * A payment calculation that runs once per pre-care YEAR.
 *
 *   outflow — money leaving your pocket this year (premium, rider charge…)
 *   inflow  — money coming back this year        (dividend, interest…)
 *   label   — human-readable name for this cash-flow
 */
export type PreCarePaymentFn<S> = (
  year:  number,
  age:   number,
  state: S
) => {
  outflow: number;
  inflow:  number;
  label:   string;
  state:   S;        // updated state (return same object if unchanged)
};


/**
 * A benefit calculation that runs once per care MONTH.
 *
 *   benefit — amount the policy covers this month
 *   state   — updated state after drawing from whatever pools exist
 */
export type CareMonthBenefitFn<S> = (
  careCost: number,
  month:    ProjectionMonth,
  state:    S
) => {
  benefit: number;
  state:   S;
};


/**
 * Full configuration object passed to runSimulation().
 *
 * oneTimePayments  — lump-sum costs at policy inception (e.g. $100K annuity premium).
 *                    These are added to the total cost baseline but do NOT appear in
 *                    the year-by-year pre-care loop.
 *
 * preCarePayments  — array of fns called each pre-care year, in order.
 *                    Each fn contributes outflow / inflow for that year.
 *
 * careBenefits     — array of fns called each care month, in order.
 *                    The combined benefit is the sum of all fn returns.
 *
 * initialState     — starting value of the policy-specific state S.
 *
 * careStartAge     — age at which care begins (loop break condition).
 * policyStartAge   — age at policy inception  (used for year counter).
 */
export interface PolicyConfig<S> {
  name:            string;
  oneTimePayments: number[];
  preCarePayments: PreCarePaymentFn<S>[];
  careBenefits:    CareMonthBenefitFn<S>[];
  initialState:    S;
  careStartAge:    number;
  policyStartAge:  number;
}


// -------------------------------------------------------------
// Row types for the result tables
// -------------------------------------------------------------

export interface PreCareRow {
  year:                 number;
  age:                  number;
  outflow:              number;
  inflow:               number;
  netOutflow:           number;
  cumulativeOutflow:    number;
  cumulativeInflow:     number;
  cumulativeNetOutflow: number;
}

export interface CareMonthRow {
  month:                number;
  age:                  number;
  phase:                string;
  careCost:             number;
  benefit:              number;
  outOfPocket:          number;
  cumulativeBenefit:    number;
  cumulativeOutOfPocket: number;
}

export interface SimulationSummary {
  // --- pre-care ---
  oneTimeCost:          number;
  totalOutflow:         number;   // gross premiums / rider charges paid
  totalInflow:          number;   // dividends / interest received
  netPreCareCost:       number;   // outflow − inflow
  totalInsuranceCost:   number;   // oneTime + netPreCareCost

  // --- care ---
  totalCareCost:        number;
  totalBenefitsPaid:    number;
  careOutOfPocket:      number;

  // --- comparison ---
  insuranceTotalOOP:    number;   // netPreCareCost + careOutOfPocket + oneTime
  selfFundCost:         number;   // oneTime + netPreCareCost + totalCareCost
  savings:              number;   // selfFundCost − insuranceTotalOOP
  roi:                  number;   // totalBenefitsPaid / totalInsuranceCost × 100
}

export interface SimulationResult<S> {
  preCareRows:  PreCareRow[];
  careMonthRows: CareMonthRow[];
  summary:      SimulationSummary;
  finalState:   S;
}


// -------------------------------------------------------------
// Engine
// -------------------------------------------------------------

export function runSimulation<S>(
  config: PolicyConfig<S>
): SimulationResult<S> {

  const {
    name,
    oneTimePayments,
    preCarePayments,
    careBenefits,
    careStartAge,
    policyStartAge,
  } = config;

  let state = structuredClone(config.initialState) as S;


  // -----------------------------------------------------------
  // PHASE 1 — Pre-care years
  // -----------------------------------------------------------

  const preCareRows: PreCareRow[] = [];
  let cumulativeOutflow = 0;
  let cumulativeInflow  = 0;

  const careStartYear = careStartAge - policyStartAge + 1;

  for (let yr = 1; yr < careStartYear; yr++) {

    const age = policyStartAge + yr - 1;

    // Aggregate contributions from all payment functions
    let yearOutflow = 0;
    let yearInflow  = 0;

    for (const payFn of preCarePayments) {
      const result = payFn(yr, age, state);
      yearOutflow += result.outflow;
      yearInflow  += result.inflow;
      state        = result.state;
    }

    cumulativeOutflow += yearOutflow;
    cumulativeInflow  += yearInflow;

    preCareRows.push({
      year:                 yr,
      age,
      outflow:              yearOutflow,
      inflow:               yearInflow,
      netOutflow:           yearOutflow - yearInflow,
      cumulativeOutflow,
      cumulativeInflow,
      cumulativeNetOutflow: cumulativeOutflow - cumulativeInflow,
    });
  }


  // -----------------------------------------------------------
  // PHASE 2 — Care months
  // -----------------------------------------------------------

  const careMonthRows: CareMonthRow[] = [];
  let totalBenefitsPaid = 0;
  let cumulativeCareOOP = 0;
  let cumulativeBenefit = 0;

  for (const month of projection) {

    // Aggregate benefit from all benefit functions
    let monthBenefit = 0;

    for (const benefitFn of careBenefits) {
      const result  = benefitFn(month.monthlyCost - monthBenefit, month, state);
      monthBenefit += result.benefit;
      state         = result.state;
    }

    const outOfPocket = month.monthlyCost - monthBenefit;
    totalBenefitsPaid += monthBenefit;
    cumulativeCareOOP += outOfPocket;
    cumulativeBenefit += monthBenefit;

    careMonthRows.push({
      month:                 month.month,
      age:                   month.age,
      phase:                 month.phase,
      careCost:              month.monthlyCost,
      benefit:               monthBenefit,
      outOfPocket,
      cumulativeBenefit,
      cumulativeOutOfPocket: cumulativeCareOOP,
    });
  }


  // -----------------------------------------------------------
  // Summary
  // -----------------------------------------------------------

  const oneTimeCost        = oneTimePayments.reduce((a, b) => a + b, 0);
  const netPreCareCost     = cumulativeOutflow - cumulativeInflow;
  const totalInsuranceCost = oneTimeCost + netPreCareCost;
  const totalCareCost      = projection[projection.length - 1].cumulativeCost;

  const insuranceTotalOOP  = totalInsuranceCost + cumulativeCareOOP;
  const selfFundCost       = totalInsuranceCost + totalCareCost;
  const savings            = selfFundCost - insuranceTotalOOP;
  const roi                = totalInsuranceCost > 0
    ? (totalBenefitsPaid / totalInsuranceCost) * 100
    : 0;

  const summary: SimulationSummary = {
    oneTimeCost,
    totalOutflow:       cumulativeOutflow,
    totalInflow:        cumulativeInflow,
    netPreCareCost,
    totalInsuranceCost,
    totalCareCost,
    totalBenefitsPaid,
    careOutOfPocket:    cumulativeCareOOP,
    insuranceTotalOOP,
    selfFundCost,
    savings,
    roi,
  };

  printSummary(name, summary);

  return { preCareRows, careMonthRows, summary, finalState: state };
}


// -------------------------------------------------------------
// Default printer (can be replaced by callers)
// -------------------------------------------------------------

export function printSummary(name: string, s: SimulationSummary): void {
  console.log(`
==============================
${name}
==============================

--- Pre-Care Costs ---

One-Time Payment:
$${s.oneTimeCost.toLocaleString()}

Total Outflow (premiums/riders):
$${s.totalOutflow.toLocaleString()}

Total Inflow (dividends/interest):
$${s.totalInflow.toLocaleString()}

Net Pre-Care Cost:
$${s.netPreCareCost.toLocaleString()}

Total Insurance Cost (one-time + net pre-care):
$${s.totalInsuranceCost.toLocaleString()}


--- Care Phase ---

Total LTC Cost:
$${s.totalCareCost.toLocaleString()}

Insurance Benefits Received:
$${s.totalBenefitsPaid.toLocaleString(undefined, { maximumFractionDigits: 2 })}

Care Out-of-Pocket:
$${s.careOutOfPocket.toLocaleString(undefined, { maximumFractionDigits: 2 })}


--- Net Comparison ---

Self-Fund Cost (insurance cost + full care bill):
$${s.selfFundCost.toLocaleString(undefined, { maximumFractionDigits: 2 })}

Insurance Total Out-of-Pocket:
$${s.insuranceTotalOOP.toLocaleString(undefined, { maximumFractionDigits: 2 })}

Savings:
$${s.savings.toLocaleString(undefined, { maximumFractionDigits: 2 })}

ROI:
${s.roi.toFixed(2)}%

==============================
`);
}
