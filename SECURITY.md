# Security and privacy

Glyph Sieve is a local static text comparison exercise. Use only invented, non-sensitive strings. No account, backend, analytics, cookies, localStorage, third-party fonts, AI service or export exists. The only dynamic runtime fetch is samples.json from the same origin. Textarea entries and proof state are held in browser memory. Reference links require user activation. Ordinary hosting, browser history, extensions or other software may keep data outside app control; local processing is not a guarantee of confidentiality.

All rendering of comparison data uses textContent or native element creation, not dynamic HTML insertion. A source-controlled CSP restricts scripts, styles, images and connections to the same origin, disallows object elements, base changes and form submissions. Input length is bounded before algorithm allocation and after optional lowercasing; the intermediate token buffer is bounded. This limits the intended calculation size but does not establish protection against compromised hosting or a modified browser.

Report reproducible security issues via a verified private reporting interface if available. Include affected path, environment and safe fictional reproduction; never post real private documents, tokens or exploit details publicly. No response interval or bounty is promised.
