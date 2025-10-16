import data from "@/data/mockThreatData.json";
import { MockThreatData } from "@/types/mock-threat-data";
import { SummaryCards } from "@/components/summary-cards";
import { ThreatChart } from "@/components/threat-chart";
import { ThreatTable } from "@/components/threat-table";

export default function Home() {
  const threatData = data as MockThreatData;

  return (
    <div className="container py-8 px-6">
     
      <div className="space-y-6">
        <SummaryCards summary={threatData.summary} />
        <ThreatTable threats={threatData.threats} />
        <ThreatChart threats={threatData.threats} />
      </div>
    </div>
  );
}
