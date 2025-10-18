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
  BarChart3,
  Lock,
  Zap,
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
      value: summary.emails_scanned.toLocaleString("en-US"),
      description: "Total emails processed",
      icon: Mail,
      gradient: "from-blue-500 to-cyan-500",
      bgGradient:
        "from-blue-50 to-cyan-50 dark:from-blue-900/30 dark:to-cyan-900/30",
      iconBg: "bg-blue-100 dark:bg-blue-900/50",
      iconColor: "text-blue-600 dark:text-blue-300",
      status: "active",
    },
    {
      title: "Threats Detected",
      value: summary.threats_detected.toLocaleString("en-US"),
      description: `${threatRate}% threat rate`,
      icon: AlertTriangle,
      gradient: "from-red-500 to-orange-500",
      bgGradient:
        "from-red-50 to-orange-50 dark:from-red-900/30 dark:to-orange-900/30",
      iconBg: "bg-red-100 dark:bg-red-900/50",
      iconColor: "text-red-600 dark:text-red-300",
      status: "warning",
    },
    {
      title: "Quarantined Items",
      value: summary.quarantined_items.toLocaleString("en-US"),
      description: "Safely contained",
      icon: Shield,
      gradient: "from-emerald-500 to-teal-500",
      bgGradient:
        "from-emerald-50 to-teal-50 dark:from-emerald-900/30 dark:to-teal-900/30",
      iconBg: "bg-emerald-100 dark:bg-emerald-900/50",
      iconColor: "text-emerald-600 dark:text-emerald-300",
      status: "secure",
    },
  ];

  return (
    <div className="max-w-8xl mx-auto">
      {/* Stats Cards Grid */}
      <div className="grid gap-4 md:gap-6 grid-cols-1 md:grid-cols-2 lg:grid-cols-3">
        {cards.map((card, index) => {
          const Icon = card.icon;
          return (
            <Card
              key={index}
              className="group relative overflow-hidden border-0 shadow-lg hover:shadow-2xl transition-all duration-300 hover:-translate-y-1 bg-white dark:bg-card glass-effect"
            >
              {/* Animated gradient background */}
              <div
                className={`absolute inset-0 bg-gradient-to-br ${card.bgGradient} opacity-0 group-hover:opacity-100 transition-opacity duration-300`}
              />

              <CardHeader className="relative pb-3">
                <div className="flex items-start justify-between">
                  <div className="flex-1">
                    <CardDescription className="text-slate-600 font-medium mb-2 dark:text-slate-300 flex items-center gap-2">
                      {card.title}
                      {card.status === "active" && (
                        <div className="w-2 h-2 rounded-full bg-blue-500 pulse-green"></div>
                      )}
                      {card.status === "warning" && (
                        <div className="w-2 h-2 rounded-full bg-yellow-500 pulse-green"></div>
                      )}
                      {card.status === "secure" && (
                        <div className="w-2 h-2 rounded-full bg-green-500 pulse-green"></div>
                      )}
                    </CardDescription>
                    <CardTitle className="text-4xl md:text-5xl font-bold bg-gradient-to-br from-slate-900 to-slate-600 bg-clip-text text-transparent group-hover:scale-105 transition-transform duration-300 dark:from-slate-100 dark:to-slate-300">
                      {card.value}
                    </CardTitle>
                  </div>
                  <div
                    className={`${card.iconBg} p-3 rounded-xl group-hover:scale-110 transition-transform duration-300 relative`}
                  >
                    <Icon className={`w-6 h-6 ${card.iconColor}`} />
                    {card.status === "secure" && (
                      <Lock className="w-3 h-3 text-green-500 absolute -top-1 -right-1" />
                    )}
                    {card.status === "active" && (
                      <Zap className="w-3 h-3 text-blue-500 absolute -top-1 -right-1" />
                    )}
                  </div>
                </div>
              </CardHeader>

              <CardContent className="relative">
                <div className="flex items-center gap-2 text-sm text-slate-500 dark:text-slate-400">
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
