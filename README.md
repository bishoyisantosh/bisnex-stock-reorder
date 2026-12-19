# Stock Reorder

Calculate transparent reorder points and suggested purchase quantities from demand, lead time and stock on hand.

Part of the **BISNEX** practical technology portfolio maintained on [Santosh Bishoyi's GitHub](https://github.com/bishoyisantosh). This is an AI-assisted learning project, intended to demonstrate a useful real-world workflow.

## How to use

1. Download this repository using **Code → Download ZIP**, or clone it.
2. Extract the files and open `index.html` in a modern web browser.
3. Enter stock rows using the specified format, calculate and export recommended quantities.
4. Review the sample inputs first, then replace them with your own appropriate data.

No installation, API key, internet connection or server is needed after downloading the files.

## How it works

Reorder point = average demand × lead time + safety stock. Target stock adds review-period demand; inventory position includes on-order units.

## Files

| File | Purpose |
| --- | --- |
| `index.html` | Responsive, accessible interface and sample data |
| `logic.js` | Core calculations and algorithms |
| `app.js` | UI, validation messages and output |
| `test.cjs` | Automated logic tests |

## Tests

Run `node test.cjs` with a modern Node.js installation. The tests cover normal cases and selected edge cases. You can also use the example input in the browser for a manual walkthrough.

## Limitations and responsible use

These are estimates for stable demand and lead time. Review procurement rules and physical stock before ordering.

The app processes input in the browser and has no backend or tracking. It is a portfolio prototype, not a production or certified application. Review the output and confirm it is appropriate for your workflow.

## Portfolio

[Santosh Bishoyi](https://github.com/bishoyisantosh) · BISNEX (Tech · Education · Solutions)
