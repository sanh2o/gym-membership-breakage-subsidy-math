import fs from 'node:fs';
import path from 'node:path';
import { fileURLToPath } from 'node:url';
import { costPerVisit, annualOverpay } from '../web/js/model.js';
const root = path.resolve(path.dirname(fileURLToPath(import.meta.url)), '..');
const data = JSON.parse(fs.readFileSync(path.join(root, 'web/data/study.json'), 'utf8'));
const rows = data.visits.map(v => ({ v, cpv: costPerVisit(data.fee, v), ov: annualOverpay(data.fee, v, data.drop_in) }));
fs.writeFileSync(path.join(root, 'results/results.csv'), ['visits_mo,cost_per_visit,annual_overpay_vs_dropin', ...rows.map(r => `${r.v},${r.cpv.toFixed(2)},${r.ov.toFixed(0)}`)].join('\n') + '\n');
fs.writeFileSync(path.join(root, 'results/RESULTS.md'), [
  '# Results — Gym Membership Breakage Subsidy Math', '',
  `At $40/mo vs $12 drop-in, going twice monthly costs **$${rows[1].cpv.toFixed(2)}/visit** (**$${rows[1].ov.toFixed(0)}/yr overpaid**), while 12 visits/mo drops to **$${rows[5].cpv.toFixed(2)}/visit**.`, '',
  '## What This Calculation Cannot Say',
  '- Omits psychological commitment value if a flat fee motivates extra visits.', ''
].join('\n'));
console.log('Wrote gym breakage results');
