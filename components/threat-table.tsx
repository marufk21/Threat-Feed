"use client";

import { useState, useMemo, ChangeEvent, useEffect } from "react";
import {
  Card,
  CardContent,
  CardDescription,
  CardHeader,
  CardTitle,
} from "@/components/ui/card";
import { Badge } from "@/components/ui/badge";
import { Progress } from "@/components/ui/progress";
import {
  Table,
  TableBody,
  TableCell,
  TableHead,
  TableHeader,
  TableRow,
} from "@/components/ui/table";
import { Tabs, TabsList, TabsTrigger } from "@/components/ui/tabs";
import { Input } from "@/components/ui/input";
import { Button } from "@/components/ui/button";
import {
  Search,
  AlertTriangle,
  Shield,
  Mail,
  ArrowUpDown,
  ArrowUp,
  ArrowDown,
  RefreshCw,
  MailWarning,
  Worm,
  FileText,
  X,
  Lock,
  Zap,
} from "lucide-react";
import { Threat } from "@/types/mock-threat-data";

interface ThreatTableProps {
  threats: Threat[];
}

export function ThreatTable({ threats: allThreats }: ThreatTableProps) {
  const [filter, setFilter] = useState<"all" | Threat["type"]>("all");
  const [searchTerm, setSearchTerm] = useState("");
  const [debouncedSearchTerm, setDebouncedSearchTerm] = useState("");
  const [sortConfig, setSortConfig] = useState<{
    key: string;
    direction: "asc" | "desc";
  } | null>(null);

  // Debounce search term
  useEffect(() => {
    const timer = setTimeout(() => {
      setDebouncedSearchTerm(searchTerm);
    }, 300);

    return () => {
      clearTimeout(timer);
    };
  }, [searchTerm]);

  const formatTimestamp = (timestamp: string) => {
    const date = new Date(timestamp);
    const now = new Date();
    const diffInSeconds = Math.floor((now.getTime() - date.getTime()) / 1000);
    const diffInHours = Math.floor(diffInSeconds / 3600);

    if (diffInHours < 1) return `Just now`;
    if (diffInHours < 24) return `${diffInHours}h ago`;
    // Use a consistent locale to prevent hydration mismatches
    return date.toLocaleDateString("en-US", {
      month: "2-digit",
      day: "2-digit",
      year: "numeric",
    });
  };

  const getRiskLevel = (score: number) => {
    if (score >= 90) return "critical";
    if (score >= 70) return "high";
    if (score >= 40) return "medium";
    return "low";
  };

  const getProgressColor = (score: number) => {
    if (score >= 90) return "bg-red-500";
    if (score >= 70) return "bg-orange-500";
    if (score >= 40) return "bg-yellow-500";
    return "bg-green-500";
  };

  const getRiskScoreBadgeColor = (score: number) => {
    if (score >= 90) return "bg-red-50 text-red-700 border-red-300";
    if (score >= 70) return "bg-orange-50 text-orange-700 border-orange-300";
    if (score >= 40) return "bg-yellow-50 text-yellow-700 border-yellow-300";
    return "bg-green-50 text-green-700 border-green-300";
  };

  const getRiskScoreTextColor = (score: number) => {
    if (score >= 90) return "text-red-600";
    if (score >= 70) return "text-orange-600";
    if (score >= 40) return "text-yellow-600";
    return "text-green-600";
  };

  const getStatusBadgeColor = (status: Threat["status"]) => {
    switch (status) {
      case "Quarantined":
        return "bg-blue-50 text-blue-700 border-blue-300";
      case "Blocked":
        return "bg-purple-50 text-purple-700 border-purple-300";
      default:
        return "bg-gray-50 text-gray-700 border-gray-300";
    }
  };

  const getThreatTypeIcon = (type: Threat["type"]) => {
    switch (type) {
      case "Phishing":
        return <MailWarning className="h-3.5 w-3.5" />;
      case "Malware":
        return <Worm className="h-3.5 w-3.5" />;
      case "Spam":
        return <FileText className="h-3.5 w-3.5" />;
      default:
        return null;
    }
  };

  const getThreatTypeColor = (type: Threat["type"]) => {
    switch (type) {
      case "Phishing":
        return "bg-blue-500 text-white hover:bg-blue-600 shadow-sm";
      case "Malware":
        return "bg-red-500 text-white hover:bg-red-600 shadow-sm";
      case "Spam":
        return "bg-yellow-500 text-white hover:bg-yellow-600 shadow-sm";
      default:
        return "bg-gray-500 text-white hover:bg-gray-600 shadow-sm";
    }
  };

  const requestSort = (key: string) => {
    let direction: "asc" | "desc" = "desc";
    if (
      sortConfig &&
      sortConfig.key === key &&
      sortConfig.direction === "desc"
    ) {
      direction = "asc";
    }
    setSortConfig({ key, direction });
  };

  const getSortIcon = (columnName: string) => {
    if (!sortConfig || sortConfig.key !== columnName) {
      return <ArrowUpDown className="ml-1.5 h-3.5 w-3.5 opacity-50" />;
    }
    if (sortConfig.direction === "asc") {
      return <ArrowUp className="ml-1.5 h-3.5 w-3.5 text-primary" />;
    }
    return <ArrowDown className="ml-1.5 h-3.5 w-3.5 text-primary" />;
  };

  const processedThreats = useMemo(() => {
    let result =
      filter === "all"
        ? allThreats
        : allThreats.filter((threat) => threat.type === filter);

    if (debouncedSearchTerm) {
      const term = debouncedSearchTerm.toLowerCase().trim();
      result = result.filter(
        (threat) =>
          threat.details.subject.toLowerCase().includes(term) ||
          threat.details.sender.toLowerCase().includes(term) ||
          threat.type.toLowerCase().includes(term) ||
          threat.status.toLowerCase().includes(term) ||
          threat.id.toLowerCase().includes(term) ||
          threat.risk_score.toString().includes(term)
      );
    }

    // Apply sorting
    if (sortConfig !== null) {
      result.sort((a, b) => {
        if (
          a[sortConfig.key as keyof Threat] < b[sortConfig.key as keyof Threat]
        ) {
          return sortConfig.direction === "asc" ? -1 : 1;
        }
        if (
          a[sortConfig.key as keyof Threat] > b[sortConfig.key as keyof Threat]
        ) {
          return sortConfig.direction === "asc" ? 1 : -1;
        }
        return 0;
      });
    } else {
      // Default sorting by timestamp (most recent first)
      // Use getTime() for consistent sorting that doesn't depend on locale
      result.sort(
        (a, b) =>
          new Date(b.timestamp).getTime() - new Date(a.timestamp).getTime()
      );
    }

    return result;
  }, [allThreats, filter, debouncedSearchTerm, sortConfig]);

  const threatTypes = [
    ...new Set(allThreats.map((threat) => threat.type)),
  ] as Threat["type"][];

  const handleSearchChange = (e: ChangeEvent<HTMLInputElement>) => {
    setSearchTerm(e.target.value);
  };

  const getThreatCount = (filterType: "all" | Threat["type"]) => {
    if (filterType === "all") return allThreats.length;
    return allThreats.filter((t) => t.type === filterType).length;
  };

  return (
    <Card className="shadow-lg border-0 bg-gradient-to-br from-background via-background to-muted/10 glass-effect">
      <CardHeader className="pb-4 space-y-4">
        {/* Security Header */}
        <div className="flex items-center gap-2 mb-2">
          <Shield className="w-5 h-5 text-primary" />
          <CardTitle className="text-lg">Threat Intelligence Feed</CardTitle>
          <div className="ml-auto flex items-center gap-2">
            <div className="flex items-center gap-1 text-xs text-green-500">
              <Lock className="w-3 h-3" />
              <span>SECURE</span>
            </div>
            <div className="w-2 h-2 rounded-full bg-green-500 pulse-green"></div>
          </div>
        </div>

        {/* Responsive layout for Filter Tabs and Search Bar */}
        <div className="flex flex-col sm:flex-row sm:items-center sm:justify-between gap-4">
          {/* Enhanced Filter Tabs - responsive width */}
          <Tabs
            defaultValue="all"
            onValueChange={(value: string) =>
              setFilter(value as "all" | Threat["type"])
            }
            className="w-full sm:flex-1"
          >
            <TabsList className="w-full sm:w-auto inline-flex h-auto p-1 bg-muted/40 backdrop-blur-sm gap-1 rounded-lg flex-wrap">
              <TabsTrigger
                value="all"
                className="rounded-md px-3 py-2 data-[state=active]:bg-background data-[state=active]:shadow-sm transition-all text-sm"
              >
                <span className="font-semibold">All Threats</span>
                <Badge
                  variant="secondary"
                  className="ml-2 text-xs font-bold px-1.5 py-0.5"
                >
                  {getThreatCount("all")}
                </Badge>
              </TabsTrigger>
              {threatTypes.map((type) => (
                <TabsTrigger
                  key={type}
                  value={type}
                  className="rounded-md px-3 py-2 data-[state=active]:bg-background data-[state=active]:shadow-sm transition-all text-sm"
                >
                  <span className="flex items-center gap-1.5">
                    {getThreatTypeIcon(type)}
                    <span className="font-semibold">{type}</span>
                  </span>
                  <Badge
                    variant="secondary"
                    className="ml-2 text-xs font-bold px-1.5 py-0.5"
                  >
                    {getThreatCount(type)}
                  </Badge>
                </TabsTrigger>
              ))}
            </TabsList>
          </Tabs>

          {/* Search Bar and Refresh Button Container - responsive alignment */}
          <div className="flex items-center gap-2 flex-shrink-0 w-auto ml-1 sm:ml-0 sm:w-auto">
            <div className="relative group w-52 sm:w-64 flex-shrink-0">
              <Search className="absolute left-3 top-1/2 h-4 w-4 -translate-y-1/2 text-muted-foreground group-focus-within:text-primary transition-colors z-10" />
              <Input
                placeholder="Search threats..."
                className="pl-9 pr-9 h-10 bg-background/80 backdrop-blur-sm border-2 border-muted focus-visible:bg-background focus-visible:border-primary/50 transition-all shadow-sm rounded-lg w-full"
                value={searchTerm}
                onChange={handleSearchChange}
              />
              {searchTerm && (
                <Button
                  variant="ghost"
                  size="icon"
                  className="absolute right-1 top-1/2 h-8 w-8 -translate-y-1/2 text-muted-foreground hover:text-foreground"
                  onClick={() => setSearchTerm("")}
                >
                  <X className="h-4 w-4" />
                </Button>
              )}
            </div>

            {/* Refresh Button */}
            <Button
              variant="outline"
              size="icon"
              onClick={() => window.location.reload()}
              className="h-10 w-10 bg-background/80 backdrop-blur-sm border-2 border-muted hover:bg-background focus-visible:border-primary/50 transition-all shadow-sm rounded-lg flex-shrink-0"
              title="Refresh"
            >
              <RefreshCw className="h-4 w-4" />
            </Button>
          </div>
        </div>
      </CardHeader>

      <CardContent className="px-0 pb-0">
        {processedThreats.length === 0 ? (
          <div className="py-16 text-center px-6">
            <div className="inline-flex items-center justify-center w-20 h-20 rounded-2xl bg-gradient-to-br from-muted/80 to-muted/40 mb-5 shadow-inner">
              <Mail className="h-9 w-9 text-muted-foreground/60" />
            </div>
            <h3 className="text-lg font-semibold text-foreground mb-2">
              No threats found
            </h3>
            <p className="text-sm text-muted-foreground max-w-md mx-auto leading-relaxed">
              {searchTerm
                ? "Try adjusting your search criteria or filter selection"
                : "All emails are secure and no threats have been detected"}
            </p>
          </div>
        ) : (
          <div className="overflow-x-auto w-full">
            <Table className="min-w-full">
              <TableHeader>
                <TableRow className="hover:bg-transparent border-b-2 bg-muted/30">
                  <TableHead className="font-bold text-foreground py-3 text-sm whitespace-nowrap">
                    Subject
                  </TableHead>
                  <TableHead className="font-bold text-foreground py-3 text-sm whitespace-nowrap">
                    Sender
                  </TableHead>
                  <TableHead className="font-bold text-foreground py-3 text-sm whitespace-nowrap">
                    Type
                  </TableHead>
                  <TableHead
                    className="font-bold text-foreground py-3 text-sm cursor-pointer hover:bg-muted/40 transition-colors rounded-md whitespace-nowrap"
                    onClick={() => requestSort("risk_score")}
                  >
                    <div className="flex items-center select-none">
                      Risk Score
                      {getSortIcon("risk_score")}
                    </div>
                  </TableHead>
                  <TableHead className="text-center font-bold text-foreground py-3 text-sm whitespace-nowrap">
                    Status
                  </TableHead>
                  <TableHead className="font-bold text-foreground py-3 text-sm whitespace-nowrap">
                    Time
                  </TableHead>
                </TableRow>
              </TableHeader>
              <TableBody>
                {processedThreats.map((threat: Threat, index: number) => {
                  const riskLevel = getRiskLevel(threat.risk_score);
                  return (
                    <TableRow
                      key={threat.id}
                      className="cursor-pointer border-b hover:bg-muted/30 transition-all duration-200 group"
                      onClick={() => console.log("Threat ID:", threat.id)}
                      style={{
                        animationDelay: `${index * 40}ms`,
                      }}
                    >
                      <TableCell className="font-medium py-3">
                        <div className="flex items-start gap-2">
                          {threat.risk_score >= 70 && (
                            <div className="mt-0.5 flex-shrink-0">
                              <AlertTriangle className="h-4 w-4 text-red-500 animate-pulse" />
                            </div>
                          )}
                          <span className="line-clamp-2 group-hover:text-primary transition-colors text-sm leading-snug">
                            {threat.details.subject}
                          </span>
                        </div>
                      </TableCell>
                      <TableCell className="py-3">
                        <span className="line-clamp-1 text-sm text-muted-foreground font-medium">
                          {threat.details.sender}
                        </span>
                      </TableCell>
                      <TableCell className="py-3">
                        <Badge
                          className={`${getThreatTypeColor(
                            threat.type
                          )} text-xs px-2 py-1 flex items-center gap-1 w-fit`}
                        >
                          {getThreatTypeIcon(threat.type)}
                          <span className="sm:inline hidden">
                            {threat.type}
                          </span>
                        </Badge>
                      </TableCell>
                      <TableCell className="py-3">
                        <div className="flex flex-col gap-1">
                          {/* Enhanced Progress Bar */}
                          <div className="flex items-center gap-2">
                            <div className="flex-1 min-w-0">
                              <div className="relative w-3/4 h-2 bg-muted/70 rounded-full overflow-hidden shadow-inner">
                                <div
                                  className={`h-full ${getProgressColor(
                                    threat.risk_score
                                  )} transition-all duration-500 ease-out rounded-full relative`}
                                  style={{ width: `${threat.risk_score}%` }}
                                >
                                  {/* Shine effect */}
                                  <div className="absolute inset-0 bg-gradient-to-r from-transparent via-white/25 to-transparent animate-shimmer" />
                                </div>
                              </div>
                            </div>
                          </div>
                          <div className="flex justify-start">
                            <Badge
                              variant="outline"
                              className={`text-[10px] ${getRiskScoreBadgeColor(
                                threat.risk_score
                              )} font-semibold whitespace-nowrap px-2 py-0.5 border`}
                            >
                              {riskLevel.charAt(0).toUpperCase() +
                                riskLevel.slice(1)}{" "}
                              {threat.risk_score}%
                            </Badge>
                          </div>
                        </div>
                      </TableCell>
                      <TableCell className="text-center py-3">
                        <Badge
                          variant="outline"
                          className={`text-[10px] ${getStatusBadgeColor(
                            threat.status
                          )} font-semibold px-2 py-1 border hidden sm:inline-block`}
                        >
                          {threat.status}
                        </Badge>
                        <span className="sm:hidden text-xs text-muted-foreground font-medium">
                          {threat.status.charAt(0)}
                        </span>
                      </TableCell>
                      <TableCell className="py-3">
                        <span className="text-xs text-muted-foreground font-medium whitespace-nowrap">
                          {formatTimestamp(threat.timestamp)}
                        </span>
                      </TableCell>
                    </TableRow>
                  );
                })}
              </TableBody>
            </Table>
          </div>
        )}
      </CardContent>

      <style>{`
        @keyframes shimmer {
          0% {
            transform: translateX(-100%);
          }
          100% {
            transform: translateX(100%);
          }
        }
        .animate-shimmer {
          animation: shimmer 2.5s infinite;
        }
      `}</style>
    </Card>
  );
}
