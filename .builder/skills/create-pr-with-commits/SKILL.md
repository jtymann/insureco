---
name: create-pr-with-commits
description: Turn a large set of changes into one PR made of a logical series of small commits, so a human can review it commit by commit. Use when you can only commit and push a single PR, and the changes are too big to land as one commit.
---

# Ship a large change as one PR with a clean commit series

Take the changes you have made (uncommitted, already committed in a messy way, or both) and turn them into a single branch with a series of small, logical commits, then push it and open one PR. The reviewer walks the PR commit by commit, so the order and size of the commits is the whole point.

This is the single-PR version of a stacked PR. The commits play the role of the layers. You cannot create multiple PRs or branches for review in this environment, so all structure lives in the commit history and the PR description.

## Hard rules

- One branch, one PR. Do not open additional PRs or push additional branches for review.
- Only commit and push. Do not merge, force-push over someone else's branch, rewrite remote history, or change PR settings you were not asked to change.
- Never lose work. Take a backup ref before you rewrite anything locally (step 3).
- The final tree must be identical to the changes you started with. Splitting into commits must not add, drop, or alter any change (step 7).
- Do not commit secrets, `.env` files, credentials, large binaries, editor junk, or build output. If you spot one in the changes, leave it out and mention it.
- Follow the repo's commit message and branch naming conventions. Check `git log --oneline -20`, CONTRIBUTING, and any commit lint config before writing messages.

## Workflow

### 1. Inspect the starting state

```bash
git status --short
git branch --show-current
git log --oneline -10
git remote -v
```

Work out:
- The base branch (usually `main` or `master`; check `git symbolic-ref refs/remotes/origin/HEAD`).
- The fork point: `BASE=$(git merge-base origin/<base> HEAD)`.
- Whether the changes are uncommitted, already committed, or both.
- How big it is: `git diff --stat $BASE` (include untracked files with `git status --short`).

If you are on the base branch itself, create a feature branch first. Never push straight to the default branch.

### 2. Read the actual diff and classify it

Read the real diff, not only file names. Tag every file (and hunk, where a file serves more than one purpose) as one of:

- **Mechanical**: renames, moves, formatting, import reordering, generated code, lockfiles, snapshots, deletions.
- **Preparatory refactor**: behavior-preserving restructuring that makes the feature easy to add.
- **Foundation**: models, schema and migrations, types, interfaces, shared utilities, config plumbing.
- **Core logic**: services, business rules, API handlers, state management.
- **Surface**: UI, routes, CLI commands, user docs.
- **Tests**: tests, fixtures, helpers.
- **Enablement**: flag flips, config that turns the feature on.
- **Unrelated**: drive-by fixes that do not belong to this change.

Also map dependencies: what imports or calls what, and which tests cover which code. That tells you what has to come first.

If the existing commits are already clean and logical, you may only need to reorder or reword them. Check before you tear anything apart.

### 3. Take a backup

Use this pattern:

```bash
# On the feature branch, with everything in the working tree
git add -A
git commit -m "snapshot: all changes before splitting"
git branch backup/<branch>-original          # backup points at the snapshot
git reset --mixed $BASE                      # unstage and uncommit, keep every change in the working tree
```

After the reset, the branch sits at the base commit, the index is clean, and all your changes are in the working tree (modified, deleted, and untracked files). You will commit them in slices. The backup branch is local only. Do not push it.

If the commits were already clean and you are only reordering, skip the reset and use `git rebase -i $BASE` instead.

### 4. Plan the commit series

Decide the commits before you make any. Rules for ordering, in priority order:

1. **Every commit must stand on its own.** After each commit, the repo builds, lints, and tests pass, and nothing is broken for users. Code that nothing calls yet is fine if it is safe.
2. **Dependencies go bottom up.** Foundations and shared types first, consumers after. A commit never depends on something introduced in a later commit.
3. **Mechanical and refactor changes go first.** Moves, renames, and formatting early and alone, so the reviewer can skim them. Never mix a rename or move with a behavior change.
4. **Migrations and schema changes go early and alone.**
5. **Tests ship with the code they test.** Do not dump all tests into the last commit. Exceptions: tests for existing behavior added before a refactor, and shared test helpers.
6. **Enablement goes last** and should be tiny and easy to revert.
7. **Unrelated changes** do not belong in this PR. Leave them uncommitted and tell the user, or put them in their own clearly labeled commit if the user wants them included.

Choose a split strategy that gives the clearest story:
- **By layer** (data, then service, then wiring, then UI). Good default for full-stack work.
- **By slice** (thin end-to-end pieces of the feature).
- **Refactor first, then behavior.**
- **By reviewer or ownership**, if different owners approve different paths.

Sizing guidance (judgment beats line counts):
- Aim for roughly 100 to 400 changed lines per commit, not counting mechanical, generated, or deleted content.
- Near 500 lines including tests is a signal to look for another seam. About 1,000 is usually too large.
- File count matters. A small change across 40 files is bigger than it looks.
- Each commit should have one concern you can state in one short sentence. If you need "and", consider splitting.
- When unsure, go smaller. A PR with 4 to 12 commits is typical. If you pass about 15, check whether some commits should merge.

If a split is not possible without breaking the build (tightly coupled changes), keep those changes in one commit and say why in the PR description. Do not force a bad cut.

If the whole change is already small or is one atomic change, make one or two commits and say so. Do not invent structure.

Write the plan down (in your own notes or the task list) as an ordered list: commit number, one-line purpose, the files or hunks it contains, and why it is safe on its own.

### 5. Build the commits one by one

For each planned commit, stage only its changes, then verify, then commit.

Whole files:

```bash
git add path/a path/b
```

Parts of a file (when one file belongs to more than one commit):

```bash
git add -p path/file         # choose hunks interactively
```

If interactive mode is not available in your environment, build a patch and apply it to the index:

```bash
git diff -- path/file > /tmp/file.full.patch
# edit or filter it down to just this commit's hunks, then:
git apply --cached /tmp/commit-N.patch
```

Deleted and renamed files:

```bash
git add -A path/old path/new   # stages deletions and renames together
```

Then check what you staged before you commit:

```bash
git diff --cached --stat
git diff --cached              # read it
```

Run the project's build, lint, and the tests that cover this commit. If something fails, the commit is wrong: fix the split (move a file in or out), not the test. To test the commit in isolation while later changes sit in the working tree, use:

```bash
git stash push --keep-index --include-untracked   # hide everything not staged
# run build/tests
git stash pop
```

Commit with a clear message:

```
<type or area>: <what changed, in plain words>

<Why this change comes at this point in the series, in one or two lines.
Mention anything the reviewer should look at closely.>
```

Match the repo's style (conventional commits, ticket prefixes, and so on) if it has one. Keep the subject short and specific. Do not write "WIP", "fix stuff", or "address review". Include any trailers (co-author, sign-off) that the repo or environment requires.

Repeat until the working tree is clean.

### 6. Check the history reads well

```bash
git log --oneline $BASE..HEAD
git log --stat $BASE..HEAD
```

Read it as a reviewer would. Ask:
- Does the order tell a story, from foundation to feature to enablement?
- Is any commit too big, too small, or doing two things?
- Does each message explain what and why?

If you want to test every commit in the series automatically after the fact:

```bash
git rebase -x "<build and test command>" $BASE
```

This replays each commit and stops at the first one that fails. Fix it, then continue with `git rebase --continue`.

To fix a commit in the middle of the series, use `git commit --fixup <sha>` and then `git rebase -i --autosquash $BASE`. If interactive rebase is not available, use `GIT_SEQUENCE_EDITOR` with a prepared todo file, or redo the affected commits from the backup.

### 7. Verify nothing was lost or changed

This is the most important check. The tip of the series must match the original changes exactly:

```bash
git status --short                       # must be clean
git diff backup/<branch>-original HEAD   # must be empty
```

If the diff is not empty, find what is missing or extra and fix it before continuing. Also confirm:
- No secrets or junk files slipped in (`git diff --stat $BASE..HEAD`).
- Total additions and deletions roughly match the original, aside from anything you deliberately left out. List what you left out.

### 8. Push and open the PR

Push the branch with upstream tracking. Use a normal push. Only use `--force-with-lease` if you are updating a branch you created in this session and have already pushed:

```bash
git push -u origin <branch>
```

Open one PR against the base branch, using the repo's PR template if it has one (`gh pr create --base <base> --title "..." --body-file <file>`). If `gh` is not available, use whatever PR tool the environment provides. If no tool can open a PR, push the branch and give the user the compare link and the PR text to paste.

Do not push the backup branch.

### 9. Write the PR description

The description is the reviewer's map. Keep it short, specific, and in plain language. Use this shape:

```
## Summary
One or two sentences on what this change does and why.

## How to review
Review commit by commit. Each commit builds and passes tests on its own.

| # | Commit | What it does | Review focus |
|---|--------|--------------|--------------|
| 1 | <subject> | <one line> | <what to look at closely, or "safe to skim: moves only"> |
| 2 | ... | ... | ... |

## Safe to skim
Moves, renames, generated files, snapshots, lockfiles.

## Not in this PR
Anything intentionally left out, or follow-ups.

## Safety and rollback
Why it is safe to merge (no behavior change, behind a flag, additive only) and how to revert.

## How to test
...
```

Link the issue or ticket if there is one. Do not paste a long, generic summary of the diff. If the repo squash-merges, mention in one line that the commit series is for review and the squash message should be written from the Summary.

## Edge cases

- **Changes already committed in one giant commit:** treat it like uncommitted work. Back it up, `git reset --mixed $BASE`, and recommit in slices.
- **Many commits with messy messages (wip, fixup):** same approach. Back up, reset, and rebuild the series from the final state, not from the messy history.
- **Merge commits in the history:** reset to the merge base and rebuild. Do not carry merge commits into the series.
- **Binary or generated files:** put them in their own commit with a note on how they were produced, so the reviewer can skip them.
- **One file needed in two commits and patch mode is unavailable:** create the intermediate version of the file by hand (just the first commit's portion), commit it, then restore the full final version from the backup (`git checkout backup/<branch>-original -- path/file`) for the next commit.
- **Pre-commit hooks fail:** fix the cause and recommit. Do not skip hooks unless the user told you to.
- **Nothing splits cleanly:** make the fewest commits that each build, and explain the coupling in the PR description.

## Principles

- The commit series is a guided tour. A reviewer going commit by commit should always know where they are and why.
- Each commit is one self-contained change with its own tests that leaves the system working.
- Behavior changes and refactors never share a commit.
- Reviewers need context, not volume. A short description with a commit table beats a long summary.
- Say plainly when you could not split something and why.

## Output checklist

Before you finish, report to the user:
- The branch name and PR link (or the compare link if no PR could be opened)
- The commit list in order, with a one-line purpose for each
- The verification result (final tree equals the original, working tree clean)
- Anything left out, any commit that could not be made smaller, and any test or build you could not run
