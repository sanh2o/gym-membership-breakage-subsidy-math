# Gym Membership Breakage Subsidy Math

> **If every member actually showed up 3 times a week, how badly would your cheap $20/month gym collapse?**

Budget gyms sell 6–10× more memberships than physical floor capacity — meaning optimistic January non-goers literally pay to keep the treadmills open for regulars!

- **Live interactive site:** [https://sanh2o.github.io/gym-membership-breakage-subsidy-math/](https://sanh2o.github.io/gym-membership-breakage-subsidy-math/)
- **Study ID:** Tier 3 `#433` · Weird money, game theory & freakonomics audits · Parent: `FinanceAtlas`
- **Coverage:** US, GB, CA, IN

## Practical takeaway

- Audit last quarter's check-ins: divide monthly fee by actual visits. Above drop-in price? Pause or buy a 10-pass punch card.
- Remember: cancelling friction is a profit center — set a 60-day calendar reminder on every new annual contract.

## Reproduce locally

```bash
python3 scripts/build_data.py
node --test tests/model.test.mjs
python3 scripts/qa_domain.py
node scripts/results.mjs
```

Generated numbers and commentary are written deterministically to [`results/RESULTS.md`](results/RESULTS.md) and [`results/results.csv`](results/results.csv). Zero LLM calls run in this pipeline.

## What this calculation cannot say

- Flat memberships can serve as intentional commitment devices that motivate extra visits beyond drop-in math.

## License

MIT License — see [`LICENSE`](LICENSE).
