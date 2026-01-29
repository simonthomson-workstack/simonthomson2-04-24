import { Navigation } from "@/components/navigation";
import { Footer } from "@/components/footer";
import { Button } from "@/components/ui/button";
import { Card } from "@/components/ui/card";
import { Badge } from "@/components/ui/badge";
import { Input } from "@/components/ui/input";
import { 
  FileText, 
  Video, 
  BookOpen, 
  Download, 
  ArrowRight, 
  Search,
  Clock,
  Calendar,
  Play,
  ExternalLink
} from "lucide-react";
import { motion } from "framer-motion";
import { useState } from "react";
import { usePageMeta } from "@/hooks/use-page-meta";

const resourceCategories = [
  { id: "all", label: "All Resources" },
  { id: "blog", label: "Articles & Blogs" },
  { id: "whitepapers", label: "Research & Whitepapers" },
  { id: "reports", label: "Industry Reports" },
  { id: "guides", label: "Guides & Frameworks" },
];

const tagColors: Record<string, string> = {
  "Performance": "bg-blue-500/10 text-blue-600 dark:text-blue-400",
  "Wellbeing": "bg-green-500/10 text-green-600 dark:text-green-400",
  "Compliance": "bg-orange-500/10 text-orange-600 dark:text-orange-400",
  "AI & Analytics": "bg-purple-500/10 text-purple-600 dark:text-purple-400",
  "Leadership": "bg-indigo-500/10 text-indigo-600 dark:text-indigo-400",
  "Engagement": "bg-pink-500/10 text-pink-600 dark:text-pink-400",
  "Retention": "bg-cyan-500/10 text-cyan-600 dark:text-cyan-400",
  "HR Trends": "bg-amber-500/10 text-amber-600 dark:text-amber-400",
  "Mental Health": "bg-teal-500/10 text-teal-600 dark:text-teal-400",
  "Governance": "bg-slate-500/10 text-slate-600 dark:text-slate-400",
  "Research": "bg-rose-500/10 text-rose-600 dark:text-rose-400",
  "WHS": "bg-red-500/10 text-red-600 dark:text-red-400",
};

const resources = [
  // FEATURED - Industry Reports
  {
    id: 1,
    type: "report",
    category: "reports",
    title: "State of the Global Workplace 2024",
    description: "Gallup's definitive report: Only 23% of employees globally are engaged, costing $8.9 trillion in lost productivity. Essential reading for understanding workforce dynamics.",
    source: "Gallup",
    url: "https://www.gallup.com/workplace/647564/employee-engagement-inches-slightly-year-low.aspx",
    tags: ["Engagement", "Research"],
    featured: true,
    icon: FileText,
  },
  {
    id: 2,
    type: "report",
    category: "reports",
    title: "2025 Global Human Capital Trends",
    description: "Deloitte's comprehensive 106-page report on turning tensions into triumphs. Explores work, workforce, and organizational culture dimensions for navigating uncertainty.",
    source: "Deloitte",
    url: "https://www.deloitte.com/us/en/insights/topics/talent/human-capital-trends.html",
    tags: ["HR Trends", "Leadership"],
    featured: true,
    icon: FileText,
  },
  {
    id: 3,
    type: "report",
    category: "reports",
    title: "HR Monitor 2025: A Comprehensive Look at the HR Landscape",
    description: "McKinsey's analysis reveals 26% of employees received no feedback last year. Critical insights on connecting performance management, L&D, and talent development.",
    source: "McKinsey",
    url: "https://www.mckinsey.com/capabilities/people-and-organizational-performance/our-insights/hr-monitor-2025",
    tags: ["Performance", "HR Trends"],
    featured: true,
    icon: FileText,
  },
  
  // PERFORMANCE MANAGEMENT
  {
    id: 4,
    type: "blog",
    category: "blog",
    title: "Performance Management In 2025 And Beyond: What's Changing",
    description: "5 key trends transforming employee development: shift from annual reviews to continuous, employee-centered approaches that drive real results.",
    source: "HR.com",
    url: "https://www.hr.com/en/magazines/human_experience_excellence_at_work/july-2025-human-experience-excellence-at-work/performance-management-in-2025-and-beyond-what%E2%80%99s-c_mcu9xx27.html",
    tags: ["Performance", "HR Trends"],
    featured: false,
    icon: BookOpen,
  },
  {
    id: 5,
    type: "blog",
    category: "blog",
    title: "Performance Management Statistics: What 2025 Holds for HR Leaders",
    description: "95% of managers are unhappy with current systems; 41% of organizations shifting to frequent 1-on-1s. Data-driven insights on the future of performance.",
    source: "ThriveSparrow",
    url: "https://www.thrivesparrow.com/blog/performance-management-statistics",
    tags: ["Performance", "Research"],
    featured: false,
    icon: BookOpen,
  },
  {
    id: 6,
    type: "blog",
    category: "blog",
    title: "How Performance Management Should Change in 2025",
    description: "Move from rigid annual reviews to continuous enablement. Expert insights on decoupling compensation from reviews and investing in real mentoring.",
    source: "HR Brew",
    url: "https://www.hr-brew.com/stories/2024/12/17/hr-performance-management-changes-2025",
    tags: ["Performance", "Leadership"],
    featured: false,
    icon: BookOpen,
  },
  {
    id: 7,
    type: "blog",
    category: "blog",
    title: "9 Performance Management Trends for the Evolving Workplace",
    description: "Holistic reviews, continuous feedback, OKR alignment, L&D emphasis, and wellbeing integration—the trends reshaping how we measure success.",
    source: "Deel",
    url: "https://www.deel.com/blog/performance-management-trends/",
    tags: ["Performance", "Wellbeing"],
    featured: false,
    icon: BookOpen,
  },
  {
    id: 8,
    type: "blog",
    category: "blog",
    title: "The Future of Performance Management",
    description: "AI-driven insights, real-time tracking, remote work adaptation, and employee health prioritization—92% of employees want employers valuing wellbeing.",
    source: "Business.com",
    url: "https://www.business.com/articles/the-future-of-performance-management/",
    tags: ["Performance", "AI & Analytics"],
    featured: false,
    icon: BookOpen,
  },
  {
    id: 9,
    type: "blog",
    category: "blog",
    title: "85 Must-Know Performance Management Statistics for HR",
    description: "Comprehensive compilation of performance management data, benchmarks, and trends to inform your people strategy in 2025 and beyond.",
    source: "Select Software Reviews",
    url: "https://www.selectsoftwarereviews.com/blog/performance-management-statistics",
    tags: ["Performance", "Research"],
    featured: false,
    icon: BookOpen,
  },
  
  // WORKPLACE WELLBEING
  {
    id: 10,
    type: "blog",
    category: "blog",
    title: "Workplace Wellbeing Initiative Trends for 2025",
    description: "AI + human balance, wellbeing intelligence as leadership competency, social connection focus, and recovery prioritization from the Global Wellness Institute.",
    source: "Global Wellness Institute",
    url: "https://globalwellnessinstitute.org/global-wellness-institute-blog/2025/03/28/workplace-wellbeing-initiative-trends-for-2025/",
    tags: ["Wellbeing", "HR Trends"],
    featured: false,
    icon: BookOpen,
  },
  {
    id: 11,
    type: "report",
    category: "reports",
    title: "Workplace Wellness Trends Report 2025",
    description: "Mental health LOA claims up 300% since 2017; 74% saw increase in mental health accommodations. The shift from perks to holistic wellbeing strategy.",
    source: "Shortlister",
    url: "https://www.myshortlister.com/insights/workplace-wellness-trends-report-2025",
    tags: ["Wellbeing", "Mental Health"],
    featured: false,
    icon: FileText,
  },
  {
    id: 12,
    type: "blog",
    category: "blog",
    title: "Corporate Wellness Trends HR Must Know for 2026",
    description: "82% of CEOs report positive wellness ROI; 58% see wellbeing as critical to financial success. Measurable impact on retention and productivity.",
    source: "Wellhub",
    url: "https://wellhub.com/en-us/blog/wellness-and-benefits-programs/corporate-wellness-trends/",
    tags: ["Wellbeing", "Retention"],
    featured: false,
    icon: BookOpen,
  },
  {
    id: 13,
    type: "blog",
    category: "blog",
    title: "Top HR Trends 2025: Enhancing Employee Wellbeing and Retention",
    description: "Retention over recruitment; culture of care and trust; reducing barriers to healthy choices. Navigate's guide to building sustainable workforce strategies.",
    source: "Navigate Well",
    url: "https://www.navigatewell.com/resources/blog-posts/top-hr-trends-2025-enhancing-employee-wellbeing-and-retention-strategies",
    tags: ["Wellbeing", "Retention"],
    featured: false,
    icon: BookOpen,
  },
  {
    id: 14,
    type: "blog",
    category: "blog",
    title: "2025 Workplace Wellness Trends You Need To Know",
    description: "Burnout focus, women's health expansion including menopause support, AI for wellbeing, and leadership modeling healthy behaviors.",
    source: "WebMD Health Services",
    url: "https://www.webmdhealthservices.com/blog/workplace-wellness-trends-you-need-to-know/",
    tags: ["Wellbeing", "Mental Health"],
    featured: false,
    icon: BookOpen,
  },
  {
    id: 15,
    type: "blog",
    category: "blog",
    title: "5 HR Trends in 2025: Priorities for HRM",
    description: "Employee wellbeing as top priority; mental health dedication urgent; work-life integration via hybrid work; trust and recognition crucial.",
    source: "Workhuman",
    url: "https://www.workhuman.com/blog/hr-trends/",
    tags: ["Wellbeing", "HR Trends"],
    featured: false,
    icon: BookOpen,
  },
  {
    id: 16,
    type: "blog",
    category: "blog",
    title: "5 Workplace Wellbeing Trends for 2025",
    description: "Mental health proactive (not reactive), time and location flexibility, personalised programs via data, and DEI integration for inclusive wellbeing.",
    source: "Wellbeing People",
    url: "https://wellbeingpeople.com/workplace-wellbeing/5-workplace-wellbeing-trends-for-2025/2024/",
    tags: ["Wellbeing", "Mental Health"],
    featured: false,
    icon: BookOpen,
  },
  
  // PSYCHOSOCIAL RISK & COMPLIANCE
  {
    id: 17,
    type: "whitepaper",
    category: "whitepapers",
    title: "PRisMA Guidelines: Psychosocial Risk Assessment and Management 2024",
    description: "Malaysian DOSH framework for identifying and managing psychosocial risks using LEO26 and EPC23 assessment tools. Includes risk management action plans.",
    source: "DOSH Malaysia",
    url: "https://polimas.mypolycc.edu.my/images/unit_keselamatan/Guidelines%20on%20Psychosocial%20Risk%20Assessment%20and%20Management%20at%20the%20Workplace%202024.pdf",
    tags: ["Compliance", "WHS"],
    featured: false,
    icon: Download,
  },
  {
    id: 18,
    type: "blog",
    category: "blog",
    title: "Managing Psychosocial Hazards in the Workplace in 2025",
    description: "UK data: 776,000 workers reported work-related stress. New Psychosocial Risk Solution service aligned with ISO 45003 standards.",
    source: "British Safety Council",
    url: "https://www.britsafe.org/blog/managing-psychosocial-hazards-in-the-workplace-in-2025",
    tags: ["Compliance", "Mental Health"],
    featured: false,
    icon: BookOpen,
  },
  {
    id: 19,
    type: "report",
    category: "reports",
    title: "2025 Trends in Psychosocial Risk Management",
    description: "Victoria's new Psychological Health Regulations (Dec 2025), Elisha v Vision Australia case ($1.4M payout), and requirements for written prevention plans.",
    source: "Heart Brain Works",
    url: "https://www.heartbrainworks.org/Trends-in-Psychosocial-Risk-Management",
    tags: ["Compliance", "WHS"],
    featured: false,
    icon: FileText,
  },
  {
    id: 20,
    type: "whitepaper",
    category: "whitepapers",
    title: "Algorithmic Management and Psychosocial Risks at Work",
    description: "Reviews 39 studies (2022-2024): 21% increase in psychosocial risks per unit of algorithm intensity. Critical research on AI's impact on worker wellbeing.",
    source: "Scandinavian Journal of Work, Environment & Health",
    url: "https://www.sjweh.fi/article/4270",
    tags: ["AI & Analytics", "Compliance"],
    featured: false,
    icon: FileText,
  },
  {
    id: 21,
    type: "whitepaper",
    category: "whitepapers",
    title: "Improving the Process of Managing Psychosocial Risks",
    description: "Proposes scales for assessing psychosocial factors and documentation forms. Discusses ISO 45003:2021 integration with existing OSH management systems.",
    source: "PMC / NCBI",
    url: "https://pmc.ncbi.nlm.nih.gov/articles/PMC11626964/",
    tags: ["Compliance", "Research"],
    featured: false,
    icon: FileText,
  },
  {
    id: 22,
    type: "whitepaper",
    category: "whitepapers",
    title: "Improving Work-Related Psychosocial Risk Management",
    description: "Mixed-methods study examining inspector capabilities for regulating psychosocial risks. Identifies role-clarity, subject knowledge, and interpersonal skills as success factors.",
    source: "Safety Science",
    url: "https://www.sciencedirect.com/science/article/pii/S0925753524002492",
    tags: ["Compliance", "Research"],
    featured: false,
    icon: FileText,
  },
  {
    id: 23,
    type: "whitepaper",
    category: "whitepapers",
    title: "Managing Psychosocial Risks Through National Policy and Regulation",
    description: "Policy analysis examining global approaches, psychosocial safety climate (PSC) benchmarks, and role of unions. Cites 2024 ESENER survey: 43% face irregular hours.",
    source: "Occupational Health Science",
    url: "https://link.springer.com/article/10.1007/s41542-025-00236-z",
    tags: ["Compliance", "Governance"],
    featured: false,
    icon: FileText,
  },
  {
    id: 24,
    type: "whitepaper",
    category: "whitepapers",
    title: "Psychosocial Workplace Hazards and Industrial Relations",
    description: "Special issue introduction examining industrial relations perspectives on psychosocial hazards, including precarious work and union roles.",
    source: "SAGE Journals",
    url: "https://journals.sagepub.com/doi/10.1177/00221856251326664",
    tags: ["Compliance", "Research"],
    featured: false,
    icon: FileText,
  },
  
  // WHS AUSTRALIA
  {
    id: 25,
    type: "guide",
    category: "guides",
    title: "Model WHS Laws: Australia's Workplace Health and Safety Framework",
    description: "Safe Work Australia's official guide to the Model WHS Act, regulations, and approved Codes of Practice implemented across Australian jurisdictions.",
    source: "Safe Work Australia",
    url: "https://www.safeworkaustralia.gov.au/law-and-regulation/model-whs-laws",
    tags: ["WHS", "Compliance"],
    featured: false,
    icon: Download,
  },
  {
    id: 26,
    type: "guide",
    category: "guides",
    title: "Work Health and Safety for Australian Businesses",
    description: "Comprehensive government guide covering basic compliance requirements, hazard management, psychosocial risks, and extreme weather protocols.",
    source: "business.gov.au",
    url: "https://business.gov.au/risk-management/health-and-safety/work-health-and-safety",
    tags: ["WHS", "Compliance"],
    featured: false,
    icon: Download,
  },
  {
    id: 27,
    type: "guide",
    category: "guides",
    title: "10 WHS Policies and Procedures to Keep Your Workplace Safe",
    description: "Essential policies every business needs: hazard identification, incident reporting, emergency procedures, PPE, contractor management, and more.",
    source: "ASSA",
    url: "https://assa.com.au/10-whs-policies-and-procedures-to-keep-your-workplace-safe/",
    tags: ["WHS", "Compliance"],
    featured: false,
    icon: Download,
  },
  {
    id: 28,
    type: "guide",
    category: "guides",
    title: "Work Health and Safety Laws - WorkSafe WA",
    description: "Western Australia's WHS framework following harmonization in 2022. Understanding duties, enforcement, and compliance requirements.",
    source: "WorkSafe WA",
    url: "https://www.worksafe.wa.gov.au/work-health-and-safety-laws",
    tags: ["WHS", "Compliance"],
    featured: false,
    icon: Download,
  },
  
  // EMPLOYEE ENGAGEMENT & MENTAL HEALTH
  {
    id: 29,
    type: "report",
    category: "reports",
    title: "Mental Health in the Workplace: SHRM Research 2024",
    description: "44-45% of workers burned out; burned-out workers 3x more likely to job search. 70% unaware of mental health resources. Critical employer insights.",
    source: "SHRM",
    url: "https://www.shrm.org/topics-tools/news/all-things-work/mental-health--hr-and-the-workplace",
    tags: ["Mental Health", "Engagement"],
    featured: false,
    icon: FileText,
  },
  {
    id: 30,
    type: "report",
    category: "reports",
    title: "SHRM State of the Workplace Report 2023-24",
    description: "Focus on employee morale and talent retention. Career growth opportunities are #1 factor in mental wellbeing, surpassing job security.",
    source: "SHRM",
    url: "https://www.shrm.org/content/dam/en/shrm/research/2023-2024-State-of-the-Workplace-Report.pdf",
    tags: ["Engagement", "Research"],
    featured: false,
    icon: Download,
  },
  {
    id: 31,
    type: "report",
    category: "reports",
    title: "The State of Global Workplace Culture in 2024",
    description: "Survey of 17,234 employees across 19 countries identifying 5 fundamental elements for favorable workplaces. Critical issue: employee burnout across cultures.",
    source: "SHRM",
    url: "https://www.shrm.org/topics-tools/research/the-state-of-global-workplace-culture-in-2024",
    tags: ["Engagement", "Research"],
    featured: false,
    icon: FileText,
  },
  {
    id: 32,
    type: "blog",
    category: "blog",
    title: "SHRM Research Uncovers 2024's Biggest Workplace Challenges",
    description: "Why 2025 is the year of employee development. New research on workplace challenges and strategic HR priorities.",
    source: "SHRM",
    url: "https://www.shrm.org/about/press-room/new-shrm-research-uncovers-2024-s-biggest-workplace-challenges--",
    tags: ["HR Trends", "Leadership"],
    featured: false,
    icon: BookOpen,
  },
  {
    id: 33,
    type: "blog",
    category: "blog",
    title: "7 Trends That Will Shape HR in 2025",
    description: "SHRM's analysis of the key trends transforming human resources, from AI adoption to employee experience and skills development.",
    source: "SHRM",
    url: "https://www.shrm.org/topics-tools/news/hr-quarterly/7-trends-that-will-shape-hr-in-2025",
    tags: ["HR Trends", "AI & Analytics"],
    featured: false,
    icon: BookOpen,
  },
  
  // AI IN HR
  {
    id: 34,
    type: "blog",
    category: "blog",
    title: "100+ AI in HR Statistics 2025: Insights & Emerging Trends",
    description: "43% of organizations now use AI in HR (up from 26% in 2024). Comprehensive statistics on AI adoption, ROI, and implementation challenges.",
    source: "HireBee",
    url: "https://hirebee.ai/blog/ai-in-hr-statistics/",
    tags: ["AI & Analytics", "HR Trends"],
    featured: false,
    icon: BookOpen,
  },
  {
    id: 35,
    type: "blog",
    category: "blog",
    title: "Predictive Analytics in HR: Forecasting Workforce Needs with AI",
    description: "90% accuracy in predicting workforce trends, 3-year skill gap forecasting. How AI is transforming strategic workforce planning.",
    source: "RefNow",
    url: "https://refnow.com/blog/predictive-analytics-in-hr-forecasting-workforce-needs-with-ai-in-2024",
    tags: ["AI & Analytics", "Performance"],
    featured: false,
    icon: BookOpen,
  },
  {
    id: 36,
    type: "blog",
    category: "blog",
    title: "Workforce Analytics: Forecasting Trends 2024 & 2025",
    description: "Deep dive into workforce analytics capabilities, from descriptive to predictive and prescriptive analytics for HR decision-making.",
    source: "Hacking HR Lab",
    url: "https://hackinghrlab.io/blogs/workforce-analytics-forecasting/",
    tags: ["AI & Analytics", "Research"],
    featured: false,
    icon: BookOpen,
  },
  {
    id: 37,
    type: "blog",
    category: "blog",
    title: "The Role of AI in HR Continues to Expand",
    description: "SHRM's 2025 Talent Trends report on artificial intelligence in HR: adoption rates, use cases, and implications for HR professionals.",
    source: "SHRM",
    url: "https://www.shrm.org/topics-tools/research/2025-talent-trends/ai-in-hr",
    tags: ["AI & Analytics", "HR Trends"],
    featured: false,
    icon: BookOpen,
  },
  {
    id: 38,
    type: "blog",
    category: "blog",
    title: "How AI-Powered HR Metrics Drive Better People Decisions",
    description: "Practical guide to leveraging AI for HR metrics and analytics to improve decision-making in talent management and workforce planning.",
    source: "Infeedo",
    url: "https://www.infeedo.ai/blog/how-ai-powered-hr-metrics-drive-better-people-decisions-in-2025",
    tags: ["AI & Analytics", "Performance"],
    featured: false,
    icon: BookOpen,
  },
  {
    id: 39,
    type: "blog",
    category: "blog",
    title: "What HR Professionals Must Know About AI-Powered Analytics",
    description: "Essential knowledge for HR professionals on implementing and leveraging AI analytics for strategic workforce decisions.",
    source: "SHRM",
    url: "https://www.shrm.org/enterprise-solutions/insights/what-hr-professionals-must-know-about-ai-powered-analytics",
    tags: ["AI & Analytics", "Leadership"],
    featured: false,
    icon: BookOpen,
  },
  {
    id: 40,
    type: "blog",
    category: "blog",
    title: "AI & HR in 2025: Smarter Strategies for a Changing Workforce",
    description: "Strategic guide to AI adoption in HR, covering implementation, change management, and maximizing ROI from AI investments.",
    source: "WhiteCrow Research",
    url: "https://www.whitecrowresearch.com/resources/2025/05/09/ai-hr-in-2025-smarter-strategies-for-a-changing-workforce/",
    tags: ["AI & Analytics", "HR Trends"],
    featured: false,
    icon: BookOpen,
  },
  {
    id: 41,
    type: "whitepaper",
    category: "whitepapers",
    title: "Predictive HR Analytics: Forecasting Workforce Needs with AI and Big Data",
    description: "Academic research on predictive HR analytics methodologies, applications, and outcomes for strategic workforce planning.",
    source: "ResearchGate",
    url: "https://www.researchgate.net/publication/390480537_Predictive_HR_Analytics_Forecasting_Workforce_Needs_with_AI_and_Big_Data",
    tags: ["AI & Analytics", "Research"],
    featured: false,
    icon: FileText,
  },
  
  // RETENTION & TURNOVER
  {
    id: 42,
    type: "report",
    category: "reports",
    title: "2024 Employee Turnover and Retention Trends Report",
    description: "Average turnover rate 3.4% monthly; voluntary turnover at 13.5% annually. The 'Great Stay' trend: quit rates fell from 2.8% to 2.1%.",
    source: "Payactiv",
    url: "https://www.payactiv.com/blog/industry-report-2024-employee-turnover-and-retention-rate-trends/",
    tags: ["Retention", "Research"],
    featured: false,
    icon: FileText,
  },
  {
    id: 43,
    type: "blog",
    category: "blog",
    title: "2025 Employee Retention & Turnover Statistics",
    description: "31% of employees quit within 6 months; 44% would quit immediately for better pay. Critical data for retention strategy development.",
    source: "Inspirus",
    url: "https://www.inspirus.com/blog/employee-turnover-statistics/",
    tags: ["Retention", "Research"],
    featured: false,
    icon: BookOpen,
  },
  {
    id: 44,
    type: "blog",
    category: "blog",
    title: "Employee Retention Statistics: 2024 Overview",
    description: "Companies offering remote work have 25% lower turnover. Engaged employees are 5x more likely to stay. Comprehensive retention data.",
    source: "TeamStage",
    url: "https://teamstage.io/employee-retention-statistics/",
    tags: ["Retention", "Engagement"],
    featured: false,
    icon: BookOpen,
  },
  {
    id: 45,
    type: "blog",
    category: "blog",
    title: "17 Employee Retention Statistics Required Knowledge in 2024",
    description: "Key retention metrics every HR professional needs to know, from turnover costs to engagement impact on retention.",
    source: "15Five",
    url: "https://www.15five.com/blog/17-employee-retention-statistics-that-are-required-knowledge-in-2024/",
    tags: ["Retention", "Engagement"],
    featured: false,
    icon: BookOpen,
  },
  {
    id: 46,
    type: "report",
    category: "reports",
    title: "Work Institute 2024 Retention Report",
    description: "Global turnover insights and employee retention trends. Understanding why employees leave and how to improve retention.",
    source: "Work Institute",
    url: "https://info.workinstitute.com/hubfs/2024%20Retention%20Report/Work%20Institute%202024%20Retention%20Report.pdf",
    tags: ["Retention", "Research"],
    featured: false,
    icon: Download,
  },
  {
    id: 47,
    type: "blog",
    category: "blog",
    title: "Staff Retention in 2024: Global Stats and Trends",
    description: "International perspective on retention challenges and strategies. Global turnover rate reached 20% in 2024.",
    source: "Merritt Recruitment",
    url: "https://www.merrittrecruitment.com/blog/2024/07/staff-retention-in-2024-global-stats-and-trends",
    tags: ["Retention", "Research"],
    featured: false,
    icon: BookOpen,
  },
  {
    id: 48,
    type: "report",
    category: "reports",
    title: "Talent Retention Report 2024",
    description: "iHire's comprehensive analysis of the 'Great Stay' phenomenon and what it means for talent acquisition and retention strategies.",
    source: "iHire",
    url: "https://www.ihire.com/resourcecenter/employer/pages/talent-retention-report-2024",
    tags: ["Retention", "HR Trends"],
    featured: false,
    icon: FileText,
  },
  
  // GOVERNANCE & BOARD OVERSIGHT
  {
    id: 49,
    type: "blog",
    category: "blog",
    title: "Why Boards are Focused on Human Capital Governance and Risk",
    description: "Human capital is now the highest-priority ESG topic. Over 90% of S&P 100 companies expanded compensation committee charters for HCM oversight.",
    source: "Harvard Law Forum",
    url: "https://corpgov.law.harvard.edu/2024/10/25/why-boards-are-focused-on-human-capital-governance-and-risk/",
    tags: ["Governance", "Leadership"],
    featured: false,
    icon: BookOpen,
  },
  {
    id: 50,
    type: "guide",
    category: "guides",
    title: "Human Capital Governance and Risk: WTW Framework",
    description: "Practical board framework for human capital oversight including dashboards, metrics, and committee structures.",
    source: "WTW",
    url: "https://www.wtwco.com/en-gh/insights/2024/10/why-boards-are-focused-on-human-capital-governance-and-risk",
    tags: ["Governance", "Leadership"],
    featured: false,
    icon: Download,
  },
  {
    id: 51,
    type: "report",
    category: "reports",
    title: "Board Practices and Composition: 2024 Edition",
    description: "ESG expertise on S&P 500 boards grew from 2% in 2020 to 13% in 2024. Analysis of committee structures and governance trends.",
    source: "Harvard Law Forum",
    url: "https://corpgov.law.harvard.edu/2024/12/12/board-practices-and-composition-2024-edition/",
    tags: ["Governance", "Research"],
    featured: false,
    icon: FileText,
  },
  {
    id: 52,
    type: "blog",
    category: "blog",
    title: "ESG Engagements in 2024",
    description: "Investor expectations and director accountability for ESG issues including climate, human capital, and cybersecurity oversight.",
    source: "Harvard Law Forum",
    url: "https://corpgov.law.harvard.edu/2024/06/25/esg-engagements-in-2024/",
    tags: ["Governance", "Compliance"],
    featured: false,
    icon: BookOpen,
  },
  {
    id: 53,
    type: "guide",
    category: "guides",
    title: "Human Capital Governance: A Practical Guide for Boards",
    description: "Comprehensive guide for board directors on human capital oversight, metrics, and governance best practices.",
    source: "Directors & Boards",
    url: "https://www.directorsandboards.com/board-issues/talent/human-capital-governance-a-practical-guide-for-boards/",
    tags: ["Governance", "Leadership"],
    featured: false,
    icon: Download,
  },
  {
    id: 54,
    type: "whitepaper",
    category: "whitepapers",
    title: "Human Capital Management and ESG Engagement: S&P 500 Analysis",
    description: "Research on S&P 500 firms (2011-2023) showing positive associations between human capital management effectiveness and ESG performance.",
    source: "Nature",
    url: "https://www.nature.com/articles/s41599-024-04189-6",
    tags: ["Governance", "Research"],
    featured: false,
    icon: FileText,
  },
  {
    id: 55,
    type: "blog",
    category: "blog",
    title: "What Directors Are Saying About ESG and Human Capital Governance",
    description: "Insights from board directors on ESG priorities, human capital challenges, and governance approaches.",
    source: "Chief Executive",
    url: "https://chiefexecutive.net/what-are-directors-saying-about-esg-and-human-capital-governance/",
    tags: ["Governance", "Leadership"],
    featured: false,
    icon: BookOpen,
  },
  
  // DELOITTE & McKINSEY REPORTS
  {
    id: 56,
    type: "report",
    category: "reports",
    title: "2025 HR Tech Marketplace Trends",
    description: "Deloitte's six key HR tech trends: talent intelligence, GenAI in daily work, personalization, agentic AI, and skills+tasks framework.",
    source: "Deloitte",
    url: "https://www.deloitte.com/us/en/services/consulting/articles/latest-hr-technology-trends-influencing-the-way-we-work.html",
    tags: ["AI & Analytics", "HR Trends"],
    featured: false,
    icon: FileText,
  },
  {
    id: 57,
    type: "report",
    category: "reports",
    title: "Future of Work: McKinsey Insights",
    description: "McKinsey's ongoing research on workforce transformation, automation, and the future of work across industries.",
    source: "McKinsey",
    url: "https://www.mckinsey.com/featured-insights/future-of-work",
    tags: ["HR Trends", "AI & Analytics"],
    featured: false,
    icon: FileText,
  },
  {
    id: 58,
    type: "report",
    category: "reports",
    title: "The Upskilling Imperative: Required at Scale for the Future of Work",
    description: "10% of US workforce may need to switch occupations by 2030. McKinsey's analysis of skills transformation and workforce mobility.",
    source: "McKinsey",
    url: "https://www.mckinsey.com/industries/public-sector/our-insights/the-upskilling-imperative-required-at-scale-for-the-future-of-work",
    tags: ["Performance", "HR Trends"],
    featured: false,
    icon: FileText,
  },
  {
    id: 59,
    type: "report",
    category: "reports",
    title: "The State of AI in 2025: Agents, Innovation, and Transformation",
    description: "McKinsey's definitive AI report: 89% of organizations regularly using AI; 30% expect workforce decreases in next year.",
    source: "McKinsey",
    url: "https://www.mckinsey.com/capabilities/quantumblack/our-insights/the-state-of-ai",
    tags: ["AI & Analytics", "Research"],
    featured: false,
    icon: FileText,
  },
  {
    id: 60,
    type: "whitepaper",
    category: "whitepapers",
    title: "Learning Trends 2025: McKinsey Perspective on L&D",
    description: "Fluid development ecosystems, responsible AI adoption, building resilience and agility. McKinsey's learning and development outlook.",
    source: "McKinsey",
    url: "https://www.mckinsey.com/~/media/mckinsey/featured%20insights/people%20in%20progress%20blog/learning%20trends%202025/2025_mckinsey%20learning%20perspective.pdf",
    tags: ["Performance", "Leadership"],
    featured: false,
    icon: Download,
  },
  
  // 11 HR TRENDS
  {
    id: 61,
    type: "blog",
    category: "blog",
    title: "11 HR Trends for 2026: Shaping What's Next",
    description: "AIHR's comprehensive analysis of emerging HR trends including AI adoption, agile HR teams, and the shift from siloed to integrated HR.",
    source: "AIHR",
    url: "https://www.aihr.com/blog/hr-trends/",
    tags: ["HR Trends", "AI & Analytics"],
    featured: false,
    icon: BookOpen,
  },
  {
    id: 62,
    type: "blog",
    category: "blog",
    title: "HR Trends 2025: Navigating the Future of Work",
    description: "Vantage Circle's guide to HR priorities including employee experience, continuous feedback, and technology adoption.",
    source: "Vantage Circle",
    url: "https://www.vantagecircle.com/en/blog/key-hr-trends/",
    tags: ["HR Trends", "Engagement"],
    featured: false,
    icon: BookOpen,
  },
  {
    id: 63,
    type: "blog",
    category: "blog",
    title: "Four Transformative Trends Shaping HR in 2025",
    description: "Cisco's perspective on technology-driven HR transformation including AI, hybrid work, and employee experience.",
    source: "Cisco",
    url: "https://blogs.cisco.com/news/four-transformative-trends-shaping-hr-in-2025",
    tags: ["HR Trends", "AI & Analytics"],
    featured: false,
    icon: BookOpen,
  },
  {
    id: 64,
    type: "blog",
    category: "blog",
    title: "5 HR Trends Reshaping the Workplace in 2025",
    description: "Wellhub's analysis of workplace transformation trends including wellbeing, flexibility, and employee development.",
    source: "Wellhub",
    url: "https://wellhub.com/en-us/blog/organizational-development/hr-trends/",
    tags: ["HR Trends", "Wellbeing"],
    featured: false,
    icon: BookOpen,
  },
  
  // ADDITIONAL RESEARCH & INSIGHTS
  {
    id: 65,
    type: "blog",
    category: "blog",
    title: "Key Employee Engagement Data from Gallup's 2024 Study",
    description: "Deep dive into Gallup's engagement data: understanding what drives engagement and how to improve it in your organization.",
    source: "Talkspirit",
    url: "https://www.talkspirit.com/blog/key-employee-engagement-data-from-gallups-2024-study",
    tags: ["Engagement", "Research"],
    featured: false,
    icon: BookOpen,
  },
  {
    id: 66,
    type: "blog",
    category: "blog",
    title: "The Power of Employee Engagement: Gallup's State of the Global Workplace",
    description: "Executive summary of Gallup's findings with actionable insights for improving engagement in your organization.",
    source: "Lindauer Global",
    url: "https://www.lindauerglobal.com/insight/employee-engagement-gallup-global-workplace-report/",
    tags: ["Engagement", "Leadership"],
    featured: false,
    icon: BookOpen,
  },
  {
    id: 67,
    type: "blog",
    category: "blog",
    title: "Gallup Report Overview: Time to Jumpstart Stalled Employee Engagement",
    description: "Strategic analysis of Gallup's findings with recommendations for HR leaders to reverse engagement decline.",
    source: "ExtensisHR",
    url: "https://extensishr.com/resource/blogs/gallup-report-overview-employee-engagement/",
    tags: ["Engagement", "HR Trends"],
    featured: false,
    icon: BookOpen,
  },
  {
    id: 68,
    type: "blog",
    category: "blog",
    title: "Gallup's State of the Global Workplace: Key Findings",
    description: "Actionable breakdown of Gallup's engagement research with practical implications for workforce management.",
    source: "Sociabble",
    url: "https://www.sociabble.com/blog/employee-engagement/gallup-state-global-workplace-report/",
    tags: ["Engagement", "Research"],
    featured: false,
    icon: BookOpen,
  },
  {
    id: 69,
    type: "blog",
    category: "blog",
    title: "US Employee Engagement Falls to 10-Year Low",
    description: "Analysis of the decline in US employee engagement and what organizations can do to reverse the trend.",
    source: "HR Dive",
    url: "https://www.hrdive.com/news/us-employee-engagement-falls-to-10-year-low/737270/",
    tags: ["Engagement", "HR Trends"],
    featured: false,
    icon: BookOpen,
  },
  {
    id: 70,
    type: "blog",
    category: "blog",
    title: "Key Findings from Gallup's 2024 State of the Global Workplace Report",
    description: "Harkn's interpretation of Gallup's data with focus on practical applications for HR teams.",
    source: "Harkn",
    url: "https://harkn.com/blog/key-findings-from-gallup-s-2024-state-of-the-global-workplace-report/",
    tags: ["Engagement", "Research"],
    featured: false,
    icon: BookOpen,
  },
  {
    id: 71,
    type: "blog",
    category: "blog",
    title: "Gallup Says Employee Engagement Is 'On The Brink' – Full Picture",
    description: "Critical analysis of Gallup's engagement narrative with additional context and alternative perspectives.",
    source: "Workvivo",
    url: "https://www.workvivo.com/blog/gallup-employee-engagement-is-falling-full-picture/",
    tags: ["Engagement", "Research"],
    featured: false,
    icon: BookOpen,
  },
  {
    id: 72,
    type: "blog",
    category: "blog",
    title: "Why Employee Engagement is HR's Biggest Opportunity",
    description: "Strategic perspective on leveraging engagement as a competitive advantage in talent management.",
    source: "3Sixty Insights",
    url: "https://3sixtyinsights.com/gallups-state-of-the-global-workplace-why-employee-engagement-is-hrs-biggest-opportunity/",
    tags: ["Engagement", "Leadership"],
    featured: false,
    icon: BookOpen,
  },
  {
    id: 73,
    type: "blog",
    category: "blog",
    title: "The Alarming State of Employee Engagement and Why This Has to Change",
    description: "PeopleLab's call to action on the employee engagement crisis with practical intervention strategies.",
    source: "PeopleLab",
    url: "https://peoplelab.co.uk/gallups-2024-workplace-report-the-alarming-state-of-employee-engagement-and-why-this-has-to-change/",
    tags: ["Engagement", "HR Trends"],
    featured: false,
    icon: BookOpen,
  },
  
  // SHRM BENEFITS & WELLNESS
  {
    id: 74,
    type: "report",
    category: "reports",
    title: "2024 SHRM Employee Benefits Survey",
    description: "Health and flexible work benefits remain high; menopause-related benefits conversation is growing. Comprehensive benefits landscape.",
    source: "SHRM",
    url: "https://www.shrm.org/about/press-room/2024-shrm-employee-benefits-survey--health-and-flexible-work-ben",
    tags: ["Wellbeing", "HR Trends"],
    featured: false,
    icon: FileText,
  },
  {
    id: 75,
    type: "blog",
    category: "blog",
    title: "Worker Concerns About Well-Being Trending Downward",
    description: "SHRM analysis of changing employee wellbeing priorities and employer response strategies.",
    source: "SHRM",
    url: "https://www.shrm.org/topics-tools/news/benefits-compensation/worker-concerns-about-well-being-trending-downward",
    tags: ["Wellbeing", "Research"],
    featured: false,
    icon: BookOpen,
  },
  {
    id: 76,
    type: "blog",
    category: "blog",
    title: "Employee Mental Health: EN:Insights Forum May 2024",
    description: "SHRM Executive Network insights on mental health strategies for enterprise organizations.",
    source: "SHRM",
    url: "https://www.shrm.org/executive-network/insights/employee-mental-health--may-2024-en-insights-forum",
    tags: ["Mental Health", "Leadership"],
    featured: false,
    icon: BookOpen,
  },
  
  // HR RESEARCH & ANALYTICS
  {
    id: 77,
    type: "whitepaper",
    category: "whitepapers",
    title: "Human Resource Management and Employee Wellbeing Relationships",
    description: "Academic research differentiating job resource HR practices from challenge demand HR practices for employee wellbeing.",
    source: "Wiley",
    url: "https://onlinelibrary.wiley.com/doi/10.1111/1748-8583.12527",
    tags: ["Wellbeing", "Research"],
    featured: false,
    icon: FileText,
  },
  {
    id: 78,
    type: "blog",
    category: "blog",
    title: "150+ AI in HR Statistics & Trends for 2025",
    description: "Comprehensive statistics compilation on AI adoption, ROI, and implementation in human resources.",
    source: "We Create Problems",
    url: "https://www.wecreateproblems.com/blog/ai-in-hr-statistics",
    tags: ["AI & Analytics", "Research"],
    featured: false,
    icon: BookOpen,
  },
  {
    id: 79,
    type: "blog",
    category: "blog",
    title: "AI in HR 2024: Transforming Workforce Management",
    description: "Data-driven insights on how AI is reshaping workforce management and HR decision-making.",
    source: "AIHR Institute",
    url: "https://www.aihr-institute.com/blog/ai-in-hr-2024-transforming-workforce-management-with-data-driven-insights",
    tags: ["AI & Analytics", "Performance"],
    featured: false,
    icon: BookOpen,
  },
  
  // STRATEGIC WORKFORCE PLANNING
  {
    id: 80,
    type: "blog",
    category: "blog",
    title: "Strategic Workforce Planning: Why It's More Critical than Ever",
    description: "McKinsey HR Monitor 2025 analysis: Only 12% of US organizations practice long-term strategic workforce planning.",
    source: "Brian Heger",
    url: "https://www.brianheger.com/strategic-workforce-planning-why-its-more-critical-than-ever-mckinsey-hr-monitor-2025/",
    tags: ["Performance", "Leadership"],
    featured: false,
    icon: BookOpen,
  },
  {
    id: 81,
    type: "blog",
    category: "blog",
    title: "The Future of Work from McKinsey: Overview",
    description: "Nestor's breakdown of McKinsey's future of work research with implications for HR strategy.",
    source: "Nestor",
    url: "https://nestorup.com/blog/the-future-of-work-an-overview-from-mckinsey-report/",
    tags: ["HR Trends", "Research"],
    featured: false,
    icon: BookOpen,
  },
  {
    id: 82,
    type: "report",
    category: "reports",
    title: "Investing in the Manufacturing Workforce to Accelerate Productivity",
    description: "McKinsey's analysis: Manufacturing employees over 55 increased from 10% to 25%. Time-to-proficiency is critical productivity unlock.",
    source: "McKinsey",
    url: "https://www.mckinsey.com/industries/aerospace-and-defense/our-insights/investing-in-the-manufacturing-workforce-to-accelerate-productivity",
    tags: ["Performance", "Research"],
    featured: false,
    icon: FileText,
  },
  
  // DELOITTE INSIGHTS
  {
    id: 83,
    type: "blog",
    category: "blog",
    title: "2025 Deloitte Human Capital Trends from a Workday Lens",
    description: "How Deloitte's human capital trends apply to Workday implementations and HR technology strategy.",
    source: "Deloitte",
    url: "https://www.deloitte.com/global/en/alliances/workday/perspectives/deloitte-human-capital-trends.html",
    tags: ["HR Trends", "AI & Analytics"],
    featured: false,
    icon: BookOpen,
  },
  {
    id: 84,
    type: "blog",
    category: "blog",
    title: "In 2025, HR Is Tasked With Managing Tension Amid Rapid Change",
    description: "Newsweek's analysis of Deloitte's 2025 Global Human Capital Trends Report findings and implications.",
    source: "Newsweek",
    url: "https://www.newsweek.com/deloitte-2025-global-human-capital-trends-report-analysis-2049799",
    tags: ["HR Trends", "Leadership"],
    featured: false,
    icon: BookOpen,
  },
  {
    id: 85,
    type: "blog",
    category: "blog",
    title: "2025 Global Human Capital Trends Analysis",
    description: "Brian Heger's comprehensive breakdown of Deloitte's human capital trends with practical applications.",
    source: "Brian Heger",
    url: "https://www.brianheger.com/2025-global-human-capital-trends-report-deloitte-insights/",
    tags: ["HR Trends", "Research"],
    featured: false,
    icon: BookOpen,
  },
  
  // FUTURE OF WORK
  {
    id: 86,
    type: "report",
    category: "reports",
    title: "The Workforce of the Future",
    description: "McKinsey's collaboration with World Economic Forum on workforce transformation and skills of the future.",
    source: "McKinsey / WEF",
    url: "https://www.mckinsey.com/featured-insights/world-economic-forum/knowledge-collaborations/the-workforce-of-the-future",
    tags: ["HR Trends", "Research"],
    featured: false,
    icon: FileText,
  },
  {
    id: 87,
    type: "report",
    category: "reports",
    title: "Future of Work [2026-2030]",
    description: "StartUs Insights' analysis of emerging technologies and trends shaping the future workplace through 2030.",
    source: "StartUs Insights",
    url: "https://www.startus-insights.com/innovators-guide/future-of-work/",
    tags: ["HR Trends", "AI & Analytics"],
    featured: false,
    icon: FileText,
  },
  {
    id: 88,
    type: "blog",
    category: "blog",
    title: "Looking Back, Looking Forward: The Organization Blog",
    description: "McKinsey's reflection on organizational change and future workplace priorities.",
    source: "McKinsey",
    url: "https://www.mckinsey.com/capabilities/people-and-organizational-performance/our-insights/the-organization-blog/looking-back-looking-forward",
    tags: ["Leadership", "HR Trends"],
    featured: false,
    icon: BookOpen,
  },
  
  // ADDITIONAL RETENTION & TURNOVER
  {
    id: 89,
    type: "blog",
    category: "blog",
    title: "25 Employee Retention Statistics for 2024",
    description: "Fit Small Business's compilation of essential retention metrics for HR decision-making.",
    source: "Fit Small Business",
    url: "https://fitsmallbusiness.com/employee-retention-statistics/",
    tags: ["Retention", "Research"],
    featured: false,
    icon: BookOpen,
  },
  {
    id: 90,
    type: "blog",
    category: "blog",
    title: "13 Employee Turnover And Retention Statistics For 2025",
    description: "Nectar's data-driven analysis of turnover trends and retention strategies that work.",
    source: "Nectar",
    url: "https://nectarhr.com/blog/employee-turnover-retention-statistics",
    tags: ["Retention", "HR Trends"],
    featured: false,
    icon: BookOpen,
  },
  {
    id: 91,
    type: "blog",
    category: "blog",
    title: "2024 Employee Retention Statistics Inform How to Retain Top Talent",
    description: "HiringThing's guide to using retention data for strategic talent management decisions.",
    source: "HiringThing",
    url: "https://blog.hiringthing.com/employee-retention-statistics",
    tags: ["Retention", "Leadership"],
    featured: false,
    icon: BookOpen,
  },
  
  // WHS & COMPLIANCE RESOURCES
  {
    id: 92,
    type: "guide",
    category: "guides",
    title: "Work Health and Safety Act 2011",
    description: "Federal Register of Legislation: Australia's primary WHS legislation with all amendments.",
    source: "Federal Register of Legislation",
    url: "https://www.legislation.gov.au/Details/C2018C00293",
    tags: ["WHS", "Compliance"],
    featured: false,
    icon: Download,
  },
  {
    id: 93,
    type: "guide",
    category: "guides",
    title: "Australian and Other Standards for WHS",
    description: "Safe Work Australia's guide to Australian standards relevant to workplace health and safety.",
    source: "Safe Work Australia",
    url: "https://www.safeworkaustralia.gov.au/law-and-regulation/duties-under-whs-laws/australian-and-other-standards",
    tags: ["WHS", "Compliance"],
    featured: false,
    icon: Download,
  },
  {
    id: 94,
    type: "guide",
    category: "guides",
    title: "Work Health and Safety (WHS) Resources",
    description: "VelocityEHS's comprehensive resource library for WHS compliance and safety management.",
    source: "VelocityEHS",
    url: "https://www.ehs.com/resources/global-standards/whs/",
    tags: ["WHS", "Compliance"],
    featured: false,
    icon: Download,
  },
  {
    id: 95,
    type: "blog",
    category: "blog",
    title: "Psychosocial Risk: An Emerging Risk",
    description: "Risky Women's analysis of psychosocial risk as an emerging priority for risk management professionals.",
    source: "Risky Women",
    url: "https://www.riskywomen.org/2025/12/psychosocial-risk-an-emerging-risk/",
    tags: ["Compliance", "Mental Health"],
    featured: false,
    icon: BookOpen,
  },
  
  // SHRM MENTAL HEALTH
  {
    id: 96,
    type: "blog",
    category: "blog",
    title: "SHRM Research on Mental Health in the Workplace",
    description: "HR Professionals Magazine summary of SHRM's mental health research findings and employer implications.",
    source: "HR Professionals Magazine",
    url: "https://hrprofessionalsmagazine.com/2024/09/30/shrm-research-on-mental-health-in-the-workplace/",
    tags: ["Mental Health", "Research"],
    featured: false,
    icon: BookOpen,
  },
  {
    id: 97,
    type: "report",
    category: "reports",
    title: "SHRM State of the Workplace Report: Enterprise Edition",
    description: "Executive-level insights on workforce trends and HR priorities for large organizations.",
    source: "SHRM",
    url: "https://www.shrm.org/executive-network/insights/shrm-state-workplace-report-enterprise",
    tags: ["HR Trends", "Leadership"],
    featured: false,
    icon: FileText,
  },
  
  // ESG & GOVERNANCE
  {
    id: 98,
    type: "blog",
    category: "blog",
    title: "ESG Governance: Board and Management Roles & Responsibilities",
    description: "Harvard Law Forum's comprehensive guide to ESG governance structures and accountability frameworks.",
    source: "Harvard Law Forum",
    url: "https://corpgov.law.harvard.edu/2021/11/10/esg-governance-board-and-management-roles-responsibilities/",
    tags: ["Governance", "Compliance"],
    featured: false,
    icon: BookOpen,
  },
  
  // FINAL RESOURCES
  {
    id: 99,
    type: "blog",
    category: "blog",
    title: "Best Performance Management Software 2025",
    description: "HR Cloud's guide to selecting performance management technology for modern workforce needs.",
    source: "HR Cloud",
    url: "https://www.hrcloud.com/blog/best-performance-management-software",
    tags: ["Performance", "AI & Analytics"],
    featured: false,
    icon: BookOpen,
  },
  {
    id: 100,
    type: "guide",
    category: "guides",
    title: "Work Health and Safety - Department of Employment",
    description: "Australian Government overview of how WHS laws work across jurisdictions and employer obligations.",
    source: "DEWR",
    url: "https://www.dewr.gov.au/work-health-and-safety",
    tags: ["WHS", "Compliance"],
    featured: false,
    icon: Download,
  },
];

export default function Resources() {
  const [activeCategory, setActiveCategory] = useState("all");
  const [searchQuery, setSearchQuery] = useState("");
  const [selectedTags, setSelectedTags] = useState<string[]>([]);

  usePageMeta({
    title: "Resources | Everperform",
    description: "Explore 100+ curated articles, research papers, and whitepapers on performance management, employee wellbeing, workplace compliance, and AI in HR from leading sources.",
    canonical: "https://everperform.com/resources",
    ogTitle: "Resources | Everperform",
    ogDescription: "100+ curated resources on workforce intelligence: performance, wellbeing, compliance, and AI analytics.",
  });

  const allTags = Array.from(new Set(resources.flatMap(r => r.tags))).sort();

  const filteredResources = resources.filter((resource) => {
    const matchesCategory = activeCategory === "all" || resource.category === activeCategory;
    const matchesSearch = resource.title.toLowerCase().includes(searchQuery.toLowerCase()) ||
                          resource.description.toLowerCase().includes(searchQuery.toLowerCase()) ||
                          resource.source.toLowerCase().includes(searchQuery.toLowerCase());
    const matchesTags = selectedTags.length === 0 || selectedTags.some(tag => resource.tags.includes(tag));
    return matchesCategory && matchesSearch && matchesTags;
  });

  const featuredResources = resources.filter((r) => r.featured);

  const toggleTag = (tag: string) => {
    setSelectedTags(prev => 
      prev.includes(tag) ? prev.filter(t => t !== tag) : [...prev, tag]
    );
  };

  return (
    <div className="min-h-screen flex flex-col">
      <Navigation />
      <main className="flex-1">
        {/* Hero */}
        <section className="py-20 md:py-28 bg-gradient-to-b from-background to-card">
          <div className="container px-4 md:px-6">
            <motion.div
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.6 }}
              className="text-center max-w-3xl mx-auto"
            >
              <Badge variant="secondary" className="mb-4">100+ Curated Resources</Badge>
              <h1 className="text-4xl md:text-5xl font-bold mb-6">
                Insights for workforce intelligence
              </h1>
              <p className="text-lg text-muted-foreground mb-8">
                Explore our curated library of articles, research papers, and whitepapers from 
                leading sources on performance, wellbeing, compliance, and AI in HR.
              </p>
              
              {/* Search */}
              <div className="relative max-w-md mx-auto">
                <Search className="absolute left-3 top-1/2 -translate-y-1/2 h-4 w-4 text-muted-foreground" />
                <Input
                  type="search"
                  placeholder="Search resources..."
                  className="pl-10"
                  value={searchQuery}
                  onChange={(e) => setSearchQuery(e.target.value)}
                  data-testid="input-search-resources"
                />
              </div>
            </motion.div>
          </div>
        </section>
        
        {/* Featured Resources */}
        <section className="py-12 md:py-16">
          <div className="container px-4 md:px-6">
            <h2 className="text-2xl font-bold mb-8">Featured Reports</h2>
            <div className="grid md:grid-cols-3 gap-6">
              {featuredResources.map((resource, index) => (
                <motion.div
                  key={resource.id}
                  initial={{ opacity: 0, y: 20 }}
                  animate={{ opacity: 1, y: 0 }}
                  transition={{ duration: 0.4, delay: index * 0.1 }}
                >
                  <a href={resource.url} target="_blank" rel="noopener noreferrer">
                    <Card className="h-full flex flex-col hover-elevate overflow-hidden" data-testid={`featured-resource-${resource.id}`}>
                      <div className="h-32 bg-gradient-to-br from-primary/20 to-accent/20 flex items-center justify-center">
                        <resource.icon className="h-12 w-12 text-primary/50" />
                      </div>
                      <div className="p-6 flex flex-col flex-grow">
                        <div className="flex items-center gap-2 mb-3">
                          <Badge variant="secondary" className="text-xs">
                            {resource.source}
                          </Badge>
                          <ExternalLink className="h-3 w-3 text-muted-foreground" />
                        </div>
                        <h3 className="text-lg font-semibold mb-2">{resource.title}</h3>
                        <p className="text-sm text-muted-foreground flex-grow mb-4">
                          {resource.description}
                        </p>
                        <div className="flex flex-wrap gap-2">
                          {resource.tags.map(tag => (
                            <span key={tag} className={`text-xs px-2 py-1 rounded-full ${tagColors[tag] || "bg-muted"}`}>
                              {tag}
                            </span>
                          ))}
                        </div>
                      </div>
                    </Card>
                  </a>
                </motion.div>
              ))}
            </div>
          </div>
        </section>
        
        {/* All Resources */}
        <section className="py-12 md:py-16 bg-card">
          <div className="container px-4 md:px-6">
            {/* Category Filter */}
            <div className="flex flex-wrap gap-2 mb-6">
              {resourceCategories.map((category) => (
                <Button
                  key={category.id}
                  variant={activeCategory === category.id ? "default" : "outline"}
                  size="sm"
                  onClick={() => setActiveCategory(category.id)}
                  data-testid={`filter-${category.id}`}
                >
                  {category.label}
                </Button>
              ))}
            </div>

            {/* Tag Filter */}
            <div className="mb-8">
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

            {/* Results count */}
            <p className="text-sm text-muted-foreground mb-6" data-testid="text-results-count">
              Showing {filteredResources.length} of {resources.length} resources
            </p>
            
            {/* Resources Grid */}
            <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-6">
              {filteredResources.map((resource, index) => (
                <motion.div
                  key={resource.id}
                  initial={{ opacity: 0, y: 20 }}
                  animate={{ opacity: 1, y: 0 }}
                  transition={{ duration: 0.3, delay: Math.min(index * 0.02, 0.5) }}
                >
                  <a href={resource.url} target="_blank" rel="noopener noreferrer">
                    <Card className="p-6 h-full flex flex-col hover-elevate" data-testid={`resource-${resource.id}`}>
                      <div className="flex items-start gap-3 mb-4">
                        <div className="h-10 w-10 rounded-lg bg-primary/10 flex items-center justify-center flex-shrink-0">
                          {resource.type === "report" ? (
                            <FileText className="h-5 w-5 text-primary" />
                          ) : resource.type === "whitepaper" ? (
                            <Download className="h-5 w-5 text-primary" />
                          ) : resource.type === "guide" ? (
                            <Download className="h-5 w-5 text-primary" />
                          ) : (
                            <BookOpen className="h-5 w-5 text-primary" />
                          )}
                        </div>
                        <div className="flex-1 min-w-0">
                          <div className="flex items-center gap-2 mb-1">
                            <Badge variant="outline" className="text-xs">
                              {resource.source}
                            </Badge>
                            <ExternalLink className="h-3 w-3 text-muted-foreground flex-shrink-0" />
                          </div>
                        </div>
                      </div>
                      <h3 className="font-semibold mb-2 line-clamp-2">{resource.title}</h3>
                      <p className="text-sm text-muted-foreground flex-grow mb-4 line-clamp-3">
                        {resource.description}
                      </p>
                      <div className="flex flex-wrap gap-1">
                        {resource.tags.map(tag => (
                          <span key={tag} className={`text-xs px-2 py-0.5 rounded-full ${tagColors[tag] || "bg-muted"}`}>
                            {tag}
                          </span>
                        ))}
                      </div>
                    </Card>
                  </a>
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
                    setActiveCategory("all");
                  }}
                  data-testid="button-reset-filters"
                >
                  Reset Filters
                </Button>
              </div>
            )}
          </div>
        </section>
        
        {/* Newsletter CTA */}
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
