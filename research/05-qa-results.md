# QA results

Run on 24 December 2026 in Chromium, against the built preview and a simulated live build (test domain, one service confirmed, stand-in form service).

| Check | Result |
|---|---|
| Type check and production build | Pass |
| Live build refuses without owner approval | Pass |
| No sideways scrolling at 320, 390, 768 and 1440 px, both pages | Pass |
| All images load | Pass |
| All in-page links reach their target | Pass |
| Google profile link opens the K&K listing | Pass |
| Every call link dials +1 865-257-9277 | Pass (link checked, no call placed) |
| Call button stays visible on phones | Pass |
| Form: empty fields blocked, errors shown, first error focused | Pass |
| Form not connected: says plainly that nothing was sent | Pass |
| Form connected: success, server error and lost connection each report correctly | Pass (simulated service) |
| Keyboard: skip link comes first, visible focus on every stop | Pass |
| Main text and button contrast | Pass (6.1:1 or better; 4.5:1 required) |
| Titles, description, canonical, sharing tags, structured data, sitemap, robots.txt | Pass |
| Live build: no preview notes, unconfirmed services or placeholders, in pages or script | Pass |
| Live build with no confirmed services and no form | Pass. Shows a "call about your job" message instead. |
| Content readable with JavaScript off | Pass |
| Console errors | None |
| `npm audit` | 0 known vulnerabilities |
| Contact details match the research report | Pass |

**Page weight:** about 285 KB for a first desktop view, estimated from file sizes. Most of it is the hero photo (170 KB) and the font (90 KB).

## Fixed during QA

- The phone header was cramped and squashed the call icon.
- The browser script carried the full list of unconfirmed services. It no longer includes business data.

## Not tested

- Real phones, Safari and Firefox
- Screen readers
- A real form service, since none is chosen
- Lighthouse, and speed on a real host
