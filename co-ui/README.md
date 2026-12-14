# CO UI Companion

Unofficial **Colorado Unemployment Insurance** helper page for claimants.

Open [`index.html`](index.html) in a browser, or from the repo root:

```bash
python3 -m http.server 8080
# then visit http://localhost:8080/co-ui/
```

## What this is

- Weekly certification checklist (browser `localStorage` only)
- Document / “upload all info” prep checklist (labels only — uploads happen only on official MyUI+)
- **Pending vs Active** status glossary plus two-path guide (Active + dual Pending such as Program Integrity + Discharged → respond/upload or post-upload follow-up in MyUI+; mailed determination → appeal — cannot clear/grant here)
- Demo-only **employer field** guidance on Path A (Legal Name, DBA, Reporting Method, Account / Unit IDs) so claimants know what those labels mean on a Discharged / separation Pending issue—real values stay in MyUI+ only
- Educational claim overview with **fictional** sample data (status, WBA, balance, week certified, PI/hold awareness)
- Outbound links to [MyUI+](https://cdle.colorado.gov/ui/claimants/myui), [Program Integrity (PI) holds](https://cdle.colorado.gov/ui/claimants/program-integrity-pi-holds), [ID.me guidance](https://cdle.colorado.gov/ui/claimants/start-a-claim/idme), [Connecting Colorado](https://www.connectingcolorado.gov/), [appeal rights](https://cdle.colorado.gov/ui/claimants/claimant-guide/claimant-appeal-rights), and [CDLE Unemployment](https://cdle.colorado.gov/unemployment)
- **Other Colorado & federal benefits** — outbound-only links to [Colorado PEAK](https://peak.my.site.com/peak/s/peak-landing-page?language=en_US) / [PEAK overview](https://co.colorado.gov/colorado-peak), [SNAP (CDHS)](https://cdhs.colorado.gov/snap), [Health First Colorado apply](https://www.healthfirstcolorado.gov/apply-now/), [Colorado Works](https://cdhs.colorado.gov/colorado-works), [LEAP](https://cdhs.colorado.gov/leap), [WIC](https://www.coloradowic.gov/eligibility/apply), [CCCAP](https://cdec.colorado.gov/for-families/colorado-child-care-assistance-program-cccap-for-families), [Benefits.gov](https://www.benefits.gov/), and [SSA apply](https://www.ssa.gov/apply). This companion does **not** file applications or check eligibility.
- Curated free certifications useful for job seekers

## What this is not

- Not affiliated with the State of Colorado or CDLE
- Not a MyUI+ login, clone, scraper, or API client
- Does **not** collect, upload, or store SSN, driver’s license, claim credentials, or ID photos
- **Cannot** remove pending issues, clear Program Integrity / other holds, or grant appeals — respond or appeal in MyUI+; only CDLE decides
- **Cannot** apply for Medicaid, SNAP, cash assistance, or other state/federal benefits — use official PEAK / agency sites only
- Not legal advice

## Privacy

Never commit real personal claim data, employer legal names, DBAs, Employer Account / Unit IDs, or identity documents into this repository. Demo fields use obvious placeholders (e.g. Alex Example / `DEMO-2026-00`; employer Example Staffing Partners LLC / `DEMO-EMP-0000`).
