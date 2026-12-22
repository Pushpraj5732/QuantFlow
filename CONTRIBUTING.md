# Contributing to QuantFlow

Choose an open issue and comment with the change you plan to make. Small features, documentation and reproducible bug reports are welcome.

## First pull request

GitHub Actions checks JavaScript syntax and runs the scanner tests on pull requests targeting main and on pushes to main. You can run the same checks locally with Node.js 24 without installing any packages.

```sh
node --check scanner.js
node --check app.js
node --test scanner.test.js
```

1. Fork [QuantFlow](https://github.com/Pushpraj5732/QuantFlow) on your own GitHub account. Clone your fork and create a branch.

   ```sh
   git clone https://github.com/YOUR-USERNAME/QuantFlow.git
   cd QuantFlow
   git switch -c feature/short-description
   ```

2. Open index.html. Keep calculations in scanner.js, browser interactions in app.js and styles in style.css.
3. Add tests for calculation changes and run `node --test scanner.test.js`. Try filtering the demo, importing a valid file and rejecting an invalid one.
4. Review `git diff`. Stage only intended files, commit and push your branch with `git push -u origin HEAD`.
5. Open a pull request to `Pushpraj5732/QuantFlow` on `main`. Link the issue, explain the result and include test results. For a visual change, include a screenshot using demo data.

Use fictional examples only. Never publish credentials, account details, trade histories or restricted data. Submit original work that you have permission to share under the MIT license.
