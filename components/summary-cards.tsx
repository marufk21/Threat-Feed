"use client";

import {
  Card,
  CardContent,
  CardDescription,
  CardHeader,
  CardTitle,
} from "@/components/ui/card";
import {
  Mail,
  Shield,
  Archive,
  TrendingUp,
  AlertTriangle,
  CheckCircle,
} from "lucide-react";

interface ThreatSummary {
  emails_scanned: number;
  threats_detected: number;
  quarantined_items: number;
}

interface SummaryCardsProps {
  summary: ThreatSummary;
}

export function SummaryCards({ summary }: SummaryCardsProps) {
  const threatRate = (
    (summary.threats_detected / summary.emails_scanned) *
    100
  ).toFixed(2);

  const cards = [
    {
      title: "Emails Scanned",
      value: summary.emails_scanned.toLocaleString(),
      description: "Total emails processed",
      icon: Mail,
      gradient: "from-blue-500 to-cyan-500",
      bgGradient: "from-blue-50 to-cyan-50",
      iconBg: "bg-blue-100",
      iconColor: "text-blue-600",
    },
    {
      title: "Threats Detected",
      value: summary.threats_detected.toLocaleString(),
      description: `${threatRate}% threat rate`,
      icon: AlertTriangle,
      gradient: "from-red-500 to-orange-500",
      bgGradient: "from-red-50 to-orange-50",
      iconBg: "bg-red-100",
      iconColor: "text-red-600",
    },
    {
      title: "Quarantined Items",
      value: summary.quarantined_items.toLocaleString(),
      description: "Safely contained",
      icon: Shield,
      gradient: "from-emerald-500 to-teal-500",
      bgGradient: "from-emerald-50 to-teal-50",
      iconBg: "bg-emerald-100",
      iconColor: "text-emerald-600",
    },
  ];

  return (
    <div className="max-w-8xl mx-auto">
      {/* Header Section */}
      <div className="mb-8 md:mb-12 text-center md:text-left">
        <div className="inline-flex items-center gap-3 mb-2">
          <div className="p-1.5 bg-gradient-to-br from-blue-600 to-indigo-600 rounded shadow-lg">
            <Shield className="h-4 w-4 sm:w-6 sm:h-6 text-white" />
          </div>
          <div>
            <h1 className="text-xl md:text-2xl lg:text-4xl font-bold bg-gradient-to-r from-slate-900 via-blue-900 to-indigo-900 bg-clip-text text-transparent">
              Threat Feed
            </h1>
          </div>
        </div>
        <p className="text-slate-600 text-base md:text-lg max-w-2xl">
          Real-time monitoring and analysis of email security threats with
          advanced protection
        </p>
      </div>

      {/* Stats Cards Grid */}
      <div className="grid gap-4 md:gap-6 grid-cols-1 md:grid-cols-2 lg:grid-cols-3">
        {cards.map((card, index) => {
          const Icon = card.icon;
          return (
            <Card
              key={index}
              className="group relative overflow-hidden border-0 shadow-lg hover:shadow-2xl transition-all duration-300 hover:-translate-y-1 bg-white"
            >
              {/* Animated gradient background */}
              <div
                className={`absolute inset-0 bg-gradient-to-br ${card.bgGradient} opacity-0 group-hover:opacity-100 transition-opacity duration-300`}
              />

              <CardHeader className="relative pb-3">
                <div className="flex items-start justify-between">
                  <div className="flex-1">
                    <CardDescription className="text-slate-600 font-medium mb-2">
                      {card.title}
                    </CardDescription>
                    <CardTitle className="text-4xl md:text-5xl font-bold bg-gradient-to-br from-slate-900 to-slate-600 bg-clip-text text-transparent group-hover:scale-105 transition-transform duration-300">
                      {card.value}
                    </CardTitle>
                  </div>
                  <div
                    className={`${card.iconBg} p-3 rounded-xl group-hover:scale-110 transition-transform duration-300`}
                  >
                    <Icon className={`w-6 h-6 ${card.iconColor}`} />
                  </div>
                </div>
              </CardHeader>

              <CardContent className="relative">
                <div className="flex items-center gap-2 text-sm text-slate-500">
                  <TrendingUp className="w-4 h-4" />
                  <span>{card.description}</span>
                </div>
              </CardContent>

              {/* Bottom gradient bar */}
              <div
                className={`absolute bottom-0 left-0 right-0 h-1 bg-gradient-to-r ${card.gradient} transform scale-x-0 group-hover:scale-x-100 transition-transform duration-300`}
              />
            </Card>
          );
        })}
      </div>
    </div>
  );
}

// Demo with sample data
export default function Demo() {
  const sampleData = {
    emails_scanned: 45678,
    threats_detected: 234,
    quarantined_items: 189,
  };

  return <SummaryCards summary={sampleData} />;
}
