import { useState, useMemo } from "react";
import { motion } from "framer-motion";
import { usePageMeta } from "@/hooks/use-page-meta";
import { Link } from "wouter";
import {
  Users,
  TrendingUp,
  AlertTriangle,
  Search,
  ArrowUpDown,
  ChevronUp,
  ChevronDown,
  ExternalLink,
  Activity,
  Shield,
  Filter,
} from "lucide-react";

import nabLogo from "@assets/NAB-Symbol_1774337454201.png";
import evedaLogo from "@assets/Eveda_HubX_Black_Logo_1774337454196.png";
import everperformLogo from "@assets/Everperform_Logo_-_Transparent_Background_HQ_1774337454200.png";

import {
  heatmapData,
  heatmapMetricKeys,
  heatmapMetricLabels,
  riskColors,
  riskBgColors,
  profileRiskColors,
  type HeatmapEntry,
} from "@/data/nab-hpp-data";

const fadeUp = {
  hidden: { opacity: 0, y: 30 },
  visible: { opacity: 1, y: 0, transition: { duration: 0.6, ease: "easeOut" } },
};

const stagger = {
  visible: { transition: { staggerChildren: 0.12 } },
};

type SortField = "name" | "age" | "compositeScore";
type SortDirection = "asc" | "desc";

const riskBandOrder: Record<string, number> = {
  "Low Risk": 0,
  "Low-Moderate": 1,
  "Moderate": 2,
  "High": 3,
  "Very High": 4,
};

const cellColors: Record<string, string> = {
  "Optimal": "bg-green-500/25 text-green-300",
  "Normal": "bg-blue-500/25 text-blue-300",
  "Borderline": "bg-yellow-500/25 text-yellow-300",
  "Elevated": "bg-orange-500/25 text-orange-300",
  "High Risk": "bg-red-500/25 text-red-300",
};

function getRiskBandColors(band: string): string {
  if (band === "Low Risk") return "bg-green-500/20 text-green-400 border-green-500/30";
  if (band === "Low-Moderate") return "bg-blue-500/20 text-blue-400 border-blue-500/30";
  if (band === "Moderate") return "bg-yellow-500/20 text-yellow-400 border-yellow-500/30";
  if (band === "High") return "bg-orange-500/20 text-orange-400 border-orange-500/30";
  if (band === "Very High") return "bg-red-500/20 text-red-400 border-red-500/30";
  return "bg-white/10 text-white/60";
}

export default function PartnersNabHPPCoach() {
  usePageMeta({ title: "NAB HPP — Coach Dashboard", description: "Coach dashboard for monitoring NAB High Performance Professionals participant health metrics and risk patterns.", noIndex: true });

  const [searchQuery, setSearchQuery] = useState("");
  const [genderFilter, setGenderFilter] = useState<"All" | "M" | "F">("All");
  const [riskFilter, setRiskFilter] = useState<string>("All");
  const [sortField, setSortField] = useState<SortField>("compositeScore");
  const [sortDirection, setSortDirection] = useState<SortDirection>("desc");

  const filteredData = useMemo(() => {
    let data = [...heatmapData];

    if (searchQuery) {
      const q = searchQuery.toLowerCase();
      data = data.filter((p) => p.name.toLowerCase().includes(q));
    }
    if (genderFilter !== "All") {
      data = data.filter((p) => p.gender === genderFilter);
    }
    if (riskFilter !== "All") {
      data = data.filter((p) => p.riskBand === riskFilter);
    }

    data.sort((a, b) => {
      let cmp = 0;
      if (sortField === "name") cmp = a.name.localeCompare(b.name);
      else if (sortField === "age") cmp = a.age - b.age;
      else cmp = a.compositeScore - b.compositeScore;
      return sortDirection === "asc" ? cmp : -cmp;
    });

    return data;
  }, [searchQuery, genderFilter, riskFilter, sortField, sortDirection]);

  const stats = useMemo(() => {
    const total = heatmapData.length;
    const avgScore = heatmapData.reduce((s, p) => s + p.compositeScore, 0) / total;
    const riskDist: Record<string, number> = {};
    heatmapData.forEach((p) => {
      riskDist[p.riskBand] = (riskDist[p.riskBand] || 0) + 1;
    });
    const atRisk = heatmapData.filter(
      (p) => p.riskBand === "Moderate" || p.riskBand === "High" || p.riskBand === "Very High"
    ).length;
    return { total, avgScore, riskDist, atRisk };
  }, []);

  const handleSort = (field: SortField) => {
    if (sortField === field) {
      setSortDirection((d) => (d === "asc" ? "desc" : "asc"));
    } else {
      setSortField(field);
      setSortDirection(field === "name" ? "asc" : "desc");
    }
  };

  const uniqueRiskBands = useMemo(() => {
    const bands = new Set(heatmapData.map((p) => p.riskBand));
    return Array.from(bands).sort((a, b) => (riskBandOrder[a] ?? 99) - (riskBandOrder[b] ?? 99));
  }, []);

  return (
    <div className="min-h-screen bg-[#0a0e17] text-white">
      <header className="sticky top-0 z-50 bg-[#0a0e17]/80 backdrop-blur-xl border-b border-white/[0.06]">
        <div className="max-w-[1600px] mx-auto px-4 md:px-8 py-3 flex items-center justify-between gap-4 flex-wrap">
          <div className="flex items-center gap-3">
            <img src={nabLogo} alt="NAB" className="h-8 w-auto" data-testid="img-nab-logo" />
            <span className="text-white/20 text-lg">|</span>
            <img src={evedaLogo} alt="Eveda" className="h-6 w-auto brightness-0 invert opacity-70" data-testid="img-eveda-logo" />
            <span className="text-white/20 text-lg">|</span>
            <img src={everperformLogo} alt="Everperform" className="h-5 w-auto brightness-0 invert opacity-70" data-testid="img-everperform-logo" />
          </div>
          <div className="flex items-center gap-3">
            <span className="text-xs text-white/40 hidden md:inline">Coach View</span>
            <span className="text-[10px] font-bold tracking-wider uppercase bg-violet-500/20 text-violet-300 px-2 py-1 rounded border border-violet-500/30">
              Dashboard
            </span>
          </div>
        </div>
      </header>

      <main className="max-w-[1600px] mx-auto px-4 md:px-8 py-8 space-y-8">
        <motion.section
          initial="hidden"
          animate="visible"
          variants={stagger}
        >
          <motion.div variants={fadeUp} className="mb-6">
            <p className="text-xs font-bold tracking-[0.15em] uppercase text-cyan-400 mb-2" data-testid="text-coach-label">
              High Performance Professionals
            </p>
            <h1 className="text-3xl md:text-4xl font-bold" data-testid="text-coach-heading">
              Coach Dashboard
            </h1>
            <p className="text-white/50 mt-2 max-w-xl">
              Monitor participant health metrics, identify risk patterns, and track cohort wellbeing across all diagnostic categories.
            </p>
          </motion.div>

          <motion.div variants={fadeUp} className="grid grid-cols-2 md:grid-cols-4 gap-4">
            <div className="bg-white/[0.04] backdrop-blur-xl border border-white/[0.08] rounded-2xl p-5" data-testid="stat-total-participants">
              <div className="flex items-center gap-3 mb-3">
                <div className="w-10 h-10 rounded-xl bg-cyan-500/15 flex items-center justify-center">
                  <Users className="h-5 w-5 text-cyan-400" />
                </div>
              </div>
              <p className="text-3xl font-bold" data-testid="text-total-participants">{stats.total}</p>
              <p className="text-xs text-white/40 mt-1">Total Participants</p>
            </div>
            <div className="bg-white/[0.04] backdrop-blur-xl border border-white/[0.08] rounded-2xl p-5" data-testid="stat-avg-score">
              <div className="flex items-center gap-3 mb-3">
                <div className="w-10 h-10 rounded-xl bg-violet-500/15 flex items-center justify-center">
                  <TrendingUp className="h-5 w-5 text-violet-400" />
                </div>
              </div>
              <p className="text-3xl font-bold" data-testid="text-avg-score">{stats.avgScore.toFixed(1)}</p>
              <p className="text-xs text-white/40 mt-1">Avg Composite Score</p>
            </div>
            <div className="bg-white/[0.04] backdrop-blur-xl border border-white/[0.08] rounded-2xl p-5" data-testid="stat-at-risk">
              <div className="flex items-center gap-3 mb-3">
                <div className="w-10 h-10 rounded-xl bg-orange-500/15 flex items-center justify-center">
                  <AlertTriangle className="h-5 w-5 text-orange-400" />
                </div>
              </div>
              <p className="text-3xl font-bold" data-testid="text-at-risk">{stats.atRisk}</p>
              <p className="text-xs text-white/40 mt-1">At Risk (Moderate+)</p>
            </div>
            <div className="bg-white/[0.04] backdrop-blur-xl border border-white/[0.08] rounded-2xl p-5" data-testid="stat-risk-distribution">
              <div className="flex items-center gap-3 mb-3">
                <div className="w-10 h-10 rounded-xl bg-emerald-500/15 flex items-center justify-center">
                  <Activity className="h-5 w-5 text-emerald-400" />
                </div>
              </div>
              <div className="flex flex-wrap gap-1.5 mt-1">
                {Object.entries(stats.riskDist)
                  .sort(([a], [b]) => (riskBandOrder[a] ?? 99) - (riskBandOrder[b] ?? 99))
                  .map(([band, count]) => (
                    <span
                      key={band}
                      className={`text-[10px] px-1.5 py-0.5 rounded border ${getRiskBandColors(band)}`}
                      data-testid={`badge-risk-${band.replace(/\s+/g, "-").toLowerCase()}`}
                    >
                      {count}
                    </span>
                  ))}
              </div>
              <p className="text-xs text-white/40 mt-2">Risk Distribution</p>
            </div>
          </motion.div>
        </motion.section>

        <motion.section
          initial="hidden"
          whileInView="visible"
          viewport={{ once: true, margin: "-50px" }}
          variants={stagger}
        >
          <motion.div variants={fadeUp}>
            <div className="bg-white/[0.04] backdrop-blur-xl border border-white/[0.08] rounded-2xl p-5">
              <div className="flex flex-col md:flex-row md:items-center justify-between gap-4 mb-4">
                <div className="flex items-center gap-2">
                  <Shield className="h-5 w-5 text-cyan-400" />
                  <h2 className="text-lg font-bold" data-testid="text-risk-overview-heading">Risk Distribution Overview</h2>
                </div>
              </div>
              <div className="grid grid-cols-2 sm:grid-cols-3 md:grid-cols-5 gap-3">
                {uniqueRiskBands.map((band) => {
                  const count = stats.riskDist[band] || 0;
                  const pct = ((count / stats.total) * 100).toFixed(0);
                  return (
                    <div
                      key={band}
                      className="bg-white/[0.04] border border-white/[0.08] rounded-xl p-4 text-center"
                      data-testid={`card-risk-band-${band.replace(/\s+/g, "-").toLowerCase()}`}
                    >
                      <div
                        className="w-10 h-10 rounded-full mx-auto mb-2 flex items-center justify-center text-sm font-bold"
                        style={{ backgroundColor: `${riskColors[band] || riskColors["Normal"]}20`, color: riskColors[band] || riskColors["Normal"] }}
                      >
                        {count}
                      </div>
                      <p className="text-xs font-semibold text-white/80">{band}</p>
                      <p className="text-[10px] text-white/40 mt-0.5">{pct}% of cohort</p>
                      <div className="mt-2 h-1.5 bg-white/[0.06] rounded-full overflow-hidden">
                        <div
                          className="h-full rounded-full"
                          style={{ width: `${pct}%`, backgroundColor: riskColors[band] || riskColors["Normal"] }}
                        />
                      </div>
                    </div>
                  );
                })}
              </div>
            </div>
          </motion.div>
        </motion.section>

        <motion.section
          initial="hidden"
          whileInView="visible"
          viewport={{ once: true, margin: "-50px" }}
          variants={stagger}
        >
          <motion.div variants={fadeUp}>
            <div className="bg-white/[0.04] backdrop-blur-xl border border-white/[0.08] rounded-2xl p-5">
              <div className="flex flex-col md:flex-row md:items-center justify-between gap-4 mb-5">
                <h2 className="text-lg font-bold flex items-center gap-2" data-testid="text-heatmap-heading">
                  <Activity className="h-5 w-5 text-cyan-400" />
                  Participant Health Heatmap
                </h2>
                <div className="flex items-center gap-3 flex-wrap">
                  <div className="relative">
                    <Search className="absolute left-3 top-1/2 -translate-y-1/2 h-4 w-4 text-white/30" />
                    <input
                      type="text"
                      placeholder="Search by name..."
                      value={searchQuery}
                      onChange={(e) => setSearchQuery(e.target.value)}
                      className="pl-9 pr-4 py-2 bg-white/[0.06] border border-white/[0.1] rounded-xl text-sm text-white placeholder:text-white/30 outline-none focus:border-cyan-500/50 w-48"
                      data-testid="input-search"
                    />
                  </div>
                  <div className="flex items-center gap-1.5">
                    <Filter className="h-4 w-4 text-white/30" />
                    <select
                      value={genderFilter}
                      onChange={(e) => setGenderFilter(e.target.value as "All" | "M" | "F")}
                      className="bg-white/[0.06] border border-white/[0.1] rounded-xl px-3 py-2 text-sm text-white outline-none focus:border-cyan-500/50 appearance-none cursor-pointer"
                      data-testid="select-gender-filter"
                    >
                      <option value="All" className="bg-[#0a0e17]">All Genders</option>
                      <option value="M" className="bg-[#0a0e17]">Male</option>
                      <option value="F" className="bg-[#0a0e17]">Female</option>
                    </select>
                  </div>
                  <select
                    value={riskFilter}
                    onChange={(e) => setRiskFilter(e.target.value)}
                    className="bg-white/[0.06] border border-white/[0.1] rounded-xl px-3 py-2 text-sm text-white outline-none focus:border-cyan-500/50 appearance-none cursor-pointer"
                    data-testid="select-risk-filter"
                  >
                    <option value="All" className="bg-[#0a0e17]">All Risk Bands</option>
                    {uniqueRiskBands.map((band) => (
                      <option key={band} value={band} className="bg-[#0a0e17]">{band}</option>
                    ))}
                  </select>
                </div>
              </div>

              <div className="flex items-center gap-1.5 mb-4 text-[10px] text-white/50">
                <span>Legend:</span>
                {(["Optimal", "Normal", "Borderline", "Elevated", "High Risk"] as const).map((band) => (
                  <span key={band} className={`px-1.5 py-0.5 rounded ${cellColors[band]}`}>{band}</span>
                ))}
              </div>

              <div className="overflow-x-auto -mx-5 px-5">
                <table className="w-full min-w-[1100px] text-xs" data-testid="table-heatmap">
                  <thead>
                    <tr className="border-b border-white/[0.08]">
                      <th className="text-left py-3 px-2 text-white/40 font-medium w-10">#</th>
                      <th
                        className="text-left py-3 px-2 text-white/40 font-medium cursor-pointer select-none whitespace-nowrap"
                        onClick={() => handleSort("name")}
                        data-testid="th-sort-name"
                      >
                        <span className="inline-flex items-center gap-1">
                          Name
                          {sortField === "name" ? (
                            sortDirection === "asc" ? <ChevronUp className="h-3 w-3" /> : <ChevronDown className="h-3 w-3" />
                          ) : (
                            <ArrowUpDown className="h-3 w-3 opacity-30" />
                          )}
                        </span>
                      </th>
                      <th
                        className="text-center py-3 px-2 text-white/40 font-medium cursor-pointer select-none whitespace-nowrap"
                        onClick={() => handleSort("age")}
                        data-testid="th-sort-age"
                      >
                        <span className="inline-flex items-center gap-1">
                          Age
                          {sortField === "age" ? (
                            sortDirection === "asc" ? <ChevronUp className="h-3 w-3" /> : <ChevronDown className="h-3 w-3" />
                          ) : (
                            <ArrowUpDown className="h-3 w-3 opacity-30" />
                          )}
                        </span>
                      </th>
                      <th className="text-center py-3 px-1 text-white/40 font-medium">G</th>
                      {heatmapMetricKeys.map((key) => (
                        <th key={key} className="text-center py-3 px-1 text-white/40 font-medium whitespace-nowrap">
                          {heatmapMetricLabels[key]}
                        </th>
                      ))}
                      <th
                        className="text-center py-3 px-2 text-white/40 font-medium cursor-pointer select-none whitespace-nowrap"
                        onClick={() => handleSort("compositeScore")}
                        data-testid="th-sort-score"
                      >
                        <span className="inline-flex items-center gap-1">
                          Score
                          {sortField === "compositeScore" ? (
                            sortDirection === "asc" ? <ChevronUp className="h-3 w-3" /> : <ChevronDown className="h-3 w-3" />
                          ) : (
                            <ArrowUpDown className="h-3 w-3 opacity-30" />
                          )}
                        </span>
                      </th>
                      <th className="text-center py-3 px-2 text-white/40 font-medium whitespace-nowrap">Risk</th>
                      <th className="text-center py-3 px-2 text-white/40 font-medium w-10"></th>
                    </tr>
                  </thead>
                  <tbody>
                    {filteredData.map((person, idx) => (
                      <tr
                        key={person.id}
                        className="border-b border-white/[0.04] hover:bg-white/[0.03] transition-colors"
                        data-testid={`row-participant-${person.id}`}
                      >
                        <td className="py-2.5 px-2 text-white/30">{idx + 1}</td>
                        <td className="py-2.5 px-2 font-medium text-white whitespace-nowrap" data-testid={`text-name-${person.id}`}>
                          {person.name}
                        </td>
                        <td className="py-2.5 px-2 text-center text-white/60">{person.age}</td>
                        <td className="py-2.5 px-1 text-center text-white/50">{person.gender}</td>
                        {heatmapMetricKeys.map((key) => {
                          const value = person[key as keyof HeatmapEntry] as string;
                          const colorClass = cellColors[value] || "bg-white/[0.04] text-white/40";
                          return (
                            <td key={key} className="py-2.5 px-1 text-center">
                              <span
                                className={`inline-block px-1.5 py-0.5 rounded text-[10px] font-medium ${colorClass}`}
                                data-testid={`cell-${person.id}-${key}`}
                              >
                                {value === "Optimal" ? "OPT" : value === "Normal" ? "NRM" : value === "Borderline" ? "BDR" : value === "Elevated" ? "ELV" : value === "High Risk" ? "HGH" : value?.substring(0, 3) || "-"}
                              </span>
                            </td>
                          );
                        })}
                        <td className="py-2.5 px-2 text-center">
                          <span className="font-bold text-white" data-testid={`text-score-${person.id}`}>
                            {person.compositeScore.toFixed(1)}
                          </span>
                        </td>
                        <td className="py-2.5 px-2 text-center">
                          <span
                            className={`inline-block text-[10px] font-semibold px-2 py-0.5 rounded border ${getRiskBandColors(person.riskBand)}`}
                            data-testid={`badge-risk-${person.id}`}
                          >
                            {person.riskBand}
                          </span>
                        </td>
                        <td className="py-2.5 px-2 text-center">
                          <Link href={`/partners/nab-hpp/performer?id=${person.id}`}>
                            <span
                              className="inline-flex items-center justify-center w-7 h-7 rounded-lg bg-white/[0.06] text-white/40 hover:text-cyan-400 hover:bg-white/[0.1] transition-colors cursor-pointer"
                              data-testid={`link-performer-${person.id}`}
                            >
                              <ExternalLink className="h-3.5 w-3.5" />
                            </span>
                          </Link>
                        </td>
                      </tr>
                    ))}
                  </tbody>
                </table>
              </div>

              {filteredData.length === 0 && (
                <div className="text-center py-12 text-white/30" data-testid="text-no-results">
                  No participants match the current filters.
                </div>
              )}

              <div className="flex items-center justify-between mt-4 text-xs text-white/40 flex-wrap gap-2">
                <span data-testid="text-result-count">Showing {filteredData.length} of {stats.total} participants</span>
                <span>Sorted by {sortField === "compositeScore" ? "Composite Score" : sortField === "name" ? "Name" : "Age"} ({sortDirection === "asc" ? "ascending" : "descending"})</span>
              </div>
            </div>
          </motion.div>
        </motion.section>

        <motion.section
          initial="hidden"
          whileInView="visible"
          viewport={{ once: true, margin: "-50px" }}
          variants={stagger}
        >
          <motion.div variants={fadeUp}>
            <div className="bg-white/[0.04] backdrop-blur-xl border border-white/[0.08] rounded-2xl p-5">
              <h2 className="text-lg font-bold mb-4 flex items-center gap-2" data-testid="text-metric-breakdown-heading">
                <TrendingUp className="h-5 w-5 text-violet-400" />
                Metric Risk Breakdown
              </h2>
              <div className="grid grid-cols-2 sm:grid-cols-3 md:grid-cols-4 lg:grid-cols-6 gap-3">
                {heatmapMetricKeys.map((key) => {
                  const metricCounts: Record<string, number> = {};
                  heatmapData.forEach((p) => {
                    const val = p[key as keyof HeatmapEntry] as string;
                    metricCounts[val] = (metricCounts[val] || 0) + 1;
                  });
                  const elevated = (metricCounts["Elevated"] || 0) + (metricCounts["High Risk"] || 0);
                  const borderline = metricCounts["Borderline"] || 0;
                  return (
                    <div
                      key={key}
                      className="bg-white/[0.04] border border-white/[0.08] rounded-xl p-3"
                      data-testid={`metric-breakdown-${key}`}
                    >
                      <p className="text-xs font-semibold text-white/80 mb-2">{heatmapMetricLabels[key]}</p>
                      <div className="space-y-1">
                        {["Optimal", "Normal", "Borderline", "Elevated", "High Risk"].map((band) => {
                          const count = metricCounts[band] || 0;
                          if (count === 0) return null;
                          const pct = ((count / stats.total) * 100).toFixed(0);
                          return (
                            <div key={band} className="flex items-center gap-1.5">
                              <div
                                className="w-2 h-2 rounded-full shrink-0"
                                style={{ backgroundColor: riskColors[band] || "#666" }}
                              />
                              <span className="text-[10px] text-white/50 flex-1 truncate">{band}</span>
                              <span className="text-[10px] text-white/70 font-medium">{count}</span>
                              <span className="text-[10px] text-white/30">({pct}%)</span>
                            </div>
                          );
                        })}
                      </div>
                      {(elevated > 0 || borderline > 0) && (
                        <div className="mt-2 pt-2 border-t border-white/[0.06] text-[10px]">
                          {elevated > 0 && (
                            <span className="text-orange-400">{elevated} at risk</span>
                          )}
                          {elevated > 0 && borderline > 0 && <span className="text-white/20"> | </span>}
                          {borderline > 0 && (
                            <span className="text-yellow-400">{borderline} borderline</span>
                          )}
                        </div>
                      )}
                    </div>
                  );
                })}
              </div>
            </div>
          </motion.div>
        </motion.section>
      </main>

      <footer className="border-t border-white/[0.06] py-6">
        <div className="max-w-[1600px] mx-auto px-4 md:px-8 flex items-center justify-between flex-wrap gap-4 text-xs text-white/30">
          <div className="flex items-center gap-3">
            <img src={nabLogo} alt="NAB" className="h-5 w-auto opacity-40" />
            <span>NAB High Performance Professionals</span>
          </div>
          <span>Powered by Eveda HubX & Everperform</span>
        </div>
      </footer>
    </div>
  );
}
