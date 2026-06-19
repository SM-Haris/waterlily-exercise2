// =============================================================
// combinedDataModel.ts
//
// Entry point — runs all three policy simulations through the
// unified policyEngine and prints a comparison table.
//
// Usage:  bun run ./combinedDataModel.ts
// =============================================================

import { runSimulation, printSummary } from './policyEngine';
import { myCarePolicyConfig }               from './myCarePolicyConfig';
import {
  foreCarePolicyConfigGuaranteed,
  foreCarePolicyConfigNonGuaranteed,
} from './foreCarePolicyConfig';


// ----------------------------
// Run all three simulations
// ----------------------------

console.log('\n\n╔══════════════════════════════════════╗');
console.log(  '║   Combined LTC Policy Analysis       ║');
console.log(  '╚══════════════════════════════════════╝');

const myResult        = runSimulation(myCarePolicyConfig);
const fcGuaranteed    = runSimulation(foreCarePolicyConfigGuaranteed);
const fcNonGuaranteed = runSimulation(foreCarePolicyConfigNonGuaranteed);


// ----------------------------
// Side-by-side comparison
// ----------------------------

const fmt = (n: number) =>
  '$' + Math.round(n).toLocaleString();

const pct = (n: number) =>
  n.toFixed(2) + '%';

const policies = [
  { label: 'MyCare Gold',          s: myResult.summary },
  { label: 'ForeCare Guaranteed',  s: fcGuaranteed.summary },
  { label: 'ForeCare Non-Guar.',   s: fcNonGuaranteed.summary },
];

const col = 22;
const pad = (str: string) => str.padEnd(col);

console.log('\n\n╔══════════════════════════════════════════════════════════════════════════╗');
console.log(  '║                    Side-by-Side Comparison                              ║');
console.log(  '╚══════════════════════════════════════════════════════════════════════════╝\n');

console.log(
  ''.padEnd(28) +
  policies.map(p => pad(p.label)).join('')
);
console.log('─'.repeat(28 + col * policies.length));

const rows: [string, (s: typeof myResult.summary) => string][] = [
  ['One-Time Cost',          s => fmt(s.oneTimeCost)],
  ['Pre-Care Outflow',       s => fmt(s.totalOutflow)],
  ['Pre-Care Inflow',        s => fmt(s.totalInflow)],
  ['Net Pre-Care Cost',      s => fmt(s.netPreCareCost)],
  ['Total Insurance Cost',   s => fmt(s.totalInsuranceCost)],
  ['─'.repeat(26),           _ => '─'.repeat(col - 2)],
  ['Total LTC Cost',         s => fmt(s.totalCareCost)],
  ['Benefits Received',      s => fmt(s.totalBenefitsPaid)],
  ['Care Out-of-Pocket',     s => fmt(s.careOutOfPocket)],
  ['─'.repeat(26),           _ => '─'.repeat(col - 2)],
  ['Self-Fund Cost',         s => fmt(s.selfFundCost)],
  ['Insurance Total OOP',    s => fmt(s.insuranceTotalOOP)],
  ['Savings',                s => fmt(s.savings)],
  ['ROI',                    s => pct(s.roi)],
];

for (const [label, fn] of rows) {
  console.log(
    label.padEnd(28) +
    policies.map(p => pad(fn(p.s))).join('')
  );
}

console.log('─'.repeat(28 + col * policies.length));
console.log('\nNote: All dollar amounts rounded to nearest dollar.');
console.log('      ForeCare has no deductible or coinsurance; MyCare has both.\n');


// Long-Term Care Projection
// -------------------------
// Month 01 | Age 82.1 | Early Care      | $1,998 | Cumulative: $1,998
// Month 02 | Age 82.2 | Early Care      | $1,998 | Cumulative: $3,996
// Month 03 | Age 82.3 | Early Care      | $1,998 | Cumulative: $5,994
// Month 04 | Age 82.3 | Early Care      | $1,998 | Cumulative: $7,992
// Month 05 | Age 82.4 | Early Care      | $1,998 | Cumulative: $9,990
// Month 06 | Age 82.5 | Early Care      | $1,998 | Cumulative: $11,988
// Month 07 | Age 82.6 | Early Care      | $1,998 | Cumulative: $13,986
// Month 08 | Age 82.7 | Early Care      | $1,998 | Cumulative: $15,984
// Month 09 | Age 82.8 | Early Care      | $1,998 | Cumulative: $17,982
// Month 10 | Age 82.8 | Early Care      | $1,998 | Cumulative: $19,980
// Month 11 | Age 82.9 | Early Care      | $1,998 | Cumulative: $21,978
// Month 12 | Age 83.0 | Early Care      | $1,998 | Cumulative: $23,976
// Month 13 | Age 83.1 | Early Care      | $2,105.89 | Cumulative: $26,081.89
// Month 14 | Age 83.2 | Early Care      | $2,105.89 | Cumulative: $28,187.78
// Month 15 | Age 83.3 | Early Care      | $2,105.89 | Cumulative: $30,293.68
// Month 16 | Age 83.3 | Early Care      | $2,105.89 | Cumulative: $32,399.57
// Month 17 | Age 83.4 | Moderate Care   | $7,853.35 | Cumulative: $40,252.92
// Month 18 | Age 83.5 | Moderate Care   | $7,853.35 | Cumulative: $48,106.28
// Month 19 | Age 83.6 | Moderate Care   | $7,853.35 | Cumulative: $55,959.63
// Month 20 | Age 83.7 | Moderate Care   | $7,853.35 | Cumulative: $63,812.98
// Month 21 | Age 83.8 | Moderate Care   | $7,853.35 | Cumulative: $71,666.34
// Month 22 | Age 83.8 | Moderate Care   | $7,853.35 | Cumulative: $79,519.69
// Month 23 | Age 83.9 | Moderate Care   | $7,853.35 | Cumulative: $87,373.05
// Month 24 | Age 84.0 | Moderate Care   | $7,853.35 | Cumulative: $95,226.4
// Month 25 | Age 84.1 | Moderate Care   | $8,277.44 | Cumulative: $103,503.84
// Month 26 | Age 84.2 | Moderate Care   | $8,277.44 | Cumulative: $111,781.27
// Month 27 | Age 84.3 | Moderate Care   | $8,277.44 | Cumulative: $120,058.71
// Month 28 | Age 84.3 | Moderate Care   | $8,277.44 | Cumulative: $128,336.14
// Month 29 | Age 84.4 | Moderate Care   | $8,277.44 | Cumulative: $136,613.58
// Month 30 | Age 84.5 | Moderate Care   | $8,277.44 | Cumulative: $144,891.01
// Month 31 | Age 84.6 | Full Care       | $12,096.76 | Cumulative: $156,987.78
// Month 32 | Age 84.7 | Full Care       | $12,096.76 | Cumulative: $169,084.54
// Month 33 | Age 84.8 | Full Care       | $12,096.76 | Cumulative: $181,181.3
// Month 34 | Age 84.8 | Full Care       | $12,096.76 | Cumulative: $193,278.07
// Month 35 | Age 84.9 | Full Care       | $12,096.76 | Cumulative: $205,374.83
// Month 36 | Age 85.0 | Full Care       | $12,096.76 | Cumulative: $217,471.6
// Month 37 | Age 85.1 | Full Care       | $12,749.99 | Cumulative: $230,221.59
// Month 38 | Age 85.2 | Full Care       | $12,749.99 | Cumulative: $242,971.58
// Month 39 | Age 85.3 | Full Care       | $12,749.99 | Cumulative: $255,721.57
// Month 40 | Age 85.3 | Full Care       | $12,749.99 | Cumulative: $268,471.56
// Month 41 | Age 85.4 | Full Care       | $12,749.99 | Cumulative: $281,221.54
// Month 42 | Age 85.5 | Full Care       | $12,749.99 | Cumulative: $293,971.53
// Month 43 | Age 85.6 | Full Care       | $12,749.99 | Cumulative: $306,721.52
// Month 44 | Age 85.7 | Full Care       | $12,749.99 | Cumulative: $319,471.51
// Month 45 | Age 85.8 | Full Care       | $12,749.99 | Cumulative: $332,221.5
// Month 46 | Age 85.8 | Full Care       | $12,749.99 | Cumulative: $344,971.49

// -------------------------
// Total care duration: 3.8 years
// Total projected cost: $344,971.49


// ╔══════════════════════════════════════╗
// ║   Combined LTC Policy Analysis       ║
// ╚══════════════════════════════════════╝

// ==============================
// MyCare Gold Inflation Bundle (dividend: true)
// ==============================

// --- Pre-Care Costs ---

// One-Time Payment:
// $0

// Total Outflow (premiums/riders):
// $106,315

// Total Inflow (dividends/interest):
// $8,928

// Net Pre-Care Cost:
// $97,387

// Total Insurance Cost (one-time + net pre-care):
// $97,387


// --- Care Phase ---

// Total LTC Cost:
// $344,971.49

// Insurance Benefits Received:
// $243,774.84

// Care Out-of-Pocket:
// $101,196.62


// --- Net Comparison ---

// Self-Fund Cost (insurance cost + full care bill):
// $442,358.49

// Insurance Total Out-of-Pocket:
// $198,583.62

// Savings:
// $243,774.87

// ROI:
// 250.32%

// ==============================


// ==============================
// ForeCare — Guaranteed Interest Scenario
// ==============================

// --- Pre-Care Costs ---

// One-Time Payment:
// $100,000

// Total Outflow (premiums/riders):
// $26,862

// Total Inflow (dividends/interest):
// $0

// Net Pre-Care Cost:
// $26,862

// Total Insurance Cost (one-time + net pre-care):
// $126,862


// --- Care Phase ---

// Total LTC Cost:
// $344,971.49

// Insurance Benefits Received:
// $157,409.56

// Care Out-of-Pocket:
// $187,561.9


// --- Net Comparison ---

// Self-Fund Cost (insurance cost + full care bill):
// $471,833.49

// Insurance Total Out-of-Pocket:
// $314,423.9

// Savings:
// $157,409.59

// ROI:
// 124.08%

// ==============================


// ==============================
// ForeCare — Non-Guaranteed (4.5%) Scenario
// ==============================

// --- Pre-Care Costs ---

// One-Time Payment:
// $100,000

// Total Outflow (premiums/riders):
// $42,993

// Total Inflow (dividends/interest):
// $0

// Net Pre-Care Cost:
// $42,993

// Total Insurance Cost (one-time + net pre-care):
// $142,993


// --- Care Phase ---

// Total LTC Cost:
// $344,971.49

// Insurance Benefits Received:
// $157,409.56

// Care Out-of-Pocket:
// $187,561.9


// --- Net Comparison ---

// Self-Fund Cost (insurance cost + full care bill):
// $487,964.49

// Insurance Total Out-of-Pocket:
// $330,554.9

// Savings:
// $157,409.59

// ROI:
// 110.08%

// ==============================



// ╔══════════════════════════════════════════════════════════════════════════╗
// ║                    Side-by-Side Comparison                              ║
// ╚══════════════════════════════════════════════════════════════════════════╝

//                             MyCare Gold           ForeCare Guaranteed   ForeCare Non-Guar.
// ──────────────────────────────────────────────────────────────────────────────────────────────
// One-Time Cost               $0                    $100,000              $100,000
// Pre-Care Outflow            $106,315              $26,862               $42,993
// Pre-Care Inflow             $8,928                $0                    $0
// Net Pre-Care Cost           $97,387               $26,862               $42,993
// Total Insurance Cost        $97,387               $126,862              $142,993
// ──────────────────────────  ────────────────────  ────────────────────  ────────────────────
// Total LTC Cost              $344,971              $344,971              $344,971
// Benefits Received           $243,775              $157,410              $157,410
// Care Out-of-Pocket          $101,197              $187,562              $187,562
// ──────────────────────────  ────────────────────  ────────────────────  ────────────────────
// Self-Fund Cost              $442,358              $471,833              $487,964
// Insurance Total OOP         $198,584              $314,424              $330,555
// Savings                     $243,775              $157,410              $157,410
// ROI                         250.32%               124.08%               110.08%
// ──────────────────────────────────────────────────────────────────────────────────────────────

// Note: All dollar amounts rounded to nearest dollar.
//       ForeCare has no deductible or coinsurance; MyCare has both.