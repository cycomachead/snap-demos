# Snap! demos

Static demos of work on [Snap<em>!</em>](https://snap.berkeley.edu). The
site is this repository as it is — open `index.html`.

## snap-python — Snap! and Python, side by side

A prototype: Snap<em>!</em> with a Python pane next to the blocks. The two
are one program in two notations; Python (CPython, as WebAssembly) runs in
the browser.

* `snap-python/python.html` — blocks and Python side by side
* `snap-python/python.html?view=code` — Python, console and stage only
* `snap-python/python.html?example=weather` (`penguins`, `planets`) — the
  example projects; they are also in the pane's *File* menu
* `snap-python/snap.html` — plain Snap<em>!</em> (with the accessibility
  layer of the fork); *Libraries… ▸ Python (side by side)* brings the pane

Use a current Chrome or Edge; that is what it was tested in.

The folder is a copy of what a web server needs from
[cycomachead/snap-a11y](https://github.com/cycomachead/snap-a11y), branch
`cycomachead/9-build-snap-python-prototype/4`, made there with

    cd libraries/python && npm ci
    node tools/site.js <folder> --start python.html

It is Snap<em>!</em> as the repository has it, plus two things that are
made rather than written: `libraries/python/vendor/` (Pyodide, the Monaco
editor, NumPy, pandas, Matplotlib and what they need, as their projects
publish them — installed by `npm ci`) and the three example projects
(built from the sources in `libraries/python/examples/src/` of the
repository). Every address in the folder is relative: it works under any
path.

Two things differ from the repository on purpose: Snap<em>!</em>'s usage
counter is taken out of the two pages (a copy on another site should not
be counted as Snap<em>!</em>), and `index.html` of the folder leads to
`python.html`.

`.nojekyll` at the top tells GitHub Pages to serve the files as they are
(two of the extension's Python files begin with an underscore).

## snap-python-9-2 — Snap! + Python, implementation 9/2

Another implementation of the same ticket, kept next to the first one
(agent: Claude Code, Claude Fable 5.2).

* `snap-python-9-2/python.html` — blocks and Python side by side; the view
  is on when the page opens. `?view=python` and `?view=blocks` select the
  other two views, as do the *View* buttons.
* `snap-python-9-2/snap.html` — plain Snap<em>!</em> of the fork.
* `snap-python-9-2/docs/python/` — its documentation and plans.

The folder is `git archive` of
[cycomachead/snap-a11y](https://github.com/cycomachead/snap-a11y), branch
`cycomachead/9-build-snap-python-prototype/2` (commit `0403e813`), without
`tests/` and the manual's `.docx`, plus `python/vendor/`: Pyodide 314.0.8
and the Monaco editor 0.58.0 as their npm packages publish them. Changed
on purpose in this copy: `python.html` and `python/config.js` point at
`python/vendor/` instead of a CDN, the usage counter is removed from
`snap.html`, and the folder's `index.html` leads to `python.html`. All
addresses are relative. Python packages outside the standard library
(NumPy and the like) are not included.

## snap-python-9-3 — Snap! ⇄ Python, implementation 9-3 (Claude Opus 5.5)

Another prototype of the same idea, from branch
`cycomachead/9-build-snap-python-prototype/3` of
[cycomachead/snap-a11y](https://github.com/cycomachead/snap-a11y)
(design notes in `docs/python/` there).

* `snap-python-9-3/python.html` — blocks and Python side by side; *View*
  (Alt+1/2/3) switches to Python only or blocks only
* `snap-python-9-3/snap.html` — Snap<em>!</em>; *File ▸ Python mode…*
  carries the current project over

The folder is the repository's static files plus `python/vendor/`
(Pyodide 314.0.8 and Monaco 0.52.2, made by `sh python/tools/vendor.sh`),
so nothing is loaded from a CDN. `python-coi-sw.js` is a small service
worker that gives `python.html` the cross-origin isolation GitHub Pages
can't send as headers (needed for `input()` and Stop); the page reloads
once on the first visit. Snap<em>!</em>'s usage counter is removed from
`snap.html`, as in `snap-python/`.

## Licences

Snap<em>!</em> and the extension: AGPL 3 or later (`snap-python/LICENSE`).
Pyodide: MPL 2.0. Monaco: MIT. NumPy, pandas, Matplotlib and the other
Python packages: their own licences, in the packages. Example data:
weather by [Open-Meteo](https://open-meteo.com/) (CC BY 4.0), fetched
when the example runs; the
[palmerpenguins](https://allisonhorst.github.io/palmerpenguins/) data
(CC0).
