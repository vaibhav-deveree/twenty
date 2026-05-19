# Twenty-Studio: Product Specification Document

## 1. Product Vision
**Twenty-Studio** is the definitive "Creator OS" for developers, freelancers, and agencies building apps on top of the Twenty CRM framework. 
It transforms a standard Twenty instance into a high-end agency management platform, seamlessly connecting the technical work of app development with client relationship management, revenue tracking, and automated progress reporting.

**Core Philosophy:** "The Brain is Twenty, the Face is the Portal."
- The Developer uses Twenty as their mission control.
- The Client sees a beautiful, white-labeled external portal ("The Show Place").

---

## 2. Target Audience
- **Freelance Developers:** Individuals building custom Twenty configurations or custom apps for clients.
- **Agencies:** Teams managing multiple Twenty implementations simultaneously.
- **App Creators:** Developers building apps for the official Twenty Marketplace who need to track leads, installs, and offer premium customizations.

---

## 3. Core Features & Workflows

### 3.1. Project & Milestone Engine (The Core)
*   **What it does:** Replaces tools like Jira/Trello by managing project deliverables directly inside the CRM.
*   **How it works:** 
    *   Creates a `StudioProject` object (linked to a `Company`).
    *   Creates child `StudioMilestone` objects (e.g., "Database Design", "API Integration").
    *   The Developer updates statuses internally, which automatically syncs to the Client Portal.

### 3.2. Client Portal / "The Show Place" (Transparency)
*   **What it does:** A secure, read-only external dashboard for the client.
*   **How it works:** 
    *   Built using Twenty `front-components` or external React pages hitting Twenty `logic-functions`.
    *   Provides real-time progress bars, recent updates, and a timeline of completed milestones.
    *   Clients can click "Approve Milestone", triggering workflows back in the Developer's CRM.

### 3.3. Git-to-Milestone Sync (Proof of Work Automation)
*   **What it does:** Automates client updates based on actual development work.
*   **How it works:** 
    *   A Twenty `logic-function` listens for GitHub/GitLab webhooks.
    *   When a commit includes `closes #milestone-ID`, the system automatically marks the `StudioMilestone` as complete and updates the Client Portal with the commit message.

### 3.4. Integrated Invoicing & Revenue (The Money)
*   **What it does:** Ties project progress directly to cash flow.
*   **How it works:** 
    *   Integrates with Stripe via `logic-functions`.
    *   When the Client clicks "Approve" on a milestone in the portal, an invoice is automatically generated and sent.
    *   Provides a "Revenue Dashboard" inside Twenty.

### 3.5. AI "Magic Docs" (The Handoff)
*   **What it does:** Automatically generates user manuals for the custom apps built for the client.
*   **How it works:** 
    *   An AI `agent` scans the newly created `objects` and `fields` in the client's Twenty instance.
    *   It drafts a professional "How-To" guide and publishes it to the Client Portal, saving hours of manual documentation.

### 3.6. Marketplace Lead Tracker (The Funnel)
*   **What it does:** Tracks who is installing the Developer's public apps from the Twenty Marketplace.
*   **How it works:** 
    *   Catches marketplace webhooks to create `StudioLead` and `AppInstall` objects.
    *   Alerts the Developer of potential upsell opportunities for "Custom Work."

### 3.7. The Health Monitor (Recurring Revenue)
*   **What it does:** Monitors the client's live instance post-launch.
*   **How it works:** 
    *   Tracks API limits, storage usage, or error logs via secure webhooks.
    *   Alerts the Developer if the client needs an upgrade or a maintenance retainer.

---

## 4. Roles and Permissions

### 4.1. The Developer (Internal Admin)
*   **Access Level:** Full CRUD (Create, Read, Update, Delete) access to all objects in Twenty.
*   **Responsibilities:**
    *   Creates Projects and Milestones.
    *   Writes code and links commits to Milestones.
    *   Manages leads and sends invoices.
    *   Reviews AI-generated documents before publishing.

### 4.2. The Client (External Viewer)
*   **Access Level:** Read-only access to their specific `StudioProject` data, plus "Update" access for specific actions (like "Approve Milestone").
*   **Responsibilities:**
    *   Views progress via the secure Portal URL.
    *   Approves Milestones.
    *   Pays Invoices.
    *   Downloads deliverables and Magic Docs.

---

## 5. Technical Architecture (Twenty App Scaffolding)

The app will be built using the Twenty App framework (`packages/twenty-apps`) and will utilize the following architectural components:

### 5.1. Custom Objects (Database Schema)
*   `StudioProject`: Title, Client (Relation to Company), Budget, PortalToken.
*   `StudioMilestone`: Title, Description, Status (Todo, InProgress, Review, Approved), DueDate, GithubRef.
*   `StudioLead`: Marketplace Install ID, App Name, Status.

### 5.2. Logic Functions (The Backend)
*   `get-portal-data`: A public endpoint (`isAuthRequired: false`) that takes a `PortalToken` and returns safe project data.
*   `approve-milestone`: Receives approval from the portal and updates the CRM.
*   `github-webhook-listener`: Parses commits and updates milestone statuses.

### 5.3. Agents & Skills (The AI)
*   `friday-reporter`: Agent that drafts weekly summary emails based on completed tasks.
*   `doc-generator`: Agent that reads Twenty schemas and writes user manuals.

### 5.4. Front Components (The UI)
*   `studio-dashboard`: An internal view for the Developer showing revenue and active projects.
*   `portal-preview`: A component on the `StudioProject` page showing the Developer exactly what the Client is currently seeing.

---

## 6. Implementation Phases

**Phase 1: Foundation (MVP)**
- Scaffold Custom Objects (`StudioProject`, `StudioMilestone`).
- Build the basic `get-portal-data` Logic Function.
- Create a simple static Client Portal.

**Phase 2: Automation & Money**
- Implement Stripe Logic Functions for invoicing.
- Implement the GitHub Webhook Listener.

**Phase 3: AI & Marketplace**
- Build the AI Agents (`friday-reporter`, `doc-generator`).
- Scaffold the Lead Tracking objects for the Marketplace.
