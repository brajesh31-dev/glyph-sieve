# Edit alignment and review semantics

The direction is always working draft to reference. A reference is a user-chosen target, not an independently authenticated transcription. Inputs are limited to 240 Unicode code points before and after optional JavaScript lowercase conversion. The code-point mode uses Array.from, which treats a supplementary-plane symbol as a single Unicode code point. Combining sequences and joined emoji can still span multiple code points. The word mode trims, splits on JavaScript Unicode whitespace and discards empty tokens. Its display joins tokens using one ASCII space. It does not segment punctuation, analyze language, restore formatting, perform NFC/NFD normalization or implement grapheme clusters.

## Distance table

For draft tokens D of length n and reference tokens R of length m, define F(i,j) as the minimum number of unit edits transforming the suffix starting at draft index i to the suffix at reference index j. With the draft exhausted, F(n,j)=m-j; with the reference exhausted, F(i,m)=n-i. Otherwise:

```text
F(i,j) = min(
  1 + F(i+1,j),                   remove draft token,
  1 + F(i,j+1),                   insert reference token,
  [D[i] != R[j]] + F(i+1,j+1)     replace or match
)
```

Compute backwards from the end with an integer matrix. No transposition operation is provided. The distance is F(0,0). A deterministic traceback begins at index zero in each input and follows an optimal matching transition if available, then replacement, then deletion, otherwise insertion. Matching and replacement advance both indexes; deletion advances draft only, insertion reference only. Each row stores the source and target indexes before the operation and the actual token values. The receipt uses one-based displayed positions; for a boundary insertion, the draft position denotes the insertion point, which may be one past the current draft length. The corresponding convention applies to removal and the reference index.

The tie-break is a presentation convention, not a proof that its particular historical correction is uniquely right. Repeated text can have multiple optimal alignments with the same cost.

## Selective edits

A review state retains the chosen reference tokens, original draft tokens, working draft tokens, tokenization mode and one previous working list. Choose a nonmatching current alignment row. Replace changes the token at its draft index, remove deletes that token, and insert adds the reference token at the corresponding draft index. The operation produces a new list without modifying the original. Recompute the minimum-cost alignment on the new list. Row identities are current receipt positions, not durable statements about original text. The UI rebuilds the list and does not retain stale buttons.

For any single edit on an optimal path, the new edit distance decreases exactly one. The remainder of the old path constructs a valid transformation with cost d-1, and the triangle inequality rules out a cost smaller than d-1 because the single edit itself costs one. The independent test oracle checks this property for all nonmatch rows of every small pair. Intermediate working lists may exceed the input limit when insertions precede deletions; both input sequences are at most 240 units, and the model bounds intermediate alignment buffers to 480. The largest matrix remains small enough for the deliberately limited browser exercise.

Apply all copies the reference tokens into working state. Undo restores only the immediate previous working list and clears that history. Restore draft reinstates the original tokenized list and clears history. Choosing another sample or comparing edited inputs starts a new session. Pending text edits do not change the old compared snapshot until Compare pair succeeds.

## Metrics and edge cases

Original distance compares original draft tokens to reference; residual compares working tokens to reference. The ratio is residual distance divided by reference length, formatted as a percent. When reference length is zero the ratio is undefined and shown as N/A. When the draft contains many extra tokens the ratio can exceed one. This is not word accuracy or character accuracy; the unit definition and preprocessing choices differ across modes. It is not the official competition scorer.

For reference abc and draft abz, exact distance is one replacement. Apply it: distance becomes zero. Undo restores abz, and Apply all directly reconstructs abc. For reference empty and draft containing five code points, distance is five deletions while the ratio is N/A. In the accented fixture, a precomposed character and a base-plus-combining-mark are different code point sequences despite visual similarity.

## Independent test methodology

The separate oracle recursively tries insertion, deletion and diagonal match/replacement for small strings, without invoking the production dynamic-programming code. It tests all 31 strings of length zero through four over a two-symbol alphabet, i.e. 961 ordered pairs. For every pair it verifies the minimum distance, reconstructs each input from the appropriate alignment columns, checks operation-count accounting, and evaluates every selectable edit independently for one-unit residual reduction. All five fixture pairs are also tested in both modes with and without lowercase; accepting each edit eventually yields exact reference tokens. The tests exercise empty inputs, a ratio over one, deterministic replacement ties, Unicode semantics, invalid lengths, undo and static source expectations. The result validates the implementation for these cases, not OCR performance or factual content quality.
