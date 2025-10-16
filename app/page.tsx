import data from "@/data/mockThreatData.json";
import { MockThreatData } from "@/types/mock-threat-data";
import { SummaryCards } from "@/components/summary-cards";
import { ThreatChart } from "@/components/threat-chart";
import { ThreatTable } from "@/components/threat-table";
import { ThemeToggle } from "@/components/theme-toggle";
import { BarChart3 } from "lucide-react";

export default function Home() {
  const threatData = data as MockThreatData;

  return (
    <div className="max-w-screen-2xl mx-auto py-8 px-6 min-w-0">
      <div className="flex justify-between items-start">
        {/* Header Section */}
        <div className="mb-8 md:mb-12 text-center md:text-left">
          <div className="inline-flex items-center gap-3 mb-2">
            <h2 className="text-2xl font-bold text-foreground">
              Threat Feed Dashboard
            </h2>
          </div>
          <p className="text-slate-600 text-base md:text-lg max-w-2xl dark:text-slate-300">
            Real-time monitoring and analysis of email security threats with
            advanced protection
          </p>
        </div>
        <ThemeToggle />
      </div>

      <div className="space-y-6">
        <SummaryCards summary={threatData.summary} />
        <ThreatTable threats={threatData.threats} />
        <ThreatChart threats={threatData.threats} />
      </div>
    </div>
  );
}
