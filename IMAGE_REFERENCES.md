# Image References for IEEE Paper

This document lists all images that need to be captured from the running application for the IEEE paper. Each image should be annotated with the specified labels.

## Required Screenshots

### Figure 1: System Architecture Diagram
**Type:** Diagram (Create manually or use a diagramming tool)
**Location in Paper:** Section III.A - High-Level Architecture

**Description:**
Create a diagram showing the three-tier architecture:
- **Frontend Layer**: Browser → Next.js App Router → React Components
- **Application Layer**: API Gateway → Express.js REST Endpoints
- **Data Layer**: SQLite Database

**Elements to Include:**
- Browser (Client)
- Next.js 14 Frontend
- Express.js Backend API
- SQLite Database
- Data flow arrows
- Labels for each component

**Suggested Tool:** Draw.io, Lucidchart, or similar diagramming software

---

### Figure 2: Home Page Screenshot
**Type:** Screenshot
**Location in Paper:** Section IV.A.2 - Home Page Implementation
**URL:** `http://localhost:3000/`

**Description:**
Full page screenshot of the home/landing page

**Annotations Required:**
1. **Hero Section** - Arrow pointing to the main title "Hydrogen Data Governance Platform"
2. **Call-to-Action Buttons** - Highlight "Explore Dashboard" and "Browse Datasets" buttons
3. **Feature Cards Grid** - Box around the 6 feature cards (Open Datasets, Data Governance, Privacy Controls, Analytics Dashboard, Global Standards, Data Quality)
4. **Statistics Section** - Box around the statistics (500+ Datasets, 10K+ Research Papers, 50+ Institutions, 99.9% Uptime)

**Instructions:**
1. Navigate to `http://localhost:3000`
2. Take a full-page screenshot
3. Add annotations using image editing software (e.g., Paint, GIMP, Photoshop, or online tools like Annotely)

---

### Figure 3: Dashboard Screenshot
**Type:** Screenshot
**Location in Paper:** Section IV.A.2 - Dashboard Implementation
**URL:** `http://localhost:3000/dashboard`

**Description:**
Full page screenshot of the dashboard showing all metrics and charts

**Annotations Required:**
1. **Metrics Grid** - Box around the 4 metric cards (Total Datasets, Active Users, Compliance Score, Data Quality)
2. **Growth Line Chart** - Label the line chart showing platform growth
3. **Category Pie Chart** - Label the pie chart showing dataset categories
4. **Compliance Status Cards** - Highlight the compliance standards section (GDPR, ISO 27001, NIST, HIPAA)
5. **Activity Feed** - Box around the "Recent Activity" section

**Instructions:**
1. Navigate to `http://localhost:3000/dashboard`
2. Ensure all charts are fully loaded
3. Take a full-page screenshot
4. Add annotations

---

### Figure 4: Datasets Catalog Screenshot
**Type:** Screenshot
**Location in Paper:** Section IV.A.2 - Datasets Catalog Implementation
**URL:** `http://localhost:3000/datasets`

**Description:**
Screenshot of the datasets page showing search, filters, and dataset cards

**Annotations Required:**
1. **Search Input** - Arrow pointing to the search bar
2. **Category Filter Buttons** - Box around filter buttons (All, Production, Storage, Transport, Safety)
3. **Dataset Cards** - Highlight 2-3 dataset cards showing the card structure
4. **Quality Score Badges** - Arrow pointing to quality percentage badges on cards
5. **Dataset Metadata** - Highlight metadata fields (size, records, author, downloads)

**Instructions:**
1. Navigate to `http://localhost:3000/datasets`
2. Ensure multiple datasets are visible
3. Take a screenshot showing search bar, filters, and at least 3-4 dataset cards
4. Add annotations

---

### Figure 5: Governance Page Screenshot
**Type:** Screenshot
**Location in Paper:** Section IV.A.2 - Governance Page Implementation
**URL:** `http://localhost:3000/governance`

**Description:**
Screenshot of the governance page with the Policies tab active

**Annotations Required:**
1. **Tab Navigation** - Box around the tabs (Policies, Standards, Audits, Roles)
2. **Policy Cards** - Highlight the policy cards grid showing different policies
3. **Compliance Scores** - Arrow pointing to compliance percentage indicators
4. **Status Badges** - Highlight "Active" or "Review" status badges

**Instructions:**
1. Navigate to `http://localhost:3000/governance`
2. Ensure the "Policies" tab is selected (active)
3. Take a screenshot showing tabs and policy cards
4. Add annotations

---

### Figure 6: Privacy Page Screenshot
**Type:** Screenshot
**Location in Paper:** Section IV.A.2 - Privacy Page Implementation
**URL:** `http://localhost:3000/privacy`

**Description:**
Full page screenshot of the privacy page showing controls, compliance, and data rights

**Annotations Required:**
1. **Privacy Controls Section** - Box around the 4 privacy control cards (Data Encryption, Access Logging, Anonymization, Consent Management)
2. **Compliance Status Cards** - Highlight GDPR, CCPA, HIPAA compliance cards with scores
3. **Data Subject Rights Grid** - Box around the data rights section (Right to Access, Rectification, Erasure, Portability)
4. **Privacy Policy Summary** - Highlight the privacy policy summary section at the bottom

**Instructions:**
1. Navigate to `http://localhost:3000/privacy`
2. Scroll to ensure all sections are visible, or take multiple screenshots
3. Take a full-page screenshot (or composite image)
4. Add annotations

---

### Figure 7: Analytics Page Screenshot
**Type:** Screenshot
**Location in Paper:** Section IV.A.2 - Analytics Page Implementation
**URL:** `http://localhost:3000/analytics`

**Description:**
Screenshot of the analytics dashboard with all charts and metrics

**Annotations Required:**
1. **Key Metrics Cards** - Box around the top 4 metric cards (Total Downloads, Active Users, Datasets, Growth Rate)
2. **Usage Trends Area Chart** - Label the area chart showing platform usage over time
3. **Category Distribution Pie Chart** - Label the pie chart showing dataset category distribution
4. **Top Datasets List** - Highlight the top datasets list with download counts
5. **User Activity Bar Chart** - Label the bar chart showing hourly user activity patterns

**Instructions:**
1. Navigate to `http://localhost:3000/analytics`
2. Ensure all charts are fully rendered
3. Take a full-page screenshot
4. Add annotations

---

## Image Preparation Guidelines

### Technical Requirements:
- **Format:** PNG or JPEG (PNG preferred for screenshots)
- **Resolution:** Minimum 1920x1080, preferably 2560x1440 or higher
- **File Naming:** Use descriptive names:
  - `Figure1_SystemArchitecture.png`
  - `Figure2_HomePage.png`
  - `Figure3_Dashboard.png`
  - `Figure4_DatasetsCatalog.png`
  - `Figure5_Governance.png`
  - `Figure6_Privacy.png`
  - `Figure7_Analytics.png`

### Annotation Guidelines:
- Use clear, readable labels
- Use arrows to point to specific elements
- Use boxes/rectangles to highlight sections
- Keep annotations professional and clean
- Use consistent annotation style across all images
- Font size should be readable when image is scaled down

### Annotation Tools:
- **Free Options:**
  - Annotely (online)
  - Paint.NET (Windows)
  - GIMP (Cross-platform)
  - Preview (Mac) - Markup tools
- **Professional:**
  - Adobe Photoshop
  - Adobe Illustrator
  - Figma (online)

### Capturing Screenshots:
1. **Browser:** Use Chrome or Edge for best rendering
2. **Viewport:** Set browser to 100% zoom level
3. **Full Page:** Use browser extensions like "Full Page Screen Capture" for full-page screenshots
4. **Window Size:** Maximize browser window or use a standard resolution (1920x1080)

### Before Taking Screenshots:
1. **Start the application:**
   ```bash
   # Terminal 1
   npm run dev
   
   # Terminal 2
   npm run server:dev
   ```

2. **Verify all pages load correctly:**
   - Home page: `http://localhost:3000`
   - Dashboard: `http://localhost:3000/dashboard`
   - Datasets: `http://localhost:3000/datasets`
   - Governance: `http://localhost:3000/governance`
   - Privacy: `http://localhost:3000/privacy`
   - Analytics: `http://localhost:3000/analytics`

3. **Wait for charts to fully load** before capturing screenshots

4. **Clear browser cache** if you see any rendering issues

---

## Checklist

- [ ] Figure 1: System Architecture Diagram created
- [ ] Figure 2: Home Page screenshot captured and annotated
- [ ] Figure 3: Dashboard screenshot captured and annotated
- [ ] Figure 4: Datasets Catalog screenshot captured and annotated
- [ ] Figure 5: Governance Page screenshot captured and annotated
- [ ] Figure 6: Privacy Page screenshot captured and annotated
- [ ] Figure 7: Analytics Page screenshot captured and annotated
- [ ] All images meet resolution requirements
- [ ] All annotations are clear and professional
- [ ] All images are properly named
- [ ] Image quality verified (not blurry, readable text)

---

## Notes

- If any page looks different from the descriptions, adjust annotations accordingly
- For Figure 1 (Architecture Diagram), you may need to create this manually using a diagramming tool
- Ensure consistent annotation style across all screenshots
- Keep screenshots clean - close any browser developer tools or extensions before capturing
- Consider using a clean browser profile or incognito mode for consistent appearance
