# MiniShop product plan

**Decision** Pending review.  
**Approvers and time** A (@EsraaKhattab115) ___  B (@toqayasser09) ___  C (@YasmineHamdy) ___  
**Client problem** The client is running a ten-off campaign and shoppers cannot see what they will pay before ordering.  
**How the shopper benefits** They see the subtotal, savings and final total, and keep a valid offer when a change fails or they come back.  
**Out of scope** More than one coupon, login, payment, loyalty points, deployment, new runtime dependencies and product data changes.  
**Question for the next usability session** When you remove the pen, what total do you expect, and why?

| Priority and issue | Owner and reviewer | Observable behavior | Files or functions | Dependency | First failing check |
| --- | --- | --- | --- | --- | --- |
| A / #1 | @EsraaKhattab115, reviewed by @YasmineHamdy | Apply SAVE10 and see subtotal, savings and total | `quote.js`: `quote`, new `discountFor`; `public/index.html`; `public/style.css`; `public/app.js`: `update`, Apply; `boundary.test.js`; `e2e/apply.spec.js` | None | `coupon.test.js`: "normalize the code and save 270 cents" |
| B / #2 | @toqayasser09, reviewed by @EsraaKhattab115 | A rejected code or stock change keeps the cart, code and total | `quote.js`: code validation; `public/app.js`: error handling in `update`; `e2e/protect.spec.js` | A merged | `coupon.test.js`: "bad or expired codes need a clear reason" |
| C / #3 | @YasmineHamdy, reviewed by @toqayasser09 | Cart and code survive reload, recalculate, and can be removed | `public/app.js`: saving, `start`, Remove code; `quote.js`: blank code and empty cart; `e2e/restore.spec.js` | A merged, sync after B | `coupon.test.js`: "remove, omit or clear code" |

**Edit order for shared files** (`public/app.js`, `quote.js`): A, then B, then C. B and C may write tests while A works, but change shared functions only after syncing from `mvp`.

## Shared interface
- Existing request and response that must keep working: `POST /api/quote` with the item array returns `{ totalCents }`.
- New request, success fields and error behavior: `{ items, code }`, where `code` is optional, returns `{ subtotalCents, discountCents, totalCents, code }` with the code trimmed and in capitals. Invalid requests return HTTP 400 with `{ error }`. Expired codes say "expired", other bad codes mention "code", and stock errors mention "stock".
- Who owns the clock, price and stock: the server. The date is fixed at 2027-01-15 UTC. SAVE10 expires at the start of 2027-02-01 UTC and OLD10 at the start of 2027-01-01 UTC.
- Labels and shared functions agreed before branching: "Discount code", "Apply", "Remove code", "Subtotal", "Savings", "Total". The cart keeps its current storage key `minishop-day1`; the code is saved under `minishop-code`. Totals are never saved.
- Saving and total for 2499, 2500 and 2505 cents: 0 and 2499; 250 and 2250; 251 and 2254.
- How to stop and undo an unwanted edit safely: stop the agent, inspect `git status` and `git diff`, then set the named files aside with `git stash push -- <files>`. Do not use `git reset --hard` or force-push.

## Human review
Copilot suggested ___. We changed it: a separate `discountFor(subtotalCents)` function in `quote.js`, because the products cannot add up to 2499 or 2505 cents, so those amounts can only be tested directly. We will ask again if a change needs another owner's function, a new dependency, a different test expectation or a different pricing rule.

## Evidence
- Which issue did the tool actually read? ___
- Which browser steps did the tool actually perform? ___
- Which steps were manual or unavailable? ___