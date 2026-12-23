# causal-modeling

Draw causal loop diagrams: factors in bubbles, one-way arrows for what drives what, and a sign on
each arrow. Styled with the CGI look from `little-helpers/style/` (`cgi-style.css` is a copy of it).

Live at https://qe-at-cgi-fi.github.io/causal-modeling/, or open `index.html` in a browser. Nothing to install; the model is saved in the browser as you work.

## Signs on arrows

| Sign | Means |
|---|---|
| **+** | Grow together: when one grows, so does the other |
| **−** | Opposite: when one grows, the other shrinks |
| **?** | A choice: the effect depends on a decision we make, so talk it through. New arrows start here |

## Using it

- **New model**: the button in the top bar (or at the bottom of the info pane) clears the canvas; undo brings the old one back. Save a file first to keep it.
- **Add a factor**: double-click empty canvas, type, Enter (Shift+Enter for a new line).
- **Connect**: drag the violet → handle on a bubble onto another bubble, or Shift-drag from a bubble.
- **Change a sign**: select the arrow and click its sign to cycle + → − → ?, or press `+`, `-`, `?`.
  `R` reverses the arrow.
- **Choices**: every ? arrow is listed under *Choices to talk through*. Select one to write down the
  options, what each leads to and who decides. When the choice is made, set the arrow to + or −.
  Any arrow can carry notes.
- **Delay**: select an arrow and tick *Delay* (or press `D`). Two short bars ‖ across the arrow mean
  the effect shows up only after a while. Loops with a delay get ‖ after their name.
- **Bend an arrow**: drag its sign.
- **Background colours**: name what each colour means (for example, influences that counterbalance
  the problem), then select a bubble and pick the colour.
- **The problem**: tick "This is the problem" on a bubble for a red outline and a ! badge.
- **Feedback loops** are found for you: R reinforces (even number of −), B balances (odd number
  of −), C goes through a ? choice, so what it does depends on the decision. Click a loop to trace it on the canvas.
- **Info pane**: the button at the top left (or `\`) hides and shows the left-hand pane; the app
  remembers your choice.
- Undo / redo with ⌘Z / ⇧⌘Z. Delete removes the selection.

## Files

- **Save file / Open file**: the model as `.json`, to keep or pass on.
- **Image**: a PNG of the diagram with its title, for slides and documents. It uses the current
  light or dark theme.

## Samples

The escaped-defects sample is what a first visit shows. Both open from *Examples…* at the bottom of the info pane, or with **Open file** from `samples/`.
Each has a PNG beside it.

| Sample | What it shows |
|---|---|
| [`samples/escaped-defects-sample.json`](samples/escaped-defects-sample.json) | Why escaped defects keep growing: schedule pressure, technical debt, flaky tests and lost trust in test results crowd out exploratory testing. Made up to show the notation, not real data. |
| [`samples/provisioning-time-hendrickson.json`](samples/provisioning-time-hendrickson.json) | Why provisioning takes so long. Based on a causal loop diagram by **Elizabeth Hendrickson**. |

A model's `credit` field is shown on the canvas and under the title in the PNG.

