# Releasing Newsprint UI

GitHub does the work. You merge pull requests, and nothing has to run on your computer.

## A normal release

1. **Merge pull requests as usual.** Each one brings a changeset, or a check asks for it. The website updates by itself.
2. **Find "Prepare the next release".** GitHub opens this pull request after the first merge that needs a release, and updates it
   after each one. It holds the new version and the changelog. You never choose the number.
3. **Press "Approve workflows to run"** in that pull request. A robot opened it, so GitHub waits for a person. Press it again if the
   pull request was updated.
4. **Read the changelog in it.** To change a sentence, edit the changeset on `main` through a pull request, not the changelog.
5. **Merge it when the checks are green.** A few minutes later npm has the version, and GitHub has the tag
   `newsprint-ui@0.0.0` (with the real number) and a release with the same notes.
6. **Look:** `npm view newsprint-ui version`, and the Releases page of the docs.

## An urgent fix

Do the same with one small pull request that has a "patch" changeset, then merge "Prepare the next release" at once. Everything
already on `main` goes out with it. If something there is not ready, revert it in a pull request first.

## A bad release

**Do not unpublish.** It breaks the sites that already use the version, and npm never lets you use the number again.

1. Warn people. This runs on your computer and asks for your npm login:

   ```bash
   npm deprecate newsprint-ui@0.1.1 "Tabs do not open. Use 0.1.2."
   ```

2. Release a fix, as above. If you do not know the cause yet, revert the bad pull request and release that.
3. If the fix takes longer than an hour or so, let new installs get the last good version until then:

   ```bash
   npm dist-tag add newsprint-ui@0.1.0 latest
   ```

   The next release takes `latest` back by itself.

If a secret or private file went out, change the secret first. Then ask npm support to remove the version.

## When a workflow fails

Open **Actions** on GitHub, open the red run, and read the red step.

| What you see | What to do |
| --- | --- |
| `changeset` is red | Add a changeset. The message says which files need it |
| `browsers (test:pictures)` is red | Start **New pictures** on the branch, and look at what it adds |
| A check waits and never starts | Press "Approve workflows to run". If there is no button, close the pull request and open it again |
| **Release**, job `version` | Often "not permitted to create pull requests". Turn that on in Settings, Actions, General. Then run the job again |
| **Release**, job `pack` | The build or the package check failed. Fix it in a pull request. Nothing was published |
| **Release**, job `publish`, and npm does not have the version | Choose "Re-run failed jobs". If npm answers 404 or 403, check the trusted publisher |
| **Release**, job `publish`, and npm has the version | The tag or the release on GitHub is missing. Make it with the command below |
| The website did not change | Open the deploy on Netlify. If the credits are used up, every site waits for the next month |

To make a tag and release by hand, from the commit that npm has:

```bash
gh release create "newsprint-ui@0.1.1" --target <commit> --title "newsprint-ui@0.1.1" --notes-file notes.md
```

**The trusted publisher** is on npmjs.com, in the settings of the package. It must say: user `baguilar1998`, repository
`newsprint-ui`, workflow `release.yml`, environment `npm`, and it must allow `npm publish`. It cannot be edited: delete it and make
a new one. A new one stops working if nothing is published with it within two days.

**To stop all releases**, set the repository variable `PUBLISH_TO_NPM` to `no`. Pull requests and the website keep working.

## Version 1.0

A check stops "major" before 1.0, unless `planned1` is `true` in `scripts/check-changesets.ts`. The pull request with the "major"
changeset turned it on. Once that is on `main`, "Prepare the next release" holds 1.0.0, and merging that one publishes it. After the
release, set `planned1` back to `false`.
