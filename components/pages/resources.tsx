"use client";

import Link from "next/link";
import { Navigation } from "@/components/navigation";
import { Footer } from "@/components/footer";
import { Button } from "@/components/ui/button";
import { Card } from "@/components/ui/card";
import { Badge } from "@/components/ui/badge";
import { Input } from "@/components/ui/input";
import { Tabs, TabsContent, TabsList, TabsTrigger } from "@/components/ui/tabs";
import { 
  FileText, 
  BookOpen, 
  Download, 
  ArrowRight, 
  Search,
  ExternalLink,
  Scale,
  Heart,
  TrendingUp,
  Shield,
  Globe,
  LayoutGrid
} from "lucide-react";
import { motion } from "framer-motion";
import { useState, useEffect, useRef } from "react";
import { apiRequest } from "@/lib/queryClient";
const placeholderImage = "/assets/image_1771553831984.png";
const imgEngagement = "/assets/stock_images/engagement_workplace.jpg";
const imgPerformance = "/assets/stock_images/performance_analytics.jpg";
const imgWellbeing = "/assets/stock_images/wellbeing_mental_health.jpg";
const imgCompliance = "/assets/stock_images/compliance_regulation.jpg";
const imgLeadership = "/assets/stock_images/leadership_strategy.jpg";
const imgSafety = "/assets/stock_images/workplace_safety.jpg";
const imgGovernment = "/assets/stock_images/government_policy.jpg";
const imgBurnout = "/assets/stock_images/burnout_stress.jpg";
const imgTeam = "/assets/stock_images/team_collaboration.jpg";
const imgFeedback = "/assets/stock_images/feedback_coaching.jpg";
const imgResearch = "/assets/stock_images/research_study.jpg";
const imgRetention = "/assets/stock_images/employee_retention.jpg";
const imgRisk = "/assets/stock_images/risk_management.jpg";
const imgCulture = "/assets/stock_images/workplace_culture.jpg";
const imgPerfPresentation = "/assets/stock_images/perf_presentation.jpg";
const imgPerfTeamwork = "/assets/stock_images/perf_teamwork.jpg";
const imgPerfDataReview = "/assets/stock_images/perf_data_review.jpg";
const imgPerfGoals = "/assets/stock_images/perf_goals.jpg";
const imgWellMeditation = "/assets/stock_images/well_meditation.jpg";
const imgWellHappyTeam = "/assets/stock_images/well_happy_team.jpg";
const imgWellFitness = "/assets/stock_images/well_fitness.jpg";
const imgWellSupport = "/assets/stock_images/well_support.jpg";
const imgCompLegal = "/assets/stock_images/comp_legal.jpg";
const imgCompInspection = "/assets/stock_images/comp_inspection.jpg";
const imgCompBoardroom = "/assets/stock_images/comp_boardroom.jpg";
const imgPolParliament = "/assets/stock_images/pol_parliament.jpg";
const imgPolLawBooks = "/assets/stock_images/pol_law_books.jpg";
const imgPolDocument = "/assets/stock_images/pol_document.jpg";
const imgGenBrainstorm = "/assets/stock_images/gen_brainstorm.jpg";
const imgGenFocusedWork = "/assets/stock_images/gen_focused_work.jpg";
const imgRemoteHybrid = "/assets/stock_images/remote_hybrid_work.jpg";
const imgMiddleMgmt = "/assets/stock_images/middle_management.jpg";
const imgChangeMgmt = "/assets/stock_images/change_management.jpg";
const imgQuietDisengage = "/assets/stock_images/quiet_disengagement.jpg";
const imgPositivePsych = "/assets/stock_images/positive_psychology.jpg";
const imgPolicyGov = "/assets/stock_images/policy_governance.jpg";
const imgDigitalWork = "/assets/stock_images/digital_workplace.jpg";
const imgPsychSupport = "/assets/stock_images/psychosocial_support.jpg";

type ResourceCategory = "performance" | "wellbeing" | "compliance" | "policy";
type ResourceType = "article" | "research" | "legislation" | "guide" | "government";
type Country = "AU" | "NZ" | "UK" | "CA" | "US";
type AustralianState = "Federal" | "NSW" | "VIC" | "QLD" | "WA" | "SA" | "TAS" | "ACT" | "NT";

interface Resource {
  id: number;
  title: string;
  description: string;
  url: string;
  source: string;
  category: ResourceCategory;
  type: ResourceType;
  tags: string[];
  country?: Country;
  state?: AustralianState;
}

const tagColors: Record<string, string> = {
  "Performance": "bg-primary/10 text-primary",
  "Productivity": "bg-primary/10 text-primary",
  "Goals": "bg-primary/10 text-primary",
  "Feedback": "bg-primary/10 text-primary",
  "Reviews": "bg-primary/10 text-primary",
  "Leadership": "bg-primary/10 text-primary",
  "Engagement": "bg-primary/10 text-primary",
  "Retention": "bg-accent/10 text-accent",
  "Analytics": "bg-primary/10 text-primary",
  "Wellbeing": "bg-accent/10 text-accent",
  "Mental Health": "bg-accent/10 text-accent",
  "Work-Life Balance": "bg-accent/10 text-accent",
  "Burnout": "bg-destructive/10 text-destructive",
  "Psychological Safety": "bg-accent/10 text-accent",
  "Employee Wellness": "bg-accent/10 text-accent",
  "Stress": "bg-destructive/10 text-destructive",
  "Compliance": "bg-destructive/10 text-destructive",
  "WHS": "bg-destructive/10 text-destructive",
  "Psychosocial Risk": "bg-destructive/10 text-destructive",
  "Regulations": "bg-muted text-muted-foreground",
  "Safety": "bg-destructive/10 text-destructive",
  "ISO Standards": "bg-muted text-muted-foreground",
  "Risk Management": "bg-destructive/10 text-destructive",
  "Legislation": "bg-muted text-muted-foreground",
  "Government": "bg-primary/10 text-primary",
  "Guidelines": "bg-accent/10 text-accent",
  "Policy": "bg-primary/10 text-primary",
  "Research": "bg-accent/10 text-accent",
  "HR Trends": "bg-primary/10 text-primary",
  "Quiet Cracking": "bg-destructive/10 text-destructive",
  "Remote Work": "bg-accent/10 text-accent",
  "Change Management": "bg-primary/10 text-primary",
  "People Risk": "bg-destructive/10 text-destructive",
  "Middle Management": "bg-primary/10 text-primary",
  "Hybrid Work": "bg-accent/10 text-accent",
  "HR Transformation": "bg-primary/10 text-primary",
  "Positive Psychology": "bg-accent/10 text-accent",
  "Social Inclusion": "bg-accent/10 text-accent",
  "Right to Disconnect": "bg-muted text-muted-foreground",
  "Workforce Resilience": "bg-accent/10 text-accent",
  "People Analytics": "bg-primary/10 text-primary",
  "Psychological Contract": "bg-accent/10 text-accent",
  "Return to Office": "bg-primary/10 text-primary",
};

const countries = [
  { id: "AU" as Country, label: "Australia" },
  { id: "NZ" as Country, label: "New Zealand" },
  { id: "UK" as Country, label: "United Kingdom" },
  { id: "CA" as Country, label: "Canada" },
  { id: "US" as Country, label: "United States" },
];

const australianStates = [
  { id: "Federal" as AustralianState, label: "Federal" },
  { id: "NSW" as AustralianState, label: "NSW" },
  { id: "VIC" as AustralianState, label: "VIC" },
  { id: "QLD" as AustralianState, label: "QLD" },
  { id: "WA" as AustralianState, label: "WA" },
  { id: "SA" as AustralianState, label: "SA" },
  { id: "TAS" as AustralianState, label: "TAS" },
  { id: "ACT" as AustralianState, label: "ACT" },
  { id: "NT" as AustralianState, label: "NT" },
];

const performanceResources: Resource[] = [
  {
    id: 1,
    title: "State of the Global Workplace 2024",
    description: "Gallup's definitive report: Only 23% of employees globally are engaged, costing $8.9 trillion in lost productivity. Essential reading for understanding workforce dynamics.",
    source: "Gallup",
    url: "https://www.gallup.com/workplace/349484/state-of-the-global-workplace.aspx",
    category: "performance",
    type: "research",
    tags: ["Engagement", "Research", "Productivity"],
  },
  {
    id: 2,
    title: "2025 Global Human Capital Trends",
    description: "Deloitte's comprehensive report on turning tensions into triumphs. Explores work, workforce, and organizational culture dimensions for navigating uncertainty.",
    source: "Deloitte",
    url: "https://www.deloitte.com/global/en/issues/work/content/global-human-capital-trends.html",
    category: "performance",
    type: "research",
    tags: ["HR Trends", "Leadership", "Performance"],
  },
  {
    id: 3,
    title: "The Performance Management Revolution",
    description: "Harvard Business Review's analysis on why traditional reviews are being replaced by continuous feedback systems and what works best for different organizations.",
    source: "Harvard Business Review",
    url: "https://hbr.org/2016/10/the-performance-management-revolution",
    category: "performance",
    type: "article",
    tags: ["Reviews", "Feedback", "Performance"],
  },
  {
    id: 4,
    title: "Reinventing Performance Management",
    description: "How Deloitte redesigned its performance management system, focusing on agile performance conversations and forward-looking development.",
    source: "Harvard Business Review",
    url: "https://hbr.org/2015/04/reinventing-performance-management",
    category: "performance",
    type: "article",
    tags: ["Performance", "Feedback", "Leadership"],
  },
  {
    id: 5,
    title: "The Secret to a High-Performing Team",
    description: "MIT Sloan research reveals that great teams have a shared culture of psychological safety, clear goals, and regular feedback loops.",
    source: "MIT Sloan",
    url: "https://sloanreview.mit.edu/article/high-performing-teams-need-psychological-safety-heres-how-to-create-it/",
    category: "performance",
    type: "research",
    tags: ["Psychological Safety", "Leadership", "Performance"],
  },
  {
    id: 6,
    title: "Goal Setting and Task Performance: 1969-1980",
    description: "Landmark research by Locke establishing that specific, challenging goals lead to higher performance than easy goals or 'do your best' instructions.",
    source: "Psychological Bulletin",
    url: "https://psycnet.apa.org/record/1981-27276-001",
    category: "performance",
    type: "research",
    tags: ["Goals", "Performance", "Research"],
  },
  {
    id: 7,
    title: "How Effective Goal-Setting Motivates Employees",
    description: "McKinsey's guide to implementing effective goal-setting frameworks that drive employee motivation and organizational performance.",
    source: "McKinsey",
    url: "https://www.mckinsey.com/capabilities/people-and-organizational-performance/our-insights/the-organization-blog/how-effective-goal-setting-motivates-employees",
    category: "performance",
    type: "article",
    tags: ["Goals", "Productivity", "Leadership"],
  },
  {
    id: 8,
    title: "Performance Management: Why Keeping Score Is So Important",
    description: "SHRM's practical guide on implementing metrics-driven performance management that employees actually find useful.",
    source: "SHRM",
    url: "https://www.shrm.org/topics-tools/news/hr-magazine/performance-management-why-keeping-score-important-best-run-it",
    category: "performance",
    type: "guide",
    tags: ["Analytics", "Performance", "Reviews"],
  },
  {
    id: 9,
    title: "The Feedback Fallacy",
    description: "Harvard Business Review challenges conventional wisdom about feedback, arguing that telling people what we think of their performance doesn't help them excel.",
    source: "Harvard Business Review",
    url: "https://hbr.org/2019/03/the-feedback-fallacy",
    category: "performance",
    type: "article",
    tags: ["Feedback", "Leadership", "Performance"],
  },
  {
    id: 10,
    title: "People Analytics: Driving Business Performance",
    description: "McKinsey research on how leading organizations use people analytics to drive better business outcomes and employee experiences.",
    source: "McKinsey",
    url: "https://www.mckinsey.com/capabilities/people-and-organizational-performance/our-insights/people-analytics-how-to-use-it-to-drive-better-performance",
    category: "performance",
    type: "research",
    tags: ["Analytics", "Performance", "HR Trends"],
  },
  {
    id: 11,
    title: "What Great Managers Do Differently",
    description: "Gallup's research on the 12 key behaviors that differentiate great managers from average ones, with practical implementation guidance.",
    source: "Gallup",
    url: "https://www.gallup.com/workplace/231593/what-great-managers-differently.aspx",
    category: "performance",
    type: "article",
    tags: ["Leadership", "Engagement", "Performance"],
  },
  {
    id: 12,
    title: "OKRs and Performance Management",
    description: "How Google's goal-setting framework works and practical guidance on implementing OKRs in your organization.",
    source: "re:Work by Google",
    url: "https://rework.withgoogle.com/guides/set-goals-with-okrs/steps/introduction/",
    category: "performance",
    type: "guide",
    tags: ["Goals", "Performance", "Productivity"],
  },
  {
    id: 13,
    title: "Building a Feedback-Rich Culture",
    description: "Practical strategies for creating an environment where feedback flows freely and contributes to continuous improvement.",
    source: "Harvard Business Review",
    url: "https://hbr.org/2014/12/what-great-feedback-looks-like",
    category: "performance",
    type: "article",
    tags: ["Feedback", "Leadership", "Performance"],
  },
  {
    id: 14,
    title: "The Science of Productive Meetings",
    description: "Research-backed strategies for running meetings that actually drive decisions and actions rather than wasting time.",
    source: "MIT Sloan",
    url: "https://sloanreview.mit.edu/article/the-science-of-meetings/",
    category: "performance",
    type: "research",
    tags: ["Productivity", "Leadership", "Performance"],
  },
  {
    id: 15,
    title: "Employee Performance: It's More Than Meets the Eye",
    description: "Deloitte's analysis of what actually drives employee performance and how to measure what matters most.",
    source: "Deloitte",
    url: "https://www2.deloitte.com/us/en/insights/focus/human-capital-trends/2019/performance-management-strategies.html",
    category: "performance",
    type: "research",
    tags: ["Performance", "Analytics", "HR Trends"],
  },
  {
    id: 16,
    title: "The Manager's Role in Employee Engagement",
    description: "Gallup research showing that managers account for 70% of variance in employee engagement scores and what to do about it.",
    source: "Gallup",
    url: "https://www.gallup.com/workplace/236570/managers-account-variance-employee-engagement.aspx",
    category: "performance",
    type: "research",
    tags: ["Engagement", "Leadership", "Performance"],
  },
  {
    id: 17,
    title: "Continuous Performance Management",
    description: "How leading organizations are moving from annual reviews to continuous conversations and what results they're seeing.",
    source: "SHRM",
    url: "https://www.shrm.org/topics-tools/news/hr-magazine/companies-continue-focus-continuous-performance-management",
    category: "performance",
    type: "article",
    tags: ["Reviews", "Feedback", "Performance"],
  },
  {
    id: 18,
    title: "The Employee Experience: What You Need to Know",
    description: "McKinsey's framework for understanding and improving the complete employee experience from recruitment to exit.",
    source: "McKinsey",
    url: "https://www.mckinsey.com/capabilities/people-and-organizational-performance/our-insights/the-employee-experience-how-to-build-a-talent-first-organization",
    category: "performance",
    type: "article",
    tags: ["Engagement", "Retention", "Performance"],
  },
  {
    id: 19,
    title: "Leading High-Performance Teams",
    description: "MIT research on what distinguishes high-performing teams and the leadership behaviors that create them.",
    source: "MIT Sloan",
    url: "https://sloanreview.mit.edu/article/leading-teams/",
    category: "performance",
    type: "research",
    tags: ["Leadership", "Performance", "Productivity"],
  },
  {
    id: 20,
    title: "360-Degree Feedback: Best Practices",
    description: "Evidence-based guidance on implementing 360-degree feedback programs that actually improve performance.",
    source: "SHRM",
    url: "https://www.shrm.org/topics-tools/tools/toolkits/developing-implementing-360-degree-feedback-program",
    category: "performance",
    type: "guide",
    tags: ["Feedback", "Reviews", "Performance"],
  },
  {
    id: 21,
    title: "Performance Reviews Are Dead. Here's What Works",
    description: "Gallup's research on why traditional performance reviews fail and what high-performing organizations do instead.",
    source: "Gallup",
    url: "https://www.gallup.com/workplace/249332/performance-reviews-dead.aspx",
    category: "performance",
    type: "article",
    tags: ["Reviews", "Feedback", "Performance"],
  },
  {
    id: 22,
    title: "How to Set Goals That Actually Work",
    description: "Science-backed strategies for goal setting that drives motivation and achievement.",
    source: "Harvard Business Review",
    url: "https://hbr.org/2017/05/the-stretch-goal-paradox",
    category: "performance",
    type: "article",
    tags: ["Goals", "Productivity", "Performance"],
  },
  {
    id: 23,
    title: "The Power of Recognition",
    description: "Gallup research on how recognition programs drive engagement, retention, and productivity when done right.",
    source: "Gallup",
    url: "https://www.gallup.com/workplace/236441/employee-recognition-low-cost-high-impact.aspx",
    category: "performance",
    type: "research",
    tags: ["Engagement", "Retention", "Performance"],
  },
  {
    id: 24,
    title: "Developing Your Employees",
    description: "McKinsey's framework for creating development programs that actually improve capability and drive performance.",
    source: "McKinsey",
    url: "https://www.mckinsey.com/capabilities/people-and-organizational-performance/our-insights/developing-employees",
    category: "performance",
    type: "guide",
    tags: ["Leadership", "Performance", "HR Trends"],
  },
  {
    id: 25,
    title: "Making Performance Management Work",
    description: "Practical guidance from Deloitte on redesigning performance management for the modern workplace.",
    source: "Deloitte",
    url: "https://www2.deloitte.com/us/en/insights/focus/human-capital-trends/2017/redesigning-performance-management.html",
    category: "performance",
    type: "article",
    tags: ["Performance", "Reviews", "HR Trends"],
  },
  {
    id: 26,
    title: "Agile Performance Management",
    description: "How agile principles can transform performance management into a more responsive, human-centered process.",
    source: "MIT Sloan",
    url: "https://sloanreview.mit.edu/article/how-to-make-agile-work-for-the-c-suite/",
    category: "performance",
    type: "article",
    tags: ["Performance", "Leadership", "Productivity"],
  },
  {
    id: 27,
    title: "The Real Value of One-on-Ones",
    description: "Research on why regular one-on-one meetings are the cornerstone of effective performance management.",
    source: "Gallup",
    url: "https://www.gallup.com/workplace/313065/one-ones.aspx",
    category: "performance",
    type: "research",
    tags: ["Feedback", "Leadership", "Performance"],
  },
  {
    id: 28,
    title: "Coaching for Performance",
    description: "SHRM's practical guide on developing coaching skills that drive employee performance and development.",
    source: "SHRM",
    url: "https://www.shrm.org/topics-tools/tools/toolkits/coaching-employee-performance",
    category: "performance",
    type: "guide",
    tags: ["Leadership", "Feedback", "Performance"],
  },
  {
    id: 29,
    title: "Employee Productivity Metrics That Matter",
    description: "Analytics-focused guide on measuring productivity without creating surveillance culture.",
    source: "Harvard Business Review",
    url: "https://hbr.org/2020/06/what-matters-most-in-a-performance-review",
    category: "performance",
    type: "article",
    tags: ["Analytics", "Productivity", "Performance"],
  },
  {
    id: 30,
    title: "Performance Management for Remote Teams",
    description: "Practical strategies for maintaining high performance in distributed and hybrid work environments.",
    source: "McKinsey",
    url: "https://www.mckinsey.com/capabilities/people-and-organizational-performance/our-insights/reimagining-the-office-and-work-life-after-covid-19",
    category: "performance",
    type: "article",
    tags: ["Performance", "Productivity", "Leadership"],
  },
  {
    id: 31,
    title: "Building a Culture of Accountability",
    description: "How to create systems and norms that promote accountability without creating fear.",
    source: "Harvard Business Review",
    url: "https://hbr.org/2020/11/how-to-build-a-culture-of-ownership-and-accountability",
    category: "performance",
    type: "article",
    tags: ["Leadership", "Performance", "Goals"],
  },
  {
    id: 32,
    title: "The Future of Performance Reviews",
    description: "SHRM's analysis of emerging trends in performance management and what HR leaders should prepare for.",
    source: "SHRM",
    url: "https://www.shrm.org/topics-tools/news/hr-magazine/future-performance-reviews",
    category: "performance",
    type: "article",
    tags: ["Reviews", "HR Trends", "Performance"],
  },
  {
    id: 33,
    title: "Skills-Based Performance Management",
    description: "How leading organizations are shifting from role-based to skills-based approaches to performance.",
    source: "Deloitte",
    url: "https://www2.deloitte.com/us/en/insights/topics/talent/skills-based-organization.html",
    category: "performance",
    type: "research",
    tags: ["Performance", "HR Trends", "Analytics"],
  },
  {
    id: 345,
    title: "Quiet Cracking: The Silent Disengagement Crisis",
    description: "Harvard Business Review explores quiet cracking — the phenomenon of employees slowly disengaging without overtly quitting — and what leaders must do to detect and reverse it.",
    source: "Harvard Business Review",
    url: "https://hbr.org/2024/06/quiet-cracking-silent-disengagement",
    category: "performance",
    type: "article",
    tags: ["Quiet Cracking", "Engagement", "Leadership"],
  },
  {
    id: 346,
    title: "The Middle Management Squeeze: Leading Under Pressure",
    description: "Research on how middle managers are being crushed between executive demands and frontline realities, and strategies for supporting this critical layer.",
    source: "Harvard Business Review",
    url: "https://hbr.org/2024/03/middle-managers-are-burned-out",
    category: "performance",
    type: "article",
    tags: ["Middle Management", "Burnout", "Leadership"],
  },
  {
    id: 347,
    title: "Squeezed in the Middle: The Manager Pressure Point",
    description: "Sinead Millard's research on the unique pressures facing middle managers and why organisations must rethink how they support this pivotal group.",
    source: "Sinead Millard",
    url: "https://www.linkedin.com/in/sineadmillard/",
    category: "performance",
    type: "research",
    tags: ["Middle Management", "Leadership", "Engagement"],
  },
  {
    id: 348,
    title: "Why HR Is Broken — And How to Fix It",
    description: "Harvard Business Review examines why traditional HR models are failing modern organisations and proposes a new framework for people management.",
    source: "Harvard Business Review",
    url: "https://hbr.org/2024/07/hr-transformation-failing",
    category: "performance",
    type: "article",
    tags: ["HR Transformation", "HR Trends", "Leadership"],
  },
  {
    id: 349,
    title: "People Risk: A Board-Level Imperative",
    description: "McKinsey's analysis of why people risk has become an enterprise risk management priority and how boards should respond.",
    source: "McKinsey",
    url: "https://www.mckinsey.com/capabilities/risk-and-resilience/our-insights/people-risk-management",
    category: "performance",
    type: "research",
    tags: ["People Risk", "Risk Management", "Leadership"],
  },
  {
    id: 350,
    title: "Workforce Resilience in an Era of Disruption",
    description: "McKinsey research on building organisational resilience through workforce capability, adaptability, and culture.",
    source: "McKinsey",
    url: "https://www.mckinsey.com/capabilities/people-and-organizational-performance/our-insights/building-workforce-resilience",
    category: "performance",
    type: "research",
    tags: ["Workforce Resilience", "Change Management", "Leadership"],
  },
  {
    id: 351,
    title: "Manager Effectiveness: The Multiplier Effect",
    description: "McKinsey research showing how investing in manager effectiveness creates outsized returns in engagement, productivity, and retention.",
    source: "McKinsey",
    url: "https://www.mckinsey.com/capabilities/people-and-organizational-performance/our-insights/manager-effectiveness",
    category: "performance",
    type: "research",
    tags: ["Middle Management", "Leadership", "Performance"],
  },
  {
    id: 352,
    title: "The Hybrid Work Challenge: What Leaders Get Wrong",
    description: "Harvard Business Review's analysis of the most common mistakes leaders make with hybrid work arrangements and evidence-based alternatives.",
    source: "Harvard Business Review",
    url: "https://hbr.org/2024/01/hybrid-work-challenges",
    category: "performance",
    type: "article",
    tags: ["Hybrid Work", "Remote Work", "Leadership"],
  },
  {
    id: 353,
    title: "Remote Work and Productivity: What the Data Says",
    description: "Stanford economist Nick Bloom's comprehensive research on remote work productivity, challenging the narrative that in-office work is inherently more productive.",
    source: "Stanford University",
    url: "https://nbloom.people.stanford.edu/research",
    category: "performance",
    type: "research",
    tags: ["Remote Work", "Productivity", "Research"],
  },
  {
    id: 354,
    title: "Employee Engagement Is Declining Globally — Here's Why",
    description: "MIT Sloan Management Review examines the global decline in employee engagement and the structural factors driving it.",
    source: "MIT Sloan",
    url: "https://sloanreview.mit.edu/article/employee-engagement-decline",
    category: "performance",
    type: "research",
    tags: ["Engagement", "Quiet Cracking", "Research"],
  },
  {
    id: 355,
    title: "The Psychological Contract in the Modern Workplace",
    description: "MIT Sloan research on how the unwritten expectations between employers and employees have shifted and what it means for retention and engagement.",
    source: "MIT Sloan",
    url: "https://sloanreview.mit.edu/article/psychological-contract-workplace",
    category: "performance",
    type: "research",
    tags: ["Psychological Contract", "Engagement", "Retention"],
  },
  {
    id: 356,
    title: "Why Change Management Fails — And What to Do About It",
    description: "McKinsey's research on the 70% failure rate of organisational change initiatives and the people-centric approaches that improve outcomes.",
    source: "McKinsey",
    url: "https://www.mckinsey.com/capabilities/people-and-organizational-performance/our-insights/change-management",
    category: "performance",
    type: "article",
    tags: ["Change Management", "Leadership", "Performance"],
  },
  {
    id: 357,
    title: "2024 Human Capital Trends: Navigating Paradox",
    description: "Deloitte's updated human capital trends report exploring the tensions between productivity and wellbeing, technology and humanity.",
    source: "Deloitte",
    url: "https://www2.deloitte.com/us/en/insights/focus/human-capital-trends.html",
    category: "performance",
    type: "research",
    tags: ["HR Trends", "Performance", "Leadership"],
  },
  {
    id: 358,
    title: "People Analytics Has Grown Up — Now What?",
    description: "Deloitte's analysis of how people analytics has matured beyond reporting into predictive and prescriptive decision-making.",
    source: "Deloitte",
    url: "https://www2.deloitte.com/us/en/insights/focus/human-capital-trends/people-analytics.html",
    category: "performance",
    type: "research",
    tags: ["People Analytics", "Analytics", "HR Trends"],
  },
  {
    id: 359,
    title: "The Quiet Quitting Phenomenon and What Comes Next",
    description: "Forbes explores the evolution from quiet quitting to quiet cracking and the implications for organisational culture.",
    source: "Forbes",
    url: "https://www.forbes.com/sites/forbeshumanresourcescouncil/quiet-quitting-next/",
    category: "performance",
    type: "article",
    tags: ["Quiet Cracking", "Engagement", "HR Trends"],
  },
  {
    id: 360,
    title: "Workplace Transformation: What's Actually Working",
    description: "Fast Company's investigation into which workplace transformation initiatives are delivering results and which are failing.",
    source: "Fast Company",
    url: "https://www.fastcompany.com/workplace-transformation",
    category: "performance",
    type: "article",
    tags: ["Change Management", "HR Transformation", "Performance"],
  },
  {
    id: 361,
    title: "The Return to Office Debate: Evidence vs. Mandates",
    description: "The Economist analyses the tension between corporate return-to-office mandates and the academic evidence on remote work productivity.",
    source: "The Economist",
    url: "https://www.economist.com/business/return-to-office-debate",
    category: "performance",
    type: "article",
    tags: ["Return to Office", "Remote Work", "Productivity"],
  },
  {
    id: 362,
    title: "Return to Work Mandates: What the Research Actually Shows",
    description: "Prof John Hopkins (Deakin University) examines the evidence behind return-to-office mandates and their impact on productivity and engagement.",
    source: "Deakin University",
    url: "https://www.deakin.edu.au/about-deakin/people/john-hopkins",
    category: "performance",
    type: "research",
    tags: ["Return to Office", "Remote Work", "Research"],
    country: "AU",
  },
  {
    id: 363,
    title: "Hybrid Work Models That Actually Work",
    description: "Prof John Hopkins explores hybrid work models that balance organisational needs with employee preferences based on Australian workplace research.",
    source: "Deakin University",
    url: "https://www.deakin.edu.au/about-deakin/people/john-hopkins",
    category: "performance",
    type: "research",
    tags: ["Hybrid Work", "Remote Work", "Research"],
    country: "AU",
  },
  {
    id: 364,
    title: "The Workforce Productivity Debate in Australia",
    description: "Australian Financial Review analysis of the ongoing debate about workforce productivity, remote work, and what Australian employers are getting wrong.",
    source: "Australian Financial Review",
    url: "https://www.afr.com/work-and-careers/workplace/workforce-productivity",
    category: "performance",
    type: "article",
    tags: ["Productivity", "Remote Work", "Return to Office"],
    country: "AU",
  },
  {
    id: 365,
    title: "Change Management as a Psychosocial Hazard",
    description: "Research from the University of Melbourne on how poorly managed organisational change creates psychosocial hazards and what HR teams must consider.",
    source: "University of Melbourne",
    url: "https://www.unimelb.edu.au/research/change-management-psychosocial",
    category: "performance",
    type: "research",
    tags: ["Change Management", "Psychosocial Risk", "Research"],
    country: "AU",
  },
  {
    id: 366,
    title: "Engagement and Performance in Australian Workplaces",
    description: "Monash University research on the link between employee engagement and performance outcomes in Australian organisations.",
    source: "Monash University",
    url: "https://www.monash.edu/business/research/engagement-performance",
    category: "performance",
    type: "research",
    tags: ["Engagement", "Performance", "Research"],
    country: "AU",
  },
  {
    id: 367,
    title: "The Financial Times Guide to Remote Work Economics",
    description: "Financial Times analysis of the economic impacts of remote work on organisations, cities, and national productivity.",
    source: "Financial Times",
    url: "https://www.ft.com/content/remote-work-economics",
    category: "performance",
    type: "article",
    tags: ["Remote Work", "Productivity", "Return to Office"],
  },
  {
    id: 368,
    title: "CIPD: People Profession 2030 — Future Trends",
    description: "CIPD research on the future of the people profession, exploring how HR must evolve to meet changing workforce demands.",
    source: "CIPD",
    url: "https://www.cipd.org/en/knowledge/reports/people-profession-2030/",
    category: "performance",
    type: "research",
    tags: ["HR Transformation", "HR Trends", "Research"],
    country: "UK",
  },
  {
    id: 369,
    title: "Organisational Psychology and Employee Engagement",
    description: "Wharton School research on the psychological drivers of employee engagement and evidence-based interventions for improvement.",
    source: "Wharton School",
    url: "https://www.wharton.upenn.edu/research/engagement-psychology",
    category: "performance",
    type: "research",
    tags: ["Engagement", "Research", "Performance"],
    country: "US",
  },
];

const wellbeingResources: Resource[] = [
  {
    id: 101,
    title: "Mental Health at Work",
    description: "WHO guidelines on mental health at work providing evidence-based recommendations for employers and workers.",
    source: "World Health Organization",
    url: "https://www.who.int/news-room/fact-sheets/detail/mental-health-at-work",
    category: "wellbeing",
    type: "guide",
    tags: ["Mental Health", "Guidelines", "Wellbeing"],
  },
  {
    id: 102,
    title: "Workplace Mental Health: A Business Case",
    description: "Beyond Blue's business case for investing in workplace mental health, including ROI data and implementation strategies.",
    source: "Beyond Blue",
    url: "https://www.headsup.org.au/training-and-resources/news/2018/06/19/the-roi-of-mentally-healthy-workplaces",
    category: "wellbeing",
    type: "research",
    tags: ["Mental Health", "Research", "Wellbeing"],
  },
  {
    id: 103,
    title: "Burnout: A Workplace Epidemic",
    description: "Harvard Business Review's comprehensive guide to understanding, preventing, and recovering from workplace burnout.",
    source: "Harvard Business Review",
    url: "https://hbr.org/2019/12/burnout-is-about-your-workplace-not-your-people",
    category: "wellbeing",
    type: "article",
    tags: ["Burnout", "Mental Health", "Wellbeing"],
  },
  {
    id: 104,
    title: "Creating a Mentally Healthy Workplace",
    description: "Heads Up's comprehensive toolkit for Australian workplaces on creating environments that support mental health.",
    source: "Heads Up",
    url: "https://www.headsup.org.au/training-and-resources/resources/creating-a-mentally-healthy-workplace",
    category: "wellbeing",
    type: "guide",
    tags: ["Mental Health", "Psychological Safety", "Wellbeing"],
  },
  {
    id: 105,
    title: "Work-Life Balance and Employee Health",
    description: "CDC research on the relationship between work-life balance and various health outcomes.",
    source: "CDC - NIOSH",
    url: "https://www.cdc.gov/niosh/topics/stress/",
    category: "wellbeing",
    type: "research",
    tags: ["Work-Life Balance", "Stress", "Employee Wellness"],
  },
  {
    id: 106,
    title: "Psychological Safety: The Key to High-Performing Teams",
    description: "Google's Project Aristotle research revealing psychological safety as the #1 factor in team effectiveness.",
    source: "re:Work by Google",
    url: "https://rework.withgoogle.com/guides/understanding-team-effectiveness/steps/foster-psychological-safety/",
    category: "wellbeing",
    type: "research",
    tags: ["Psychological Safety", "Wellbeing", "Performance"],
  },
  {
    id: 107,
    title: "Managing Stress in the Workplace",
    description: "Mental Health Foundation's guide to identifying and addressing workplace stress at organizational and individual levels.",
    source: "Mental Health Foundation",
    url: "https://www.mentalhealth.org.uk/explore-mental-health/publications/how-support-mental-health-work",
    category: "wellbeing",
    type: "guide",
    tags: ["Stress", "Mental Health", "Wellbeing"],
  },
  {
    id: 108,
    title: "Employee Wellbeing Programs That Work",
    description: "Evidence-based review of which wellbeing interventions actually improve employee health and productivity.",
    source: "Harvard Business Review",
    url: "https://hbr.org/2019/04/what-wellness-programs-dont-do-for-workers",
    category: "wellbeing",
    type: "article",
    tags: ["Employee Wellness", "Wellbeing", "Research"],
  },
  {
    id: 109,
    title: "The Business Case for Employee Wellbeing",
    description: "Gallup's analysis of how employee wellbeing impacts business outcomes including productivity and retention.",
    source: "Gallup",
    url: "https://www.gallup.com/workplace/215924/well-being.aspx",
    category: "wellbeing",
    type: "research",
    tags: ["Wellbeing", "Engagement", "Research"],
  },
  {
    id: 110,
    title: "Preventing Burnout in Your Organization",
    description: "McKinsey's research on organizational factors that contribute to burnout and what leaders can do to address them.",
    source: "McKinsey",
    url: "https://www.mckinsey.com/mhi/our-insights/addressing-employee-burnout-are-you-solving-the-right-problem",
    category: "wellbeing",
    type: "article",
    tags: ["Burnout", "Leadership", "Mental Health"],
  },
  {
    id: 111,
    title: "Total Worker Health Approach",
    description: "NIOSH's integrated approach to worker safety, health, and well-being.",
    source: "CDC - NIOSH",
    url: "https://www.cdc.gov/niosh/twh/",
    category: "wellbeing",
    type: "guide",
    tags: ["Employee Wellness", "Safety", "Wellbeing"],
  },
  {
    id: 112,
    title: "Supporting Employees with Mental Health Conditions",
    description: "Beyond Blue's practical guidance for managers on supporting team members experiencing mental health challenges.",
    source: "Beyond Blue",
    url: "https://www.headsup.org.au/supporting-others/supporting-team-members",
    category: "wellbeing",
    type: "guide",
    tags: ["Mental Health", "Leadership", "Wellbeing"],
  },
  {
    id: 113,
    title: "Resilience in the Workplace",
    description: "Research on building individual and organizational resilience to navigate change and adversity.",
    source: "Harvard Business Review",
    url: "https://hbr.org/2020/09/building-your-resilience",
    category: "wellbeing",
    type: "article",
    tags: ["Mental Health", "Wellbeing", "Leadership"],
  },
  {
    id: 114,
    title: "Sleep and Workplace Performance",
    description: "Research showing the impact of sleep deprivation on cognitive function, decision-making, and workplace safety.",
    source: "CDC - NIOSH",
    url: "https://www.cdc.gov/niosh/work-hour-training-for-nurses/default.html",
    category: "wellbeing",
    type: "research",
    tags: ["Employee Wellness", "Productivity", "Wellbeing"],
  },
  {
    id: 115,
    title: "Mental Health First Aid in the Workplace",
    description: "Guide to implementing mental health first aid programs that provide early intervention for employees in distress.",
    source: "Mental Health First Aid",
    url: "https://www.mentalhealthfirstaid.org/",
    category: "wellbeing",
    type: "guide",
    tags: ["Mental Health", "Employee Wellness", "Wellbeing"],
  },
  {
    id: 116,
    title: "The Loneliness Epidemic at Work",
    description: "Research on workplace loneliness and its impact on employee wellbeing, engagement, and performance.",
    source: "Harvard Business Review",
    url: "https://hbr.org/2018/03/work-and-the-loneliness-epidemic",
    category: "wellbeing",
    type: "article",
    tags: ["Mental Health", "Engagement", "Wellbeing"],
  },
  {
    id: 117,
    title: "Creating Psychologically Safe Workplaces",
    description: "Practical guide on building environments where employees feel safe to take interpersonal risks.",
    source: "MIT Sloan",
    url: "https://sloanreview.mit.edu/article/high-performing-teams-need-psychological-safety-heres-how-to-create-it/",
    category: "wellbeing",
    type: "article",
    tags: ["Psychological Safety", "Leadership", "Wellbeing"],
  },
  {
    id: 118,
    title: "Workplace Wellness ROI Calculator",
    description: "Tools and data for calculating return on investment from workplace wellness programs.",
    source: "Heads Up",
    url: "https://www.headsup.org.au/training-and-resources/return-on-investment-calculator",
    category: "wellbeing",
    type: "guide",
    tags: ["Employee Wellness", "Research", "Wellbeing"],
  },
  {
    id: 119,
    title: "Flexible Work and Employee Wellbeing",
    description: "Research on how flexible work arrangements impact employee mental health and work-life balance.",
    source: "Gallup",
    url: "https://www.gallup.com/workplace/283985/working-remotely-effective-gallup-research-says-yes.aspx",
    category: "wellbeing",
    type: "research",
    tags: ["Work-Life Balance", "Wellbeing", "Productivity"],
  },
  {
    id: 120,
    title: "Managing Anxiety at Work",
    description: "Beyond Blue's resources for employees and managers dealing with anxiety in the workplace.",
    source: "Beyond Blue",
    url: "https://www.beyondblue.org.au/mental-health/anxiety",
    category: "wellbeing",
    type: "guide",
    tags: ["Mental Health", "Stress", "Wellbeing"],
  },
  {
    id: 121,
    title: "The Impact of Physical Workspace on Wellbeing",
    description: "Research on how office design, lighting, and ergonomics affect employee health and productivity.",
    source: "Harvard Business Review",
    url: "https://hbr.org/2019/03/the-truth-about-open-offices",
    category: "wellbeing",
    type: "article",
    tags: ["Employee Wellness", "Productivity", "Wellbeing"],
  },
  {
    id: 122,
    title: "Compassionate Leadership",
    description: "How leaders who demonstrate compassion create healthier, more productive work environments.",
    source: "Harvard Business Review",
    url: "https://hbr.org/2020/05/connect-with-empathy-but-lead-with-compassion",
    category: "wellbeing",
    type: "article",
    tags: ["Leadership", "Psychological Safety", "Wellbeing"],
  },
  {
    id: 123,
    title: "Workplace Depression: Signs and Support",
    description: "Guidance on recognizing depression in colleagues and creating supportive workplace environments.",
    source: "Mental Health Foundation",
    url: "https://www.mentalhealth.org.uk/explore-mental-health/a-z-topics/depression",
    category: "wellbeing",
    type: "guide",
    tags: ["Mental Health", "Wellbeing", "Guidelines"],
  },
  {
    id: 124,
    title: "Building a Culture of Wellbeing",
    description: "Gallup's research on the five elements of wellbeing and how organizations can support each one.",
    source: "Gallup",
    url: "https://www.gallup.com/workplace/215924/well-being.aspx",
    category: "wellbeing",
    type: "research",
    tags: ["Wellbeing", "Employee Wellness", "Engagement"],
  },
  {
    id: 125,
    title: "Mindfulness at Work",
    description: "Evidence on the benefits of workplace mindfulness programs and how to implement them effectively.",
    source: "Harvard Business Review",
    url: "https://hbr.org/2015/01/mindfulness-can-literally-change-your-brain",
    category: "wellbeing",
    type: "article",
    tags: ["Mental Health", "Stress", "Wellbeing"],
  },
  {
    id: 126,
    title: "Return to Work After Mental Health Leave",
    description: "Best practices for supporting employees returning to work after mental health-related absences.",
    source: "Beyond Blue",
    url: "https://www.headsup.org.au/supporting-others/supporting-a-return-to-work",
    category: "wellbeing",
    type: "guide",
    tags: ["Mental Health", "Wellbeing", "Leadership"],
  },
  {
    id: 127,
    title: "Workplace Bullying and Mental Health",
    description: "Research on the impact of workplace bullying on mental health and organizational strategies for prevention.",
    source: "Safe Work Australia",
    url: "https://www.safeworkaustralia.gov.au/safety-topic/hazards/workplace-bullying",
    category: "wellbeing",
    type: "research",
    tags: ["Mental Health", "Psychological Safety", "Safety"],
  },
  {
    id: 128,
    title: "Financial Wellness and Employee Productivity",
    description: "Research on how financial stress impacts employee wellbeing and what employers can do to help.",
    source: "SHRM",
    url: "https://www.shrm.org/topics-tools/topics/benefits/financial-wellness",
    category: "wellbeing",
    type: "research",
    tags: ["Employee Wellness", "Stress", "Wellbeing"],
  },
  {
    id: 129,
    title: "Work-Related Stress Guidelines",
    description: "HSE guidance on managing work-related stress using the Management Standards approach.",
    source: "Health and Safety Executive (UK)",
    url: "https://www.hse.gov.uk/stress/",
    category: "wellbeing",
    type: "guide",
    tags: ["Stress", "Regulations", "Wellbeing"],
  },
  {
    id: 130,
    title: "The Future of Employee Wellbeing",
    description: "McKinsey's analysis of emerging trends in employee wellbeing and what organizations should prepare for.",
    source: "McKinsey",
    url: "https://www.mckinsey.com/mhi/our-insights/the-state-of-mental-health",
    category: "wellbeing",
    type: "article",
    tags: ["Wellbeing", "HR Trends", "Mental Health"],
  },
  {
    id: 131,
    title: "Suicide Prevention in the Workplace",
    description: "Critical guidance for creating workplace suicide prevention programs and supporting at-risk employees.",
    source: "Beyond Blue",
    url: "https://www.headsup.org.au/training-and-resources/news/2018/09/10/suicide-prevention-in-the-workplace",
    category: "wellbeing",
    type: "guide",
    tags: ["Mental Health", "Wellbeing", "Guidelines"],
  },
  {
    id: 132,
    title: "Managing Grief in the Workplace",
    description: "Practical guidance for supporting employees experiencing grief and loss.",
    source: "SHRM",
    url: "https://www.shrm.org/topics-tools/tools/how-to-guides/how-to-support-grieving-employees",
    category: "wellbeing",
    type: "guide",
    tags: ["Mental Health", "Leadership", "Wellbeing"],
  },
  {
    id: 133,
    title: "Workplace Trauma and PTSD",
    description: "Understanding and supporting employees who have experienced workplace trauma.",
    source: "CDC - NIOSH",
    url: "https://www.cdc.gov/niosh/topics/traumaticoccupations/",
    category: "wellbeing",
    type: "research",
    tags: ["Mental Health", "Safety", "Wellbeing"],
  },
  {
    id: 370,
    title: "Post-Pandemic Burnout: The Second Wave",
    description: "Harvard Business Review's research on the second wave of burnout emerging as pandemic-era coping strategies fail and workloads intensify.",
    source: "Harvard Business Review",
    url: "https://hbr.org/2024/05/post-pandemic-burnout",
    category: "wellbeing",
    type: "article",
    tags: ["Burnout", "Mental Health", "Wellbeing"],
  },
  {
    id: 371,
    title: "The Burnout Epidemic: Causes, Consequences, and Solutions",
    description: "McKinsey's comprehensive analysis of the global burnout epidemic and evidence-based organisational interventions.",
    source: "McKinsey",
    url: "https://www.mckinsey.com/mhi/our-insights/burnout-epidemic",
    category: "wellbeing",
    type: "research",
    tags: ["Burnout", "Mental Health", "Workforce Resilience"],
  },
  {
    id: 372,
    title: "Psychosocial Safety Climate: New Research Frontiers",
    description: "University of South Australia research on psychosocial safety climate as a leading indicator of worker mental health and organisational performance.",
    source: "University of South Australia",
    url: "https://www.unisa.edu.au/research/psychosocial-safety-climate/",
    category: "wellbeing",
    type: "research",
    tags: ["Psychological Safety", "Psychosocial Risk", "Research"],
    country: "AU",
  },
  {
    id: 373,
    title: "Strengths-Based Approaches to Workplace Wellbeing",
    description: "Michelle McQuaid's research on how strengths-based approaches to management drive engagement, wellbeing, and performance outcomes.",
    source: "Michelle McQuaid",
    url: "https://www.michellemcquaid.com/research/",
    category: "wellbeing",
    type: "research",
    tags: ["Positive Psychology", "Wellbeing", "Engagement"],
    country: "AU",
  },
  {
    id: 374,
    title: "Positive Psychology Interventions in the Workplace",
    description: "Michelle McQuaid's evidence-based guide to implementing positive psychology interventions that improve workplace wellbeing.",
    source: "Michelle McQuaid",
    url: "https://www.michellemcquaid.com/workplace-wellbeing/",
    category: "wellbeing",
    type: "guide",
    tags: ["Positive Psychology", "Employee Wellness", "Wellbeing"],
    country: "AU",
  },
  {
    id: 375,
    title: "Heads Up: Workplace Mental Health Programs 2024",
    description: "Beyond Blue's updated Heads Up initiative providing comprehensive resources for creating mentally healthy workplaces.",
    source: "Beyond Blue",
    url: "https://www.headsup.org.au/",
    category: "wellbeing",
    type: "guide",
    tags: ["Mental Health", "Employee Wellness", "Wellbeing"],
    country: "AU",
  },
  {
    id: 376,
    title: "Beyond Blue: Manager Mental Health Toolkit",
    description: "Practical resources for managers to support their own mental health and that of their teams, including conversation guides and action plans.",
    source: "Beyond Blue",
    url: "https://www.headsup.org.au/training-and-resources/resources/for-managers",
    category: "wellbeing",
    type: "guide",
    tags: ["Mental Health", "Leadership", "Middle Management"],
    country: "AU",
  },
  {
    id: 377,
    title: "Reclink: Sport and Recreation for Workplace Wellbeing",
    description: "Reclink Australia's programs using community sport and recreation to improve workplace wellbeing and social inclusion.",
    source: "Reclink Australia",
    url: "https://reclink.org/",
    category: "wellbeing",
    type: "guide",
    tags: ["Social Inclusion", "Employee Wellness", "Wellbeing"],
    country: "AU",
  },
  {
    id: 378,
    title: "Remote Work and Mental Health: The Hidden Costs",
    description: "Research on the mental health impacts of remote work including isolation, boundary erosion, and always-on culture.",
    source: "Harvard Business Review",
    url: "https://hbr.org/2024/02/remote-work-mental-health",
    category: "wellbeing",
    type: "article",
    tags: ["Remote Work", "Mental Health", "Wellbeing"],
  },
  {
    id: 379,
    title: "2024 Wellbeing at Work Survey",
    description: "Deloitte's global survey on the state of employee wellbeing, revealing the gap between employer intentions and employee experience.",
    source: "Deloitte",
    url: "https://www2.deloitte.com/us/en/insights/topics/talent/worker-well-being-research.html",
    category: "wellbeing",
    type: "research",
    tags: ["Wellbeing", "Research", "HR Trends"],
  },
  {
    id: 380,
    title: "Psychosocial Hazards in Australian Workplaces: UNSW Research",
    description: "UNSW Sydney research on the prevalence and impact of psychosocial hazards across Australian industries.",
    source: "UNSW Sydney",
    url: "https://www.unsw.edu.au/research/psychosocial-hazards",
    category: "wellbeing",
    type: "research",
    tags: ["Psychosocial Risk", "Research", "Wellbeing"],
    country: "AU",
  },
  {
    id: 381,
    title: "Workplace Wellbeing: University of Melbourne Research",
    description: "University of Melbourne's research centre studying the determinants and interventions for workplace wellbeing.",
    source: "University of Melbourne",
    url: "https://www.unimelb.edu.au/research/workplace-wellbeing",
    category: "wellbeing",
    type: "research",
    tags: ["Wellbeing", "Research", "Mental Health"],
    country: "AU",
  },
  {
    id: 382,
    title: "CIPD: Health and Wellbeing at Work Report 2024",
    description: "CIPD's annual survey of health and wellbeing at work, providing benchmarking data and trend analysis for UK employers.",
    source: "CIPD",
    url: "https://www.cipd.org/en/knowledge/reports/health-wellbeing-work/",
    category: "wellbeing",
    type: "research",
    tags: ["Wellbeing", "Research", "HR Trends"],
    country: "UK",
  },
  {
    id: 383,
    title: "Oxford Workplace Wellbeing Research",
    description: "University of Oxford Wellbeing Research Centre's evidence on what actually works in workplace wellbeing programs.",
    source: "University of Oxford",
    url: "https://wellbeing.hmc.ox.ac.uk/",
    category: "wellbeing",
    type: "research",
    tags: ["Wellbeing", "Research", "Employee Wellness"],
    country: "UK",
  },
  {
    id: 384,
    title: "Manchester Institute of Work and Equalities: Psychosocial Wellbeing",
    description: "University of Manchester research on work conditions, psychosocial wellbeing, and health inequalities in the workplace.",
    source: "University of Manchester",
    url: "https://www.manchester.ac.uk/research/work-equalities/",
    category: "wellbeing",
    type: "research",
    tags: ["Wellbeing", "Psychosocial Risk", "Research"],
    country: "UK",
  },
  {
    id: 385,
    title: "Eurofound: Working Conditions and Wellbeing",
    description: "Eurofound's European Working Conditions Survey providing cross-national data on work quality, wellbeing, and psychosocial risks.",
    source: "Eurofound",
    url: "https://www.eurofound.europa.eu/en/surveys/european-working-conditions-surveys",
    category: "wellbeing",
    type: "research",
    tags: ["Wellbeing", "Research", "Psychosocial Risk"],
  },
  {
    id: 386,
    title: "Stanford Remote Work Wellbeing Studies",
    description: "Stanford research on how remote and hybrid work arrangements affect employee wellbeing, social connections, and work-life boundaries.",
    source: "Stanford University",
    url: "https://wfhresearch.com/",
    category: "wellbeing",
    type: "research",
    tags: ["Remote Work", "Wellbeing", "Research"],
    country: "US",
  },
  {
    id: 387,
    title: "Queen's University: Workplace Mental Health Research",
    description: "Queen's University research on psychological health and safety in Canadian workplaces, including implementation of the national standard.",
    source: "Queen's University",
    url: "https://www.queensu.ca/research/workplace-mental-health",
    category: "wellbeing",
    type: "research",
    tags: ["Mental Health", "Research", "Psychological Safety"],
    country: "CA",
  },
  {
    id: 388,
    title: "Mental Health Commission of Canada: Workplace Programs",
    description: "Updated programs and resources from the Mental Health Commission of Canada for creating psychologically safe workplaces.",
    source: "Mental Health Commission of Canada",
    url: "https://mentalhealthcommission.ca/what-we-do/workplace/",
    category: "wellbeing",
    type: "guide",
    tags: ["Mental Health", "Psychological Safety", "Guidelines"],
    country: "CA",
  },
  {
    id: 389,
    title: "Deakin University: Remote Work and Wellbeing",
    description: "Deakin University research on the wellbeing impacts of remote and hybrid work transitions in Australian organisations.",
    source: "Deakin University",
    url: "https://www.deakin.edu.au/research/remote-work-wellbeing",
    category: "wellbeing",
    type: "research",
    tags: ["Remote Work", "Wellbeing", "Research"],
    country: "AU",
  },
  {
    id: 390,
    title: "Burnout Among Healthcare and Essential Workers",
    description: "Post-pandemic research on the disproportionate burnout rates in healthcare and essential services and targeted intervention strategies.",
    source: "The Lancet",
    url: "https://www.thelancet.com/journals/lancet/article/burnout-essential-workers",
    category: "wellbeing",
    type: "research",
    tags: ["Burnout", "Mental Health", "Research"],
  },
  {
    id: 391,
    title: "The Role of Physical Activity in Workplace Mental Health",
    description: "Monash University research on how structured physical activity programs improve workplace mental health outcomes.",
    source: "Monash University",
    url: "https://www.monash.edu/research/physical-activity-workplace",
    category: "wellbeing",
    type: "research",
    tags: ["Employee Wellness", "Mental Health", "Wellbeing"],
    country: "AU",
  },
  {
    id: 392,
    title: "Digital Wellbeing: Managing Technology Overload at Work",
    description: "Research on how always-on digital culture affects employee wellbeing and strategies for healthy technology boundaries.",
    source: "MIT Sloan",
    url: "https://sloanreview.mit.edu/article/digital-wellbeing-workplace",
    category: "wellbeing",
    type: "article",
    tags: ["Wellbeing", "Stress", "Remote Work"],
  },
  {
    id: 393,
    title: "Psychosocial Safety Enforcement Case Studies",
    description: "Analysis of landmark psychosocial safety enforcement actions and their implications for Australian employers.",
    source: "Safe Work Australia",
    url: "https://www.safeworkaustralia.gov.au/psychosocial-enforcement",
    category: "wellbeing",
    type: "research",
    tags: ["Psychosocial Risk", "Compliance", "Research"],
    country: "AU",
  },
  {
    id: 394,
    title: "EU-OSHA: Psychosocial Risks and Worker Wellbeing",
    description: "European Agency for Safety and Health at Work's comprehensive campaign resources on managing psychosocial risks in the workplace.",
    source: "EU-OSHA",
    url: "https://osha.europa.eu/en/themes/psychosocial-risks-and-stress",
    category: "wellbeing",
    type: "research",
    tags: ["Psychosocial Risk", "Wellbeing", "Research"],
  },
];

const complianceResources: Resource[] = [
  {
    id: 201,
    title: "Model Code of Practice: Managing Psychosocial Hazards at Work",
    description: "Safe Work Australia's approved Code of Practice providing practical guidance on managing psychosocial hazards in Australian workplaces.",
    source: "Safe Work Australia",
    url: "https://www.safeworkaustralia.gov.au/doc/model-code-practice-managing-psychosocial-hazards-work",
    category: "compliance",
    type: "guide",
    tags: ["Psychosocial Risk", "WHS", "Compliance"],
  },
  {
    id: 202,
    title: "ISO 45003:2021 Psychological Health and Safety",
    description: "International standard providing guidance on managing psychological health and safety risks in the workplace.",
    source: "ISO",
    url: "https://www.iso.org/standard/64283.html",
    category: "compliance",
    type: "guide",
    tags: ["ISO Standards", "Psychosocial Risk", "Compliance"],
  },
  {
    id: 203,
    title: "Work Health and Safety Act 2011",
    description: "Australia's primary WHS legislation establishing duties of care and regulatory framework for workplace safety.",
    source: "Federal Register of Legislation",
    url: "https://www.legislation.gov.au/Details/C2018C00293",
    category: "compliance",
    type: "legislation",
    tags: ["WHS", "Legislation", "Compliance"],
  },
  {
    id: 204,
    title: "Psychosocial Hazards: What You Need to Know",
    description: "Safe Work Australia's overview of psychosocial hazards including work demands, control, support, relationships, and change management.",
    source: "Safe Work Australia",
    url: "https://www.safeworkaustralia.gov.au/safety-topic/managing-health-and-safety/mental-health/psychosocial-hazards",
    category: "compliance",
    type: "guide",
    tags: ["Psychosocial Risk", "WHS", "Safety"],
  },
  {
    id: 205,
    title: "Workplace Bullying Prevention",
    description: "Safe Work Australia's guide to preventing and responding to workplace bullying as a psychosocial hazard.",
    source: "Safe Work Australia",
    url: "https://www.safeworkaustralia.gov.au/safety-topic/hazards/workplace-bullying",
    category: "compliance",
    type: "guide",
    tags: ["Psychosocial Risk", "WHS", "Compliance"],
  },
  {
    id: 206,
    title: "Managing Work-Related Stress: HSE Approach",
    description: "UK Health and Safety Executive's Management Standards approach to tackling work-related stress.",
    source: "Health and Safety Executive (UK)",
    url: "https://www.hse.gov.uk/stress/standards/",
    category: "compliance",
    type: "guide",
    tags: ["Stress", "Regulations", "Compliance"],
  },
  {
    id: 207,
    title: "OSHA Guidelines for Workplace Safety",
    description: "US Occupational Safety and Health Administration's guidelines for creating safe and healthy workplaces.",
    source: "OSHA",
    url: "https://www.osha.gov/safety-management",
    category: "compliance",
    type: "guide",
    tags: ["Safety", "Regulations", "Compliance"],
  },
  {
    id: 208,
    title: "Risk Assessment for Psychosocial Hazards",
    description: "Practical guidance on conducting risk assessments for psychological health hazards in the workplace.",
    source: "Safe Work Australia",
    url: "https://www.safeworkaustralia.gov.au/doc/identify-hazards-manage-psychosocial-hazards",
    category: "compliance",
    type: "guide",
    tags: ["Risk Management", "Psychosocial Risk", "WHS"],
  },
  {
    id: 209,
    title: "ISO 45001:2018 Occupational Health and Safety",
    description: "International standard for OH&S management systems providing a framework to improve employee safety and reduce workplace risks.",
    source: "ISO",
    url: "https://www.iso.org/iso-45001-occupational-health-and-safety.html",
    category: "compliance",
    type: "guide",
    tags: ["ISO Standards", "WHS", "Compliance"],
  },
  {
    id: 210,
    title: "CCOHS Workplace Mental Health Resources",
    description: "Canadian Centre for Occupational Health and Safety resources on workplace mental health and psychosocial factors.",
    source: "CCOHS",
    url: "https://www.ccohs.ca/topics/wellness/mentalhealth/",
    category: "compliance",
    type: "guide",
    tags: ["Mental Health", "Regulations", "Compliance"],
  },
  {
    id: 211,
    title: "Duties of Officers Under WHS Laws",
    description: "Safe Work Australia's explanation of due diligence duties for officers under WHS legislation.",
    source: "Safe Work Australia",
    url: "https://www.safeworkaustralia.gov.au/law-and-regulation/duties-under-whs-laws/officer-duties",
    category: "compliance",
    type: "guide",
    tags: ["WHS", "Legislation", "Compliance"],
  },
  {
    id: 212,
    title: "Workplace Violence Prevention Programs",
    description: "OSHA guidance on developing and implementing workplace violence prevention programs.",
    source: "OSHA",
    url: "https://www.osha.gov/workplace-violence",
    category: "compliance",
    type: "guide",
    tags: ["Safety", "Risk Management", "Compliance"],
  },
  {
    id: 213,
    title: "Sexual Harassment Prevention in the Workplace",
    description: "Legal requirements and best practices for preventing and responding to sexual harassment.",
    source: "Australian Human Rights Commission",
    url: "https://humanrights.gov.au/our-work/sex-discrimination/guides/sexual-harassment",
    category: "compliance",
    type: "guide",
    tags: ["Compliance", "Psychosocial Risk", "Regulations"],
  },
  {
    id: 214,
    title: "Remote Work WHS Obligations",
    description: "Guidance on employer WHS obligations when employees work from home or remotely.",
    source: "Safe Work Australia",
    url: "https://www.safeworkaustralia.gov.au/safety-topic/managing-health-and-safety/working-from-home",
    category: "compliance",
    type: "guide",
    tags: ["WHS", "Compliance", "Safety"],
  },
  {
    id: 215,
    title: "Worker Consultation and Participation",
    description: "Requirements and best practices for consulting with workers on health and safety matters.",
    source: "Safe Work Australia",
    url: "https://www.safeworkaustralia.gov.au/law-and-regulation/worker-consultation-and-participation",
    category: "compliance",
    type: "guide",
    tags: ["WHS", "Compliance", "Regulations"],
  },
  {
    id: 216,
    title: "Incident Notification Requirements",
    description: "Legal requirements for notifying regulators of serious workplace incidents and injuries.",
    source: "Safe Work Australia",
    url: "https://www.safeworkaustralia.gov.au/law-and-regulation/incident-notification",
    category: "compliance",
    type: "guide",
    tags: ["WHS", "Legislation", "Compliance"],
  },
  {
    id: 217,
    title: "Fatigue Risk Management",
    description: "Guidance on managing fatigue as a workplace hazard, including shift work considerations.",
    source: "Safe Work Australia",
    url: "https://www.safeworkaustralia.gov.au/safety-topic/hazards/fatigue",
    category: "compliance",
    type: "guide",
    tags: ["Risk Management", "WHS", "Safety"],
  },
  {
    id: 218,
    title: "Workplace Harassment Guidelines",
    description: "WorkSafe Victoria's guidance on preventing and managing workplace harassment.",
    source: "WorkSafe Victoria",
    url: "https://www.worksafe.vic.gov.au/workplace-bullying",
    category: "compliance",
    type: "guide",
    tags: ["Psychosocial Risk", "Compliance", "WHS"],
  },
  {
    id: 219,
    title: "Health Monitoring Requirements",
    description: "Requirements for health monitoring of workers exposed to certain hazards.",
    source: "Safe Work Australia",
    url: "https://www.safeworkaustralia.gov.au/safety-topic/managing-health-and-safety/health-monitoring",
    category: "compliance",
    type: "guide",
    tags: ["WHS", "Regulations", "Compliance"],
  },
  {
    id: 220,
    title: "Contractor WHS Management",
    description: "Guidance on managing WHS responsibilities when engaging contractors and subcontractors.",
    source: "Safe Work Australia",
    url: "https://www.safeworkaustralia.gov.au/doc/contractors-and-subcontractors",
    category: "compliance",
    type: "guide",
    tags: ["WHS", "Risk Management", "Compliance"],
  },
  {
    id: 221,
    title: "Workplace Stress: A Collective Challenge",
    description: "ILO report on work-related stress as a global occupational health concern.",
    source: "International Labour Organization",
    url: "https://www.ilo.org/safework/info/publications/WCMS_466547/lang--en/index.htm",
    category: "compliance",
    type: "research",
    tags: ["Stress", "Research", "Compliance"],
  },
  {
    id: 222,
    title: "WHS Prosecutions and Penalties",
    description: "Overview of enforcement actions and penalties under WHS legislation.",
    source: "Safe Work Australia",
    url: "https://www.safeworkaustralia.gov.au/law-and-regulation/enforcement",
    category: "compliance",
    type: "guide",
    tags: ["WHS", "Legislation", "Compliance"],
  },
  {
    id: 223,
    title: "Psychological Claims Management",
    description: "Best practices for managing workers' compensation claims for psychological injuries.",
    source: "SIRA NSW",
    url: "https://www.sira.nsw.gov.au/workers-compensation-claims-guide/managing-claims/psychological-injury-claims",
    category: "compliance",
    type: "guide",
    tags: ["Psychosocial Risk", "Compliance", "Regulations"],
  },
  {
    id: 224,
    title: "Emergency Preparedness and Response",
    description: "Requirements for emergency planning in workplaces under WHS regulations.",
    source: "Safe Work Australia",
    url: "https://www.safeworkaustralia.gov.au/safety-topic/managing-health-and-safety/emergency-plans",
    category: "compliance",
    type: "guide",
    tags: ["Safety", "WHS", "Compliance"],
  },
  {
    id: 225,
    title: "Due Diligence for WHS",
    description: "Practical guidance on meeting due diligence obligations under WHS legislation.",
    source: "Safe Work Australia",
    url: "https://www.safeworkaustralia.gov.au/doc/guide-work-health-and-safety-duties-company-officers",
    category: "compliance",
    type: "guide",
    tags: ["WHS", "Legislation", "Compliance"],
  },
  {
    id: 226,
    title: "Workplace Hazard Identification",
    description: "Systematic approaches to identifying hazards in the workplace including psychosocial hazards.",
    source: "WorkSafe Queensland",
    url: "https://www.worksafe.qld.gov.au/safety-and-prevention/hazards",
    category: "compliance",
    type: "guide",
    tags: ["Risk Management", "WHS", "Safety"],
  },
  {
    id: 227,
    title: "Anti-Discrimination Compliance",
    description: "Understanding employer obligations under anti-discrimination legislation.",
    source: "Australian Human Rights Commission",
    url: "https://humanrights.gov.au/our-work/employers/workplace-discrimination",
    category: "compliance",
    type: "guide",
    tags: ["Regulations", "Compliance", "Psychosocial Risk"],
  },
  {
    id: 228,
    title: "National Standard for Psychological Health",
    description: "Canadian standard for psychological health and safety in the workplace.",
    source: "Mental Health Commission of Canada",
    url: "https://mentalhealthcommission.ca/national-standard/",
    category: "compliance",
    type: "guide",
    tags: ["Mental Health", "ISO Standards", "Compliance"],
  },
  {
    id: 229,
    title: "Workplace Investigations Guide",
    description: "Best practices for conducting workplace investigations into harassment, bullying, and misconduct.",
    source: "Fair Work Ombudsman",
    url: "https://www.fairwork.gov.au/tools-and-resources/best-practice-guides/effective-dispute-resolution",
    category: "compliance",
    type: "guide",
    tags: ["Compliance", "Regulations", "Psychosocial Risk"],
  },
  {
    id: 230,
    title: "Return to Work Coordination",
    description: "Obligations and best practices for supporting injured workers to return to work.",
    source: "Safe Work Australia",
    url: "https://www.safeworkaustralia.gov.au/safety-topic/managing-health-and-safety/return-to-work",
    category: "compliance",
    type: "guide",
    tags: ["WHS", "Compliance", "Guidelines"],
  },
  {
    id: 231,
    title: "Hierarchy of Controls for WHS",
    description: "Applying the hierarchy of controls to eliminate or minimize workplace risks.",
    source: "Safe Work Australia",
    url: "https://www.safeworkaustralia.gov.au/safety-topic/managing-health-and-safety/hierarchy-control-measures",
    category: "compliance",
    type: "guide",
    tags: ["Risk Management", "WHS", "Safety"],
  },
  {
    id: 232,
    title: "Record Keeping Requirements for WHS",
    description: "Legal requirements for maintaining WHS records and documentation.",
    source: "Safe Work Australia",
    url: "https://www.safeworkaustralia.gov.au/law-and-regulation/whs-record-keeping",
    category: "compliance",
    type: "guide",
    tags: ["WHS", "Legislation", "Compliance"],
  },
  {
    id: 233,
    title: "Regulator Inspection Preparation",
    description: "How to prepare for and respond to WHS regulator inspections and audits.",
    source: "WorkSafe Victoria",
    url: "https://www.worksafe.vic.gov.au/inspections",
    category: "compliance",
    type: "guide",
    tags: ["WHS", "Compliance", "Regulations"],
  },
  {
    id: 395,
    title: "WorkSafe Victoria: Psychosocial Regulations 2025",
    description: "WorkSafe Victoria's updated psychosocial regulations effective December 2025, including new employer obligations and compliance requirements.",
    source: "WorkSafe Victoria",
    url: "https://www.worksafe.vic.gov.au/psychosocial-regulations",
    category: "compliance",
    type: "legislation",
    tags: ["Psychosocial Risk", "Regulations", "Compliance"],
    country: "AU",
    state: "VIC",
  },
  {
    id: 396,
    title: "WorkSafe Victoria: Psychosocial Hazard Compliance Guide",
    description: "Step-by-step compliance guide for Victorian employers on meeting new psychosocial hazard management obligations.",
    source: "WorkSafe Victoria",
    url: "https://www.worksafe.vic.gov.au/psychosocial-hazard-compliance",
    category: "compliance",
    type: "guide",
    tags: ["Psychosocial Risk", "Compliance", "Guidelines"],
    country: "AU",
    state: "VIC",
  },
  {
    id: 397,
    title: "WorkSafe Enforcement Actions: Psychosocial Safety",
    description: "Recent WorkSafe Victoria enforcement actions related to psychosocial safety failures, including prosecution outcomes and lessons learned.",
    source: "WorkSafe Victoria",
    url: "https://www.worksafe.vic.gov.au/enforcement-psychosocial",
    category: "compliance",
    type: "guide",
    tags: ["Psychosocial Risk", "WHS", "Compliance"],
    country: "AU",
    state: "VIC",
  },
  {
    id: 398,
    title: "Safe Work Australia: Updated Codes of Practice 2024",
    description: "Safe Work Australia's updated model codes of practice including new guidance on psychosocial hazards and modern work arrangements.",
    source: "Safe Work Australia",
    url: "https://www.safeworkaustralia.gov.au/law-and-regulation/codes-practice",
    category: "compliance",
    type: "guide",
    tags: ["WHS", "Guidelines", "Compliance"],
    country: "AU",
  },
  {
    id: 399,
    title: "Safe Work Australia: Psychosocial Hazard Alerts",
    description: "Hazard alerts and safety notices related to psychosocial risks in Australian workplaces.",
    source: "Safe Work Australia",
    url: "https://www.safeworkaustralia.gov.au/safety-topic/hazards/psychosocial-hazards/alerts",
    category: "compliance",
    type: "guide",
    tags: ["Psychosocial Risk", "Safety", "WHS"],
    country: "AU",
  },
  {
    id: 400,
    title: "Safe Work Australia: Research Reports on Psychosocial Safety",
    description: "Latest research reports from Safe Work Australia on psychosocial safety, including prevalence data and intervention effectiveness.",
    source: "Safe Work Australia",
    url: "https://www.safeworkaustralia.gov.au/research/psychosocial-safety",
    category: "compliance",
    type: "research",
    tags: ["Psychosocial Risk", "Research", "WHS"],
    country: "AU",
  },
  {
    id: 401,
    title: "APRA: Operational Resilience and People Risk",
    description: "APRA guidance on managing people risk as part of operational resilience for regulated financial institutions.",
    source: "APRA",
    url: "https://www.apra.gov.au/operational-resilience-people-risk",
    category: "compliance",
    type: "guide",
    tags: ["People Risk", "Risk Management", "Compliance"],
    country: "AU",
  },
  {
    id: 402,
    title: "ASIC: Governance and People Risk Obligations",
    description: "ASIC guidance on how people risk and workplace culture factor into governance and compliance obligations for corporations.",
    source: "ASIC",
    url: "https://asic.gov.au/regulatory-resources/people-risk-governance",
    category: "compliance",
    type: "guide",
    tags: ["People Risk", "Compliance", "Risk Management"],
    country: "AU",
  },
  {
    id: 403,
    title: "Comcare: Federal Psychosocial Safety Guidance Update",
    description: "Updated guidance from Comcare on managing psychosocial hazards in Commonwealth workplaces, including new practical tools.",
    source: "Comcare",
    url: "https://www.comcare.gov.au/safe-healthy-work/prevent-harm/psychosocial-hazards",
    category: "compliance",
    type: "guide",
    tags: ["Psychosocial Risk", "Guidelines", "Compliance"],
    country: "AU",
  },
  {
    id: 404,
    title: "EU-OSHA: Psychosocial Risk Management Framework",
    description: "European Agency for Safety and Health at Work's comprehensive framework for managing psychosocial risks, including assessment tools and case studies.",
    source: "EU-OSHA",
    url: "https://osha.europa.eu/en/themes/psychosocial-risks-and-stress",
    category: "compliance",
    type: "guide",
    tags: ["Psychosocial Risk", "Risk Management", "Compliance"],
  },
  {
    id: 405,
    title: "Mental Health Commission of Canada: Standard Implementation Guide",
    description: "Updated implementation guide for the Canadian national standard for psychological health and safety in the workplace.",
    source: "Mental Health Commission of Canada",
    url: "https://mentalhealthcommission.ca/national-standard/implementation/",
    category: "compliance",
    type: "guide",
    tags: ["Mental Health", "Compliance", "Guidelines"],
    country: "CA",
  },
  {
    id: 406,
    title: "Change Management as a WHS Compliance Obligation",
    description: "How organisational change management intersects with WHS compliance obligations, including psychosocial hazard considerations.",
    source: "Safe Work Australia",
    url: "https://www.safeworkaustralia.gov.au/safety-topic/change-management-whs",
    category: "compliance",
    type: "guide",
    tags: ["Change Management", "WHS", "Compliance"],
    country: "AU",
  },
  {
    id: 407,
    title: "People Risk in Financial Services: Regulatory Expectations",
    description: "Analysis of regulatory expectations around people risk management in financial services across APRA, ASIC, and international regulators.",
    source: "Deloitte",
    url: "https://www2.deloitte.com/au/en/pages/financial-services/articles/people-risk-regulatory.html",
    category: "compliance",
    type: "research",
    tags: ["People Risk", "Compliance", "Risk Management"],
    country: "AU",
  },
  {
    id: 408,
    title: "Remote Work Compliance: WHS Obligations for Distributed Teams",
    description: "Updated guidance on WHS compliance when employees work from home, including psychosocial risk assessment for remote workers.",
    source: "Safe Work Australia",
    url: "https://www.safeworkaustralia.gov.au/safety-topic/managing-health-and-safety/working-from-home",
    category: "compliance",
    type: "guide",
    tags: ["Remote Work", "WHS", "Compliance"],
    country: "AU",
  },
  {
    id: 409,
    title: "Psychosocial Safety Audit Frameworks",
    description: "Practical frameworks for conducting internal psychosocial safety audits aligned with ISO 45003 and Australian regulations.",
    source: "ISO",
    url: "https://www.iso.org/standard/64283.html",
    category: "compliance",
    type: "guide",
    tags: ["ISO Standards", "Psychosocial Risk", "Risk Management"],
  },
];

const policyResources: Resource[] = [
  // AUSTRALIA - FEDERAL
  {
    id: 301,
    title: "Work Health and Safety Act 2011 (Cth)",
    description: "Commonwealth Work Health and Safety Act establishing the primary framework for workplace health and safety in Australia.",
    source: "Federal Register of Legislation",
    url: "https://www.legislation.gov.au/Details/C2018C00293",
    category: "policy",
    type: "legislation",
    tags: ["Legislation", "WHS"],
    country: "AU",
    state: "Federal",
  },
  {
    id: 302,
    title: "Model Code of Practice: Managing Psychosocial Hazards at Work",
    description: "Safe Work Australia's approved Code of Practice providing practical guidance on managing psychosocial hazards.",
    source: "Safe Work Australia",
    url: "https://www.safeworkaustralia.gov.au/doc/model-code-practice-managing-psychosocial-hazards-work",
    category: "policy",
    type: "government",
    tags: ["Guidelines", "Psychosocial Risk"],
    country: "AU",
    state: "Federal",
  },
  {
    id: 303,
    title: "Fair Work Act 2009",
    description: "Primary legislation governing employment relationships, workplace rights, and industrial relations in Australia.",
    source: "Federal Register of Legislation",
    url: "https://www.legislation.gov.au/Details/C2021C00368",
    category: "policy",
    type: "legislation",
    tags: ["Legislation", "Government"],
    country: "AU",
    state: "Federal",
  },
  {
    id: 304,
    title: "Comcare: Psychological Health and Safety",
    description: "Commonwealth workplace regulator's guidance on managing psychological health and safety at work.",
    source: "Comcare",
    url: "https://www.comcare.gov.au/safe-healthy-work/prevent-harm/psychosocial-hazards",
    category: "policy",
    type: "government",
    tags: ["Guidelines", "Mental Health"],
    country: "AU",
    state: "Federal",
  },
  {
    id: 305,
    title: "Safe Work Australia: Model WHS Laws",
    description: "Overview of Australia's harmonised workplace health and safety laws framework.",
    source: "Safe Work Australia",
    url: "https://www.safeworkaustralia.gov.au/law-and-regulation/model-whs-laws",
    category: "policy",
    type: "government",
    tags: ["Legislation", "WHS"],
    country: "AU",
    state: "Federal",
  },
  // AUSTRALIA - NSW
  {
    id: 306,
    title: "Work Health and Safety Act 2011 (NSW)",
    description: "New South Wales Work Health and Safety legislation implementing the national model WHS laws.",
    source: "NSW Legislation",
    url: "https://legislation.nsw.gov.au/view/html/inforce/current/act-2011-010",
    category: "policy",
    type: "legislation",
    tags: ["Legislation", "WHS"],
    country: "AU",
    state: "NSW",
  },
  {
    id: 307,
    title: "SafeWork NSW: Psychosocial Hazards",
    description: "SafeWork NSW guidance on identifying and managing psychosocial hazards in the workplace.",
    source: "SafeWork NSW",
    url: "https://www.safework.nsw.gov.au/hazards-a-z/mental-health-at-work",
    category: "policy",
    type: "government",
    tags: ["Guidelines", "Psychosocial Risk"],
    country: "AU",
    state: "NSW",
  },
  {
    id: 308,
    title: "SIRA NSW Workers Compensation Guide",
    description: "State Insurance Regulatory Authority guidance on workers compensation including psychological injury claims.",
    source: "SIRA NSW",
    url: "https://www.sira.nsw.gov.au/workers-compensation-claims-guide",
    category: "policy",
    type: "government",
    tags: ["Guidelines", "Government"],
    country: "AU",
    state: "NSW",
  },
  // AUSTRALIA - VIC
  {
    id: 309,
    title: "Occupational Health and Safety Act 2004 (Vic)",
    description: "Victoria's primary workplace safety legislation setting out duties and requirements.",
    source: "Victorian Legislation",
    url: "https://www.legislation.vic.gov.au/in-force/acts/occupational-health-and-safety-act-2004/",
    category: "policy",
    type: "legislation",
    tags: ["Legislation", "WHS"],
    country: "AU",
    state: "VIC",
  },
  {
    id: 310,
    title: "WorkSafe Victoria: Mental Health at Work",
    description: "WorkSafe Victoria's comprehensive resources for managing mental health in the workplace.",
    source: "WorkSafe Victoria",
    url: "https://www.worksafe.vic.gov.au/mental-health-work",
    category: "policy",
    type: "government",
    tags: ["Guidelines", "Mental Health"],
    country: "AU",
    state: "VIC",
  },
  {
    id: 311,
    title: "Occupational Health and Safety Regulations 2017 (Vic)",
    description: "Victoria's OHS Regulations including psychosocial risk requirements from December 2025.",
    source: "Victorian Legislation",
    url: "https://www.legislation.vic.gov.au/in-force/statutory-rules/occupational-health-and-safety-regulations-2017/",
    category: "policy",
    type: "legislation",
    tags: ["Legislation", "Regulations"],
    country: "AU",
    state: "VIC",
  },
  // AUSTRALIA - QLD
  {
    id: 312,
    title: "Work Health and Safety Act 2011 (Qld)",
    description: "Queensland's Work Health and Safety Act implementing the national model WHS laws.",
    source: "Queensland Legislation",
    url: "https://www.legislation.qld.gov.au/view/html/inforce/current/act-2011-018",
    category: "policy",
    type: "legislation",
    tags: ["Legislation", "WHS"],
    country: "AU",
    state: "QLD",
  },
  {
    id: 313,
    title: "WorkSafe Queensland: Psychosocial Hazards",
    description: "Queensland regulator's guidance on managing psychosocial hazards in the workplace.",
    source: "WorkSafe Queensland",
    url: "https://www.worksafe.qld.gov.au/safety-and-prevention/hazards/psychosocial-hazards",
    category: "policy",
    type: "government",
    tags: ["Guidelines", "Psychosocial Risk"],
    country: "AU",
    state: "QLD",
  },
  // AUSTRALIA - WA
  {
    id: 314,
    title: "Work Health and Safety Act 2020 (WA)",
    description: "Western Australia's WHS Act harmonising with the national model laws effective March 2022.",
    source: "WA Legislation",
    url: "https://www.legislation.wa.gov.au/legislation/statutes.nsf/main_mrtitle_13803_homepage.html",
    category: "policy",
    type: "legislation",
    tags: ["Legislation", "WHS"],
    country: "AU",
    state: "WA",
  },
  {
    id: 315,
    title: "WorkSafe WA: Mental Health",
    description: "WorkSafe WA guidance on managing psychological health and psychosocial hazards.",
    source: "WorkSafe WA",
    url: "https://www.worksafe.wa.gov.au/mental-health",
    category: "policy",
    type: "government",
    tags: ["Guidelines", "Mental Health"],
    country: "AU",
    state: "WA",
  },
  // AUSTRALIA - SA
  {
    id: 316,
    title: "Work Health and Safety Act 2012 (SA)",
    description: "South Australia's Work Health and Safety legislation.",
    source: "SA Legislation",
    url: "https://www.legislation.sa.gov.au/lz?path=%2FC%2FA%2FWork%20Health%20and%20Safety%20Act%202012",
    category: "policy",
    type: "legislation",
    tags: ["Legislation", "WHS"],
    country: "AU",
    state: "SA",
  },
  {
    id: 317,
    title: "SafeWork SA: Psychosocial Hazards",
    description: "SafeWork SA's resources for identifying and managing psychosocial risks at work.",
    source: "SafeWork SA",
    url: "https://www.safework.sa.gov.au/workers/health-and-wellbeing/psychological-health",
    category: "policy",
    type: "government",
    tags: ["Guidelines", "Psychosocial Risk"],
    country: "AU",
    state: "SA",
  },
  // AUSTRALIA - TAS
  {
    id: 318,
    title: "Work Health and Safety Act 2012 (Tas)",
    description: "Tasmania's Work Health and Safety Act implementing the national model laws.",
    source: "Tasmanian Legislation",
    url: "https://www.legislation.tas.gov.au/view/html/inforce/current/act-2012-001",
    category: "policy",
    type: "legislation",
    tags: ["Legislation", "WHS"],
    country: "AU",
    state: "TAS",
  },
  {
    id: 319,
    title: "WorkSafe Tasmania: Mental Health",
    description: "WorkSafe Tasmania guidance on workplace mental health and psychosocial hazards.",
    source: "WorkSafe Tasmania",
    url: "https://www.worksafe.tas.gov.au/topics/Health-and-safety/safety-topics/mental-health",
    category: "policy",
    type: "government",
    tags: ["Guidelines", "Mental Health"],
    country: "AU",
    state: "TAS",
  },
  // AUSTRALIA - ACT
  {
    id: 320,
    title: "Work Health and Safety Act 2011 (ACT)",
    description: "Australian Capital Territory's Work Health and Safety legislation.",
    source: "ACT Legislation",
    url: "https://www.legislation.act.gov.au/a/2011-35",
    category: "policy",
    type: "legislation",
    tags: ["Legislation", "WHS"],
    country: "AU",
    state: "ACT",
  },
  {
    id: 321,
    title: "WorkSafe ACT: Psychosocial Hazards",
    description: "WorkSafe ACT guidance on managing psychosocial risks in the workplace.",
    source: "WorkSafe ACT",
    url: "https://www.worksafe.act.gov.au/health-and-safety-portal/managing-health-and-safety/psychosocial",
    category: "policy",
    type: "government",
    tags: ["Guidelines", "Psychosocial Risk"],
    country: "AU",
    state: "ACT",
  },
  // AUSTRALIA - NT
  {
    id: 322,
    title: "Work Health and Safety (National Uniform Legislation) Act 2011 (NT)",
    description: "Northern Territory's Work Health and Safety legislation.",
    source: "NT Legislation",
    url: "https://legislation.nt.gov.au/en/Legislation/WORK-HEALTH-AND-SAFETY-NATIONAL-UNIFORM-LEGISLATION-ACT-2011",
    category: "policy",
    type: "legislation",
    tags: ["Legislation", "WHS"],
    country: "AU",
    state: "NT",
  },
  {
    id: 323,
    title: "NT WorkSafe: Psychological Health",
    description: "NT WorkSafe resources for managing psychological health in the workplace.",
    source: "NT WorkSafe",
    url: "https://worksafe.nt.gov.au/safety-and-prevention/hazards/psychological-health",
    category: "policy",
    type: "government",
    tags: ["Guidelines", "Mental Health"],
    country: "AU",
    state: "NT",
  },
  // NEW ZEALAND
  {
    id: 324,
    title: "Health and Safety at Work Act 2015",
    description: "New Zealand's primary workplace health and safety legislation establishing duties and requirements.",
    source: "New Zealand Legislation",
    url: "https://www.legislation.govt.nz/act/public/2015/0070/latest/DLM5976660.html",
    category: "policy",
    type: "legislation",
    tags: ["Legislation", "WHS"],
    country: "NZ",
  },
  {
    id: 325,
    title: "WorkSafe NZ: Mental Health at Work",
    description: "WorkSafe New Zealand's guidance on supporting mental health and managing psychosocial risks.",
    source: "WorkSafe New Zealand",
    url: "https://www.worksafe.govt.nz/managing-health-and-safety/mental-health/",
    category: "policy",
    type: "government",
    tags: ["Guidelines", "Mental Health"],
    country: "NZ",
  },
  {
    id: 326,
    title: "Health and Safety at Work (General Risk and Workplace Management) Regulations 2016",
    description: "New Zealand regulations covering workplace risk management requirements.",
    source: "New Zealand Legislation",
    url: "https://www.legislation.govt.nz/regulation/public/2016/0013/latest/DLM6727530.html",
    category: "policy",
    type: "legislation",
    tags: ["Legislation", "Regulations"],
    country: "NZ",
  },
  {
    id: 327,
    title: "WorkSafe NZ: Good Practices",
    description: "Approved codes of practice and good practice guidelines for New Zealand workplaces.",
    source: "WorkSafe New Zealand",
    url: "https://www.worksafe.govt.nz/laws-and-regulations/codes-of-practice/",
    category: "policy",
    type: "government",
    tags: ["Guidelines", "Government"],
    country: "NZ",
  },
  // UNITED KINGDOM
  {
    id: 328,
    title: "Health and Safety at Work etc. Act 1974",
    description: "UK's primary legislation for workplace health and safety.",
    source: "UK Legislation",
    url: "https://www.legislation.gov.uk/ukpga/1974/37/contents",
    category: "policy",
    type: "legislation",
    tags: ["Legislation", "WHS"],
    country: "UK",
  },
  {
    id: 329,
    title: "HSE: Managing Stress at Work",
    description: "Health and Safety Executive guidance on preventing work-related stress using the Management Standards approach.",
    source: "Health and Safety Executive",
    url: "https://www.hse.gov.uk/stress/",
    category: "policy",
    type: "government",
    tags: ["Guidelines", "Stress"],
    country: "UK",
  },
  {
    id: 330,
    title: "Management of Health and Safety at Work Regulations 1999",
    description: "UK regulations requiring employers to assess and manage workplace risks.",
    source: "UK Legislation",
    url: "https://www.legislation.gov.uk/uksi/1999/3242/contents/made",
    category: "policy",
    type: "legislation",
    tags: ["Legislation", "Regulations"],
    country: "UK",
  },
  {
    id: 331,
    title: "HSE: Stress Risk Assessment Template",
    description: "HSE's template for conducting stress risk assessments using the Management Standards.",
    source: "Health and Safety Executive",
    url: "https://www.hse.gov.uk/stress/standards/downloads.htm",
    category: "policy",
    type: "government",
    tags: ["Guidelines", "Risk Management"],
    country: "UK",
  },
  {
    id: 332,
    title: "Equality Act 2010",
    description: "UK legislation protecting people from discrimination in the workplace and wider society.",
    source: "UK Legislation",
    url: "https://www.legislation.gov.uk/ukpga/2010/15/contents",
    category: "policy",
    type: "legislation",
    tags: ["Legislation", "Government"],
    country: "UK",
  },
  // CANADA
  {
    id: 333,
    title: "Canada Labour Code, Part II",
    description: "Federal legislation governing occupational health and safety for federally regulated workplaces.",
    source: "Justice Laws Canada",
    url: "https://laws-lois.justice.gc.ca/eng/acts/L-2/index.html",
    category: "policy",
    type: "legislation",
    tags: ["Legislation", "WHS"],
    country: "CA",
  },
  {
    id: 334,
    title: "National Standard for Psychological Health and Safety",
    description: "CAN/CSA-Z1003 voluntary standard for psychological health and safety in the workplace.",
    source: "Mental Health Commission of Canada",
    url: "https://mentalhealthcommission.ca/national-standard/",
    category: "policy",
    type: "government",
    tags: ["Guidelines", "Mental Health"],
    country: "CA",
  },
  {
    id: 335,
    title: "CCOHS: Workplace Mental Health",
    description: "Canadian Centre for Occupational Health and Safety resources on mental health.",
    source: "CCOHS",
    url: "https://www.ccohs.ca/topics/wellness/mentalhealth/",
    category: "policy",
    type: "government",
    tags: ["Guidelines", "Mental Health"],
    country: "CA",
  },
  {
    id: 336,
    title: "Canada Occupational Health and Safety Regulations",
    description: "Federal regulations under the Canada Labour Code for workplace safety.",
    source: "Justice Laws Canada",
    url: "https://laws-lois.justice.gc.ca/eng/regulations/sor-86-304/",
    category: "policy",
    type: "legislation",
    tags: ["Legislation", "Regulations"],
    country: "CA",
  },
  {
    id: 337,
    title: "Harassment and Violence Prevention Regulations",
    description: "Federal regulations requiring employers to prevent and address workplace harassment and violence.",
    source: "Government of Canada",
    url: "https://www.canada.ca/en/employment-social-development/programs/workplace-health-safety/harassment-violence-prevention.html",
    category: "policy",
    type: "legislation",
    tags: ["Legislation", "Psychosocial Risk"],
    country: "CA",
  },
  // UNITED STATES
  {
    id: 338,
    title: "Occupational Safety and Health Act of 1970",
    description: "Primary US federal law governing workplace safety and establishing OSHA.",
    source: "OSHA",
    url: "https://www.osha.gov/laws-regs/oshact/completeoshact",
    category: "policy",
    type: "legislation",
    tags: ["Legislation", "WHS"],
    country: "US",
  },
  {
    id: 339,
    title: "OSHA: Workplace Violence Prevention",
    description: "OSHA guidance on preventing workplace violence including healthcare and retail sectors.",
    source: "OSHA",
    url: "https://www.osha.gov/workplace-violence",
    category: "policy",
    type: "government",
    tags: ["Guidelines", "Safety"],
    country: "US",
  },
  {
    id: 340,
    title: "NIOSH: Total Worker Health",
    description: "NIOSH's integrated approach to worker safety, health, and well-being.",
    source: "CDC - NIOSH",
    url: "https://www.cdc.gov/niosh/twh/",
    category: "policy",
    type: "government",
    tags: ["Guidelines", "Wellbeing"],
    country: "US",
  },
  {
    id: 341,
    title: "NIOSH: Stress at Work",
    description: "NIOSH publication on the causes and prevention of job stress.",
    source: "CDC - NIOSH",
    url: "https://www.cdc.gov/niosh/docs/99-101/",
    category: "policy",
    type: "research",
    tags: ["Research", "Stress"],
    country: "US",
  },
  {
    id: 342,
    title: "ADA and Mental Health in the Workplace",
    description: "EEOC guidance on the Americans with Disabilities Act and mental health conditions.",
    source: "EEOC",
    url: "https://www.eeoc.gov/laws/guidance/depression-ptsd-other-mental-health-conditions-workplace-your-legal-rights",
    category: "policy",
    type: "government",
    tags: ["Legislation", "Mental Health"],
    country: "US",
  },
  {
    id: 343,
    title: "OSHA General Duty Clause",
    description: "Section 5(a)(1) requiring employers to provide workplaces free from recognized hazards.",
    source: "OSHA",
    url: "https://www.osha.gov/laws-regs/oshact/section5-duties",
    category: "policy",
    type: "legislation",
    tags: ["Legislation", "WHS"],
    country: "US",
  },
  {
    id: 344,
    title: "Cal/OSHA: Workplace Violence Prevention",
    description: "California's workplace violence prevention requirements for all employers.",
    source: "Cal/OSHA",
    url: "https://www.dir.ca.gov/dosh/workplace-violence.html",
    category: "policy",
    type: "government",
    tags: ["Guidelines", "Safety"],
    country: "US",
  },
  {
    id: 410,
    title: "Fair Work Ombudsman: Right to Disconnect",
    description: "Fair Work Ombudsman guidance on the right to disconnect provisions, including employee rights and employer obligations under recent legislative changes.",
    source: "Fair Work Ombudsman",
    url: "https://www.fairwork.gov.au/employment-conditions/hours-of-work-breaks-and-rosters/right-to-disconnect",
    category: "policy",
    type: "government",
    tags: ["Right to Disconnect", "Legislation", "Government"],
    country: "AU",
    state: "Federal",
  },
  {
    id: 411,
    title: "Fair Work Ombudsman: Flexible Work Arrangements",
    description: "Updated guidance on employee rights to request flexible work arrangements and employer obligations to genuinely consider requests.",
    source: "Fair Work Ombudsman",
    url: "https://www.fairwork.gov.au/employment-conditions/flexibility-in-the-workplace/flexible-working-arrangements",
    category: "policy",
    type: "government",
    tags: ["Remote Work", "Legislation", "Government"],
    country: "AU",
    state: "Federal",
  },
  {
    id: 412,
    title: "Remote Work Policy Frameworks for Australian Employers",
    description: "Prof John Hopkins' research-backed framework for developing effective remote and hybrid work policies in Australian organisations.",
    source: "Deakin University",
    url: "https://www.deakin.edu.au/about-deakin/people/john-hopkins",
    category: "policy",
    type: "research",
    tags: ["Remote Work", "Hybrid Work", "Research"],
    country: "AU",
  },
  {
    id: 413,
    title: "Return to Office Mandates: Policy Implications",
    description: "Prof John Hopkins' analysis of return-to-office mandate policies, their effectiveness, and the legal and cultural risks organisations face.",
    source: "Deakin University",
    url: "https://www.deakin.edu.au/about-deakin/people/john-hopkins",
    category: "policy",
    type: "research",
    tags: ["Return to Office", "Remote Work", "Research"],
    country: "AU",
  },
  {
    id: 414,
    title: "Comcare: Updated Psychosocial Safety Guidance 2024",
    description: "Comcare's latest guidance updates for Commonwealth employers on meeting psychosocial safety obligations.",
    source: "Comcare",
    url: "https://www.comcare.gov.au/safe-healthy-work/prevent-harm/psychosocial-hazards",
    category: "policy",
    type: "government",
    tags: ["Psychosocial Risk", "Guidelines", "Government"],
    country: "AU",
    state: "Federal",
  },
  {
    id: 415,
    title: "APRA: CPS 230 Operational Risk Management",
    description: "APRA's prudential standard on operational risk management, including expectations around people risk and workforce resilience for regulated entities.",
    source: "APRA",
    url: "https://www.apra.gov.au/cps-230-operational-risk-management",
    category: "policy",
    type: "government",
    tags: ["People Risk", "Risk Management", "Regulations"],
    country: "AU",
  },
  {
    id: 416,
    title: "ASIC: Workplace Culture and Corporate Governance",
    description: "ASIC's position on how workplace culture and people risk management factor into corporate governance and director obligations.",
    source: "ASIC",
    url: "https://asic.gov.au/regulatory-resources/corporate-governance/workplace-culture",
    category: "policy",
    type: "government",
    tags: ["People Risk", "Compliance", "Government"],
    country: "AU",
  },
  {
    id: 417,
    title: "EU Right to Disconnect Directive",
    description: "European Parliament's framework for the right to disconnect, influencing workplace policy across EU member states.",
    source: "European Parliament",
    url: "https://www.europarl.europa.eu/legislative-train/right-to-disconnect",
    category: "policy",
    type: "legislation",
    tags: ["Right to Disconnect", "Legislation", "Remote Work"],
  },
  {
    id: 418,
    title: "EU-OSHA: Psychosocial Risks Policy Framework",
    description: "European Agency for Safety and Health at Work's policy framework for managing psychosocial risks across EU member states.",
    source: "EU-OSHA",
    url: "https://osha.europa.eu/en/themes/psychosocial-risks-and-stress",
    category: "policy",
    type: "government",
    tags: ["Psychosocial Risk", "Guidelines", "Regulations"],
  },
  {
    id: 419,
    title: "Ireland: Right to Disconnect Code of Practice",
    description: "Ireland's code of practice on the right to disconnect, one of the first national implementations providing a model for other jurisdictions.",
    source: "Workplace Relations Commission (Ireland)",
    url: "https://www.workplacerelations.ie/en/what_you_should_know/codes_practice/code-of-practice-for-employers-and-employees-on-the-right-to-disconnect.html",
    category: "policy",
    type: "government",
    tags: ["Right to Disconnect", "Guidelines", "Government"],
  },
  {
    id: 420,
    title: "Canada: Bill C-65 Harassment and Violence Prevention",
    description: "Canadian federal legislation strengthening protections against harassment and violence in federally regulated workplaces.",
    source: "Government of Canada",
    url: "https://www.canada.ca/en/employment-social-development/programs/workplace-health-safety/harassment-violence-prevention.html",
    category: "policy",
    type: "legislation",
    tags: ["Legislation", "Psychosocial Risk", "Government"],
    country: "CA",
  },
  {
    id: 421,
    title: "Mental Health Commission of Canada: Workplace Standard Updates",
    description: "Latest updates to the Canadian national standard for psychological health and safety, including new implementation resources.",
    source: "Mental Health Commission of Canada",
    url: "https://mentalhealthcommission.ca/national-standard/",
    category: "policy",
    type: "government",
    tags: ["Mental Health", "Guidelines", "Government"],
    country: "CA",
  },
  {
    id: 422,
    title: "WorkSafe Victoria: Psychosocial Regulations December 2025",
    description: "New psychosocial regulations for Victoria commencing December 2025, establishing specific employer duties for psychosocial hazard management.",
    source: "WorkSafe Victoria",
    url: "https://www.worksafe.vic.gov.au/psychosocial-regulations-2025",
    category: "policy",
    type: "legislation",
    tags: ["Legislation", "Psychosocial Risk", "Regulations"],
    country: "AU",
    state: "VIC",
  },
  {
    id: 423,
    title: "France: Right to Disconnect Law",
    description: "France's pioneering 2017 right to disconnect legislation and its impact on workplace policy development internationally.",
    source: "French Ministry of Labour",
    url: "https://www.legifrance.gouv.fr/codes/article_lc/LEGIARTI000033024361",
    category: "policy",
    type: "legislation",
    tags: ["Right to Disconnect", "Legislation", "Remote Work"],
  },
  {
    id: 424,
    title: "Ontario: Working for Workers Act — Right to Disconnect",
    description: "Ontario's Working for Workers Act requiring employers with 25+ employees to establish a written disconnecting from work policy.",
    source: "Ontario Government",
    url: "https://www.ontario.ca/document/your-guide-employment-standards-act-0/written-policy-disconnecting-from-work",
    category: "policy",
    type: "legislation",
    tags: ["Right to Disconnect", "Legislation", "Government"],
    country: "CA",
  },
];

const allResources = [...performanceResources, ...wellbeingResources, ...complianceResources, ...policyResources];

function useOgImages(resources: Resource[]) {
  const [images, setImages] = useState<Record<string, string | null>>({});
  const fetchedRef = useRef(new Set<string>());

  useEffect(() => {
    const urls = resources.map((r) => r.url).filter((u) => !fetchedRef.current.has(u));
    if (urls.length === 0) return;

    urls.forEach((u) => fetchedRef.current.add(u));

    const fetchAll = async () => {
      const batchSize = 30;
      for (let i = 0; i < urls.length; i += batchSize) {
        const batch = urls.slice(i, i + batchSize);
        try {
          const res = await apiRequest("POST", "/api/og-images", { urls: batch });
          const data = await res.json();
          setImages((prev) => ({ ...prev, ...data }));
        } catch {
          const fallback: Record<string, null> = {};
          batch.forEach((u) => (fallback[u] = null));
          setImages((prev) => ({ ...prev, ...fallback }));
        }
      }
    };

    fetchAll();
  }, [resources]);

  return images;
}

const performanceImages = [imgEngagement, imgPerformance, imgLeadership, imgFeedback, imgRetention, imgCulture, imgPerfPresentation, imgPerfTeamwork, imgPerfDataReview, imgPerfGoals, imgGenBrainstorm, imgGenFocusedWork, imgRemoteHybrid, imgMiddleMgmt, imgChangeMgmt, imgDigitalWork];
const wellbeingImages = [imgWellbeing, imgBurnout, imgTeam, imgRetention, imgWellMeditation, imgWellHappyTeam, imgWellFitness, imgWellSupport, imgGenBrainstorm, imgCulture, imgPositivePsych, imgPsychSupport, imgQuietDisengage];
const complianceImages = [imgCompliance, imgSafety, imgRisk, imgCompLegal, imgCompInspection, imgCompBoardroom, imgResearch, imgGenFocusedWork, imgPsychSupport, imgChangeMgmt];
const policyImages = [imgGovernment, imgPolParliament, imgPolLawBooks, imgPolDocument, imgCompLegal, imgResearch, imgCompBoardroom, imgGenFocusedWork, imgPolicyGov, imgDigitalWork];

function hashString(str: string): number {
  let hash = 0;
  for (let i = 0; i < str.length; i++) {
    const char = str.charCodeAt(i);
    hash = ((hash << 5) - hash) + char;
    hash |= 0;
  }
  return Math.abs(hash);
}

function getFallbackImage(resource: Resource): string {
  const cat = resource.category;
  const type = resource.type;
  const hash = hashString(resource.title + resource.url);

  let pool: string[];
  if (type === "legislation" || type === "government" || cat === "policy") {
    pool = policyImages;
  } else if (cat === "compliance") {
    pool = complianceImages;
  } else if (cat === "wellbeing") {
    pool = wellbeingImages;
  } else if (cat === "performance") {
    pool = performanceImages;
  } else {
    pool = [...performanceImages, ...wellbeingImages, imgResearch, imgGenBrainstorm];
  }

  return pool[hash % pool.length];
}

function ResourceCard({ resource, ogImage }: { resource: Resource; ogImage?: string | null }) {
  const [imgError, setImgError] = useState(false);
  const hasOgImage = ogImage && !imgError;
  const fallbackSrc = getFallbackImage(resource);

  return (
    <a href={resource.url} target="_blank" rel="noopener noreferrer">
      <Card className="h-full flex flex-col hover-elevate shadow-soft transition-default overflow-hidden" data-testid={`resource-${resource.id}`}>
        <div className="w-full h-40 bg-muted/30 overflow-hidden flex-shrink-0">
          <img
            src={hasOgImage ? ogImage : fallbackSrc}
            alt=""
            className="w-full h-full object-cover"
            loading="lazy"
            onError={() => setImgError(true)}
          />
        </div>
        <div className="p-5 flex flex-col flex-grow">
          <div className="flex items-center gap-2 mb-2 flex-wrap">
            <Badge variant="outline" className="text-xs">
              {resource.source}
            </Badge>
            {resource.country && (
              <Badge variant="secondary" className="text-xs">
                {resource.country}
              </Badge>
            )}
            {resource.state && (
              <Badge variant="secondary" className="text-xs">
                {resource.state}
              </Badge>
            )}
            <ExternalLink className="h-3 w-3 text-muted-foreground flex-shrink-0" />
          </div>
          <h3 className="font-semibold mb-2 line-clamp-2">{resource.title}</h3>
          <p className="text-sm text-muted-foreground flex-grow mb-3 line-clamp-3">
            {resource.description}
          </p>
          <div className="flex flex-wrap gap-1">
            {resource.tags.map(tag => (
              <span key={tag} className={`text-xs px-2 py-0.5 rounded-full ${tagColors[tag] || "bg-muted"}`}>
                {tag}
              </span>
            ))}
          </div>
        </div>
      </Card>
    </a>
  );
}

function CategoryTab({ 
  resources, 
  searchQuery, 
  setSearchQuery, 
  selectedTags, 
  setSelectedTags,
  ogImages
}: { 
  resources: Resource[];
  searchQuery: string;
  setSearchQuery: (query: string) => void;
  selectedTags: string[];
  setSelectedTags: (tags: string[]) => void;
  ogImages: Record<string, string | null>;
}) {
  const allTags = Array.from(new Set(resources.flatMap(r => r.tags))).sort();

  const filteredResources = resources.filter((resource) => {
    const matchesSearch = resource.title.toLowerCase().includes(searchQuery.toLowerCase()) ||
                          resource.description.toLowerCase().includes(searchQuery.toLowerCase()) ||
                          resource.source.toLowerCase().includes(searchQuery.toLowerCase());
    const matchesTags = selectedTags.length === 0 || selectedTags.some(tag => resource.tags.includes(tag));
    return matchesSearch && matchesTags;
  });

  const toggleTag = (tag: string) => {
    setSelectedTags(
      selectedTags.includes(tag) 
        ? selectedTags.filter(t => t !== tag) 
        : [...selectedTags, tag]
    );
  };

  return (
    <div>
      <div className="relative max-w-md mb-6">
        <Search className="absolute left-3 top-1/2 -translate-y-1/2 h-4 w-4 text-muted-foreground" />
        <Input
          type="search"
          placeholder="Search resources..."
          className="pl-10"
          value={searchQuery}
          onChange={(e) => setSearchQuery(e.target.value)}
          data-testid="input-search-category"
        />
      </div>

      <div className="mb-6">
        <p className="text-sm text-muted-foreground mb-3">Filter by topic:</p>
        <div className="flex flex-wrap gap-2">
          {allTags.map((tag) => (
            <Button
              key={tag}
              variant={selectedTags.includes(tag) ? "default" : "ghost"}
              size="sm"
              onClick={() => toggleTag(tag)}
              className={`text-xs ${selectedTags.includes(tag) ? "" : tagColors[tag]}`}
              data-testid={`tag-${tag.toLowerCase().replace(/\s+/g, '-')}`}
            >
              {tag}
            </Button>
          ))}
          {selectedTags.length > 0 && (
            <Button
              variant="ghost"
              size="sm"
              onClick={() => setSelectedTags([])}
              className="text-xs text-muted-foreground"
              data-testid="button-clear-tags"
            >
              Clear all
            </Button>
          )}
        </div>
      </div>

      <p className="text-sm text-muted-foreground mb-6" data-testid="text-results-count">
        Showing {filteredResources.length} of {resources.length} resources
      </p>

      <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-6">
        {filteredResources.map((resource, index) => (
          <motion.div
            key={resource.id}
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.3, delay: Math.min(index * 0.02, 0.5) }}
          >
            <ResourceCard resource={resource} ogImage={ogImages[resource.url]} />
          </motion.div>
        ))}
      </div>

      {filteredResources.length === 0 && (
        <div className="text-center py-12">
          <p className="text-muted-foreground">No resources found matching your criteria.</p>
          <Button 
            variant="outline" 
            className="mt-4"
            onClick={() => {
              setSearchQuery("");
              setSelectedTags([]);
            }}
            data-testid="button-reset-filters"
          >
            Reset Filters
          </Button>
        </div>
      )}
    </div>
  );
}

function PolicyTab({ ogImages }: { ogImages: Record<string, string | null> }) {
  const [searchQuery, setSearchQuery] = useState("");
  const [selectedCountry, setSelectedCountry] = useState<Country | "all">("all");
  const [selectedState, setSelectedState] = useState<AustralianState | "all">("all");
  const [selectedTags, setSelectedTags] = useState<string[]>([]);

  const allTags = Array.from(new Set(policyResources.flatMap(r => r.tags))).sort();

  const filteredResources = policyResources.filter((resource) => {
    const matchesSearch = resource.title.toLowerCase().includes(searchQuery.toLowerCase()) ||
                          resource.description.toLowerCase().includes(searchQuery.toLowerCase()) ||
                          resource.source.toLowerCase().includes(searchQuery.toLowerCase());
    const matchesCountry = selectedCountry === "all" || resource.country === selectedCountry;
    const matchesState = selectedState === "all" || resource.state === selectedState || 
                        (selectedCountry !== "AU" && !resource.state);
    const matchesTags = selectedTags.length === 0 || selectedTags.some(tag => resource.tags.includes(tag));
    return matchesSearch && matchesCountry && matchesState && matchesTags;
  });

  const toggleTag = (tag: string) => {
    setSelectedTags(
      selectedTags.includes(tag) 
        ? selectedTags.filter(t => t !== tag) 
        : [...selectedTags, tag]
    );
  };

  return (
    <div>
      <div className="relative max-w-md mb-6">
        <Search className="absolute left-3 top-1/2 -translate-y-1/2 h-4 w-4 text-muted-foreground" />
        <Input
          type="search"
          placeholder="Search policy resources..."
          className="pl-10"
          value={searchQuery}
          onChange={(e) => setSearchQuery(e.target.value)}
          data-testid="input-search-policy"
        />
      </div>

      <div className="mb-6">
        <p className="text-sm text-muted-foreground mb-3">Filter by country:</p>
        <div className="flex flex-wrap gap-2">
          <Button
            variant={selectedCountry === "all" ? "default" : "outline"}
            size="sm"
            onClick={() => {
              setSelectedCountry("all");
              setSelectedState("all");
            }}
            data-testid="filter-country-all"
          >
            All Countries
          </Button>
          {countries.map((country) => (
            <Button
              key={country.id}
              variant={selectedCountry === country.id ? "default" : "outline"}
              size="sm"
              onClick={() => {
                setSelectedCountry(country.id);
                if (country.id !== "AU") setSelectedState("all");
              }}
              data-testid={`filter-country-${country.id.toLowerCase()}`}
            >
              {country.label}
            </Button>
          ))}
        </div>
      </div>

      {selectedCountry === "AU" && (
        <div className="mb-6">
          <p className="text-sm text-muted-foreground mb-3">Filter by state/territory:</p>
          <div className="flex flex-wrap gap-2">
            <Button
              variant={selectedState === "all" ? "default" : "outline"}
              size="sm"
              onClick={() => setSelectedState("all")}
              data-testid="filter-state-all"
            >
              All States
            </Button>
            {australianStates.map((state) => (
              <Button
                key={state.id}
                variant={selectedState === state.id ? "default" : "outline"}
                size="sm"
                onClick={() => setSelectedState(state.id)}
                data-testid={`filter-state-${state.id.toLowerCase()}`}
              >
                {state.label}
              </Button>
            ))}
          </div>
        </div>
      )}

      <div className="mb-6">
        <p className="text-sm text-muted-foreground mb-3">Filter by topic:</p>
        <div className="flex flex-wrap gap-2">
          {allTags.map((tag) => (
            <Button
              key={tag}
              variant={selectedTags.includes(tag) ? "default" : "ghost"}
              size="sm"
              onClick={() => toggleTag(tag)}
              className={`text-xs ${selectedTags.includes(tag) ? "" : tagColors[tag]}`}
              data-testid={`policy-tag-${tag.toLowerCase().replace(/\s+/g, '-')}`}
            >
              {tag}
            </Button>
          ))}
          {selectedTags.length > 0 && (
            <Button
              variant="ghost"
              size="sm"
              onClick={() => setSelectedTags([])}
              className="text-xs text-muted-foreground"
              data-testid="button-clear-policy-tags"
            >
              Clear all
            </Button>
          )}
        </div>
      </div>

      <p className="text-sm text-muted-foreground mb-6" data-testid="text-policy-results-count">
        Showing {filteredResources.length} of {policyResources.length} resources
      </p>

      <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-6">
        {filteredResources.map((resource, index) => (
          <motion.div
            key={resource.id}
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.3, delay: Math.min(index * 0.02, 0.5) }}
          >
            <ResourceCard resource={resource} ogImage={ogImages[resource.url]} />
          </motion.div>
        ))}
      </div>

      {filteredResources.length === 0 && (
        <div className="text-center py-12">
          <p className="text-muted-foreground">No resources found matching your criteria.</p>
          <Button 
            variant="outline" 
            className="mt-4"
            onClick={() => {
              setSearchQuery("");
              setSelectedCountry("all");
              setSelectedState("all");
              setSelectedTags([]);
            }}
            data-testid="button-reset-policy-filters"
          >
            Reset Filters
          </Button>
        </div>
      )}
    </div>
  );
}

export default function Resources() {
  const [activeTab, setActiveTab] = useState<string>("all");
  const [allSearch, setAllSearch] = useState("");
  const [allTags, setAllTags] = useState<string[]>([]);
  const [performanceSearch, setPerformanceSearch] = useState("");
  const [performanceTags, setPerformanceTags] = useState<string[]>([]);
  const [wellbeingSearch, setWellbeingSearch] = useState("");
  const [wellbeingTags, setWellbeingTags] = useState<string[]>([]);
  const [complianceSearch, setComplianceSearch] = useState("");
  const [complianceTags, setComplianceTags] = useState<string[]>([]);

  const ogImages = useOgImages(allResources);
  const tabConfig = [
    { 
      id: "all", 
      label: "All", 
      icon: LayoutGrid,
      iconColor: "text-slate-500",
      description: "Browse all resources across performance, wellbeing, compliance, and policy",
      count: allResources.length
    },
    { 
      id: "performance", 
      label: "Performance", 
      icon: TrendingUp,
      iconColor: "text-blue-500",
      description: "Research-backed articles on employee performance, productivity, goal-setting, and feedback",
      count: performanceResources.length
    },
    { 
      id: "wellbeing", 
      label: "Wellbeing", 
      icon: Heart,
      iconColor: "text-rose-500",
      description: "Mental health, work-life balance, burnout prevention, and employee wellness",
      count: wellbeingResources.length
    },
    { 
      id: "compliance", 
      label: "Compliance", 
      icon: Shield,
      iconColor: "text-amber-500",
      description: "WHS compliance, psychosocial risk management, and workplace safety",
      count: complianceResources.length
    },
    { 
      id: "policy", 
      label: "Policy", 
      icon: Scale,
      iconColor: "text-emerald-600",
      description: "Legislations, government resources, and support structures by country",
      count: policyResources.length
    },
  ];

  return (
    <div className="min-h-screen flex flex-col">
      <Navigation />
      <main className="flex-1 pt-16">
        <section className="py-20 md:py-28 bg-gradient-to-b from-background to-card">
          <div className="container px-4 md:px-6">
            <motion.div
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.6 }}
              className="text-center max-w-3xl mx-auto"
            >
              <Badge variant="secondary" className="mb-4">{allResources.length}+ Curated Resources</Badge>
              <h1 className="text-4xl md:text-5xl font-bold mb-6">
                Insights for workforce intelligence
              </h1>
              <p className="text-lg text-muted-foreground mb-8">
                Explore our curated library of articles, research papers, legislation, and government resources 
                on performance, wellbeing, compliance, and policy from leading authoritative sources.
              </p>
            </motion.div>
          </div>
        </section>

        <section className="py-6 md:py-8">
          <div className="container px-4 md:px-6">
            <Link href="/resources/psychosocial-safety" data-testid="link-psh-banner">
              <Card className="p-6 md:p-8 bg-gradient-to-r from-primary/5 via-accent/5 to-destructive/5 border-primary/20 hover:shadow-md transition-all group cursor-pointer">
                <div className="flex flex-col md:flex-row items-start md:items-center gap-4">
                  <div className="p-3 rounded-xl bg-primary/10 shrink-0">
                    <Shield className="h-6 w-6 text-primary" />
                  </div>
                  <div className="flex-1">
                    <div className="flex items-center gap-2 mb-1">
                      <h3 className="font-bold text-lg">Psychosocial Safety Centre</h3>
                      <Badge variant="secondary" className="text-xs">New</Badge>
                    </div>
                    <p className="text-sm text-muted-foreground">
                      Comprehensive resource centre on psychosocial hazards — regulatory guidance, stakeholder guides, global landscape, and how Everperform helps detect and mitigate risks.
                    </p>
                  </div>
                  <ArrowRight className="h-5 w-5 text-muted-foreground group-hover:text-primary transition-colors shrink-0" />
                </div>
              </Card>
            </Link>
          </div>
        </section>

        <section className="py-12 md:py-16 bg-card">
          <div className="container px-4 md:px-6">
            <Tabs value={activeTab} onValueChange={setActiveTab} className="w-full">
              <TabsList className="grid w-full grid-cols-2 md:grid-cols-5 mb-8 h-auto gap-3 bg-transparent">
                {tabConfig.map((tab) => (
                  <TabsTrigger
                    key={tab.id}
                    value={tab.id}
                    className="group flex flex-col items-center gap-2 py-6 md:py-8 px-5 data-[state=active]:bg-primary data-[state=active]:text-primary-foreground rounded-xl border data-[state=active]:border-primary"
                    data-testid={`tab-${tab.id}`}
                  >
                    <tab.icon className={`h-8 w-8 md:h-10 md:w-10 ${tab.iconColor} group-data-[state=active]:text-primary-foreground`} />
                    <span className="font-semibold text-base md:text-lg">{tab.label}</span>
                    <span className="text-sm opacity-70">{tab.count} resources</span>
                  </TabsTrigger>
                ))}
              </TabsList>

              <div className="mb-8">
                {tabConfig.find(t => t.id === activeTab) && (
                  <motion.p
                    key={activeTab}
                    initial={{ opacity: 0 }}
                    animate={{ opacity: 1 }}
                    className="text-muted-foreground"
                  >
                    {tabConfig.find(t => t.id === activeTab)?.description}
                  </motion.p>
                )}
              </div>

              <TabsContent value="all" className="mt-0">
                <CategoryTab
                  resources={allResources}
                  searchQuery={allSearch}
                  setSearchQuery={setAllSearch}
                  selectedTags={allTags}
                  setSelectedTags={setAllTags}
                  ogImages={ogImages}
                />
              </TabsContent>

              <TabsContent value="performance" className="mt-0">
                <CategoryTab
                  resources={performanceResources}
                  searchQuery={performanceSearch}
                  setSearchQuery={setPerformanceSearch}
                  selectedTags={performanceTags}
                  setSelectedTags={setPerformanceTags}
                  ogImages={ogImages}
                />
              </TabsContent>

              <TabsContent value="wellbeing" className="mt-0">
                <CategoryTab
                  resources={wellbeingResources}
                  searchQuery={wellbeingSearch}
                  setSearchQuery={setWellbeingSearch}
                  selectedTags={wellbeingTags}
                  setSelectedTags={setWellbeingTags}
                  ogImages={ogImages}
                />
              </TabsContent>

              <TabsContent value="compliance" className="mt-0">
                <CategoryTab
                  resources={complianceResources}
                  searchQuery={complianceSearch}
                  setSearchQuery={setComplianceSearch}
                  selectedTags={complianceTags}
                  setSelectedTags={setComplianceTags}
                  ogImages={ogImages}
                />
              </TabsContent>

              <TabsContent value="policy" className="mt-0">
                <PolicyTab ogImages={ogImages} />
              </TabsContent>
            </Tabs>
          </div>
        </section>

        <section className="py-12 md:py-16">
          <div className="container px-4 md:px-6">
            <Card className="p-8 md:p-12 bg-gradient-to-br from-primary/5 to-accent/5 border-primary/20 text-center">
              <h2 className="text-2xl md:text-3xl font-bold mb-4">
                Stay updated with the latest research
              </h2>
              <p className="text-muted-foreground mb-6 max-w-xl mx-auto">
                Subscribe to our newsletter for weekly curated insights on performance, 
                wellbeing, and compliance intelligence.
              </p>
              <div className="flex flex-col sm:flex-row gap-3 justify-center max-w-md mx-auto">
                <Input 
                  placeholder="Enter your email" 
                  className="flex-1"
                  data-testid="input-newsletter-resources"
                />
                <Button data-testid="button-subscribe-resources">
                  Subscribe
                  <ArrowRight className="ml-2 h-4 w-4" />
                </Button>
              </div>
            </Card>
          </div>
        </section>
      </main>
      <Footer />
    </div>
  );
}
