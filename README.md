# Learn AZ-900

[![CI](https://github.com/dileepadev/learn-az-900/actions/workflows/ci.yml/badge.svg)](https://github.com/dileepadev/learn-az-900/actions/workflows/ci.yml)
[![License: MIT](https://img.shields.io/badge/license-MIT-blue.svg)](LICENSE)

Free study notes and practice papers for the [AZ-900: Microsoft Azure Fundamentals](https://learn.microsoft.com/credentials/certifications/azure-fundamentals/) exam, in plain English. You do not need any experience with Azure.

**Open the web app: <https://dileepadev.github.io/learn-az-900/>**

![AZ-900 Course 2026](./assets/cover.png)

## Start here

1. **Read the notes** below, or in the [web app](https://dileepadev.github.io/learn-az-900/#theory).
2. **Take a practice paper** in the [practice lab](https://dileepadev.github.io/learn-az-900/#practice).
3. **Read the explanations** for the questions you missed, then go back to the notes.
4. Before you book the exam, try the free [practice assessment](https://learn.microsoft.com/credentials/certifications/azure-fundamentals/practice/assessment?assessment-type=practice&assessmentId=23) from Microsoft.

## The notes

The notes follow the [AZ-900 study guide](https://learn.microsoft.com/credentials/certifications/resources/study-guides/az-900), with the skills measured as of **July 20, 2026**.

### Cloud concepts (25–30%)

- [Cloud computing](./docs/01-cloud-concepts/1-cloud-computing.md)
- [Cloud benefits](./docs/01-cloud-concepts/2-cloud-benefits.md)
- [Cloud service types](./docs/01-cloud-concepts/3-cloud-service-types.md)

### Azure architecture and services (35–40%)

- [Architectural components](./docs/02-azure-architecture-services/1-azure-architectural-components.md)
- [Compute and networking](./docs/02-azure-architecture-services/2-azure-compute-networking.md)
- [Storage](./docs/02-azure-architecture-services/3-azure-storage.md)
- [Identity, access, and security](./docs/02-azure-architecture-services/4-azure-identity-access-security.md)

### Azure management and governance (30–35%)

- [Cost management](./docs/03-azure-management-governance/1-cost-management.md)
- [Governance and compliance](./docs/03-azure-management-governance/2-governance-compliance.md)
- [Managing and deploying resources](./docs/03-azure-management-governance/3-managing-deploying-azure-resources.md)
- [Monitoring tools](./docs/03-azure-management-governance/4-monitoring-tools.md)

### Beyond the exam

Not in the exam, but good to know: [Microsoft Foundry](./docs/04-beyond-the-exam/1-microsoft-foundry.md), the place in Azure to build AI apps and agents.

## The practice lab

- 10 papers with 40 questions each. Every paper follows the weights of the exam areas.
- An explanation for every answer.
- You can flag questions, and see your score for each exam area.
- Your answers stay in your browser. There is no account, and nothing is sent to a server.

These are practice questions written for this project. **They are not real exam questions.**

## Run it on your computer

The web app is plain HTML, CSS, and JavaScript, with no build step. You need [Node.js](https://nodejs.org/) 22 or later, and Python 3.

```bash
git clone https://github.com/dileepadev/learn-az-900.git
```

```bash
cd learn-az-900
```

```bash
npm start
```

Then open <http://localhost:4173>. To run the tests:

```bash
npm test
```

GitHub Pages publishes the `main` branch, so every merged change goes live after a few minutes.

## How current is it?

Azure changes often. Each page shows the date it was last checked against Microsoft Learn. When these notes and the official documentation disagree, trust the documentation, and please [open an issue](https://github.com/dileepadev/learn-az-900/issues/new/choose).

## Contribute

Corrections are very welcome, especially for facts that have changed. Start with [CONTRIBUTING.md](CONTRIBUTING.md). Plans are in [TODO.md](TODO.md), and past changes are in [CHANGELOG.md](CHANGELOG.md).

## License

[MIT](LICENSE). This is a community project. It is not made or endorsed by Microsoft.
