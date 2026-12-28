# Glyph Sieve

![Original fictional typographic proof illustration](site/proof.svg)

**An exact text proofing bench, not a black box.** Glyph Sieve compares two short fictional strings and displays one minimum-cost alignment, including the operations required to transform the draft into a chosen reference. Apply edits individually, inspect the residual distance, or restore the original proof.

The supplied text is invented. The comparison target is not verified truth. This is not OCR, an AI inference system, a benchmark entrant, a language correction authority or a document authenticity tool.

## Run locally

No runtime packages or external services are needed. Serve the site over HTTP and open the local address. Node 20+ is used for the independent tests.

```sh
npm test
python3 -m http.server 8080 --directory site
```

Visit http://localhost:8080/. Direct file opening does not support loading the fixture JSON. Browser QA uses an approved existing Chromium and test-only Playwright; see [testing](docs/TESTING.md).

## Read a proof

1. Select Poster proof, Label strip, Case & space, Empty reference or Accented type. Each is an original fictional text pair.
2. Choose Unicode code points or Whitespace words. Optionally lowercase both strings. Word mode removes surrounding whitespace and splits on JavaScript whitespace; displayed working words are rejoined using one ordinary space.
3. Choose Compare pair to start a new working proof. You may enter your own non-sensitive, fictional short strings, but do not provide personal or confidential information.
4. Inspect the original distance, residual distance, and edits per reference unit. A ratio can exceed 100% and is undefined for an empty reference; it is not an accuracy score.
5. The alignment strip shows replace, delete, insert and match steps. Apply an individual edit to the working proof. The entire minimum-cost alignment is recomputed immediately, so row positions may change. Apply all edits sets the working comparison to the reference.
6. Undo restores the immediately preceding successful edit or apply-all state. Restore draft returns to the original normalized draft and clears undo. Input changes show a pending notice; the previous proof stays visible until Compare pair starts a new valid comparison.

### Examples

Poster proof has a distance of three code points: one replacement and two insertions. Applying any edit from the current alignment lowers the residual by one. In Case & space, exact code-point comparison reports nine edits, but lowercase plus whitespace-word mode yields zero. The result reflects chosen preprocessing, not an improvement in real transcription quality. Accented type demonstrates that visually similar Unicode sequences can have different code points; no Unicode normalization occurs.

## Architecture

```text
fictional samples / local text
          |
   tokenization + bound
          |
    suffix distance table
          |
  deterministic alignment
     /           \
 edit selection   residual
     |
 working token list -> recompute
```

[Model details and worked examples](docs/MODEL.md) document the recurrence, tie-break, normalization choices and independent test oracle. [Provenance](docs/PROVENANCE.md) explains the original data and primary sources.

Independent concept inspired by the OCR/transcription topics of the public [2025 AI4Culture Hackathon](https://pro.europeana.eu/event/ai4culture-hackathon) and the [ICDAR 2026 HIPE-OCRepair problem description](https://hipe-eval.github.io/HIPE-OCRepair-2026/tasks). No competition criteria are claimed; no event tools, datasets, participant work, images, benchmark or AI model used.

## Documentation

- [Model](docs/MODEL.md)
- [Provenance and limitations](docs/PROVENANCE.md)
- [Accessibility](docs/ACCESSIBILITY.md)
- [Testing and operations](docs/TESTING.md)
- [Security and privacy](SECURITY.md)
- [Contributing](CONTRIBUTING.md)
- [Support](SUPPORT.md)
- [Rights notice](NOTICE.md)

This source preview contains no active package release workflow or separate license grant. App choices remain in memory, and refresh discards them. No submission, cloud upload, analytics or account.

## Verified deployment

The [live Pages preview](https://brajesh31-dev.github.io/glyph-sieve/) was verified on 2026-12-28. The source workflow [Pages](https://github.com/brajesh31-dev/glyph-sieve/actions/runs/52272559098) and [CodeQL](https://github.com/brajesh31-dev/glyph-sieve/actions/runs/52272559142) passed. Ten public resources matched their source bytes and an unknown path returned the custom HTTP 404. Actual browser interaction confirmed the Poster proof residual changed from 3 to 2 after one replacement, restored to 3 by Undo, then reached 0 after Apply all edits; the resulting text matched the reference. The four GitHub security alert lists showed zero open findings at that check.
