# Azure Identity, Access, and Security

Last checked: 30 December 2026

Table of Contents

- [Azure Identity, Access, and Security](#azure-identity-access-and-security)
  - [Directory Services](#directory-services)
    - [Microsoft Entra ID](#microsoft-entra-id)
    - [Microsoft Entra Domain Services](#microsoft-entra-domain-services)
  - [Authentication and Authorization](#authentication-and-authorization)
    - [Multifactor Authentication (MFA)](#multifactor-authentication-mfa)
    - [Single Sign-On (SSO)](#single-sign-on-sso)
    - [Passwordless Authentication](#passwordless-authentication)
  - [External Identities](#external-identities)
  - [Microsoft Entra Conditional Access](#microsoft-entra-conditional-access)
  - [Azure Role-Based Access Control (RBAC)](#azure-role-based-access-control-rbac)
  - [Zero Trust](#zero-trust)
  - [Defense-in-Depth Model](#defense-in-depth-model)
  - [Microsoft Defender for Cloud](#microsoft-defender-for-cloud)
  - [Read More](#read-more)

## Directory Services

### Microsoft Entra ID

- Microsoft Entra ID is a cloud-based identity and access management service. It was called Azure Active Directory (Azure AD) until 2023.
- It provides a centralized platform for:
  - Authentication
  - Single sign-on (SSO)
  - Device management
  - Application management
  - Business-to-business (B2B) collaboration
  - etc.

### Microsoft Entra Domain Services

- Microsoft Entra Domain Services (Domain Services) is a managed domain service that provides domain join, group policy, LDAP, and Kerberos/NTLM authentication capabilities.
- It allows you to use domain services without the need to deploy and manage domain controllers in the cloud.
- Domain Services is integrated with Microsoft Entra ID, allowing you to use your existing Microsoft Entra ID users and groups to authenticate and authorize access to resources in the domain.
- It allows to run legacy applications that can't use modern auth standards in the cloud.

## Authentication and Authorization

- Authentication is the process of verifying the identity of a user or application.
- Authorization is the process of granting or denying access to resources based on the authenticated identity and its permissions.
- Azure provides various authentication methods, including:
  - Single sign-on (SSO)
  - Multifactor authentication (MFA)
  - Passwordless authentication

### Multifactor Authentication (MFA)

- Multifactor authentication (MFA) asks for two or more proofs of who you are.
- The proofs must be of different kinds: something you **know** (a password), something you **have** (a phone or a security key), or something you **are** (a fingerprint or your face).
- A stolen password is then not enough to sign in.
- Microsoft now requires MFA for everyone who manages Azure in the portal, the Azure CLI, Azure PowerShell, or infrastructure as code tools.

### Single Sign-On (SSO)

- Single sign-on (SSO) is an authentication method that allows users to access multiple applications and resources with a single set of credentials.
- SSO eliminates the need for users to remember multiple usernames and passwords, improving user experience and reducing the risk of password-related security issues.
- Microsoft Entra ID provides SSO capabilities for thousands of pre-integrated applications, as well as support for custom applications.

### Passwordless Authentication

- Passwordless authentication is an authentication method that allows users to authenticate without using a password.
- It provides a more secure and convenient authentication experience by eliminating the need for passwords, which can be weak, reused, or stolen.
- Azure supports various passwordless authentication methods, including:
  - Passkeys (FIDO2), on a security key or in the Microsoft Authenticator app
  - Windows Hello for Business
  - Phone sign-in with the Microsoft Authenticator app
  - Certificates

## External Identities

- An external identity is a person, device, or service outside your organization. **Microsoft Entra External ID** lets them use your apps with an account they already have.
- **Partners and suppliers:** with B2B collaboration you invite them as guests. They sign in with their own work or personal account, and you decide what they can reach.
- **Customers:** for apps you offer to the public, you create a separate external tenant. Customers can sign up with an email address or an account such as Google or Facebook.
- Azure AD B2C is the older product for customers. New projects use External ID.

## Microsoft Entra Conditional Access

- Microsoft Entra Conditional Access is a security feature that allows you to define and enforce access policies based on specific conditions, such as user location, device state, and risk level.
- It helps protect your applications and resources by allowing you to control access based on the context of the access request.
- Conditional Access policies can be used to require multifactor authentication, block access from specific locations, or require compliant devices for access.

## Azure Role-Based Access Control (RBAC)

- Azure Role-Based Access Control (RBAC) is a system that provides fine-grained access management for Azure resources.
- It allows you to assign specific permissions to users, groups, and applications at different scopes (management group, subscription, resource group, or individual resource). A role given at one scope also applies to everything below it.
- RBAC helps ensure that users have the appropriate level of access to resources based on their roles and responsibilities, following the principle of least privilege.
- Azure provides built-in roles (e.g., Owner, Contributor, Reader, User Access Administrator) and allows you to create custom roles to meet specific access requirements.

## Zero Trust

- Zero Trust is a security model that assumes that threats can exist both inside and outside the network perimeter, and therefore requires strict verification of every user and device trying to access resources.
- The Zero Trust model is based on the principle of "never trust, always verify," meaning that access to resources is granted only after verifying the identity and trustworthiness of the user and device.
- It has three principles:
  - **Verify explicitly:** check every request, using all the information you have, such as the user, the device, and the location.
  - **Use least privilege access:** give people only the access they need, for only as long as they need it.
  - **Assume breach:** act as if an attacker is already inside. Separate systems, encrypt data, and watch for unusual activity.
- Azure provides various services and features to help implement a Zero Trust security model, including:
  - Microsoft Entra ID for identity and access management
  - Microsoft Defender for Cloud for threat detection and response
  - Azure Firewall and Azure DDoS Protection for network security
  - etc.

## Defense-in-Depth Model

- The defense-in-depth model is a security strategy that involves implementing multiple layers of security controls to protect resources and data.
- The idea is to create a series of defenses that an attacker would have to bypass in order to successfully compromise a system, making it more difficult for attackers to achieve their goals.
- Azure provides various services and features that can be used to implement a defense-in-depth strategy, including:
  - Microsoft Entra ID for identity and access management
  - Microsoft Defender for Cloud for threat detection and response
  - Azure Firewall and Azure DDoS Protection for network security
  - Azure Key Vault for secrets management
  - Microsoft Sentinel for security information and event management (SIEM)
  - etc.

```md
DEFENSE IN DEPTH

A layered approach to securing systems
--------------------------------------

┌───────────────────────────────────────────────┐
│               Physical Security               │
│  ┌─────────────────────────────────────────┐  │
│  │             Identity & Access           │  │
│  │  ┌───────────────────────────────────┐  │  │
│  │  │             Perimeter             │  │  │
│  │  │  ┌─────────────────────────────┐  │  │  │
│  │  │  │           Network           │  │  │  │
│  │  │  │  ┌───────────────────────┐  │  │  │  │
│  │  │  │  │        Compute        │  │  │  │  │
│  │  │  │  │  ┌─────────────────┐  │  │  │  │  │
│  │  │  │  │  │       App       │  │  │  │  │  │
│  │  │  │  │  │  ┌───────────┐  │  │  │  │  │  │
│  │  │  │  │  │  │   Data    │  │  │  │  │  │  │
└───────────────────────────────────────────────┘
```

## Microsoft Defender for Cloud

- Microsoft Defender for Cloud is a unified security management system that provides advanced threat protection across Azure, on-premises environments, and other clouds such as AWS and Google Cloud.
- The basic security checks are free. Threat protection for servers, databases, and other resources comes in paid plans.
- It helps you prevent, detect, and respond to threats with increased visibility and control over the security of your Azure resources and workloads.
- Defender for Cloud provides various features, including:
  - Security posture management: Assess and improve the security posture of your resources with recommendations and a secure score.
  - Threat detection: Detect threats and vulnerabilities in your Azure resources with advanced analytics and machine learning.
  - Security alerts: Receive actionable security alerts and recommendations to help you respond to threats in a timely manner.
  - Regulatory compliance: Monitor and maintain compliance with regulatory standards and industry best practices.

## Read More

- [What is Microsoft Entra ID?](https://learn.microsoft.com/entra/fundamentals/what-is-entra)
- [Mandatory multifactor authentication for Azure](https://learn.microsoft.com/entra/identity/authentication/concept-mandatory-multifactor-authentication)
- [Introduction to Microsoft Entra External ID](https://learn.microsoft.com/entra/external-id/external-identities-overview)
- [What is Azure RBAC?](https://learn.microsoft.com/azure/role-based-access-control/overview)
- [What is Zero Trust?](https://learn.microsoft.com/security/zero-trust/zero-trust-overview)
- [What is Microsoft Defender for Cloud?](https://learn.microsoft.com/azure/defender-for-cloud/defender-for-cloud-introduction)
