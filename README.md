# sti-window-period

Small, dependency-free JavaScript library that gives typical **STI and HIV test window periods** and calculates the **earliest** and **conclusive** test dates after a possible exposure. It also tells you how many hours are left in the **72-hour HIV PEP window**.

Data comes from CDC and WHO guidance and is reviewed by Dr. Kashif Nabi, a DHA-licensed doctor at [STD TEST Clinic Dubai](https://stdtest.clinic/). The same data is published as an open dataset: [dubai-sti-testing-open-data](https://github.com/W3torch1/dubai-sti-testing-open-data).

> Educational use only. Not a diagnosis. Timing for each person is decided by a doctor.

## Install

```bash
npm install sti-window-period
```

Or in the browser from jsDelivr:

```html
<script type="module">
  import w from 'https://cdn.jsdelivr.net/npm/sti-window-period/+esm';
</script>
```

## Use

```js
const { testDates, allTestDates, pepWindow, listTests } = require('sti-window-period');

testDates('hiv_4th_gen', '2026-01-01');
// { test: 'hiv_4th_gen', earliest: '2026-01-19', conclusive: '2026-02-15', status: 'too_early', ... }

allTestDates('2026-01-01');   // every test, sorted by earliest date
pepWindow('2026-01-01T22:00:00+04:00');  // { deadline, hoursLeft, withinWindow }
listTests();                  // ['hiv_rapid', 'hiv_4th_gen', 'hiv_rna', 'chlamydia', ...]
```

`status` is one of `too_early`, `early_window` (a negative result is reassuring but should be repeated), `conclusive`, or `not_date_based` (for example HPV or a herpes sore swab).

## Tests covered

| id | Test | Earliest (days) | Conclusive (days) |
|---|---|---|---|
| hiv_rna | HIV RNA PCR | 10 | 33 |
| hiv_4th_gen | HIV 4th generation Ag/Ab | 18 | 45 |
| hiv_rapid | HIV rapid test | 23 | 90 |
| chlamydia | Chlamydia NAAT | 7 | 14 |
| gonorrhoea | Gonorrhoea NAAT | 5 | 14 |
| syphilis | Syphilis serology | 21 | 90 |
| hepatitis_b | HBsAg | 30 | 84 |
| hepatitis_c | Hepatitis C antibody | 56 | 84 |
| trichomonas | Trichomonas NAAT | 5 | 28 |
| mycoplasma_genitalium | M. genitalium NAAT | 14 | 28 |
| herpes_igg | HSV IgG | 21 | 112 |
| herpes_swab, hpv_cervical | not date based | | |

## Try it without code

An interactive version is the [window period calculator](https://stdtest.clinic/window-period-calculator/) by STD TEST Clinic Dubai.

## Sources

- CDC: HIV testing, https://www.cdc.gov/hiv/testing/index.html
- CDC: STI Treatment Guidelines, https://www.cdc.gov/std/treatment-guidelines/default.htm
- WHO: Sexually transmitted infections, https://www.who.int/news-room/fact-sheets/detail/sexually-transmitted-infections-(stis)

## License

MIT. Data may be reused with credit to STD TEST Clinic Dubai.

---

## About STD TEST Clinic Dubai

Made by **STD TEST Clinic Dubai**, a DHA-licensed clinic (facility licence 1144581).
Office 304, Diamond Business Center 2 (DBC2), Umm Suqeim Road, Al Barsha South 3, Dubai, UAE · +971 50 258 6373 · https://stdtest.clinic/
