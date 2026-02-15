import { motion } from "framer-motion";
import { Navigation } from "@/components/navigation";
import { Footer } from "@/components/footer";
import { Button } from "@/components/ui/button";
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card";
import { Badge } from "@/components/ui/badge";
import { Tabs, TabsContent, TabsList, TabsTrigger } from "@/components/ui/tabs";
import { Link } from "wouter";
import { usePageMeta } from "@/hooks/use-page-meta";
import {
  TrendingUp,
  TrendingDown,
  Heart,
  Shield,
  Activity,
  BarChart3,
  AlertTriangle,
  Users,
  DollarSign,
  Clock,
  Building2,
  Truck,
  HardHat,
  Leaf,
  Brain,
  ArrowUpRight,
  ArrowDownRight,
  Minus,
  ExternalLink,
  Target,
  Zap,
  ChevronRight,
} from "lucide-react";

const performanceStats = [
  {
    label: "Labour Productivity",
    value: "-3.7%",
    change: "down",
    period: "2022-23",
    description: "Largest decline on record",
    source: "Productivity Commission",
  },
  {
    label: "20-Year Average Growth",
    value: "0.8%",
    change: "neutral",
    period: "Annual",
    description: "Long-term productivity growth rate",
    source: "Productivity Commission",
  },
  {
    label: "Hours Worked Change",
    value: "-2.7%",
    change: "down",
    period: "Per week",
    description: "51 minutes less per worker",
    source: "ABS",
  },
  {
    label: "Employment Growth",
    value: "+1.7%",
    change: "up",
    period: "2023-24",
    description: "Despite productivity decline",
    source: "ABS",
  },
];

const wellbeingStats = [
  {
    label: "Mental Health Claims",
    value: "17,600",
    change: "up",
    period: "2023-24",
    description: "12% of all serious claims",
    source: "Safe Work Australia",
  },
  {
    label: "10-Year Growth",
    value: "+161%",
    change: "up",
    period: "Since 2013-14",
    description: "Mental health claims increase",
    source: "Safe Work Australia",
  },
  {
    label: "Median Time Off",
    value: "37 weeks",
    change: "up",
    period: "Per claim",
    description: "5x longer than physical injuries",
    source: "Safe Work Australia",
  },
  {
    label: "Workers at High Risk",
    value: "38%",
    change: "up",
    period: "2024",
    description: "High mental health risk",
    source: "TELUS Health",
  },
];

const complianceStats = [
  {
    label: "Worker Fatalities",
    value: "188",
    change: "down",
    period: "2024",
    description: "1.3 per 100,000 workers",
    source: "Safe Work Australia",
  },
  {
    label: "Serious Claims",
    value: "146,700",
    change: "up",
    period: "2023-24",
    description: "400+ claims per day",
    source: "Safe Work Australia",
  },
  {
    label: "10-Year Claim Increase",
    value: "+34.5%",
    change: "up",
    period: "Since 2013-14",
    description: "37,600 more claims",
    source: "Safe Work Australia",
  },
  {
    label: "Economic Impact",
    value: "$28.6B",
    change: "neutral",
    period: "Annual",
    description: "Cost of workplace injuries",
    source: "Safe Work Australia",
  },
];

const everperformScores = {
  overall: { score: 71.75, change: 0.29, period: "1Y" },
  productivity: { score: 72.8, change: 0.13, trend: "stable" },
  wellbeing: { score: 69.5, change: 0.74, trend: "improving" },
  relationships: { score: 72.4, change: 0.18, trend: "stable" },
};

const categoryScores = [
  { name: "Fulfilment", score: 74.95, change: 0.12, color: "from-primary to-accent" },
  { name: "Flow", score: 72.79, change: 0.08, color: "from-primary/80 to-accent/80" },
  { name: "Connection", score: 72.45, change: 0.19, color: "from-primary to-primary/70" },
  { name: "Capacity", score: 71.53, change: -0.08, color: "from-accent to-accent/70" },
  { name: "Growth", score: 71.19, change: 0.56, color: "from-primary/70 to-primary" },
  { name: "Mindset", score: 69.72, change: 0.06, color: "from-destructive/80 to-destructive" },
  { name: "Energy", score: 67.77, change: 0.28, color: "from-accent/80 to-accent" },
];

const industryRisks = [
  { industry: "Agriculture, Forestry & Fishing", fatalities: 27, rate: 9.2, claims: "10.0/M hrs" },
  { industry: "Transport, Postal & Warehousing", fatalities: 51, rate: 3.8, claims: "High" },
  { industry: "Construction", fatalities: 45, rate: 3.2, claims: "High" },
  { industry: "Manufacturing", fatalities: 15, rate: 1.5, claims: "Moderate" },
  { industry: "Healthcare & Social Assistance", fatalities: 8, rate: 0.4, claims: "High" },
];

const mentalHealthCauses = [
  { cause: "Harassment & Workplace Bullying", percentage: 33.2 },
  { cause: "Work Pressure", percentage: 24.2 },
  { cause: "Exposure to Violence", percentage: 15.7 },
  { cause: "Other Factors", percentage: 26.9 },
];

const trendInsights = [
  {
    title: "Productivity Crisis Deepens",
    type: "warning",
    description: "Australia recorded its largest productivity decline (-3.7%) in 2022-23. The capital-labour ratio fell 4.9% as employers failed to invest in tools and resources to support workforce growth.",
    recommendation: "Focus on technology adoption, upskilling programs, and workflow optimization to reverse the trend.",
  },
  {
    title: "Mental Health Claims Surge",
    type: "critical",
    description: "Mental health claims increased 161% over the past decade and now represent the costliest category of workplace injury. Claims take 5x longer to resolve and cost 4x more than physical injuries.",
    recommendation: "Implement proactive psychosocial risk management, leadership training, and employee assistance programs.",
  },
  {
    title: "Wellbeing Scores Improving",
    type: "positive",
    description: "Everperform data shows wellbeing scores trending upward (+0.74% YoY) as organizations invest in mental health initiatives and flexible work arrangements.",
    recommendation: "Continue wellbeing investments. Focus on Energy (67.77) and Mindset (69.72) as areas for improvement.",
  },
  {
    title: "Vehicle Safety Critical",
    type: "warning",
    description: "42% of all worker fatalities in 2024 involved vehicles. Transport, construction, and agriculture account for 62% of all workplace deaths.",
    recommendation: "Strengthen vehicle safety protocols, driver training, and fatigue management systems.",
  },
];

function StatCard({ stat, icon: Icon }: { stat: typeof performanceStats[0]; icon: React.ElementType }) {
  return (
    <Card className="hover-elevate shadow-soft transition-default glass-card" data-testid={`stat-card-${stat.label.toLowerCase().replace(/\s+/g, '-')}`}>
      <CardContent className="p-4">
        <div className="flex items-start justify-between mb-2">
          <div className="w-10 h-10 rounded-lg bg-primary/10 glass-badge flex items-center justify-center">
            <Icon className="w-5 h-5 text-primary" />
          </div>
          <Badge variant="outline" className="text-xs">
            {stat.period}
          </Badge>
        </div>
        <div className="flex items-baseline gap-2 mb-1">
          <span className="text-2xl font-bold">{stat.value}</span>
          {stat.change === "up" && <ArrowUpRight className="w-4 h-4 text-destructive" />}
          {stat.change === "down" && <ArrowDownRight className="w-4 h-4 text-accent" />}
          {stat.change === "neutral" && <Minus className="w-4 h-4 text-muted-foreground" />}
        </div>
        <p className="text-sm font-medium mb-1">{stat.label}</p>
        <p className="text-xs text-muted-foreground">{stat.description}</p>
        <p className="text-xs text-muted-foreground mt-2">Source: {stat.source}</p>
      </CardContent>
    </Card>
  );
}

export default function IndustryBenchmarks() {
  usePageMeta({
    title: "Industry Benchmarks - Australian Workforce Statistics | Everperform",
    description: "Comprehensive Australian industry benchmarks for performance, wellbeing, and compliance. Real data from ABS, Safe Work Australia, and Everperform analytics.",
    canonical: "https://everperform.com/industry-benchmarks",
  });

  return (
    <div className="min-h-screen bg-background pt-16">
      <Navigation />

      {/* Hero Section */}
      <section className="relative py-16 lg:py-24 overflow-hidden">
        <div className="absolute inset-0 bg-gradient-to-br from-primary/5 via-accent/5 to-background" />
        <div className="absolute top-20 left-10 w-72 h-72 bg-primary/10 rounded-full blur-3xl animate-pulse" />
        <div className="absolute bottom-20 right-10 w-96 h-96 bg-accent/10 rounded-full blur-3xl animate-pulse" />

        <div className="container relative px-4 md:px-6">
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.5 }}
            className="max-w-4xl mx-auto text-center"
          >
            <Badge variant="outline" className="mb-4 border-primary/50" data-testid="badge-hero">
              Australian Workforce Intelligence
            </Badge>
            <h1 className="text-4xl md:text-5xl lg:text-6xl font-bold tracking-tight mb-6">
              <span className="gradient-text">Industry Benchmarks</span>
            </h1>
            <p className="text-xl text-muted-foreground mb-8 max-w-2xl mx-auto">
              Real-time Australian statistics on workforce performance, wellbeing, and compliance 
              enhanced with Everperform's proprietary analytics.
            </p>
            <div className="flex flex-wrap gap-2 justify-center">
              <Badge className="bg-primary/10 text-primary hover:bg-primary/20">ABS Data</Badge>
              <Badge className="bg-primary/10 text-primary hover:bg-primary/20">Safe Work Australia</Badge>
              <Badge className="bg-primary/10 text-primary hover:bg-primary/20">Productivity Commission</Badge>
              <Badge className="bg-primary/10 text-primary hover:bg-primary/20">Everperform Hub</Badge>
            </div>
          </motion.div>
        </div>
      </section>

      {/* Everperform Score Overview */}
      <section className="py-12 bg-gradient-to-br from-primary/5 via-transparent to-accent/5">
        <div className="container px-4 md:px-6">
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            className="mb-8"
          >
            <div className="flex items-center gap-2 mb-2">
              <h2 className="text-2xl font-bold">Everperform EP Score</h2>
              <Badge className="bg-gradient-to-r from-primary to-accent text-white">Live</Badge>
            </div>
            <p className="text-muted-foreground">
              Real-time workforce intelligence from{" "}
              <a 
                href="https://hub.everperform.com" 
                target="_blank" 
                rel="noopener noreferrer" 
                className="text-primary hover:underline inline-flex items-center gap-1"
              >
                hub.everperform.com <ExternalLink className="w-3 h-3" />
              </a>
            </p>
          </motion.div>

          <div className="grid md:grid-cols-4 gap-4 mb-8">
            <motion.div
              initial={{ opacity: 0, scale: 0.95 }}
              whileInView={{ opacity: 1, scale: 1 }}
              viewport={{ once: true }}
            >
              <Card className="relative overflow-hidden border-2 border-primary/20 glass-card-elevated">
                <div className="absolute inset-0 bg-gradient-to-br from-primary/10 to-accent/10" />
                <CardContent className="relative p-6 text-center">
                  <p className="text-sm text-muted-foreground mb-1">Overall EP Score</p>
                  <p className="text-4xl font-bold gradient-text">{everperformScores.overall.score}</p>
                  <p className="text-sm text-accent flex items-center justify-center gap-1 mt-1">
                    <TrendingUp className="w-3 h-3" />
                    +{everperformScores.overall.change}% YoY
                  </p>
                </CardContent>
              </Card>
            </motion.div>

            <motion.div
              initial={{ opacity: 0, scale: 0.95 }}
              whileInView={{ opacity: 1, scale: 1 }}
              viewport={{ once: true }}
              transition={{ delay: 0.1 }}
            >
              <Card className="h-full glass-card">
                <CardContent className="p-6 text-center">
                  <Activity className="w-6 h-6 text-primary mx-auto mb-2" />
                  <p className="text-sm text-muted-foreground mb-1">Productivity</p>
                  <p className="text-2xl font-bold">{everperformScores.productivity.score}</p>
                  <Badge variant="outline" className="text-xs mt-1">Stable</Badge>
                </CardContent>
              </Card>
            </motion.div>

            <motion.div
              initial={{ opacity: 0, scale: 0.95 }}
              whileInView={{ opacity: 1, scale: 1 }}
              viewport={{ once: true }}
              transition={{ delay: 0.2 }}
            >
              <Card className="h-full glass-card">
                <CardContent className="p-6 text-center">
                  <Heart className="w-6 h-6 text-accent mx-auto mb-2" />
                  <p className="text-sm text-muted-foreground mb-1">Wellbeing</p>
                  <p className="text-2xl font-bold">{everperformScores.wellbeing.score}</p>
                  <Badge className="text-xs mt-1 bg-accent/10 text-accent">Improving</Badge>
                </CardContent>
              </Card>
            </motion.div>

            <motion.div
              initial={{ opacity: 0, scale: 0.95 }}
              whileInView={{ opacity: 1, scale: 1 }}
              viewport={{ once: true }}
              transition={{ delay: 0.3 }}
            >
              <Card className="h-full glass-card">
                <CardContent className="p-6 text-center">
                  <Users className="w-6 h-6 text-primary mx-auto mb-2" />
                  <p className="text-sm text-muted-foreground mb-1">Relationships</p>
                  <p className="text-2xl font-bold">{everperformScores.relationships.score}</p>
                  <Badge variant="outline" className="text-xs mt-1">Stable</Badge>
                </CardContent>
              </Card>
            </motion.div>
          </div>

          {/* Category Scores */}
          <div className="grid sm:grid-cols-2 lg:grid-cols-4 xl:grid-cols-7 gap-3">
            {categoryScores.map((category, index) => (
              <motion.div
                key={category.name}
                initial={{ opacity: 0, y: 10 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ delay: index * 0.05 }}
              >
                <Card className="hover-elevate glass-card">
                  <CardContent className="p-3 text-center">
                    <div className={`w-8 h-8 rounded-full bg-gradient-to-br ${category.color} mx-auto mb-2 flex items-center justify-center`}>
                      <span className="text-xs font-bold text-white">{Math.round(category.score)}</span>
                    </div>
                    <p className="text-xs font-medium">{category.name}</p>
                    <p className={`text-xs ${category.change >= 0 ? 'text-accent' : 'text-destructive'}`}>
                      {category.change >= 0 ? '+' : ''}{category.change}%
                    </p>
                  </CardContent>
                </Card>
              </motion.div>
            ))}
          </div>
        </div>
      </section>

      {/* Australian Statistics Tabs */}
      <section className="py-16">
        <div className="container px-4 md:px-6">
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            className="text-center mb-12"
          >
            <h2 className="text-3xl md:text-4xl font-bold mb-4">
              Australian <span className="gradient-text">Workforce Statistics</span>
            </h2>
            <p className="text-lg text-muted-foreground max-w-2xl mx-auto">
              Official data from Australian government sources, updated 2024
            </p>
          </motion.div>

          <Tabs defaultValue="performance" className="w-full">
            <TabsList className="grid w-full max-w-lg mx-auto grid-cols-3 mb-8" data-testid="tabs-statistics">
              <TabsTrigger value="performance" className="gap-2" data-testid="tab-performance">
                <Activity className="w-4 h-4" />
                Performance
              </TabsTrigger>
              <TabsTrigger value="wellbeing" className="gap-2" data-testid="tab-wellbeing">
                <Heart className="w-4 h-4" />
                Wellbeing
              </TabsTrigger>
              <TabsTrigger value="compliance" className="gap-2" data-testid="tab-compliance">
                <Shield className="w-4 h-4" />
                Compliance
              </TabsTrigger>
            </TabsList>

            <TabsContent value="performance">
              <div className="grid sm:grid-cols-2 lg:grid-cols-4 gap-4">
                {performanceStats.map((stat, index) => (
                  <motion.div
                    key={stat.label}
                    initial={{ opacity: 0, y: 20 }}
                    whileInView={{ opacity: 1, y: 0 }}
                    viewport={{ once: true }}
                    transition={{ delay: index * 0.1 }}
                  >
                    <StatCard stat={stat} icon={TrendingUp} />
                  </motion.div>
                ))}
              </div>
            </TabsContent>

            <TabsContent value="wellbeing">
              <div className="grid sm:grid-cols-2 lg:grid-cols-4 gap-4">
                {wellbeingStats.map((stat, index) => (
                  <motion.div
                    key={stat.label}
                    initial={{ opacity: 0, y: 20 }}
                    whileInView={{ opacity: 1, y: 0 }}
                    viewport={{ once: true }}
                    transition={{ delay: index * 0.1 }}
                  >
                    <StatCard stat={stat} icon={Brain} />
                  </motion.div>
                ))}
              </div>
            </TabsContent>

            <TabsContent value="compliance">
              <div className="grid sm:grid-cols-2 lg:grid-cols-4 gap-4">
                {complianceStats.map((stat, index) => (
                  <motion.div
                    key={stat.label}
                    initial={{ opacity: 0, y: 20 }}
                    whileInView={{ opacity: 1, y: 0 }}
                    viewport={{ once: true }}
                    transition={{ delay: index * 0.1 }}
                  >
                    <StatCard stat={stat} icon={Shield} />
                  </motion.div>
                ))}
              </div>
            </TabsContent>
          </Tabs>
        </div>
      </section>

      {/* Industry Risk Breakdown */}
      <section className="py-16 bg-gradient-to-br from-primary/5 via-transparent to-accent/5">
        <div className="container px-4 md:px-6">
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            className="mb-8"
          >
            <h2 className="text-2xl font-bold mb-2">Industry Risk Profile</h2>
            <p className="text-muted-foreground">
              Fatality rates and serious claims by industry sector (2024)
            </p>
          </motion.div>

          <div className="grid lg:grid-cols-2 gap-8">
            <motion.div
              initial={{ opacity: 0, x: -20 }}
              whileInView={{ opacity: 1, x: 0 }}
              viewport={{ once: true }}
            >
              <Card className="glass-card">
                <CardHeader>
                  <CardTitle className="text-lg flex items-center gap-2">
                    <AlertTriangle className="w-5 h-5 text-destructive" />
                    High-Risk Industries
                  </CardTitle>
                  <CardDescription>Fatality rates per 100,000 workers</CardDescription>
                </CardHeader>
                <CardContent>
                  <div className="space-y-4">
                    {industryRisks.map((industry, index) => (
                      <div key={industry.industry} className="flex items-center gap-3">
                        <div className="w-8 h-8 rounded-lg bg-muted flex items-center justify-center shrink-0">
                          {index === 0 && <Leaf className="w-4 h-4 text-accent" />}
                          {index === 1 && <Truck className="w-4 h-4 text-primary" />}
                          {index === 2 && <HardHat className="w-4 h-4 text-primary" />}
                          {index === 3 && <Building2 className="w-4 h-4 text-muted-foreground" />}
                          {index === 4 && <Heart className="w-4 h-4 text-destructive" />}
                        </div>
                        <div className="flex-1 min-w-0">
                          <p className="text-sm font-medium truncate">{industry.industry}</p>
                          <div className="w-full bg-muted rounded-full h-2 mt-1">
                            <div 
                              className="bg-gradient-to-r from-primary to-destructive h-2 rounded-full"
                              style={{ width: `${(industry.rate / 10) * 100}%` }}
                            />
                          </div>
                        </div>
                        <div className="text-right shrink-0">
                          <p className="text-sm font-bold">{industry.fatalities}</p>
                          <p className="text-xs text-muted-foreground">{industry.rate}/100k</p>
                        </div>
                      </div>
                    ))}
                  </div>
                </CardContent>
              </Card>
            </motion.div>

            <motion.div
              initial={{ opacity: 0, x: 20 }}
              whileInView={{ opacity: 1, x: 0 }}
              viewport={{ once: true }}
            >
              <Card className="glass-card">
                <CardHeader>
                  <CardTitle className="text-lg flex items-center gap-2">
                    <Brain className="w-5 h-5 text-primary" />
                    Mental Health Claim Causes
                  </CardTitle>
                  <CardDescription>Primary drivers of psychological injury claims</CardDescription>
                </CardHeader>
                <CardContent>
                  <div className="space-y-4">
                    {mentalHealthCauses.map((cause, index) => (
                      <div key={cause.cause}>
                        <div className="flex justify-between mb-1">
                          <span className="text-sm">{cause.cause}</span>
                          <span className="text-sm font-bold">{cause.percentage}%</span>
                        </div>
                        <div className="w-full bg-muted rounded-full h-3">
                          <div 
                            className={`h-3 rounded-full ${
                              index === 0 ? 'bg-destructive' : 
                              index === 1 ? 'bg-primary' : 
                              index === 2 ? 'bg-accent' : 'bg-muted-foreground'
                            }`}
                            style={{ width: `${cause.percentage}%` }}
                          />
                        </div>
                      </div>
                    ))}
                  </div>
                  <div className="mt-4 p-3 rounded-lg bg-destructive/10 border border-destructive/20">
                    <p className="text-sm text-destructive">
                      <strong>57.4%</strong> of mental health claims are directly linked to 
                      workplace bullying, harassment, and excessive work pressure.
                    </p>
                  </div>
                </CardContent>
              </Card>
            </motion.div>
          </div>
        </div>
      </section>

      {/* Trend Insights */}
      <section className="py-16">
        <div className="container px-4 md:px-6">
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            className="text-center mb-12"
          >
            <h2 className="text-3xl md:text-4xl font-bold mb-4">
              Everperform <span className="gradient-text">Trend Insights</span>
            </h2>
            <p className="text-lg text-muted-foreground max-w-2xl mx-auto">
              AI-powered analysis combining Australian statistics with Everperform data
            </p>
          </motion.div>

          <div className="grid md:grid-cols-2 gap-6 max-w-5xl mx-auto">
            {trendInsights.map((insight, index) => (
              <motion.div
                key={insight.title}
                initial={{ opacity: 0, y: 20 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ delay: index * 0.1 }}
              >
                <Card className={`h-full border-l-4 glass-card ${
                  insight.type === 'critical' ? 'border-l-destructive' :
                  insight.type === 'warning' ? 'border-l-[hsl(var(--chart-4))]' :
                  'border-l-accent'
                }`}>
                  <CardHeader>
                    <div className="flex items-start justify-between">
                      <CardTitle className="text-lg">{insight.title}</CardTitle>
                      <Badge className={`${
                        insight.type === 'critical' ? 'bg-destructive/10 text-destructive' :
                        insight.type === 'warning' ? 'bg-primary/10 text-primary' :
                        'bg-accent/10 text-accent'
                      }`}>
                        {insight.type === 'critical' ? 'Critical' : 
                         insight.type === 'warning' ? 'Warning' : 'Positive'}
                      </Badge>
                    </div>
                  </CardHeader>
                  <CardContent className="space-y-3">
                    <p className="text-sm text-muted-foreground">{insight.description}</p>
                    <div className="p-3 rounded-lg bg-primary/5 border border-primary/10">
                      <p className="text-sm flex items-start gap-2">
                        <Target className="w-4 h-4 text-primary mt-0.5 shrink-0" />
                        <span><strong>Recommendation:</strong> {insight.recommendation}</span>
                      </p>
                    </div>
                  </CardContent>
                </Card>
              </motion.div>
            ))}
          </div>
        </div>
      </section>

      {/* Key Takeaways */}
      <section className="py-16 bg-gradient-to-br from-primary/5 via-transparent to-accent/5">
        <div className="container px-4 md:px-6">
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
          >
            <Card className="relative overflow-hidden glass-card-elevated">
              <div className="absolute inset-0 bg-gradient-to-br from-primary/5 via-accent/5 to-transparent" />
              <CardContent className="relative p-8">
                <h2 className="text-2xl font-bold mb-6">Summary: The State of Australian Workplaces</h2>
                <div className="grid md:grid-cols-3 gap-6">
                  <div className="space-y-3">
                    <div className="flex items-center gap-2">
                      <div className="w-8 h-8 rounded-full bg-destructive/10 flex items-center justify-center">
                        <TrendingDown className="w-4 h-4 text-destructive" />
                      </div>
                      <h3 className="font-semibold">Performance Crisis</h3>
                    </div>
                    <p className="text-sm text-muted-foreground">
                      Labour productivity fell 3.7% in 2022-23, the largest decline on record. 
                      Workers are putting in more hours but generating less output, partly due 
                      to underinvestment in capital and rapid growth in less productive sectors.
                    </p>
                  </div>
                  <div className="space-y-3">
                    <div className="flex items-center gap-2">
                      <div className="w-8 h-8 rounded-full bg-primary/10 flex items-center justify-center">
                        <Brain className="w-4 h-4 text-primary" />
                      </div>
                      <h3 className="font-semibold">Wellbeing Emergency</h3>
                    </div>
                    <p className="text-sm text-muted-foreground">
                      Mental health claims have surged 161% over 10 years. These claims take 5x 
                      longer to resolve and cost 4x more than physical injuries. 38% of workers 
                      are at high mental health risk.
                    </p>
                  </div>
                  <div className="space-y-3">
                    <div className="flex items-center gap-2">
                      <div className="w-8 h-8 rounded-full bg-accent/10 flex items-center justify-center">
                        <DollarSign className="w-4 h-4 text-accent" />
                      </div>
                      <h3 className="font-semibold">Economic Impact</h3>
                    </div>
                    <p className="text-sm text-muted-foreground">
                      Workplace injuries cost Australia $28.6B annually. Eliminating these would 
                      create 185,500 jobs and increase wages by 1.3%. Proactive investment in 
                      safety pays significant dividends.
                    </p>
                  </div>
                </div>
              </CardContent>
            </Card>
          </motion.div>
        </div>
      </section>

      {/* CTA Section */}
      <section className="py-16">
        <div className="container px-4 md:px-6">
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            className="max-w-4xl mx-auto text-center"
          >
            <Card className="relative overflow-hidden border-0 bg-gradient-to-br from-primary/10 via-accent/10 to-primary/5">
              <CardContent className="p-8 md:p-12">
                <Zap className="w-12 h-12 text-primary mx-auto mb-4" />
                <h2 className="text-3xl md:text-4xl font-bold mb-4">
                  Get Your <span className="gradient-text">EP Score</span>
                </h2>
                <p className="text-lg text-muted-foreground mb-8 max-w-2xl mx-auto">
                  See how your organization compares to industry benchmarks. Get personalized 
                  insights and recommendations to improve performance, wellbeing, and compliance.
                </p>
                <div className="flex flex-col sm:flex-row gap-4 justify-center">
                  <Link href="/demo">
                    <Button size="lg" className="gap-2" data-testid="button-cta-demo">
                      Get Started
                      <ChevronRight className="w-4 h-4" />
                    </Button>
                  </Link>
                  <a href="https://hub.everperform.com" target="_blank" rel="noopener noreferrer">
                    <Button size="lg" variant="outline" className="gap-2" data-testid="button-cta-hub">
                      <ExternalLink className="w-4 h-4" />
                      Visit Everperform Hub
                    </Button>
                  </a>
                </div>
              </CardContent>
            </Card>
          </motion.div>
        </div>
      </section>

      {/* Data Sources */}
      <section className="py-8 border-t">
        <div className="container px-4 md:px-6">
          <div className="text-center text-sm text-muted-foreground">
            <p className="mb-2">Data Sources:</p>
            <div className="flex flex-wrap gap-4 justify-center">
              <a href="https://www.abs.gov.au" target="_blank" rel="noopener noreferrer" className="hover:text-primary">
                Australian Bureau of Statistics
              </a>
              <span>|</span>
              <a href="https://www.safeworkaustralia.gov.au" target="_blank" rel="noopener noreferrer" className="hover:text-primary">
                Safe Work Australia
              </a>
              <span>|</span>
              <a href="https://www.pc.gov.au" target="_blank" rel="noopener noreferrer" className="hover:text-primary">
                Productivity Commission
              </a>
              <span>|</span>
              <a href="https://hub.everperform.com" target="_blank" rel="noopener noreferrer" className="hover:text-primary">
                Everperform Hub
              </a>
            </div>
          </div>
        </div>
      </section>

      <Footer />
    </div>
  );
}
