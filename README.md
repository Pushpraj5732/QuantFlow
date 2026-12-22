# QuantFlow

Compare sectors, find advancing stocks and check relative volume in a local market snapshot. QuantFlow runs entirely in your browser. No account, API key, broker connection or build step is required.

## Try the demo

[Download the project](https://github.com/Pushpraj5732/QuantFlow/archive/refs/heads/main.zip), extract it and open **index.html**. The demo contains 12 fictional stocks across four sectors. Choose a sector card to see its stocks, then select **Show all** to compare the full list.

Set **Minimum RVOL** to 2 to see stocks trading at least twice their typical volume. This works with the sector selection. Sector cards always reflect the full snapshot. **Show all** and successful imports reset both filters.

## Import your data

Select **Import CSV** and choose a UTF-8 file up to 1 MB with this exact header.

```csv
symbol,sector,previous,price,volume,typical
LYRA,Pharma,100,103.2,2600,1000
MINT,Banks,250,251,1100,1000
```

Use one row per symbol, consistent sector names and a common observation time. Use plain decimal numbers without currency symbols, quotes or thousands separators. Prices and typical volume must be positive. Volume can be zero.

| Metric | Calculation |
| --- | --- |
| Change | 100 × (price / previous close − 1) |
| Sector return | Arithmetic mean of stock changes in the uploaded sector |
| Breadth | Stocks above their previous close divided by all stocks in that sector |
| RVOL | Cumulative volume so far divided by typical cumulative volume at the same time |

For example, LYRA is up 3.20% at 2.60× typical volume. You supply the typical volume, such as a 20-session average through 10 AM for a 10 AM snapshot. Using full-day volume for an intraday comparison can distort the result.

Rankings depend on your sample. They measure price performance and activity. They cannot identify net buying or predict future returns. QuantFlow has no live feed or order execution.

## Develop together

Run `node --test scanner.test.js` with Node.js 22 or newer. No package installation is required. Read the [contribution guide](CONTRIBUTING.md) or select a [starter issue](https://github.com/Pushpraj5732/QuantFlow/issues).

Released under the [MIT License](LICENSE).
