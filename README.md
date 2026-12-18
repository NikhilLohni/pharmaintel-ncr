# PharmaIntel NCR | PGDM Big Data Analytics MongoDB Project

## Aim
Use 15,000 **synthetic, fictional** pharmaceutical records to study district-wise medicine demand, company leadership by units and revenue, branded versus generic performance, company revenue share and therapeutic category performance across 15 selected Delhi NCR district-level markets. Company names are real-world labels only; **all sales and rankings are invented**. These are shares of the synthetic dataset, NOT actual market shares.

## Business problem
A pharmaceutical commercial team needs evidence to prioritize medicines and sales territories. The project compares regional sales patterns and competitors to support territory planning. It does not make claims about actual Delhi NCR market demand.

## Files / order
1. `01_create.js` creates the new database `pharmaintel_ncr` (does NOT touch old `pharma_project`). It deletes and recreates ONLY its own four collections if rerun.
2. `02_clean.js` corrects two synthetic field errors and deletes five invalid records.
3. `03_analysis.js` builds an `analysis` collection using `$lookup` and runs the six management analyses. `analysis` is a derived collection and is **not** included in the 15,000 raw-record count.

## How to run
Connect MongoDB Compass, open the embedded MongoDB Shell (`>_`), then copy and paste the contents of each `.js` file one at a time. Or run `load('01_create.js')`, `load('02_clean.js')`, `load('03_analysis.js')` in a mongosh terminal opened in the extracted folder. Take screenshots of before/after counts and query outputs.

## Raw dataset counts
| Collection | Before cleaning | After cleaning |
|---|---:|---:|
| companies | 10 | 10 |
| districts | 15 | 15 |
| medicines | 150 | 149 |
| sales | 14,825 | 14,821 |
| Total | **15,000** | **14,995** |

## Data model
`companies._id` -> `medicines.companyId`; `medicines._id` -> `sales.medicineId`; `districts._id` -> `sales.districtId`. References prevent repeating full company, medicine and district descriptions in each transaction. `analysis` is a joined, derived collection for easier queries.

## Sample documents
- Company: `{_id:'C01',name:'Sun Pharma'}`
- District: `{_id:'D12',name:'Gurugram'}`
- Medicine: `{_id:'M001',name:'Paracetamol Product 1',ingredient:'Paracetamol',category:'Analgesics',type:'Branded',companyId:'C01',unitPrice:33}`
- Sale: `{_id:'S00001',medicineId:'M038',districtId:'D12',quantity:8,unitPrice:154,revenue:1232,month:'2026-01'}` (illustrative structure; consult actual generated values)

## Data dictionary
| Collection | Field | Type | Meaning / units | Allowed / missing? |
|---|---|---|---|---|
| companies | `_id`, `name` | string | Company ID, label | Unique ID; nonempty; no missing |
| districts | `_id`, `name` | string | District ID, name | Unique ID; nonempty; no missing |
| medicines | `_id`, `name`, `ingredient` | string | Product ID, product label, ingredient | Nonempty; no missing |
| medicines | `category` | string | Therapeutic group | Analgesics, Anti-infectives, Antidiabetics, Gastrointestinal, Antiallergics, Cardiovascular, Vitamins, Hydration; no missing |
| medicines | `type` | string | Commercial product label | Branded or Generic; no missing |
| medicines | `companyId` | string | Reference to company | Must exist; no missing |
| medicines | `unitPrice` | number | Synthetic product list price, INR | Positive; no missing |
| sales | `_id` | string | Transaction ID | Unique; no missing |
| sales | `medicineId`, `districtId` | string | Foreign references | Must exist; no missing |
| sales | `quantity` | number | Units sold | Positive integer; no missing |
| sales | `unitPrice`, `revenue` | number | Transaction unit price, revenue in INR | Positive; revenue = quantity x unitPrice; no missing |
| sales | `month` | string | Calendar month YYYY-MM | Valid month string; no missing |

## Cleaning log
| Issue | Before | Action | After |
|---|---:|---|---:|
| Duplicate sales content (different ID) | 1 | Delete S14822 | 0 |
| Missing quantity | 1 | Delete S14823 | 0 |
| Broken medicine reference | 1 | Delete S14824 | 0 |
| Negative revenue | 1 | Delete S14825 | 0 |
| Broken company reference | 1 | Delete M150 | 0 |
| Inconsistent generic label | 1 | Correct M008 to Generic | 0 |
| Negative medicine list price | 1 | Correct M009 to INR 137 (synthetic formula) | 0 |

The data is intentionally simple and synthetic. It is not a representative sample of NCR consumers. In real datasets, incorrect prices must be verified, not guessed.

## Six analyses
1. Highest-selling drug by district (units).
2. Leading company by district (units).
3. Leading company by district (revenue).
4. Branded versus generic (units, revenue, transactions).
5. Company share of **dataset revenue** by district.
6. Highest-revenue therapeutic category by district.

## Interpretation guidance
Volume leadership can differ from revenue leadership due to product mix and prices. Generic-versus-branded comparisons describe **this simulated dataset only**. A district with low company share may be worth investigating, but it is not proof of an actual market opportunity.

## GitHub steps
1. Open github.com, sign in, create repository `pharmaintel-ncr`.
2. Upload README.md and all three `.js` files using **Add file > Upload files**.
3. Commit changes. Add screenshots of the collection counts, cleaning log, and six analyses.
4. Submit the repository URL. Never upload MongoDB credentials.
