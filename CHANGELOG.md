# Changelog

## 2.5.3

Formulas are kept as you wrote them when a block is rendered, or opened and saved in the builder:

- Bold symbols (`\mathbf{M}`, `\textbf{M}`) stay bold.
- Matrices and `cases` no longer lose their line breaks or break the environment name.
- Upright single letters (`\mathrm{d}x`, `A^{\mathrm{T}}`), neighbouring symbols (`\mathit{A}\mathit{x}`) and spaces (`\,`) are kept.
- `\mathcal{AB}`, `\boldsymbol{ab}`, `\operatorname*{argmax}` and `\textcolor{red}{x}` no longer have their contents rewritten.
- An all-caps name inside braces (`x_{MAX}`) no longer splits the formula.
- A subscript after a longer name (`\mathrm{key}_1`, `dist_{ij}`) is a subscript, and the name is italic.
- `||x||` is a norm, and `x<-1` in a condition is a comparison instead of an assignment.
- `\For{$i = 1$ $\mathbf{to}$ $n$}` is read as a for loop with two bounds; saving it used to break the line.

## 2.5.2

- Typing `procedure Insertion-Sort(A, n)` in the builder no longer leaves a second `)` after the arguments.
- Clearer description and a demo in the README.

## 2.5.1

- The builder responds faster in long blocks (Enter in a 150-line block: 6 ms instead of 48 ms).

## 2.5.0

- Select several lines to move, indent, copy, duplicate or delete them together.
- Enter in the middle of a line splits it.
- Chinese interface when Obsidian runs in Chinese.

## 2.4.0

- A lone `$` or brace in a title, comment or name no longer swallows the lines below.
- Blocks inserted or converted inside a callout, quote or list item stay inside it.
- LaTeX export escapes `%`, `&`, `#` and `_` in titles and comments.
- Enter on a block head adds its first line; undo keeps the focus.
