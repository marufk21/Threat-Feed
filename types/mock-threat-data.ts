export type ThreatDetails = {
  subject: string;
  sender: string;
};

export type Threat = {
  id: string;
  timestamp: string;
  type: "Phishing" | "Malware" | "Spam";
  status: "Quarantined" | "Blocked";
  risk_score: number;
  details: ThreatDetails;
};

export type ThreatSummary = {
  emails_scanned: number;
  threats_detected: number;
  quarantined_items: number;
};

export type MockThreatData = {
  summary: ThreatSummary;
  threats: Threat[];
};
