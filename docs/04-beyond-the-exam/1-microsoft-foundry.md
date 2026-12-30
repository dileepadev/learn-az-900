# Microsoft Foundry

Last checked: 30 December 2026

> **Not in the exam.** Microsoft Foundry is not in the skills measured for AZ-900 (20 July 2026). Skip this page if you only want to pass. Read it if you want to see how the ideas from the exam fit a real service.

Table of Contents

- [Microsoft Foundry](#microsoft-foundry)
  - [What is Microsoft Foundry?](#what-is-microsoft-foundry)
  - [What You Can Build](#what-you-can-build)
  - [How It Uses What You Learned for AZ-900](#how-it-uses-what-you-learned-for-az-900)
  - [Names That Changed](#names-that-changed)
  - [Where to Go Next](#where-to-go-next)

## What is Microsoft Foundry?

- **Microsoft Foundry** is the place in Azure where you build and run AI apps and agents.
- It brings models, agents, and tools together in one Azure resource, with one way to manage access, networking, and policies.
- You can work in the [Foundry portal](https://ai.azure.com), in Visual Studio Code, from the command line, or with an SDK for Python, C#, JavaScript, or Java.

## What You Can Build

| Part | What it is |
| --- | --- |
| **Models** | A catalog of more than 10,000 models from Microsoft, OpenAI, Anthropic, Meta, and others. You deploy one and call it from your app |
| **Agents** | A model with instructions and tools, so it can do a task and not only answer a question |
| **Tools and knowledge** | Ways for an agent to look things up in your data or use another system |
| **Tracing and evaluation** | Ways to see what an agent did and to measure how good the answers are |

## How It Uses What You Learned for AZ-900

A Foundry resource is a normal Azure resource, so the ideas from the exam apply to it:

| AZ-900 idea | In Foundry |
| --- | --- |
| [Resource groups and subscriptions](../02-azure-architecture-services/1-azure-architectural-components.md#hierarchy-of-resource-groups-subscriptions-and-management-groups) | The Foundry resource is in a resource group. Inside it, **projects** keep the work of different teams or apps apart |
| [Regions](../02-azure-architecture-services/1-azure-architectural-components.md#azure-regions) | You choose a region, and not every model is available in every region |
| [Service types](../01-cloud-concepts/3-cloud-service-types.md#platform-as-a-service-paas) | It is PaaS: Microsoft runs the servers and the models, and you are responsible for your app and your data |
| [Consumption-based pricing](../01-cloud-concepts/1-cloud-computing.md#consumption-based-pricing-model) | With the standard option you pay for the text a model reads and writes, counted in tokens |
| [Azure RBAC](../02-azure-architecture-services/4-azure-identity-access-security.md#azure-role-based-access-control-rbac) | Roles decide who can manage the resource and who can use the models |
| [Private endpoints](../02-azure-architecture-services/2-azure-compute-networking.md#public-and-private-endpoints) | You can keep the traffic away from the public internet |
| [Azure Policy](../03-azure-management-governance/2-governance-compliance.md#azure-policy) | A company can control which models its teams may deploy |
| [Azure Monitor](../03-azure-management-governance/4-monitoring-tools.md#azure-monitor) | Traces are stored in Application Insights |

## Names That Changed

You will still see the older names in articles and videos:

| Older name | Current name |
| --- | --- |
| Azure AI Studio, Azure AI Foundry | Microsoft Foundry |
| Azure AI Services | Foundry Tools |

## Where to Go Next

- [learn-microsoft-foundry](https://github.com/dileepadev/learn-microsoft-foundry) is a course with Python samples, by the author of these notes.
- [learn-ai-901](https://github.com/dileepadev/learn-ai-901) covers exam AI-901: Microsoft Azure AI Fundamentals.
- [What is Microsoft Foundry?](https://learn.microsoft.com/azure/foundry/what-is-foundry)
- [Microsoft Foundry architecture](https://learn.microsoft.com/azure/foundry/concepts/architecture)
- [Overview of Microsoft Foundry Models](https://learn.microsoft.com/azure/foundry/concepts/foundry-models-overview)
