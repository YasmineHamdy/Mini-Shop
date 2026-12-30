# MiniShop

Keep money in integer cents. Calculate prices on the server from the catalog.
Use the built-in Node.js test runner. Keep the existing API routes.
Do not add a dependency, change a test expectation or send data externally without approval.
Report the exact checks you ran and list anything untested.

The server alone decides discounts, totals and the date (fixed at 2027-01-15 UTC for this exercise). Ignore any price, discount, total or date sent by the browser.

When a change is rejected, keep the last confirmed cart, code and total on screen and show the reason. The plain array request to POST /api/quote must keep working.

Save only the cart items and code, never prices or totals. After a reload or any cart change, get a new quote from the server. Keep SAVE10 with zero savings below $25.00, and clear the code when the cart is empty.
