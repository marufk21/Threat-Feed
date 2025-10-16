"use client";

import {
  Card,
  CardContent,
  CardDescription,
  CardHeader,
  CardTitle,
} from "@/components/ui/card";
import {
  Bar,
  BarChart,
  ResponsiveContainer,
  XAxis,
  YAxis,
  Cell,
  Tooltip,
  Legend,
  LabelList,
} from "recharts";
import {
  TrendingUp,
  BarChart3,
  MailWarning,
  Worm,
  FileText,
} from "lucide-react";
import { Threat } from "@/types/mock-threat-data";

// Define color mapping for threat types with gradients
const THREAT_COLORS: Record<string, string> = {
  Phishing: "#3b82f6", // blue
  Malware: "#ef4444", // red
  Spam: "#eab308", // yellow
};

const THREAT_GRADIENTS: Record<string, { start: string; end: string }> = {
  Phishing: { start: "#60a5fa", end: "#3b82f6" },
  Malware: { start: "#f87171", end: "#ef4444" },
  Spam: { start: "#fcd34d", end: "#eab308" },
};

interface ThreatChartProps {
  threats: Threat[];
}

export function ThreatChart({ threats }: ThreatChartProps) {
  // Get unique threat types for chart
  const threatTypes = [
    ...new Set(threats.map((threat) => threat.type)),
  ] as Threat["type"][];

  // Calculate total threats
  const totalThreats = threats.length;

  // Prepare chart data with percentages
  const chartData = threatTypes.map((type) => {
    const count = threats.filter((threat) => threat.type === type).length;
    const percentage = totalThreats > 0 ? (count / totalThreats) * 100 : 0;

    return {
      type,
      count,
      percentage: Math.round(percentage),
      fill: THREAT_COLORS[type],
      displayLabel: `${count} (${Math.round(percentage)}%)`,
    };
  });

  // Sort by count descending
  chartData.sort((a, b) => b.count - a.count);

  // Custom tooltip
  const CustomTooltip = ({ active, payload }: any) => {
    if (active && payload && payload.length) {
      const data = payload[0].payload || payload[0];

      // Safety check for data
      if (!data) {
        return null;
      }

      return (
        <div className="bg-background/95 backdrop-blur-sm border-2 border-border rounded-lg shadow-xl p-4">
          <p
            className="font-bold text-base mb-2"
            style={{ color: data.fill || "#6b7280" }}
          >
            {data.type || "Unknown"}
          </p>
          <div className="space-y-1 text-sm">
            <p className="text-muted-foreground">
              Count:{" "}
              <span className="font-bold text-foreground">
                {data.count !== undefined ? data.count : "N/A"}
              </span>
            </p>
            <p className="text-muted-foreground">
              Percentage:{" "}
              <span className="font-bold text-foreground">
                {data.percentage !== undefined ? `${data.percentage}%` : "N/A"}
              </span>
            </p>
          </div>
        </div>
      );
    }
    return null;
  };

  // Custom label renderer for bars
  const renderCustomLabel = (props: any) => {
    const { x, y, width, height, value, payload } = props;
    const radius = 10;

    // Add safety checks for payload
    if (!payload) {
      return null;
    }

    // Additional safety checks for payload properties
    const fill = payload.fill || payload.payload?.fill || "#6b7280";
    const displayLabel =
      payload.displayLabel || payload.payload?.displayLabel || value || "";

    return (
      <g>
        <text
          x={x + width / 2}
          y={y - radius}
          fill={fill}
          textAnchor="middle"
          dominantBaseline="middle"
          className="font-bold text-sm"
        >
          {displayLabel}
        </text>
      </g>
    );
  };

  // Get icon for threat type
  const getThreatTypeIcon = (type: string) => {
    switch (type) {
      case "Phishing":
        return <MailWarning className="h-4 w-4" />;
      case "Malware":
        return <Worm className="h-4 w-4" />;
      case "Spam":
        return <FileText className="h-4 w-4" />;
      default:
        return null;
    }
  };

  // Calculate highest percentage for Y-axis max
  const maxPercentage = Math.max(...chartData.map((d) => d.percentage), 100);
  const yAxisMax = Math.ceil(maxPercentage / 10) * 10;

  return (
    <Card className="shadow-lg border-0 bg-gradient-to-br from-background to-muted/20">
      <CardHeader className="pb-3">
        <div className="flex flex-col sm:flex-row sm:items-start sm:justify-between gap-4">
          <div className="flex items-center gap-3">
            <div className="p-2 bg-gradient-to-br from-blue-500 to-blue-600 rounded-xl shadow-md">
              <BarChart3 className="h-5 w-5 text-white" />
            </div>
            <div>
              <CardTitle className="text-xl font-bold">
                Threat Distribution
              </CardTitle>
              <CardDescription className="text-sm mt-0.5">
                Breakdown of threats by category
              </CardDescription>
            </div>
          </div>
          <div className="flex items-center gap-2 px-3 py-1.5 bg-muted/50 rounded-lg border self-start">
            <TrendingUp className="h-4 w-4 text-primary" />
            <span className="text-sm font-semibold">{totalThreats} Total</span>
          </div>
        </div>
      </CardHeader>
      <CardContent className="pb-6">
        <div className="h-64 sm:h-72 md:h-80 lg:h-96">
          <ResponsiveContainer width="100%" height="100%">
            <BarChart
              data={chartData}
              margin={{ top: 25, right: 10, left: 0, bottom: 5 }}
            >
              <defs>
                {Object.entries(THREAT_GRADIENTS).map(([type, gradient]) => (
                  <linearGradient
                    key={type}
                    id={`gradient-${type}`}
                    x1="0"
                    y1="0"
                    x2="0"
                    y2="1"
                  >
                    <stop
                      offset="0%"
                      stopColor={gradient.start}
                      stopOpacity={0.9}
                    />
                    <stop
                      offset="100%"
                      stopColor={gradient.end}
                      stopOpacity={1}
                    />
                  </linearGradient>
                ))}
              </defs>

              <XAxis
                dataKey="type"
                stroke="#888888"
                fontSize={12}
                fontWeight={600}
                tickLine={false}
                axisLine={{ stroke: "#e5e7eb", strokeWidth: 2 }}
                tick={{ fill: "#6b7280" }}
                tickMargin={10}
              />

              <YAxis
                stroke="#888888"
                fontSize={11}
                fontWeight={500}
                tickLine={false}
                axisLine={{ stroke: "#e5e7eb", strokeWidth: 2 }}
                tickFormatter={(value) => `${value}%`}
                domain={[0, yAxisMax]}
                ticks={Array.from(
                  { length: yAxisMax / 10 + 1 },
                  (_, i) => i * 10
                )}
                tick={{ fill: "#6b7280" }}
                tickMargin={5}
                label={{
                  value: "Percentage (%)",
                  angle: -90,
                  position: "insideLeft",
                  style: {
                    textAnchor: "middle",
                    fill: "#6b7280",
                    fontWeight: 600,
                    fontSize: 11,
                  },
                }}
              />

              <Tooltip
                content={<CustomTooltip />}
                cursor={{ fill: "rgba(0, 0, 0, 0.05)" }}
              />

              <Bar dataKey="percentage" radius={[8, 8, 0, 0]} maxBarSize={100}>
                {chartData.map((entry, index) => (
                  <Cell
                    key={`cell-${index}`}
                    fill={`url(#gradient-${entry.type})`}
                    className="transition-opacity hover:opacity-80"
                  />
                ))}
                <LabelList
                  dataKey="displayLabel"
                  position="top"
                  style={{ fontSize: "12px", fontWeight: "600" }}
                />
              </Bar>
            </BarChart>
          </ResponsiveContainer>
        </div>

        {/* Legend Section */}
        <div className="mt-6 pt-4 border-t">
          <div className="flex flex-wrap gap-3 justify-center">
            {chartData.map((item) => (
              <div
                key={item.type}
                className="flex items-center gap-2 px-3 py-2 rounded-lg bg-muted/30 hover:bg-muted/50 transition-colors cursor-pointer min-w-[110px] sm:min-w-[130px]"
              >
                <div className="flex items-center justify-center">
                  {getThreatTypeIcon(item.type)}
                </div>
                <div className="flex flex-col">
                  <span className="text-sm font-semibold text-foreground">
                    {item.type}
                  </span>
                  <div className="flex items-center gap-2">
                    <span className="text-xs font-bold px-1.5 py-0.5 rounded-full bg-background border">
                      {item.count}
                    </span>
                    <span className="text-xs text-muted-foreground font-medium">
                      ({item.percentage}%)
                    </span>
                  </div>
                </div>
              </div>
            ))}
          </div>
        </div>
      </CardContent>
    </Card>
  );
}
