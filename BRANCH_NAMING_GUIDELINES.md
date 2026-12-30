# Branch Naming Guidelines

When creating a new branch, please follow this naming convention to maintain consistency and clarity in communication regarding the nature of changes.

## Main Branch

`main` holds the reviewed version of the notes and the web app. Do **not** commit to it directly. Create a branch from `main` and open a pull request.

## Contributing Branches

These branches are open for contributions from all contributors. Follow these naming conventions when creating a new branch:

| Branch Name  | Description                                                                                            |
| ------------ | ------------------------------------------------------------------------------------------------------ |
| `feat/x`     | A branch for adding new features or enhancing functionality. Replace `x` with a short description.     |
| `fix/x`      | A branch for fixing bugs. Replace `x` with a description of the issue being addressed.                 |
| `docs/x`     | A branch for documentation updates. Replace `x` with a description of the documentation being updated. |
| `style/x`    | A branch for code style changes (formatting, spacing, etc.). Replace `x` with the style change.        |
| `refactor/x` | A branch for code refactoring that doesn’t change functionality. Replace `x` with a description.       |
| `perf/x`     | A branch for performance improvements. Replace `x` with the specific performance enhancement.          |
| `test/x`     | A branch for adding or modifying tests. Replace `x` with the test being added or modified.             |
| `chore/x`    | A branch for routine tasks or maintenance (e.g., upgrading dependencies). Replace `x` with the task.   |

## Examples

Here are a few examples of valid branch names:

- `feat/question-search` - Add a search box for the practice questions.
- `fix/paper-3-answers` - Correct answers in practice paper 3.
- `docs/storage-tiers` - Update the notes about storage tiers.
- `style/formatting` - Code style formatting changes.
- `refactor/router` - Simplify how the web app opens pages.
- `test/scoring` - Tests for the score of a paper.
- `chore/dependencies` - Update dependencies.
