import { useState } from "react";
import { motion } from "framer-motion";
import { Badge } from "@/components/ui/badge";
import { Button } from "@/components/ui/button";
import { Card } from "@/components/ui/card";
import { Label } from "@/components/ui/label";
import { Slider } from "@/components/ui/slider";
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from "@/components/ui/select";
import { Calculator, TrendingUp, DollarSign, Users, Clock, ArrowRight } from "lucide-react";
import { Link } from "wouter";

export function ROICalculator() {
  const [employees, setEmployees] = useState(100);
  const [avgSalary, setAvgSalary] = useState(80000);
  const [industry, setIndustry] = useState("technology");
  
  // ROI calculations based on industry benchmarks
  const turnoverRate = industry === "technology" ? 0.15 : industry === "healthcare" ? 0.18 : 0.12;
  const absenteeismCost = employees * avgSalary * 0.02; // 2% of salary lost to absenteeism
  const presenteeismCost = employees * avgSalary * 0.04; // 4% of salary lost to presenteeism
  const turnoverCost = employees * turnoverRate * avgSalary * 0.5; // 50% of salary for replacement
  
  const totalCurrentCost = absenteeismCost + presenteeismCost + turnoverCost;
  
  // Everperform impact (conservative estimates)
  const absenteeismReduction = 0.25;
  const presenteeismReduction = 0.30;
  const turnoverReduction = 0.32;
  
  const absenteeismSavings = absenteeismCost * absenteeismReduction;
  const presenteeismSavings = presenteeismCost * presenteeismReduction;
  const turnoverSavings = turnoverCost * turnoverReduction;
  
  const totalSavings = absenteeismSavings + presenteeismSavings + turnoverSavings;
  const platformCost = employees * 15 * 12; // $15/employee/month
  const netROI = totalSavings - platformCost;
  const roiMultiple = netROI > 0 ? (totalSavings / platformCost).toFixed(1) : 0;
  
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
              <Card className="p-6 md:p-8 shadow-soft">
                <h3 className="text-xl font-semibold mb-6">Your Organisation</h3>
                
                <div className="space-y-8">
                  <div>
                    <div className="flex justify-between mb-3">
                      <Label>Number of Employees</Label>
                      <span className="text-sm font-medium text-primary">{employees}</span>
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
                      <span className="text-sm font-medium text-primary">{formatCurrency(avgSalary)}</span>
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
                
                <div className="mt-8 p-4 rounded-lg bg-muted/50 border">
                  <h4 className="text-sm font-medium mb-3">Current Hidden Costs</h4>
                  <div className="space-y-2 text-sm">
                    <div className="flex justify-between">
                      <span className="text-muted-foreground">Absenteeism costs</span>
                      <span>{formatCurrency(absenteeismCost)}</span>
                    </div>
                    <div className="flex justify-between">
                      <span className="text-muted-foreground">Presenteeism costs</span>
                      <span>{formatCurrency(presenteeismCost)}</span>
                    </div>
                    <div className="flex justify-between">
                      <span className="text-muted-foreground">Turnover costs</span>
                      <span>{formatCurrency(turnoverCost)}</span>
                    </div>
                    <div className="flex justify-between pt-2 border-t font-medium">
                      <span>Total annual cost</span>
                      <span className="text-destructive">{formatCurrency(totalCurrentCost)}</span>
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
              <Card className="p-6 md:p-8 bg-gradient-to-br from-primary/5 to-accent/5 border-primary/20">
                <h3 className="text-xl font-semibold mb-6">Your Everperform ROI</h3>
                
                {/* Main ROI Metric */}
                <div className="text-center p-6 rounded-xl bg-card mb-6">
                  <div className="flex items-center justify-center gap-2 mb-2">
                    <TrendingUp className="h-5 w-5 text-primary" />
                    <span className="text-sm text-muted-foreground">ROI Multiple</span>
                  </div>
                  <div className="text-5xl md:text-6xl font-bold gradient-text mb-2">
                    {roiMultiple}×
                  </div>
                  <p className="text-sm text-muted-foreground">
                    Return on investment
                  </p>
                </div>
                
                {/* Savings Breakdown */}
                <div className="space-y-4 mb-6">
                  <div className="flex items-center justify-between p-3 rounded-lg bg-card">
                    <div className="flex items-center gap-3">
                      <div className="h-10 w-10 rounded-lg bg-green-500/10 flex items-center justify-center">
                        <Users className="h-5 w-5 text-green-500" />
                      </div>
                      <div>
                        <p className="text-sm font-medium">Reduced Absenteeism</p>
                        <p className="text-xs text-muted-foreground">25% reduction</p>
                      </div>
                    </div>
                    <span className="font-semibold text-green-500">+{formatCurrency(absenteeismSavings)}</span>
                  </div>
                  
                  <div className="flex items-center justify-between p-3 rounded-lg bg-card">
                    <div className="flex items-center gap-3">
                      <div className="h-10 w-10 rounded-lg bg-accent/10 flex items-center justify-center">
                        <Clock className="h-5 w-5 text-accent" />
                      </div>
                      <div>
                        <p className="text-sm font-medium">Reduced Presenteeism</p>
                        <p className="text-xs text-muted-foreground">30% reduction</p>
                      </div>
                    </div>
                    <span className="font-semibold text-accent">+{formatCurrency(presenteeismSavings)}</span>
                  </div>
                  
                  <div className="flex items-center justify-between p-3 rounded-lg bg-card">
                    <div className="flex items-center gap-3">
                      <div className="h-10 w-10 rounded-lg bg-primary/10 flex items-center justify-center">
                        <DollarSign className="h-5 w-5 text-primary" />
                      </div>
                      <div>
                        <p className="text-sm font-medium">Reduced Turnover</p>
                        <p className="text-xs text-muted-foreground">32% reduction</p>
                      </div>
                    </div>
                    <span className="font-semibold text-primary">+{formatCurrency(turnoverSavings)}</span>
                  </div>
                </div>
                
                {/* Total */}
                <div className="p-4 rounded-xl bg-primary/10 border border-primary/20 mb-6">
                  <div className="flex justify-between items-center">
                    <div>
                      <p className="text-sm text-muted-foreground">Net Annual Savings</p>
                      <p className="text-3xl font-bold text-green-500">{formatCurrency(netROI)}</p>
                    </div>
                    <div className="text-right">
                      <p className="text-sm text-muted-foreground">Platform Cost</p>
                      <p className="text-lg font-medium">{formatCurrency(platformCost)}/yr</p>
                    </div>
                  </div>
                </div>
                
                <Link href="/demo">
                  <Button className="w-full gap-2" size="lg" data-testid="button-get-custom-analysis">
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
