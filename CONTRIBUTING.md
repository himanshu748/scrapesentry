# Contributing to ScrapeSentry

Thanks for taking a look. ScrapeSentry is MIT-licensed; see [LICENSE](LICENSE). The original project context and AI assistance are disclosed in the [README](README.md#ai-assistance-disclosure).

## Where to help

We welcome documentation corrections, accessible keyboard navigation, responsive layout, comprehensible status messages, and regression tests based on recorded or synthetic data. Check [open issues](https://github.com/himanshu748/scrapesentry/issues) and [pull requests](https://github.com/himanshu748/scrapesentry/pulls) first. Discuss larger changes before implementing them.

## Development and testing

Read the [local setup](README.md#run-locally). For documentation and UI work, use local static pages or synthetic fixtures. Do not use real provider credentials, trigger live collectors, or contact external websites for a contribution. Keep changes focused on the visible interface or documentation. If a browser test needs data, mock the request locally. Never include tokens, personal data, or private logs in issues, examples or pull requests.

The dashboard requires Node 20+; install dependencies from its existing lockfile with `npm ci`. Run `npm run lint` inside `dashboard/`. Record which checks you actually ran and note anything you could not verify.

## Pull requests

Include the problem, a short description of the change, reproduction or acceptance checks, and before/after screenshots when useful. Preserve original acknowledgments and disclose substantial AI-assisted work; the submitter remains responsible for understanding, reviewing, and verifying the contribution.
