import data from "@/data/mockThreatData.json";
import { MockThreatData } from "@/types/mock-threat-data";
import { SummaryCards } from "@/components/summary-cards";
import { ThreatChart } from "@/components/threat-chart";
import { ThreatTable } from "@/components/threat-table";
// import { ThemeToggle } from "@/components/theme-toggle";
import { BarChart3, Shield, Zap, Lock, AlertTriangle } from "lucide-react";

export default function Home() {
  const threatData = data as MockThreatData;

  return (
    <div className="max-w-screen-2xl mx-auto py-8 px-6 min-w-0">
      {/* Security Status Bar */}
      <div className="fixed top-0 left-0 right-0 h-1 bg-green-500 pulse-green z-50"></div>

      <div className="flex justify-between items-start">
        {/* Header Section */}
        <div className="mb-8 md:mb-12 text-center md:text-left">
          <div className="inline-flex items-center gap-3 mb-2">
            <Shield className="w-8 h-8 text-primary" />
            <h2 className="text-2xl font-bold text-foreground">
              Threat Feed Dashboard
            </h2>
          </div>
          <p className="text-slate-600 text-base md:text-lg max-w-2xl dark:text-slate-300">
            Real-time monitoring and analysis of email security threats with
            advanced protection
          </p>
        </div>
        {/* <ThemeToggle /> */}
      </div>

      {/* Security Badges */}
      <div className="flex flex-wrap gap-4 mb-6">
        <div className="inline-flex items-center gap-2 px-3 py-1.5 rounded-full bg-green-500/10 text-green-600 dark:text-green-400 border border-green-500/20">
          <Lock className="w-4 h-4" />
          <span className="text-xs font-medium">SECURE CONNECTION</span>
        </div>
        <div className="inline-flex items-center gap-2 px-3 py-1.5 rounded-full bg-blue-500/10 text-blue-600 dark:text-blue-400 border border-blue-500/20">
          <Zap className="w-4 h-4" />
          <span className="text-xs font-medium">REAL-TIME MONITORING</span>
        </div>
        <div className="inline-flex items-center gap-2 px-3 py-1.5 rounded-full bg-yellow-500/10 text-yellow-600 dark:text-yellow-400 border border-yellow-500/20">
          <AlertTriangle className="w-4 h-4" />
          <span className="text-xs font-medium">ACTIVE THREAT DETECTION</span>
        </div>
      </div>

      <div className="space-y-6">
        <SummaryCards summary={threatData.summary} />
        <ThreatTable threats={threatData.threats} />
        <ThreatChart threats={threatData.threats} />
      </div>

      {/* Footer Security Info */}
      <div className="mt-12 pt-6 border-t border-border text-center text-sm text-muted-foreground">
        <p>
          System Status: <span className="text-green-500">● Secure</span> | Last
          Updated: Just Now | ThreatScan v2.5
        </p>
      </div>
    </div>
  );
}
