# Contributing to learn-az-900

Thank you for your interest in contributing to [learn-az-900](https://github.com/dileepadev/learn-az-900)! We welcome contributions, including bug fixes, feature enhancements, documentation improvements, and other general improvements.

## Getting Started

1. **Fork the repository**  
   Fork this repository to your GitHub account. This creates a copy of the repository in your account, allowing you to make changes without affecting the original repository.  
   To fork the repository, click the **Fork** button in the top right corner of this page or click [here to fork the repository](https://github.com/dileepadev/learn-az-900/fork).

2. **Clone your fork**  
   Clone your forked repository to your local machine using the following command:

   ```bash
   git clone https://github.com/<your-username>/learn-az-900.git
   ```

3. **Create a new branch**  
   Create a new branch for your changes. Follow the [branch naming guidelines](BRANCH_NAMING_GUIDELINES.md).

   ```bash
   git checkout -b your-branch-name
   ```

4. **Make changes and commit**  
   Make your changes and commit them with a descriptive commit message. Follow the [commit message guidelines](COMMIT_MESSAGE_GUIDELINES.md).

   ```bash
   git commit -m "feat: Add a new feature"
   ```

5. **Push your changes**  
   Push your changes to your forked repository.

   ```bash
   git push origin your-branch-name
   ```

6. **Submit a pull request**  
   To submit a pull request:
   - Go to your forked repository.
   - Click the **Compare & pull request** button next to your `your-branch-name`.
   - Add a title and description for your pull request. Follow the [pull request guidelines](PULL_REQUEST_GUIDELINES.md).
   - Click **Create pull request** and remember to add the relevant labels using the [pull request template](.github/PULL_REQUEST_TEMPLATE.md).

## Guidelines

- Keep your pull request focused and avoid unrelated changes.
- Run the checks below before you submit your changes.

### Keep the notes accurate

- **Check facts on [Microsoft Learn](https://learn.microsoft.com/azure/)**, not in blog posts or from memory. Link the page you used under "Read More".
- **Follow the [AZ-900 study guide](https://learn.microsoft.com/credentials/certifications/resources/study-guides/az-900).** A topic that is not in the guide belongs in `docs/04-beyond-the-exam`.
- **Update the "Last checked" date** only when you have checked the whole page.
- **Mark preview features** with "(preview)", and give a date for facts that change, such as retirement dates.
- **Write in plain English.** Use short sentences, and explain a term the first time you use it.
- **Do not copy text** from the documentation. Explain it in your own words.
- **Add a new page to `data/modules.js`**, or it does not appear in the web app. A test checks this.

### Write good questions

- **Never add real exam questions.** They are protected by the [exam agreement](https://learn.microsoft.com/credentials/certifications/certification-exam-policies). Write your own.
- A question has four options, or the options `True` and `False`.
- Only one option can be correct. The wrong options should be believable.
- The explanation says why the answer is correct, not only that it is.
- Put the correct answer in different positions. A test checks this.
- Do not ask about services that are retired or renamed.
- When you change the order of options that are already published, raise the version in `STORAGE_KEY` in `app.js`. Browsers save an answer as a position.

### Run the checks

You need [Node.js](https://nodejs.org/) 22 or later, and Python 3. There is nothing to install.

Start the web app, then open <http://localhost:4173>:

```bash
npm start
```

Check the questions, the lessons, and the links inside the app:

```bash
npm test
```

Check the Markdown:

```bash
npm run lint
```

Check the links:

```bash
npm run links
```

CI runs the same checks on every pull request. It checks links to other websites once a week.

If you changed the web app, also try it in a browser: on a small screen, in both themes, and with the keyboard only.

### Files to know

- Refer to the following templates and guidelines before submitting your changes:
  - [learn-az-900/](./) - Root directory of the repository
    - [docs/](./docs) - The study notes
    - [data/](./data) - The practice questions, and the list of lessons
    - [index.html](./index.html), [app.js](./app.js), [styles.css](./styles.css), [lib/](./lib) - The web app
    - [tests/](./tests) - The tests
    - [scripts/](./scripts) - The link checker
    - [.github/](./.github) - GitHub-specific files (workflows, templates, etc.)
      - [ISSUE_TEMPLATE/](./.github/ISSUE_TEMPLATE) - Contains all issue templates
        - [bug_report.md](./.github/ISSUE_TEMPLATE/bug_report.md) - Template for reporting bugs
        - [documentation_update.md](./.github/ISSUE_TEMPLATE/documentation_update.md) - Template for documentation updates
        - [feature_request.md](./.github/ISSUE_TEMPLATE/feature_request.md) - Template for suggesting new features
        - [feedback.md](./.github/ISSUE_TEMPLATE/feedback.md) - Template for general feedback
        - [other.md](./.github/ISSUE_TEMPLATE/other.md) - Template for other types of issues
      - [PULL_REQUEST_TEMPLATE.md](./.github/PULL_REQUEST_TEMPLATE.md) - Template for pull request submissions
    - [BRANCH_NAMING_GUIDELINES.md](./BRANCH_NAMING_GUIDELINES.md) - Branch naming rules
    - [CHANGELOG.md](./CHANGELOG.md) - Record of project changes
    - [CODE_OF_CONDUCT.md](./CODE_OF_CONDUCT.md) - Contributor behavior guidelines
    - [COMMIT_MESSAGE_GUIDELINES.md](./COMMIT_MESSAGE_GUIDELINES.md) - Rules for writing commit messages
    - [CONTRIBUTING.md](./CONTRIBUTING.md) - How to contribute to the project
    - [LICENSE](./LICENSE) - Project license
    - [PULL_REQUEST_GUIDELINES.md](./PULL_REQUEST_GUIDELINES.md) - Pull request submission guidelines
    - [README.md](./README.md) - Project overview
    - [SECURITY.md](./SECURITY.md) - Security policy and reporting
    - [TODO.md](./TODO.md) - Tasks planned for future releases
    - [VERSIONING.md](./VERSIONING.md) - Versioning strategy for the project

## Code of Conduct

This project adheres to the **Contributor Covenant Code of Conduct**. By participating, you agree to abide by its terms.  
Read the full Contributor Covenant Code of Conduct in the [CODE_OF_CONDUCT.md](CODE_OF_CONDUCT.md) file.

## Contact

If you have any questions or suggestions regarding these community standards, feel free to open an issue or submit a pull request in this repository.

You can also reach me via email at: **<contact@dileepa.dev>**
