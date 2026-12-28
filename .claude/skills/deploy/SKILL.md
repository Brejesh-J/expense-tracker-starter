---
name: deploy
description: Run all tests, build the production bundle, and push the current commit to the staging branch.
disable-model-invocation: true
---

# Deploy to staging

Run the steps in order. If a step fails, stop, show the error, and do not continue. Do not edit code to make a step pass unless the user asks.

## 1. Check the working tree

Run `git status --porcelain`. If there are any changes, including untracked files, stop and ask the user to commit or stash them. Only committed work gets pushed, so the build must match the commit.

## 2. Install dependencies

```bash
npm ci
```

## 3. Run all tests

If `package.json` has a `test` script, run:

```bash
npm test
```

If it has no `test` script, say that no tests exist and none were run. Never report tests as passed in that case.

Then run lint:

```bash
npm run lint
```

## 4. Build the production bundle

```bash
npm run build
```

The output goes to `dist/`, which is gitignored. Do not commit it.

## 5. Push to staging

```bash
git push origin HEAD:staging
```

Never force push. If the push is rejected (no permission, or `staging` has commits that `HEAD` lacks), stop and report the reason.

## 6. Report

State the commit hash that was pushed, whether tests ran, and the lint and build results. Pushing the branch does not by itself publish a site, so don't claim the app is live.
