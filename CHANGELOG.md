# Changelog

All notable changes to this project are documented in this file.

Changes are organized into the following categories:

- **Added:** New features or functionality introduced to the project.
- **Changed:** Modifications to existing functionality that do not add new features.
- **Fixed:** Bug fixes that resolve issues or correct unintended behavior.
- **Removed:** Features or components that have been removed from the project.

## [Unreleased]

- Changes for the next release are available in development branches.

## [v0.1.0] - 2026-12-31

The first release: study notes and practice papers for the AZ-900 exam, in one web app.

Known limits:

- Facts were checked against Microsoft Learn on 30 December 2026. Azure changes often.
- The practice questions are written for this project. They are not real exam questions.
- In many questions the correct option is the longest one. [TODO.md](TODO.md) lists this for a later release.

### Added - v0.1.0

- **Practice lab:** 10 papers with 400 questions, an explanation for every answer, flags, and a score for each exam area. Answers are saved in the browser.
- **Notes:** 11 pages that follow the AZ-900 skills measured as of July 20, 2026, with a link to Microsoft Learn for each topic.
- **Beyond the exam:** a short page about [Microsoft Foundry](docs/04-beyond-the-exam/1-microsoft-foundry.md).
- **Checks:** questions, lessons, links, and Markdown are tested on every pull request. Links to other websites are checked every week.
- **Community files:** license, contributing guide, code of conduct, security policy, and templates for issues and pull requests.

### Changed - v0.1.0

- The repository is now called `learn-az-900`. The web app moved to <https://dileepadev.github.io/learn-az-900/>, and the old address stopped working.
- The notes and questions use the current names of Azure services, such as Microsoft Entra ID, Azure Files, and Azure Local.
- The correct answers are spread evenly over A, B, C, and D. **Practice attempts that were saved before this release start again**, because the options moved.

### Fixed - v0.1.0

- Questions with a wrong answer, for example about stopped virtual machines, support plans, and datacenters in a region.
- Links in the table of contents of a note opened the home page of the web app.
- The notes were hard to read on a phone, because the list of lessons took most of the screen.
- The keyboard focus was lost after every answer in the practice lab.

### Removed - v0.1.0

- Questions about services that are retired, such as the TCO Calculator, Azure Blueprints, and unmanaged disks.

<!-- e.g., -->
<!-- Unreleased -->
<!-- v2.0.0 -->
<!-- v0.1.0 -->
<!-- v0.0.1 -->

[Unreleased]: https://github.com/dileepadev/learn-az-900/branches
[v0.1.0]: https://github.com/dileepadev/learn-az-900/releases/tag/v0.1.0
