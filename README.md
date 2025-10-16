# Threat Feed Dashboard

A professional dashboard for visualizing email threats using Next.js, TypeScript, and shadcn/ui components.

## Features

- **Summary Cards**: Displays key metrics including emails scanned, threats detected, and quarantined items
- **Threat Distribution Chart**: Visualizes the breakdown of threats by type using a bar chart
- **Interactive Threat List**:
  - Sorts threats by risk score (highest first)
  - Color-coded badges for threat types (Phishing, Malware, Spam)
  - Visual risk indicators with progress bars and severity labels
  - Clickable rows that log threat IDs to the console
- **Filtering**:
  - Filter threats by type (All, Phishing, Malware, Spam)
  - Search functionality to find specific threats by subject, sender, or type
- **Responsive Design**: Works well on both desktop and mobile devices

## Components Used

- Card
- Badge
- Progress
- Table
- Button
- Tabs
- Input
- Chart (Recharts)

## Data Structure

The dashboard expects data in the following format:

```json
{
  "summary": {
    "emails_scanned": number,
    "threats_detected": number,
    "quarantined_items": number
  },
  "threats": [
    {
      "id": string,
      "timestamp": string,
      "type": "Phishing" | "Malware" | "Spam",
      "status": "Quarantined" | "Blocked",
      "risk_score": number,
      "details": {
        "subject": string,
        "sender": string
      }
    }
  ]
}
```

## Installation

```bash
pnpm install
```

## Development

```bash
pnpm dev
```

The dashboard will be available at http://localhost:3000 (or the next available port).

## Implementation Details

- **Risk Visualization**:
  - Risk scores are displayed with progress bars
  - Severity levels (Low, Medium, High, Critical) are shown with color-coded badges
- **Threat Type Visualization**:
  - Each threat type has a distinct color for quick identification
- **Time Formatting**:
  - Relative timestamps (e.g., "2 hours ago") for recent threats
  - Formatted dates for older threats
- **Interactive Elements**:
  - Filter tabs for quick threat type selection
  - Search bar for finding specific threats
  - Clickable table rows for threat details

## Customization

The dashboard can be easily customized by modifying the `components/threat-feed.tsx` file:

- Adjust color schemes by modifying the `THREAT_COLORS` constant
- Change risk level thresholds in the `getRiskLevel` function
- Modify the chart appearance in the BarChart component
- Update the table columns or styling as needed
