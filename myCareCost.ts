interface PolicyComparisonResult {
  age: number;
  phase: string;

  premiumPaid: number;
  dividendReceived: number;

  careCost: number;
  insuranceBenefit: number;

  outOfPocket: number;

  cumulativePremiumCost: number;
  cumulativeBenefit: number;
  cumulativeOutOfPocket: number;
}


// ----------------------------
// INPUTS
// ----------------------------

const baseDeductible = 15000;

const benefitPercentageLimit = 0.80;

const careStartAge = 82;


// Toggle dividend usage
const applyDividend = true;


// from LTC projection
import { projection } from './costProjection';


// policy constants
import {
  myCarePolicy,
  goldInflationPolicy
} from './myCarePolictConstant';



// ----------------------------
// VARIABLES
// ----------------------------

let results: PolicyComparisonResult[] = [];


let totalPremiumPaid = 0;

let totalDividend = 0;

let totalBenefitsPaid = 0;


let cumulativeOutOfPocket = 0;

// The dollar deductible increases each year by the inflation protection mechanism (3%)
// and only needs to be satisfied once per lifetime of the policy.
const deductibleAtClaim = baseDeductible * Math.pow(1.03, careStartAge - 55);
let deductibleRemaining = deductibleAtClaim;


// ----------------------------
// PHASE 1
// Premium accumulation
// Age 55 -> care start
// ----------------------------


for (const year of myCarePolicy) {


  if (year.age >= careStartAge) {
    break;
  }



  const dividend =
    applyDividend
      ? year.netDividend
      : 0;



  const yearlyNetPremium =
    year.grossPremium - dividend;



  totalPremiumPaid +=
    year.grossPremium;



  totalDividend +=
    dividend;



  cumulativeOutOfPocket +=
    yearlyNetPremium;



  results.push({

    age: year.age,

    phase: "Premium Phase",

    premiumPaid:
      year.grossPremium,

    dividendReceived:
      dividend,

    careCost: 0,

    insuranceBenefit: 0,

    outOfPocket:
      yearlyNetPremium,


    cumulativePremiumCost:
      cumulativeOutOfPocket,


    cumulativeBenefit:
      totalBenefitsPaid,


    cumulativeOutOfPocket

  });

}



// ----------------------------
// PHASE 2
// Care + Benefits
// ----------------------------


for (const month of projection) {



  const policyYear =
    Math.floor(month.age - 55) + 1;



  const policy =
    goldInflationPolicy.find(
      x =>
      x.policyYear === policyYear
    );



  if (!policy) {
    continue;
  }



  let insuranceBenefit = 0;



  // -------------------------
  // Deductible period
  // -------------------------

  if (deductibleRemaining > 0) {


    const deductiblePayment =
      Math.min(
        deductibleRemaining,
        month.monthlyCost
      );


    deductibleRemaining -=
      deductiblePayment;


  }


  // -------------------------
  // Benefit period
  // -------------------------

  else {



    const maxByCoinsurance =
      month.monthlyCost *
      benefitPercentageLimit;



    const remainingLifetimeBenefit =
      policy.policyLifetimeMaximum -
      totalBenefitsPaid;



    insuranceBenefit =
      Math.min(

        policy.maximumMonthlyBenefit,

        maxByCoinsurance,

        remainingLifetimeBenefit

      );



    totalBenefitsPaid +=
      insuranceBenefit;

  }




  const outOfPocket =
    month.monthlyCost -
    insuranceBenefit;



  cumulativeOutOfPocket +=
    outOfPocket;



  results.push({

    age: month.age,

    phase:
      "Care + Insurance",


    premiumPaid: 0,


    dividendReceived: 0,


    careCost:
      month.monthlyCost,


    insuranceBenefit,


    outOfPocket,


    cumulativePremiumCost:
      cumulativeOutOfPocket,


    cumulativeBenefit:
      totalBenefitsPaid,


    cumulativeOutOfPocket

  });


}



// ----------------------------
// SUMMARY
// ----------------------------


const totalCareCost =
  projection[
    projection.length - 1
  ].cumulativeCost;



const netPremiumCost =
  totalPremiumPaid -
  totalDividend;



const selfFundCost =
  totalCareCost +
  netPremiumCost;



const insuranceCost =
  cumulativeOutOfPocket;



const roi =
  (
    totalBenefitsPaid /
    netPremiumCost
  ) * 100;



console.log(
`
==============================
myCare Insurance Analysis
==============================

Dividend Applied:
${applyDividend}


Total Premium Paid:
$${totalPremiumPaid.toLocaleString()}


Total Dividend Received:
$${totalDividend.toLocaleString()}


Net Premium Cost:
$${netPremiumCost.toLocaleString()}



Base Deductible (age 55):
$${baseDeductible.toLocaleString()}

Inflated Deductible at Claim (age ${careStartAge}, 3%/yr):
$${deductibleAtClaim.toLocaleString(undefined, { maximumFractionDigits: 0 })}



Total LTC Cost:
$${totalCareCost.toLocaleString()}



Insurance Benefits Received:
$${totalBenefitsPaid.toLocaleString()}



Self Fund Cost:
$${selfFundCost.toLocaleString()}



Insurance Out-of-Pocket:
$${insuranceCost.toLocaleString()}



Savings:
$${(selfFundCost - insuranceCost)
.toLocaleString()}



ROI:
${roi.toFixed(2)}%


==============================
`
);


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

// ==============================
// myCare Insurance Analysis
// ==============================

// Dividend Applied:
// true

// Total Premium Paid:
// $106,315

// Total Dividend Received:
// $8,928

// Net Premium Cost:
// $97,387

// Base Deductible (age 55):
// $15,000

// Inflated Deductible at Claim (age 82, 3%/yr):
// $33,319  [= 15000 × 1.03^27]

// Total LTC Cost:
// $344,971.49

// Insurance Benefits Received:
// $243,774.84

// Self Fund Cost:
// $442,358.49

// Insurance Out-of-Pocket:
// $198,583.62

// Savings:
// $243,774.87

// ROI:
// 250.32%

// ==============================