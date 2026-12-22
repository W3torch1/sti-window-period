'use strict';
/**
 * sti-window-period
 * Typical STI/HIV test window periods and a date calculator.
 * Data: CDC/WHO guidance, reviewed by Dr. Kashif Nabi (DHA-licensed), STD TEST Clinic Dubai (https://stdtest.clinic/).
 * Educational use only. Not a diagnosis. Timing for each person is decided by a doctor.
 */
const TESTS = Object.freeze({
  "hiv_rapid": {
    "name": "HIV rapid antibody/antigen test",
    "infection": "HIV",
    "sample": "finger-prick blood",
    "earliest_days": 23,
    "conclusive_days": 90,
    "typical_turnaround": "15-30 minutes",
    "source": "https://www.cdc.gov/hiv/testing/index.html"
  },
  "hiv_4th_gen": {
    "name": "HIV 4th generation Ag/Ab test",
    "infection": "HIV",
    "sample": "venous blood",
    "earliest_days": 18,
    "conclusive_days": 45,
    "typical_turnaround": "1-2 days",
    "source": "https://www.cdc.gov/hiv/testing/index.html"
  },
  "hiv_rna": {
    "name": "HIV RNA PCR (nucleic acid test)",
    "infection": "HIV",
    "sample": "venous blood",
    "earliest_days": 10,
    "conclusive_days": 33,
    "typical_turnaround": "2-4 days",
    "source": "https://www.cdc.gov/hiv/testing/index.html"
  },
  "chlamydia": {
    "name": "Chlamydia NAAT",
    "infection": "Chlamydia trachomatis",
    "sample": "first-catch urine or swab",
    "earliest_days": 7,
    "conclusive_days": 14,
    "typical_turnaround": "1-3 days",
    "source": "https://www.cdc.gov/std/treatment-guidelines/screening-recommendations.htm"
  },
  "gonorrhoea": {
    "name": "Gonorrhoea NAAT",
    "infection": "Neisseria gonorrhoeae",
    "sample": "first-catch urine, throat or rectal swab",
    "earliest_days": 5,
    "conclusive_days": 14,
    "typical_turnaround": "1-3 days",
    "source": "https://www.cdc.gov/std/treatment-guidelines/screening-recommendations.htm"
  },
  "syphilis": {
    "name": "Syphilis serology (treponemal and non-treponemal)",
    "infection": "Treponema pallidum",
    "sample": "venous blood",
    "earliest_days": 21,
    "conclusive_days": 90,
    "typical_turnaround": "1-3 days",
    "source": "https://www.cdc.gov/std/treatment-guidelines/default.htm"
  },
  "hepatitis_b": {
    "name": "Hepatitis B surface antigen (HBsAg)",
    "infection": "Hepatitis B virus",
    "sample": "venous blood",
    "earliest_days": 30,
    "conclusive_days": 84,
    "typical_turnaround": "1-3 days",
    "source": "https://www.cdc.gov/std/treatment-guidelines/default.htm"
  },
  "hepatitis_c": {
    "name": "Hepatitis C antibody with RNA if reactive",
    "infection": "Hepatitis C virus",
    "sample": "venous blood",
    "earliest_days": 56,
    "conclusive_days": 84,
    "typical_turnaround": "1-3 days",
    "source": "https://www.cdc.gov/std/treatment-guidelines/default.htm"
  },
  "trichomonas": {
    "name": "Trichomonas vaginalis NAAT",
    "infection": "Trichomonas vaginalis",
    "sample": "first-catch urine or vaginal swab",
    "earliest_days": 5,
    "conclusive_days": 28,
    "typical_turnaround": "2-4 days",
    "source": "https://www.cdc.gov/std/treatment-guidelines/default.htm"
  },
  "mycoplasma_genitalium": {
    "name": "Mycoplasma genitalium NAAT",
    "infection": "Mycoplasma genitalium",
    "sample": "first-catch urine or vaginal swab",
    "earliest_days": 14,
    "conclusive_days": 28,
    "typical_turnaround": "2-4 days",
    "source": "https://www.cdc.gov/std/treatment-guidelines/mycoplasmagenitalium.htm"
  },
  "herpes_swab": {
    "name": "Herpes simplex PCR of a lesion",
    "infection": "HSV-1 / HSV-2",
    "sample": "swab of an active sore",
    "earliest_days": null,
    "conclusive_days": null,
    "typical_turnaround": "2-4 days",
    "source": "https://www.cdc.gov/std/treatment-guidelines/default.htm"
  },
  "herpes_igg": {
    "name": "HSV type-specific IgG",
    "infection": "HSV-1 / HSV-2",
    "sample": "venous blood",
    "earliest_days": 21,
    "conclusive_days": 112,
    "typical_turnaround": "1-3 days",
    "source": "https://www.cdc.gov/std/treatment-guidelines/default.htm"
  },
  "hpv_cervical": {
    "name": "High-risk HPV test (cervical)",
    "infection": "Human papillomavirus",
    "sample": "cervical swab",
    "earliest_days": null,
    "conclusive_days": null,
    "typical_turnaround": "3-7 days",
    "source": "https://www.cdc.gov/std/treatment-guidelines/hpv.htm"
  }
});

const DAY = 86400000;

function toDate(d) {
  const x = d instanceof Date ? new Date(d.getTime()) : new Date(d);
  if (isNaN(x.getTime())) throw new TypeError('Invalid exposure date');
  return x;
}
function addDays(d, n) { return new Date(d.getTime() + n * DAY); }
function iso(d) { return d.toISOString().slice(0, 10); }

/** List all test ids. */
function listTests() { return Object.keys(TESTS); }

/** Get data for one test id, or undefined. */
function getTest(id) { return TESTS[id]; }

/**
 * Calculate test dates after an exposure.
 * @param {string} testId e.g. 'hiv_4th_gen'
 * @param {Date|string} exposureDate
 * @param {{today?: Date|string}} [opts]
 * @returns {{test:string,name:string,earliest:string|null,conclusive:string|null,status:'too_early'|'early_window'|'conclusive'|'not_date_based',daysSinceExposure:number,source:string,disclaimer:string}}
 */
function testDates(testId, exposureDate, opts) {
  const t = TESTS[testId];
  if (!t) throw new RangeError('Unknown test id: ' + testId + '. Use listTests().');
  const exp = toDate(exposureDate);
  const today = toDate((opts && opts.today) || new Date());
  const since = Math.floor((Date.UTC(today.getUTCFullYear(), today.getUTCMonth(), today.getUTCDate()) - Date.UTC(exp.getUTCFullYear(), exp.getUTCMonth(), exp.getUTCDate())) / DAY);
  let status = 'not_date_based', earliest = null, conclusive = null;
  if (t.earliest_days != null) {
    earliest = iso(addDays(exp, t.earliest_days));
    conclusive = iso(addDays(exp, t.conclusive_days));
    status = since < t.earliest_days ? 'too_early' : since < t.conclusive_days ? 'early_window' : 'conclusive';
  }
  return { test: testId, name: t.name, earliest, conclusive, status, daysSinceExposure: since, source: t.source,
    disclaimer: 'Educational estimate only. A doctor decides timing for each person.' };
}

/** Dates for every test, sorted by earliest date. */
function allTestDates(exposureDate, opts) {
  return listTests().map(id => testDates(id, exposureDate, opts))
    .sort((a, b) => (a.earliest || '9999').localeCompare(b.earliest || '9999'));
}

/**
 * HIV PEP window: PEP must start within 72 hours of exposure.
 * @returns {{deadline:string,hoursLeft:number,withinWindow:boolean}}
 */
function pepWindow(exposureDate, opts) {
  const exp = toDate(exposureDate);
  const now = toDate((opts && opts.now) || new Date());
  const deadline = new Date(exp.getTime() + 72 * 3600000);
  const hoursLeft = Math.max(0, Math.round((deadline - now) / 3600000));
  return { deadline: deadline.toISOString(), hoursLeft, withinWindow: now < deadline,
    info: 'https://stdtest.clinic/hiv-pep-dubai/' };
}

module.exports = { TESTS, listTests, getTest, testDates, allTestDates, pepWindow };
