# Cloud Computing

Last checked: 30 December 2026

Table of Contents

- [Cloud Computing](#cloud-computing)
  - [What is Cloud Computing?](#what-is-cloud-computing)
  - [What is Microsoft Azure?](#what-is-microsoft-azure)
  - [Shared Responsibility Model](#shared-responsibility-model)
  - [Cloud Models](#cloud-models)
  - [Choosing a Cloud Model](#choosing-a-cloud-model)
  - [Azure Arc](#azure-arc)
  - [Azure Local](#azure-local)
  - [Serverless Computing](#serverless-computing)
  - [Capital Expenditure vs Operational Expenditure](#capital-expenditure-vs-operational-expenditure)
  - [Consumption-Based Pricing Model](#consumption-based-pricing-model)
  - [Cloud Pricing Models](#cloud-pricing-models)
  - [Read More](#read-more)

## What is Cloud Computing?

- Cloud computing is the delivery of computing services over the internet.
- It allows users to access and use resources such as **servers**, **storage**, **databases**, **networking**, **software**, and **analytics** without having to manage physical hardware or infrastructure.

## What is Microsoft Azure?

- Microsoft Azure is a cloud computing platform and service created by Microsoft.
- It provides a wide range of cloud services, including those for computing, analytics, storage, and networking.
- Users can choose and configure these services to meet their specific needs, allowing them to build, deploy, and manage applications through Microsoft-managed data centers.
- Azure supports various programming languages, tools, and frameworks, making it a versatile platform for developers and businesses of all sizes.

## Shared Responsibility Model

- In cloud computing, the shared responsibility model defines the division of responsibilities between the cloud service provider and the customer.
- See more details in the [Cloud Service Types / Shared Responsibility Model](./3-cloud-service-types.md#shared-responsibility-model) section.

## Cloud Models

There are three main cloud models. See [Choosing a Cloud Model](#choosing-a-cloud-model) for when to use each one.

1. **Private Cloud**:
   - Services are dedicated to a single organization running on a private network within the organization's data center or hosted by a third-party provider.
   - Azure Local, for example, lets an organization run Azure services on hardware in its own data center.
   - The infrastructure is not shared with other organizations. It can still be connected to the internet.
   - Organizations are responsible for managing and maintaining the infrastructure and services, which can be costly and require significant resources.
2. **Public Cloud**:
   - Services are provided over the public internet and shared among multiple customers. Examples include Microsoft Azure and other competitors like Amazon Web Services (AWS) and Google Cloud Platform (GCP).
   - Public cloud services are typically offered on a pay-as-you-go basis, allowing customers to scale resources up or down as needed.
   - Public cloud providers are responsible for managing and maintaining the infrastructure and services, which can reduce costs and allow organizations to focus on their core business activities.
3. **Hybrid Cloud**:
   - A combination of public and private cloud services, allowing data and applications to be shared between them.
   - Hybrid cloud provides flexibility and scalability while allowing organizations to maintain control over their data and applications. Azure Arc helps here: it lets organizations manage on-premises, multi-cloud, and edge resources from Azure.

**Multi-Cloud**:

- The use of multiple cloud services from different providers to meet specific business needs.
- Multi-cloud allows organizations to avoid vendor lock-in and take advantage of the strengths of different cloud providers. For example, an organization might use Microsoft Azure for its AI and machine learning capabilities while using AWS for its storage and database services.
- Multi-cloud can provide redundancy and improve resilience by distributing workloads across multiple cloud providers, reducing the risk of downtime or service disruptions. However, it can also introduce complexity in terms of management and integration between different cloud services and providers.

## Choosing a Cloud Model

| Model | Good fit | Think about |
| --- | --- | --- |
| **Public** | New apps, changing demand, test environments, no money for hardware | Less control over the hardware |
| **Private** | Strict rules about where systems run, or special hardware needs | You buy, run, and replace everything |
| **Hybrid** | Moving to the cloud step by step, keeping some data on-premises, extra capacity at busy times | Two environments to connect and manage |

## Azure Arc

- **Azure Arc is a service that allows organizations to manage and govern resources across on-premises, multi-cloud, and edge environments.**
- It provides a unified management experience for resources, regardless of where they are located, allowing organizations to use Azure services and tools to manage their entire infrastructure, including resources running in other cloud providers or on-premises data centers.
- Azure Arc enables organizations to extend Azure services and capabilities to their existing infrastructure, providing flexibility and scalability while maintaining control over their data and applications.

## Azure Local

- **Azure Local runs Azure services on hardware in your own data center, store, or factory.** You manage it from Azure, through Azure Arc.
- It is useful when data must stay on-premises, when a site needs fast local responses, or when the connection to Azure is weak.
- Azure Local was called Azure Stack HCI until late 2024. Older study material often says "Azure Stack".

## Serverless Computing

- Serverless computing is a cloud computing execution model where the cloud provider dynamically manages the allocation of resources and automatically scales applications based on demand.
- In a serverless model, developers can focus on writing code and building applications without having to worry about managing servers or infrastructure.
- Serverless computing allows for greater flexibility and scalability, as resources are automatically provisioned and deprovisioned based on demand, reducing costs and improving efficiency.
- There are still servers, but the provider runs them. You pay for what your code uses, and an idle app can scale down to zero.
- Examples in Azure are Azure Functions, which runs event-driven code, and Azure Logic Apps, which runs workflows.

## Capital Expenditure vs Operational Expenditure

- **Capital Expenditure (CapEx)** refers to the upfront costs of purchasing and maintaining physical hardware and infrastructure. This includes costs for servers, storage devices, networking equipment, and data centers.

- **Operational Expenditure (OpEx)** refers to the ongoing costs of using cloud services. This includes costs for subscription fees, data transfer, and usage-based pricing.

- Cloud computing allows organizations to shift from CapEx to OpEx, providing flexibility and scalability while reducing the need for large upfront investments in hardware.

## Consumption-Based Pricing Model

- Cloud providers typically offer a consumption-based pricing model, where customers pay for the resources they use on a pay-as-you-go basis.
- There are no upfront costs, no need to buy hardware for the busiest day, and no payment for resources you have removed.

## Cloud Pricing Models

Pay-as-you-go is the starting point. The other options lower the price when you can give something in return:

| Option | You give | Good for |
| --- | --- | --- |
| **Pay-as-you-go** | Nothing | Short or unpredictable work |
| **Reservations** | A commitment of one or three years to a specific service, such as a virtual machine size in one region | Steady work that does not change |
| **Savings plans** | A commitment to spend a fixed amount per hour for one or three years. There are plans for compute and for databases | Steady spending, when sizes or regions may change |
| **Spot virtual machines** | Azure can stop the machine when it needs the capacity | Work that can be interrupted, such as batch jobs |
| **Azure Hybrid Benefit** | Windows Server, SQL Server, or supported Linux licenses you already own | Moving licensed systems to Azure |

## Read More

- [Shared responsibility in the cloud](https://learn.microsoft.com/azure/security/fundamentals/shared-responsibility)
- [What is Azure Local?](https://learn.microsoft.com/azure/azure-local/overview)
- [What are Azure Reservations?](https://learn.microsoft.com/azure/cost-management-billing/reservations/save-compute-costs-reservations)
- [What are Azure savings plans for compute?](https://learn.microsoft.com/azure/cost-management-billing/savings-plan/savings-plan-compute-overview)
