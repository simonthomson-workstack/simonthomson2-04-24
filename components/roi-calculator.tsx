"use client";

import { useState, useId } from "react";
import { motion, AnimatePresence } from "framer-motion";
import { Badge } from "@/components/ui/badge";
import { Button } from "@/components/ui/button";
import { Card } from "@/components/ui/card";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import { Slider } from "@/components/ui/slider";
import {
  Select,
  SelectContent,
  SelectItem,
  SelectTrigger,
  SelectValue,
} from "@/components/ui/select";
import {
  TrendingUp,
  DollarSign,
  Users,
  Clock,
  ArrowRight,
  Sparkles,
  UserMinus,
  AlertTriangle,
  TrendingDown,
  Brain,
  ExternalLink,
  HeartCrack,
  Briefcase,
  Flame,
  UserX,
  ChevronDown,
} from "lucide-react";
import Link from "next/link";

const formatCurrency = (value: number) => {
  return new Intl.NumberFormat("en-AU", {
    style: "currency",
    currency: "AUD",
    minimumFractionDigits: 0,
    maximumFractionDigits: 0,
  }).format(value);
};

// Key statistics from attached research (benchmark_validation_report.md)
const workforceStats = [
  {
    value: "$17B",
    label: "Annual absenteeism cost (AU)",
    source: "AIHW, 2024",
  },
  {
    value: "$59B",
    label: "Annual presenteeism cost (AU)",
    source: "Unmind research 2024, Intellect research 2024",
  },
  {
    value: "$4,025",
    label: "Avg. absence cost per employee",
    source: "DHS, 2023",
  },
  {
    value: "10.8%",
    label: "Current national turnover rate",
    source: "Mercer, 2024",
  },
];

// Regrettable departure cost factors from research
const regrettableDepartureCostFactors = [
  { label: "Recruitment & hiring costs", pct: "15-25%" },
  { label: "Onboarding & training", pct: "20-30%" },
  { label: "Lost productivity (ramp-up)", pct: "25-40%" },
  { label: "Knowledge loss & team impact", pct: "10-20%" },
];

function CircularGauge({
  value,
  maxValue = 15,
  id,
}: {
  value: number;
  maxValue?: number;
  id: string;
}) {
  const percentage = Math.min((Math.max(value, 0) / maxValue) * 100, 100);
  const circumference = 2 * Math.PI * 80;
  const strokeDashoffset = circumference - (percentage / 100) * circumference;
  const gradientId = `gauge-gradient-${id}`;

  return (
    <div className="relative w-40 h-40 mx-auto">
      <svg className="w-full h-full transform -rotate-90" viewBox="0 0 180 180">
        <defs>
          <linearGradient id={gradientId} x1="0%" y1="0%" x2="100%" y2="100%">
            <stop offset="0%" className="[stop-color:hsl(var(--primary))]" />
            <stop offset="50%" className="[stop-color:hsl(var(--accent))]" />
            <stop offset="100%" className="[stop-color:hsl(var(--chart-1))]" />
          </linearGradient>
        </defs>
        <circle
          cx="90"
          cy="90"
          r="80"
          fill="none"
          stroke="currentColor"
          strokeWidth="12"
          className="text-muted-foreground/10"
        />
        <motion.circle
          cx="90"
          cy="90"
          r="80"
          fill="none"
          stroke={`url(#${gradientId})`}
          strokeWidth="12"
          strokeLinecap="round"
          strokeDasharray={circumference}
          initial={{ strokeDashoffset: circumference }}
          animate={{ strokeDashoffset }}
          transition={{ duration: 1, ease: "easeOut" }}
        />
      </svg>
      <div className="absolute inset-0 flex flex-col items-center justify-center">
        <span className="text-xs text-muted-foreground uppercase tracking-wider">
          ROI
        </span>
        <div
          className="text-3xl md:text-4xl font-bold gradient-text"
          data-testid="text-roi-multiple"
        >
          {Math.max(value, 0).toFixed(1)}×
        </div>
        <span className="text-xs text-muted-foreground">return</span>
      </div>
    </div>
  );
}

function SavingsBar({
  label,
  subLabel,
  value,
  maxValue,
  colorClass,
  icon: Icon,
  delay = 0,
  testId,
}: {
  label: string;
  subLabel: string;
  value: number;
  maxValue: number;
  colorClass: string;
  icon: React.ElementType;
  delay?: number;
  testId: string;
}) {
  const percentage = Math.min((value / maxValue) * 100, 100);
  const bgColorClass = colorClass
    .replace("text-", "bg-")
    .replace("/500", "/10");
  const barColorClass = colorClass.replace("text-", "bg-");

  return (
    <div className="space-y-1.5">
      <div className="flex items-center justify-between">
        <div className="flex items-center gap-2">
          <Icon className={`h-4 w-4 ${colorClass} flex-shrink-0`} />
          <div>
            <p className="text-sm font-medium">{label}</p>
            <p className="text-xs text-muted-foreground">{subLabel}</p>
          </div>
        </div>
        <span
          className={`text-sm font-semibold ${colorClass}`}
          data-testid={testId}
        >
          +{formatCurrency(value)}
        </span>
      </div>
      <div className="h-1.5 bg-muted/30 rounded-full overflow-hidden">
        <motion.div
          className={`h-full rounded-full ${barColorClass}`}
          initial={{ width: 0 }}
          animate={{ width: `${percentage}%` }}
          transition={{ duration: 0.8, delay, ease: "easeOut" }}
        />
      </div>
    </div>
  );
}

const industryInsights: Record<string, string> = {
  accounting: "Accounting firms face rising burnout and attrition as peak workloads, talent shortages, and hybrid work challenges drive up people costs and erode margins.",
  legal: "Law firms are losing experienced talent to burnout and competing offers, with high billable-hour pressure driving up turnover costs and knowledge loss.",
  architecture: "Architecture practices struggle with project-driven workload spikes, junior staff burnout, and the steep cost of replacing experienced designers mid-project.",
  engineering: "Engineering firms face critical skills shortages, long ramp-up times for new hires, and rising absenteeism as project demands outpace workforce capacity.",
  consulting: "Consulting firms see high attrition among mid-level talent, with client-facing departures threatening relationships, revenue, and team morale.",
  professional: "Professional services firms lose significant margin to turnover, presenteeism, and disengagement — with knowledge workers costly and slow to replace.",
  technology: "Tech companies face intense competition for talent, with disengagement and burnout driving costly attrition among developers and product teams.",
  healthcare: "Healthcare organisations battle chronic staff shortages, fatigue-driven absenteeism, and compliance risks that directly impact patient safety and costs.",
  financial: "Financial services firms face regulatory pressure alongside talent churn, with high replacement costs for compliance-trained, client-facing professionals.",
  manufacturing: "Manufacturing operations absorb hidden costs from absenteeism, safety incidents, and workforce instability that slow production and increase risk.",
  retail: "Retail businesses face the highest turnover rates across industries, with constant hiring cycles draining budgets and undermining customer experience.",
  education: "Education institutions contend with teacher burnout, rising absenteeism, and difficulty retaining experienced staff — impacting student outcomes.",
  government: "Government agencies face growing presenteeism costs and difficulty retaining skilled workers as private-sector competition intensifies.",
  notforprofit: "Not-for-profits stretch limited budgets further as staff burnout and turnover erode mission delivery and institutional knowledge.",
  construction: "Construction firms face high turnover, safety-related absenteeism, and growing difficulty attracting skilled tradespeople to meet project demands.",
};

export function ROICalculator() {
  const gaugeId = useId();
  const [employees, setEmployees] = useState(100);
  const [avgSalary, setAvgSalary] = useState(100000);
  const [industry, setIndustry] = useState("accounting");

  const [showRippleDetails, setShowRippleDetails] = useState(false);

  const industryBenchmarks: Record<
    string,
    { turnoverRate: number; absenteeismPerFTE: number; regrettablePct: number }
  > = {
    technology: {
      turnoverRate: 0.15,
      absenteeismPerFTE: 2800,
      regrettablePct: 0.65,
    },
    healthcare: {
      turnoverRate: 0.12,
      absenteeismPerFTE: 2800,
      regrettablePct: 0.55,
    },
    financial: {
      turnoverRate: 0.11,
      absenteeismPerFTE: 3000,
      regrettablePct: 0.6,
    },
    accounting: {
      turnoverRate: 0.12,
      absenteeismPerFTE: 3000,
      regrettablePct: 0.7,
    },
    legal: {
      turnoverRate: 0.12,
      absenteeismPerFTE: 3000,
      regrettablePct: 0.7,
    },
    architecture: {
      turnoverRate: 0.12,
      absenteeismPerFTE: 3000,
      regrettablePct: 0.7,
    },
    engineering: {
      turnoverRate: 0.12,
      absenteeismPerFTE: 3000,
      regrettablePct: 0.7,
    },
    consulting: {
      turnoverRate: 0.12,
      absenteeismPerFTE: 3000,
      regrettablePct: 0.7,
    },
    professional: {
      turnoverRate: 0.12,
      absenteeismPerFTE: 3000,
      regrettablePct: 0.7,
    },
    manufacturing: {
      turnoverRate: 0.1,
      absenteeismPerFTE: 2500,
      regrettablePct: 0.45,
    },
    retail: { turnoverRate: 0.2, absenteeismPerFTE: 2000, regrettablePct: 0.4 },
    education: {
      turnoverRate: 0.13,
      absenteeismPerFTE: 3200,
      regrettablePct: 0.55,
    },
    government: {
      turnoverRate: 0.08,
      absenteeismPerFTE: 3500,
      regrettablePct: 0.5,
    },
    notforprofit: {
      turnoverRate: 0.14,
      absenteeismPerFTE: 2600,
      regrettablePct: 0.6,
    },
    construction: {
      turnoverRate: 0.18,
      absenteeismPerFTE: 2200,
      regrettablePct: 0.45,
    },
  };

  const benchmark =
    industryBenchmarks[industry] || industryBenchmarks.technology;

  // Updated calculations based on research (AIHW 2024, DHS 2023)
  const absenteeismCost = employees * benchmark.absenteeismPerFTE;
  const presenteeismCost = absenteeismCost * 3; // 3× absenteeism (validated by multiple sources)
  const totalTurnover = employees * benchmark.turnoverRate;
  const regrettableDepartures = totalTurnover * benchmark.regrettablePct;
  const regrettableDepartureCost = regrettableDepartures * avgSalary * 0.75; // 75% of salary (conservative)
  const generalTurnoverCost =
    (totalTurnover - regrettableDepartures) * avgSalary * 0.33;
  const totalTurnoverCost = regrettableDepartureCost + generalTurnoverCost;

  const totalCurrentCost =
    absenteeismCost + presenteeismCost + totalTurnoverCost;

  // Everperform improvement rates
  const absenteeismReduction = 0.25;
  const presenteeismReduction = 0.3;
  const turnoverReduction = 0.32;
  const regrettableReduction = 0.4; // Higher reduction for regrettable departures

  const absenteeismSavings = absenteeismCost * absenteeismReduction;
  const presenteeismSavings = presenteeismCost * presenteeismReduction;
  const regrettableSavings = regrettableDepartureCost * regrettableReduction;
  const generalTurnoverSavings = generalTurnoverCost * turnoverReduction;

  const totalSavings =
    absenteeismSavings +
    presenteeismSavings +
    regrettableSavings +
    generalTurnoverSavings;
  const platformCost = employees * 25 * 12;
  const netROI = totalSavings - platformCost;
  const roiMultiple = netROI > 0 ? totalSavings / platformCost : 0;

  const maxSaving =
    Math.max(
      absenteeismSavings,
      presenteeismSavings,
      regrettableSavings,
      generalTurnoverSavings,
    ) * 1.2;

  return (
    <section id="roi-calculator" className="py-6 md:py-10">
      <div className="container px-4 md:px-6">
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.6 }}
          viewport={{ once: true }}
          className="text-center mb-10"
        >
          <Badge variant="secondary" className="mb-4">
            ROI – Engagement & Retention
          </Badge>
          <h2 className="text-3xl md:text-4xl font-bold mb-4">
            <span className="text-primary">Problem:</span> the cost of
            disconnection
          </h2>
          <p className="text-lg text-muted-foreground max-w-2xl mx-auto">
            See how Everperform can transform people costs into measurable
            returns for your organisation.
          </p>
        </motion.div>

        {/* Key Statistics Banner */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.5 }}
          viewport={{ once: true }}
          className="mb-10"
        >
          <div className="grid grid-cols-2 md:grid-cols-4 gap-4 max-w-5xl mx-auto">
            {workforceStats.map((stat, index) => (
              <Card
                key={index}
                className="p-4 text-center bg-primary/[0.03]"
                data-testid={`stat-card-${index}`}
              >
                <p className="text-2xl md:text-3xl font-bold text-primary">
                  {stat.value}
                </p>
                <p className="text-xs text-muted-foreground mt-1">
                  {stat.label}
                </p>
                <p className="text-[10px] text-muted-foreground/60 mt-0.5">
                  {stat.source}
                </p>
              </Card>
            ))}
          </div>
          <div className="text-center mt-4">
            <Link
              href="/workforce-insights"
              className="inline-flex items-center gap-1 text-sm text-primary hover:underline"
              data-testid="link-workforce-insights"
            >
              View detailed research insights
              <ExternalLink className="h-3 w-3" />
            </Link>
          </div>
        </motion.div>

        <div className="max-w-6xl mx-auto">
          <div className="grid lg:grid-cols-3 gap-6">
            {/* Calculator Inputs */}
            <motion.div
              initial={{ opacity: 0, x: -20 }}
              whileInView={{ opacity: 1, x: 0 }}
              transition={{ duration: 0.5 }}
              viewport={{ once: true }}
            >
              <Card className="p-5 h-full bg-primary/[0.03]">
                <h3 className="text-lg font-semibold mb-5 flex items-center gap-2">
                  <div className="h-7 w-7 rounded-lg bg-primary/10 flex items-center justify-center">
                    <Users className="h-3.5 w-3.5 text-primary" />
                  </div>
                  Your Organisation
                </h3>

                <div className="space-y-5">
                  <div>
                    <Label className="text-sm mb-1.5 block">
                      Number of Employees
                    </Label>
                    <Input
                      type="text"
                      inputMode="numeric"
                      value={employees.toLocaleString("en-AU")}
                      onChange={(e) => {
                        const raw = e.target.value.replace(/[^0-9]/g, "");
                        const num = parseInt(raw, 10);
                        if (!isNaN(num) && num >= 1 && num <= 100000)
                          setEmployees(num);
                        else if (raw === "") setEmployees(1);
                      }}
                      className="tabular-nums"
                      data-testid="input-employees"
                    />
                    <Slider
                      value={[employees]}
                      onValueChange={(value) => setEmployees(value[0])}
                      min={10}
                      max={5000}
                      step={10}
                      className="w-full mt-2"
                      data-testid="slider-employees"
                    />
                    <div className="flex justify-between text-xs text-muted-foreground mt-0.5">
                      <span>10</span>
                      <span>5,000</span>
                    </div>
                  </div>

                  <div>
                    <Label className="text-sm mb-1.5 block">
                      Average Salary (AUD)
                    </Label>
                    <div className="relative">
                      <span className="absolute left-3 top-1/2 -translate-y-1/2 text-sm text-muted-foreground">
                        $
                      </span>
                      <Input
                        type="text"
                        inputMode="numeric"
                        value={avgSalary.toLocaleString("en-AU")}
                        onChange={(e) => {
                          const raw = e.target.value.replace(/[^0-9]/g, "");
                          const num = parseInt(raw, 10);
                          if (!isNaN(num) && num >= 1 && num <= 1000000)
                            setAvgSalary(num);
                          else if (raw === "") setAvgSalary(1);
                        }}
                        className="pl-7 tabular-nums"
                        data-testid="input-salary"
                      />
                    </div>
                    <Slider
                      value={[avgSalary]}
                      onValueChange={(value) => setAvgSalary(value[0])}
                      min={40000}
                      max={300000}
                      step={5000}
                      className="w-full mt-2"
                      data-testid="slider-salary"
                    />
                    <div className="flex justify-between text-xs text-muted-foreground mt-0.5">
                      <span>$40K</span>
                      <span>$300K</span>
                    </div>
                  </div>

                  <div>
                    <Label className="mb-1.5 block text-sm">Industry</Label>
                    <Select value={industry} onValueChange={setIndustry}>
                      <SelectTrigger data-testid="select-industry">
                        <SelectValue />
                      </SelectTrigger>
                      <SelectContent>
                        <SelectItem value="accounting">Accounting</SelectItem>
                        <SelectItem value="architecture">Architecture</SelectItem>
                        <SelectItem value="construction">Construction</SelectItem>
                        <SelectItem value="consulting">Consulting</SelectItem>
                        <SelectItem value="education">Education</SelectItem>
                        <SelectItem value="engineering">Engineering</SelectItem>
                        <SelectItem value="financial">Financial Services</SelectItem>
                        <SelectItem value="government">Government</SelectItem>
                        <SelectItem value="healthcare">Healthcare</SelectItem>
                        <SelectItem value="legal">Legal</SelectItem>
                        <SelectItem value="manufacturing">Manufacturing</SelectItem>
                        <SelectItem value="notforprofit">Not-for-Profit</SelectItem>
                        <SelectItem value="professional">Professional Services</SelectItem>
                        <SelectItem value="retail">Retail</SelectItem>
                        <SelectItem value="technology">Technology</SelectItem>
                      </SelectContent>
                    </Select>
                    <p className="text-xs text-muted-foreground mt-2 leading-relaxed" data-testid="text-industry-insight">
                      {industryInsights[industry] || industryInsights.professional}
                    </p>
                  </div>
                </div>

                {/* Hidden Costs Breakdown */}
                <div className="mt-6 p-4 rounded-lg bg-destructive/5 border border-destructive/20">
                  <h4 className="text-sm font-medium mb-3 flex items-center gap-2">
                    <TrendingDown className="h-4 w-4 text-destructive" />
                    Current Hidden Costs
                  </h4>
                  <div className="space-y-2 text-sm">
                    <div className="flex justify-between">
                      <span className="text-muted-foreground">Absenteeism</span>
                      <span
                        className="tabular-nums"
                        data-testid="text-absenteeism-cost"
                      >
                        {formatCurrency(absenteeismCost)}
                      </span>
                    </div>
                    <div className="flex justify-between">
                      <span className="text-muted-foreground">
                        Presenteeism
                      </span>
                      <span
                        className="tabular-nums"
                        data-testid="text-presenteeism-cost"
                      >
                        {formatCurrency(presenteeismCost)}
                      </span>
                    </div>
                    <div className="flex justify-between">
                      <span className="text-muted-foreground flex items-center gap-1">
                        <UserMinus className="h-3 w-3" />
                        Regrettable Departures
                      </span>
                      <span
                        className="tabular-nums"
                        data-testid="text-regrettable-cost"
                      >
                        {formatCurrency(regrettableDepartureCost)}
                      </span>
                    </div>
                    <div className="flex justify-between">
                      <span className="text-muted-foreground">
                        Other Turnover
                      </span>
                      <span
                        className="tabular-nums"
                        data-testid="text-turnover-cost"
                      >
                        {formatCurrency(generalTurnoverCost)}
                      </span>
                    </div>
                    <div className="flex justify-between pt-2 border-t border-destructive/20 font-semibold">
                      <span>Total annual cost</span>
                      <span
                        className="text-destructive tabular-nums"
                        data-testid="text-total-cost"
                      >
                        {formatCurrency(totalCurrentCost)}
                      </span>
                    </div>
                  </div>
                </div>
              </Card>
            </motion.div>

            {/* Results */}
            <motion.div
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.5, delay: 0.05 }}
              viewport={{ once: true }}
            >
              <Card className="p-5 bg-gradient-to-br from-primary/5 via-transparent to-accent/5 border-primary/20 h-full flex flex-col">
                <h3 className="text-lg font-semibold mb-4 flex items-center gap-2">
                  <div className="h-7 w-7 rounded-lg bg-primary/10 flex items-center justify-center">
                    <Sparkles className="h-3.5 w-3.5 text-primary" />
                  </div>
                  Your Everperform ROI
                </h3>

                {/* Circular ROI Gauge */}
                <div className="mb-4">
                  <CircularGauge
                    value={roiMultiple}
                    maxValue={15}
                    id={gaugeId}
                  />
                </div>

                {/* Savings Progress Bars */}
                <div className="space-y-3 mb-4 flex-1">
                  <SavingsBar
                    label="Reduced Absenteeism"
                    subLabel="25% reduction"
                    value={absenteeismSavings}
                    maxValue={maxSaving}
                    colorClass="text-chart-1"
                    icon={Users}
                    delay={0}
                    testId="text-absenteeism-savings"
                  />
                  <SavingsBar
                    label="Reduced Presenteeism"
                    subLabel="30% reduction"
                    value={presenteeismSavings}
                    maxValue={maxSaving}
                    colorClass="text-accent"
                    icon={Clock}
                    delay={0.1}
                    testId="text-presenteeism-savings"
                  />
                  <SavingsBar
                    label="Retained Key Talent"
                    subLabel="40% fewer departures"
                    value={regrettableSavings}
                    maxValue={maxSaving}
                    colorClass="text-accent"
                    icon={UserMinus}
                    delay={0.2}
                    testId="text-regrettable-savings"
                  />
                  <SavingsBar
                    label="Reduced Turnover"
                    subLabel="32% reduction"
                    value={generalTurnoverSavings}
                    maxValue={maxSaving}
                    colorClass="text-primary"
                    icon={DollarSign}
                    delay={0.3}
                    testId="text-turnover-savings"
                  />
                </div>

                {/* Total Summary */}
                <div className="p-4 rounded-lg bg-chart-1/10 border border-chart-1/20 mb-4 text-center">
                  <p className="text-sm text-muted-foreground uppercase tracking-wider mb-1">
                    Net Annual Savings
                  </p>
                  <p
                    className={`text-2xl md:text-3xl font-bold tabular-nums ${netROI >= 0 ? "text-chart-1" : "text-destructive"}`}
                    data-testid="text-net-savings"
                  >
                    {formatCurrency(netROI)}
                  </p>
                </div>

                <Button
                  asChild
                  className="w-full gap-2"
                  size="default"
                  data-testid="button-get-custom-analysis"
                >
                  <Link href="/demo">
                    Start seeing your signals
                    <ArrowRight className="h-4 w-4" />
                  </Link>
                </Button>

                <p className="text-[10px] text-center text-muted-foreground mt-3 whitespace-nowrap">
                  Based on AIHW, DHS, Gallup & SHRM benchmarks. Results may vary.
                </p>
              </Card>
            </motion.div>

            {/* Departure Impact Overview */}
            <motion.div
              initial={{ opacity: 0, x: 20 }}
              whileInView={{ opacity: 1, x: 0 }}
              transition={{ duration: 0.5, delay: 0.1 }}
              viewport={{ once: true }}
            >
              <Card className="p-5 h-full bg-primary/[0.03] flex flex-col">
                <h3 className="text-lg font-semibold mb-3 flex items-center gap-2">
                  <div className="h-7 w-7 rounded-lg bg-destructive/10 flex items-center justify-center">
                    <AlertTriangle className="h-3.5 w-3.5 text-destructive" />
                  </div>
                  Departure Impact Overview
                </h3>

                <p className="text-xs text-muted-foreground mb-3">
                  Every regrettable departure triggers a cascade of costs and
                  disruption across the organisation.
                </p>

                <div className="grid grid-cols-2 gap-2 mb-3">
                  <div className="p-2.5 rounded-lg bg-muted/50 border border-border/30 text-center hover-elevate cursor-default">
                    <p
                      className="text-lg font-bold text-destructive tabular-nums"
                      data-testid="text-regrettable-count"
                    >
                      {Math.round(regrettableDepartures)}
                    </p>
                    <p className="text-[10px] text-muted-foreground leading-tight">
                      Est. regrettable departures/yr
                    </p>
                  </div>
                  <div className="p-2.5 rounded-lg bg-muted/50 border border-border/30 text-center hover-elevate cursor-default">
                    <p
                      className="text-lg font-bold text-destructive tabular-nums"
                      data-testid="text-cost-per-departure"
                    >
                      {formatCurrency(avgSalary * 0.75)}
                    </p>
                    <p className="text-[10px] text-muted-foreground leading-tight">
                      Avg. cost per departure
                    </p>
                  </div>
                </div>

                <div className="space-y-1.5 mb-3">
                  <h4 className="text-xs font-semibold uppercase tracking-wider text-muted-foreground flex items-center gap-1.5">
                    <DollarSign className="h-3 w-3" />
                    Direct Replacement Costs
                  </h4>
                  {regrettableDepartureCostFactors.map((item, index) => (
                    <div
                      key={index}
                      className="flex items-center justify-between text-xs py-1.5 border-b border-border/20 last:border-0"
                    >
                      <span className="text-muted-foreground">
                        {item.label}
                      </span>
                      <span className="font-medium text-foreground tabular-nums">
                        {item.pct}
                      </span>
                    </div>
                  ))}
                </div>

                <div className="mb-3">
                  <button
                    onClick={() => setShowRippleDetails(!showRippleDetails)}
                    className="w-full flex items-center justify-between gap-2 px-3 py-2.5 rounded-lg bg-destructive/5 border border-destructive/15 hover-elevate active-elevate-2 cursor-pointer transition-colors"
                    data-testid="button-toggle-ripple"
                    aria-expanded={showRippleDetails}
                    aria-controls="ripple-effects-content"
                  >
                    <span className="flex items-center gap-2">
                      <div className="h-6 w-6 rounded-md bg-destructive/10 flex items-center justify-center flex-shrink-0">
                        <HeartCrack className="h-3 w-3 text-destructive" />
                      </div>
                      <span className="text-xs font-semibold text-foreground">
                        Ripple Effects on Organisation
                      </span>
                    </span>
                    <span className="flex items-center gap-1.5">
                      <Badge
                        variant="secondary"
                        className="text-[9px] px-1.5 py-0"
                      >
                        4 impacts
                      </Badge>
                      <motion.span
                        animate={{ rotate: showRippleDetails ? 180 : 0 }}
                        transition={{ duration: 0.25 }}
                        className="flex items-center justify-center"
                      >
                        <ChevronDown className="h-5 w-5 text-destructive/70" />
                      </motion.span>
                    </span>
                  </button>

                  <AnimatePresence>
                    {showRippleDetails && (
                      <motion.div
                        id="ripple-effects-content"
                        initial={{ opacity: 0, height: 0 }}
                        animate={{ opacity: 1, height: "auto" }}
                        exit={{ opacity: 0, height: 0 }}
                        transition={{ duration: 0.3, ease: "easeInOut" }}
                        className="overflow-hidden"
                      >
                        <div className="space-y-1.5 pt-2">
                          {[
                            {
                              icon: Users,
                              iconColor: "text-muted-foreground",
                              title: "Team Pressure",
                              description:
                                "Remaining team members absorb 20-40% extra workload. Overtime increases by an avg. of 3.2 hrs/week per person.",
                              testId: "ripple-team-pressure",
                            },
                            {
                              icon: UserX,
                              iconColor: "text-muted-foreground",
                              title: "Contagion Risk",
                              description:
                                "1 departure increases flight risk of remaining peers by 25-35%. Teams lose trust, momentum, and institutional knowledge.",
                              testId: "ripple-contagion-risk",
                            },
                            {
                              icon: Briefcase,
                              iconColor: "text-muted-foreground",
                              title: "Client Impact",
                              description:
                                "Client-facing departures risk 15-20% of account revenue. Average relationship recovery takes 6-12 months.",
                              testId: "ripple-client-impact",
                            },
                            {
                              icon: Flame,
                              iconColor: "text-destructive",
                              title: "Manager & Executive Burnout",
                              description:
                                "76% of managers report burnout (Gallup). Senior leaders spend 40% of time on backfill. Each vacancy adds 15+ hrs of extra management overhead monthly.",
                              testId: "ripple-manager-burnout",
                            },
                          ].map((item, index) => (
                            <motion.div
                              key={item.testId}
                              initial={{ opacity: 0, x: -8 }}
                              animate={{ opacity: 1, x: 0 }}
                              transition={{
                                duration: 0.2,
                                delay: index * 0.06,
                              }}
                              className="flex items-start gap-2 p-2 rounded-md bg-muted/30 border border-border/20"
                              data-testid={item.testId}
                            >
                              <item.icon
                                className={`h-3.5 w-3.5 ${item.iconColor} mt-0.5 flex-shrink-0`}
                              />
                              <div>
                                <p className="text-xs font-medium">
                                  {item.title}
                                </p>
                                <p className="text-[10px] text-muted-foreground">
                                  {item.description}
                                </p>
                              </div>
                            </motion.div>
                          ))}
                        </div>
                      </motion.div>
                    )}
                  </AnimatePresence>
                </div>

                <div className="flex-1" />

                <div className="p-2.5 rounded-lg bg-primary/5 border border-primary/15">
                  <div className="flex items-start gap-2">
                    <Brain className="h-3.5 w-3.5 text-primary mt-0.5 flex-shrink-0" />
                    <p className="text-[11px] text-muted-foreground">
                      <span className="font-medium text-foreground">
                        Everperform identifies at-risk employees
                      </span>{" "}
                      using AI-powered signals before they decide to leave,
                      reducing regrettable departures by up to 40%.
                    </p>
                  </div>
                </div>

                <p className="text-[10px] text-muted-foreground/60 mt-2">
                  Sources: SHRM, Gallup, AHRI, Deloitte, Work Institute
                </p>
              </Card>
            </motion.div>
          </div>
        </div>

        <motion.div
          initial={{ opacity: 0, y: 15 }}
          whileInView={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.5 }}
          viewport={{ once: true }}
          className="text-center mt-10"
        >
          <Button asChild variant="outline" size="lg" data-testid="link-see-full-roi">
            <Link href="/roi">
              See Full ROI Business Case
              <ArrowRight className="ml-2 h-4 w-4" />
            </Link>
          </Button>
        </motion.div>
      </div>
    </section>
  );
}
