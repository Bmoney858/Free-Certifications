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
- **Other Colorado & federal benefits** — `#benefits` with a **Cash & tax help** block first (MyUI+, PEAK, Colorado Works / CDHS cash, federal & Colorado EITC, CTC, IRS Free File / VITA, SSI/SSDI, LEAP, CERA, 2-1-1) plus food/health supports (SNAP, Health First Colorado, WIC, CCCAP, Benefits.gov). Outbound-only; this companion does **not** send money, file applications, or check eligibility.
- Curated free certifications useful for job seekers

## CDLE administrative pathway

See [admin-pathway.md](admin-pathway.md) for the auditable sequence covering PI identity-hold resolution, initial appeals, hearing preparation, ICAO review, decision implementation, official contacts, and status-evidence rules. The PI hold and appeal are separate tracks; only CDLE decision-makers can change official statuses.

## What this is not

- Not affiliated with the State of Colorado or CDLE
- Not a MyUI+ login, clone, scraper, or API client
- Does **not** collect, upload, or store SSN, driver’s license, claim credentials, or ID photos
- **Cannot** remove pending issues, clear Program Integrity / other holds, or grant appeals — respond or appeal in MyUI+; only CDLE decides
- **Cannot** apply for Medicaid, SNAP, cash assistance, or other state/federal benefits — use official PEAK / agency sites only
- Not legal advice

## Privacy

Never commit real personal claim data, employer legal names, DBAs, Employer Account / Unit IDs, or identity documents into this repository. Demo fields use obvious placeholders (e.g. Alex Example / `DEMO-2026-00`; employer Example Staffing Partners LLC / `DEMO-EMP-0000`).

## Private claimant workspace

The page includes an optional browser-local workspace for a neutral claim-status snapshot, follow-up reminders, and a weekly payment-request log. It supports JSON export and clearing the workspace.

- Data is stored in this browser profile with `localStorage`; it is not transmitted to CDLE or a project server.
- The workspace deliberately avoids collecting names, claim numbers, SSNs, passwords, employer details, or uploaded documents.
- Browser-local storage is not encrypted and may be visible to anyone using the same browser profile. Do not treat it as a secure vault.
- Exported JSON files may contain private notes; store and share them carefully.
- The workspace is a personal organizer only. It does not verify a payment request, determine eligibility, file an appeal, or communicate with MyUI+.

## Program Integrity & payment hold center

The guided workflow offers five generalized paths: preparing an initial identity / Program Integrity response, following up after submission, checking a remaining payment hold after verification, separating multiple pending issues, and responding to a determination or appeal notice.

- Scenarios are selected locally; checklist progress is stored in this browser profile only.
- Instructions are intentionally general. Claimants must follow the exact instructions and deadlines in their own MyUI+ messages or mailed determinations.
- Official links point to CDLE / MyUI+ resources. This tool cannot view a claim, confirm document receipt, remove a hold, file an appeal, or determine eligibility.
- Do not enter claim numbers, SSNs, employer names, identity details, or document contents. The checklist is not a secure document vault.

## Legal authority and source hierarchy

The claimant-facing page includes a **Legal authority & official source library**. It separates:

1. **Primary legal authority:** Colorado Revised Statutes, especially C.R.S. §§ 8-74-103 and 8-74-106, and the adopted unemployment regulations at 7 CCR 1101-2 (including Parts 11.2 and 12).
2. **Official agency procedure:** CDLE pages for filing appeals, appeal FAQs, Program Integrity holds, hearing-officer appeals, and ICAO.
3. **Secondary research:** third-party statute reproductions or commentary, which must never override current statutes, adopted rules, or the claimant's actual notice.

Official starting points:
- [Colorado Revised Statutes — Office of Legislative Legal Services](https://content.leg.colorado.gov/agencies/office-legislative-legal-services/colorado-revised-statutes)
- [Official 7 CCR 1101-2 rule publication — Colorado Secretary of State](https://www.coloradosos.gov/CCR/GenerateRulePdf.do?ruleVersionId=11805)
- [CDLE: Submit an Appeal](https://cdle.colorado.gov/unemployment/appeals/submit-an-appeal)
- [CDLE: Appeals FAQs](https://cdle.colorado.gov/unemployment/appeals/appeals-faqs)
- [CDLE: Program Integrity holds](https://cdle.colorado.gov/unemployment/program-integrity-pi-holds)
- [CDLE: Appeal a Hearing Officer's Decision](https://cdle.colorado.gov/unemployment/appeals/appeal-a-hearing-officers-decision)
- [Industrial Claim Appeals Office](https://cdle.colorado.gov/icaowc)

**Safeguard:** A Program Integrity hold is not automatically an appealable Notice of Determination. Do not infer an appeal deadline from a hold status alone. Identify the exact notice and follow its appeal-rights section; record its issue and mailing/transmission date. The usual 20-calendar-day period is stated in statute and CDLE guidance, but case-specific notice language and current law must be checked.

**Currency:** The UI page records a source review date of December 20, 2026. Statutes and rules can change; re-check the official current C.R.S. edition, Secretary of State rule publication, and CDLE instructions before using a legal proposition or deadline. This is an informational organizer, not legal advice or a substitute for a lawyer or CDLE determination.
