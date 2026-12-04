# Dallas in January

[Explore the live postseason comparison](https://eddiezhan.github.io/dallas-january/)

Dallas finished six regular seasons at a .700 win rate or better from 2000 through 2025. It reached the conference championship in none. Averaging same-year peers within one equivalent win gives 2.79 expected trips across those seasons. The app exposes the comparison counts for each season. Its controls work for all 32 current franchises and four different win-rate cutoffs.

Each scoreline shows the selected team first. The postseason round reached includes advancement through a bye. Ranks use the difference between the peer-rate total and the actual total. This is a historical description rather than a causal model or a forecast. Teams without a peer in a given season have that season excluded from both totals. Houston joined the league in 2002. Relocated franchises retain their historical results. The published snapshot has 830 team-seasons across 26 completed seasons.

## Reproduce

Use Python 3 and Node 20 or newer. The browser app needs only static hosting.

```sh
curl -fL https://raw.githubusercontent.com/nflverse/nfldata/2b6acee4ae89b8913d9eb1f8e7ef722fe2f96fb2/data/games.csv -o games.csv
python3 build.py games.csv seasons.json
python3 -m unittest -v test_build
node test_model.mjs
python3 -m http.server 8000
```

The published seasons.json SHA-256 is `3bfcef6438c38afde615def2966307406e41f8afb95b38ff337f525be6ca4b86`. Game facts and scores come from the [pinned nflverse schedule](https://github.com/nflverse/nfldata/blob/2b6acee4ae89b8913d9eb1f8e7ef722fe2f96fb2/data/games.csv). The MIT license applies to the original application code. Created with Codex assistance for [POIDH bounty 1571](https://poidh.xyz/base/bounty/1571).
