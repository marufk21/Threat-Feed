Hiring Task: Threat Feed UI Component
Objective: To assess your ability to translate a business requirement and a dataset into
a clean, intuitive, and actionable UI component using Next.js, React, and TypeScript.
Time Limit: 3 hours
Scenario
You are a Frontend Engineer at Protecte. The backend team has just shipped a new API
endpoint that provides a real-time feed of email threats detected for a client.
Your assignment is to build a ThreatFeed dashboard component that visualizes this
data. A security analyst will use this component as their first point of contact each
morning to quickly understand the overnight threat landscape. The primary goal is
clarity and immediate comprehension — the analyst should be able to identify the
most critical threats instantly.
Provided Assets
You will be given a mock JSON data structure that simulates the API response.
mockThreatData.json
JSON
{
 "summary": {
 "emails_scanned": 14820,
 "threats_detected": 26,
 "quarantined_items": 18
 },
 "threats": [
 {
 "id": "th_1a2b3c",
 "timestamp": "2023-10-27T08:45:10Z",
 "type": "Phishing",
 "status": "Quarantined",
 "risk_score": 95,
 "details": {
 "subject": "Action Required: Your Account Has Been Suspended",
 "sender": "support@microsft.com"
 }
 },
 {
 "id": "th_4d5e6f",
 "timestamp": "2023-10-27T07:12:30Z",
 "type": "Malware",
 "status": "Blocked",
 "risk_score": 82,
 "details": {
 "subject": "Scanned Document: invoice_2023.pdf",
 "sender": "scanner@company-printer.com"
 }
 },
 {
 "id": "th_7g8h9i",
 "timestamp": "2023-10-27T06:55:00Z",
 "type": "Spam",
 "status": "Quarantined",
 "risk_score": 40,
 "details": {
 "subject": "Exclusive Offer Just For You!",
 "sender": "marketing@deals-unlimited.com"
 }
 },
 {
 "id": "th_9j8k7l",
 "timestamp": "2023-10-27T04:20:15Z",
 "type": "Phishing",
 "status": "Blocked",
 "risk_score": 98,
 "details": {
 "subject": "URGENT: Verify Your Bank Details Now",
 "sender": "security@paypa1.com"
 }
 }
 ]
}
Core Requirements (What You Must Do)
2. Display Summary Data: At the top of your component, display the summary
statistics (emails_scanned, threats_detected, quarantined_items).
3. Create a Threat List: Render the list of threats. For each item, display:
a. Subject
b. Sender
c. A human-readable timestamp (e.g., "2 hours ago" or a formatted date).
4. Business Logic to UI Translation (Most Important):
a. Visualize Threat Type: Use icons and/or color to clearly distinguish
between Phishing, Malware, and Spam.
b. Visualize Risk Score: The risk_score (0-100) is the most critical piece of
data for the analyst. Translate this score into an intuitive visual indicator.
Examples:
i. A color-coded badge (e.g., green for low, yellow for medium, red
for high).
ii. A severity label (e.g., "Low," "Medium," "High," "Critical").
iii. A small progress bar or risk meter.
c. Sort by Criticality: The list should be sorted to show the highest
risk_score threats first.
5. Styling: Use CSS Modules, a utility-first framework like Tailwind CSS, or your
preferred styling solution to create a clean and professional-looking component.
The focus is on clarity, not flashy design.
Bonus Skills (If you have time)
• Interactivity: Make each threat item in the list clickable. On click, console.log
the ID of the threat.
• Filtering: Add simple buttons to filter the list by type (e.g., "All," "Phishing,"
"Malware").
• Responsiveness: Ensure the component is usable on a mobile screen size.
Evaluation Criteria
We will be looking for:
1. Business Understanding: How well did you translate the raw data (risk_score,
type) into a UI that is immediately useful for a security analyst? Is it clear which
items need urgent attention?
2. Code Quality: Is your React/TypeScript code clean, well-structured, and
reusable? Do you use types effectively?
3. Attention to Detail: Are there any small UX improvements you made? Is the
formatting and layout consistent and professional?
4. Completion: How many of the core and bonus requirements were you able to
complete within the time frame?