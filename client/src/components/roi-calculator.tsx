import { useState, useEffect } from "react";
import { motion, useSpring, useTransform } from "framer-motion";
import { Badge } from "@/components/ui/badge";
import { Button } from "@/components/ui/button";
import { Card } from "@/components/ui/card";
import { Label } from "@/components/ui/label";
import { Slider } from "@/components/ui/slider";
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from "@/components/ui/select";
import { Calculator, TrendingUp, DollarSign, Users, Clock, ArrowRight, Sparkles } from "lucide-react";
import { Link } from "wouter";

function AnimatedNumber({ value, prefix = "", suffix = "" }: { value: number; prefix?: string; suffix?: string }) {
  const spring = useSpring(value, { stiffness: 100, damping: 30 });
  const display = useTransform(spring, (current) => 
    `${prefix}${Math.round(current).toLocaleString('en-AU')}${suffix}`
  );
  
  useEffect(() => {
    spring.set(value);
  }, [spring, value]);
  
  return <motion.span>{display}</motion.span>;
}

function CircularGauge({ value, maxValue = 15 }: { value: number; maxValue?: number }) {
  const percentage = Math.min((value / maxValue) * 100, 100);
  const circumference = 2 * Math.PI * 80;
  const strokeDashoffset = circumference - (percentage / 100) * circumference;
  
  return (
    <div className="relative w-48 h-48 mx-auto">
      <svg className="w-full h-full transform -rotate-90" viewBox="0 0 180 180">
        <defs>
          <linearGradient id="gaugeGradient" x1="0%" y1="0%" x2="100%" y2="100%">
            <stop offset="0%" stopColor="#3831FA" />
            <stop offset="50%" stopColor="#5B55FB" />
            <stop offset="100%" stopColor="#10b981" />
          </linearGradient>
        </defs>
        <circle
          cx="90"
          cy="90"
          r="80"
          fill="none"
          stroke="currentColor"
          strokeWidth="12"
          className="text-muted/20"
        />
        <motion.circle
          cx="90"
          cy="90"
          r="80"
          fill="none"
          stroke="url(#gaugeGradient)"
          strokeWidth="12"
          strokeLinecap="round"
          strokeDasharray={circumference}
          initial={{ strokeDashoffset: circumference }}
          animate={{ strokeDashoffset }}
          transition={{ duration: 1, ease: "easeOut" }}
        />
      </svg>
      <div className="absolute inset-0 flex flex-col items-center justify-center">
        <span className="text-xs text-muted-foreground uppercase tracking-wider">ROI</span>
        <div className="text-4xl md:text-5xl font-bold gradient-text">
          <AnimatedNumber value={parseFloat(value.toFixed(1))} suffix="×" />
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
  color, 
  icon: Icon,
  delay = 0 
}: { 
  label: string; 
  subLabel: string;
  value: number; 
  maxValue: number; 
  color: string;
  icon: React.ElementType;
  delay?: number;
}) {
  const percentage = Math.min((value / maxValue) * 100, 100);
  
  const formatCurrency = (val: number) => {
    return new Intl.NumberFormat('en-AU', {
      style: 'currency',
      currency: 'AUD',
      minimumFractionDigits: 0,
      maximumFractionDigits: 0,
    }).format(val);
  };
  
  return (
    <div className="space-y-2">
      <div className="flex items-center justify-between">
        <div className="flex items-center gap-2">
          <div className={`h-8 w-8 rounded-lg ${color.replace('text-', 'bg-').replace('500', '500/10')} flex items-center justify-center`}>
            <Icon className={`h-4 w-4 ${color}`} />
          </div>
          <div>
            <p className="text-sm font-medium">{label}</p>
            <p className="text-xs text-muted-foreground">{subLabel}</p>
          </div>
        </div>
        <span className={`font-semibold ${color}`}>
          +<AnimatedNumber value={value} prefix="$" />
        </span>
      </div>
      <div className="h-2 bg-muted/30 rounded-full overflow-hidden">
        <motion.div
          className={`h-full rounded-full ${color.replace('text-', 'bg-')}`}
          initial={{ width: 0 }}
          animate={{ width: `${percentage}%` }}
          transition={{ duration: 0.8, delay, ease: "easeOut" }}
        />
      </div>
    </div>
  );
}

export function ROICalculator() {
  const [employees, setEmployees] = useState(100);
  const [avgSalary, setAvgSalary] = useState(80000);
  const [industry, setIndustry] = useState("technology");
  
  const turnoverRate = industry === "technology" ? 0.15 : industry === "healthcare" ? 0.18 : 0.12;
  const absenteeismCost = employees * avgSalary * 0.02;
  const presenteeismCost = employees * avgSalary * 0.04;
  const turnoverCost = employees * turnoverRate * avgSalary * 0.5;
  
  const totalCurrentCost = absenteeismCost + presenteeismCost + turnoverCost;
  
  const absenteeismReduction = 0.25;
  const presenteeismReduction = 0.30;
  const turnoverReduction = 0.32;
  
  const absenteeismSavings = absenteeismCost * absenteeismReduction;
  const presenteeismSavings = presenteeismCost * presenteeismReduction;
  const turnoverSavings = turnoverCost * turnoverReduction;
  
  const totalSavings = absenteeismSavings + presenteeismSavings + turnoverSavings;
  const platformCost = employees * 15 * 12;
  const netROI = totalSavings - platformCost;
  const roiMultiple = netROI > 0 ? totalSavings / platformCost : 0;
  
  const maxSaving = Math.max(absenteeismSavings, presenteeismSavings, turnoverSavings) * 1.2;
  
  const formatCurrency = (value: number) => {
    return new Intl.NumberFormat('en-AU', {
      style: 'currency',
      currency: 'AUD',
      minimumFractionDigits: 0,
      maximumFractionDigits: 0,
    }).format(value);
  };
  
  return (
    <section id="roi-calculator" className="py-20 md:py-28">
      <div className="container px-4 md:px-6">
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.6 }}
          viewport={{ once: true }}
          className="text-center mb-12"
        >
          <Badge variant="secondary" className="mb-4 gap-2">
            <Calculator className="h-3 w-3" />
            ROI Calculator
          </Badge>
          <h2 className="text-3xl md:text-4xl font-bold mb-4">
            Calculate Your Return on Investment
          </h2>
          <p className="text-lg text-muted-foreground max-w-2xl mx-auto">
            See how Everperform can transform people costs into measurable returns for your organisation.
          </p>
        </motion.div>
        
        <div className="max-w-5xl mx-auto">
          <div className="grid lg:grid-cols-2 gap-8">
            {/* Calculator Inputs */}
            <motion.div
              initial={{ opacity: 0, x: -20 }}
              whileInView={{ opacity: 1, x: 0 }}
              transition={{ duration: 0.5 }}
              viewport={{ once: true }}
            >
              <Card className="p-6 md:p-8 shadow-soft h-full">
                <h3 className="text-xl font-semibold mb-6 flex items-center gap-2">
                  <div className="h-8 w-8 rounded-lg bg-primary/10 flex items-center justify-center">
                    <Users className="h-4 w-4 text-primary" />
                  </div>
                  Your Organisation
                </h3>
                
                <div className="space-y-8">
                  <div>
                    <div className="flex justify-between mb-3">
                      <Label>Number of Employees</Label>
                      <span className="text-sm font-semibold text-primary tabular-nums">
                        <AnimatedNumber value={employees} />
                      </span>
                    </div>
                    <Slider
                      value={[employees]}
                      onValueChange={(value) => setEmployees(value[0])}
                      min={10}
                      max={5000}
                      step={10}
                      className="w-full"
                      data-testid="slider-employees"
                    />
                    <div className="flex justify-between text-xs text-muted-foreground mt-1">
                      <span>10</span>
                      <span>5,000+</span>
                    </div>
                  </div>
                  
                  <div>
                    <div className="flex justify-between mb-3">
                      <Label>Average Salary (AUD)</Label>
                      <span className="text-sm font-semibold text-primary tabular-nums">
                        <AnimatedNumber value={avgSalary} prefix="$" />
                      </span>
                    </div>
                    <Slider
                      value={[avgSalary]}
                      onValueChange={(value) => setAvgSalary(value[0])}
                      min={40000}
                      max={200000}
                      step={5000}
                      className="w-full"
                      data-testid="slider-salary"
                    />
                    <div className="flex justify-between text-xs text-muted-foreground mt-1">
                      <span>$40K</span>
                      <span>$200K</span>
                    </div>
                  </div>
                  
                  <div>
                    <Label className="mb-3 block">Industry</Label>
                    <Select value={industry} onValueChange={setIndustry}>
                      <SelectTrigger data-testid="select-industry">
                        <SelectValue />
                      </SelectTrigger>
                      <SelectContent>
                        <SelectItem value="technology">Technology</SelectItem>
                        <SelectItem value="healthcare">Healthcare</SelectItem>
                        <SelectItem value="financial">Financial Services</SelectItem>
                        <SelectItem value="professional">Professional Services</SelectItem>
                        <SelectItem value="manufacturing">Manufacturing</SelectItem>
                        <SelectItem value="retail">Retail</SelectItem>
                      </SelectContent>
                    </Select>
                  </div>
                </div>
                
                <div className="mt-8 p-4 rounded-lg bg-destructive/5 border border-destructive/20">
                  <h4 className="text-sm font-medium mb-3 flex items-center gap-2">
                    <TrendingUp className="h-4 w-4 text-destructive rotate-180" />
                    Current Hidden Costs
                  </h4>
                  <div className="space-y-2 text-sm">
                    <div className="flex justify-between">
                      <span className="text-muted-foreground">Absenteeism</span>
                      <span className="tabular-nums">{formatCurrency(absenteeismCost)}</span>
                    </div>
                    <div className="flex justify-between">
                      <span className="text-muted-foreground">Presenteeism</span>
                      <span className="tabular-nums">{formatCurrency(presenteeismCost)}</span>
                    </div>
                    <div className="flex justify-between">
                      <span className="text-muted-foreground">Turnover</span>
                      <span className="tabular-nums">{formatCurrency(turnoverCost)}</span>
                    </div>
                    <div className="flex justify-between pt-2 border-t border-destructive/20 font-semibold">
                      <span>Total annual cost</span>
                      <span className="text-destructive tabular-nums">{formatCurrency(totalCurrentCost)}</span>
                    </div>
                  </div>
                </div>
              </Card>
            </motion.div>
            
            {/* Results */}
            <motion.div
              initial={{ opacity: 0, x: 20 }}
              whileInView={{ opacity: 1, x: 0 }}
              transition={{ duration: 0.5, delay: 0.1 }}
              viewport={{ once: true }}
            >
              <Card className="p-6 md:p-8 bg-gradient-to-br from-primary/5 via-transparent to-accent/5 border-primary/20 h-full flex flex-col">
                <h3 className="text-xl font-semibold mb-6 flex items-center gap-2">
                  <div className="h-8 w-8 rounded-lg bg-primary/10 flex items-center justify-center">
                    <Sparkles className="h-4 w-4 text-primary" />
                  </div>
                  Your Everperform ROI
                </h3>
                
                {/* Circular ROI Gauge */}
                <div className="mb-6">
                  <CircularGauge value={roiMultiple} maxValue={15} />
                </div>
                
                {/* Savings Progress Bars */}
                <div className="space-y-5 mb-6 flex-1">
                  <SavingsBar
                    label="Reduced Absenteeism"
                    subLabel="25% reduction"
                    value={absenteeismSavings}
                    maxValue={maxSaving}
                    color="text-green-500"
                    icon={Users}
                    delay={0}
                  />
                  <SavingsBar
                    label="Reduced Presenteeism"
                    subLabel="30% reduction"
                    value={presenteeismSavings}
                    maxValue={maxSaving}
                    color="text-accent"
                    icon={Clock}
                    delay={0.1}
                  />
                  <SavingsBar
                    label="Reduced Turnover"
                    subLabel="32% reduction"
                    value={turnoverSavings}
                    maxValue={maxSaving}
                    color="text-primary"
                    icon={DollarSign}
                    delay={0.2}
                  />
                </div>
                
                {/* Total Summary */}
                <div className="p-4 rounded-xl bg-gradient-to-r from-green-500/10 to-primary/10 border border-green-500/20 mb-6">
                  <div className="flex justify-between items-center">
                    <div>
                      <p className="text-xs text-muted-foreground uppercase tracking-wider">Net Annual Savings</p>
                      <p className="text-2xl md:text-3xl font-bold text-green-500 tabular-nums">
                        <AnimatedNumber value={netROI} prefix="$" />
                      </p>
                    </div>
                    <div className="text-right">
                      <p className="text-xs text-muted-foreground uppercase tracking-wider">Platform Cost</p>
                      <p className="text-lg font-medium tabular-nums">{formatCurrency(platformCost)}/yr</p>
                    </div>
                  </div>
                </div>
                
                <Link href="/demo">
                  <Button className="w-full gap-2 rounded-full" size="lg" data-testid="button-get-custom-analysis">
                    Get Custom Analysis
                    <ArrowRight className="h-4 w-4" />
                  </Button>
                </Link>
                
                <p className="text-xs text-center text-muted-foreground mt-4">
                  Based on industry benchmarks. Actual results may vary.
                </p>
              </Card>
            </motion.div>
          </div>
        </div>
      </div>
    </section>
  );
}
