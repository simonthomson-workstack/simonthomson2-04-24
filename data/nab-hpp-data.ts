export interface PersonaProfile {
  id: string;
  name: string;
  age: number;
  gender: "M" | "F";
  height: number;
  weight: number;
  bmi: number;
  bodyFatPct: number;
  muscleRatePct: number;
  visceralFatPct: number;
  bodyWaterPct: number;
  boneMass: number;
  bmr: number;
  physicalAge: number;
  bodyScore: number;
  sbp: number;
  dbp: number;
  map: number;
  pulseRate: number;
  spo2: number;
  hemoglobin: number;
  hct: number;
  fvcL: number;
  fev1L: number;
  fev1FvcPct: number;
  chol: number;
  hdlC: number;
  ldlC: number;
  tg: number;
  cholHdlRatio: number;
  ast: number;
  alt: number;
  ggt: number;
  alp: number;
  albumin: number;
  uricAcid: number;
  creatinine: number;
  egfr: number;
  urea: number;
  rbs: number;
  urineProtein: string;
  urineLeukocytes: string;
  urineNitrite: string;
  dassDepression: string;
  dassAnxiety: string;
  dassStress: string;
  riskProfile: string;
  riskScore: number;
}

export interface HeatmapEntry {
  id: string;
  name: string;
  age: number;
  gender: "M" | "F";
  bmi: string;
  bodyFat: string;
  sbp: string;
  spo2: string;
  hemoglobin: string;
  ldlC: string;
  hdlC: string;
  tg: string;
  alt: string;
  egfr: string;
  rbs: string;
  fev1Fvc: string;
  compositeScore: number;
  wellbeing: string;
  psh: string;
  engagement: string;
  stressLevel: string;
  workLifeBalance: string;
  resilience: string;
  workRelationships: string;
  privateRelationships: string;
  mindScore: number;
  riskBand: string;
}

export type RiskBand = "Optimal" | "Normal" | "Borderline" | "Elevated" | "High Risk";

export const riskColors: Record<string, string> = {
  "Optimal": "#22c55e",
  "Normal": "#3b82f6",
  "Borderline": "#eab308",
  "Elevated": "#f97316",
  "High Risk": "#ef4444",
};

export const riskBgColors: Record<string, string> = {
  "Optimal": "bg-green-500/20 text-green-400 border-green-500/30",
  "Normal": "bg-blue-500/20 text-blue-400 border-blue-500/30",
  "Borderline": "bg-yellow-500/20 text-yellow-400 border-yellow-500/30",
  "Elevated": "bg-orange-500/20 text-orange-400 border-orange-500/30",
  "High Risk": "bg-red-500/20 text-red-400 border-red-500/30",
  "Ext. Severe": "bg-red-500/20 text-red-400 border-red-500/30",
};

export const profileRiskColors: Record<string, string> = {
  "Low": "bg-green-500/20 text-green-400",
  "Low-Moderate": "bg-blue-500/20 text-blue-400",
  "Moderate": "bg-yellow-500/20 text-yellow-400",
  "High": "bg-orange-500/20 text-orange-400",
  "Very High": "bg-red-500/20 text-red-400",
};

export const personas: PersonaProfile[] = [
  { id:"P001",name:"James Smith",age:38,gender:"M",height:196,weight:102.81,bmi:26.8,bodyFatPct:23,muscleRatePct:71.91,visceralFatPct:2.58,bodyWaterPct:56.5,boneMass:5.31,bmr:2080,physicalAge:48,bodyScore:76,sbp:124,dbp:78,map:93,pulseRate:67,spo2:99,hemoglobin:16.1,hct:47,fvcL:5.44,fev1L:4.26,fev1FvcPct:78.3,chol:6.17,hdlC:1.13,ldlC:4.44,tg:1.31,cholHdlRatio:5.46,ast:47,alt:34,ggt:14,alp:31,albumin:48.4,uricAcid:358,creatinine:63,egfr:112.38,urea:6.35,rbs:7.02,urineProtein:"3+",urineLeukocytes:"2+",urineNitrite:"Positive",dassDepression:"Normal",dassAnxiety:"Normal",dassStress:"Normal",riskProfile:"Moderate",riskScore:20 },
  { id:"P002",name:"Megan Robinson",age:58,gender:"F",height:164.4,weight:50,bmi:18.5,bodyFatPct:27.9,muscleRatePct:43.8,visceralFatPct:6.8,bodyWaterPct:49.1,boneMass:2.9,bmr:1122,physicalAge:50,bodyScore:79,sbp:119,dbp:61,map:80,pulseRate:79,spo2:99,hemoglobin:13.2,hct:37,fvcL:2.6,fev1L:2,fev1FvcPct:76.9,chol:5.2,hdlC:2.1,ldlC:2.65,tg:1,cholHdlRatio:2.48,ast:23,alt:13,ggt:44,alp:104,albumin:44,uricAcid:302,creatinine:70,egfr:114.2,urea:7.5,rbs:4.4,urineProtein:"Negative",urineLeukocytes:"Negative",urineNitrite:"Positive",dassDepression:"Mild",dassAnxiety:"Normal",dassStress:"Normal",riskProfile:"Low",riskScore:5 },
  { id:"P003",name:"Charlotte Robinson",age:59,gender:"F",height:170.7,weight:49,bmi:16.8,bodyFatPct:26.8,muscleRatePct:52.9,visceralFatPct:2,bodyWaterPct:54.2,boneMass:3.3,bmr:1074,physicalAge:48,bodyScore:73,sbp:113,dbp:66,map:82,pulseRate:69,spo2:99,hemoglobin:13.6,hct:42,fvcL:3.7,fev1L:2.6,fev1FvcPct:70.3,chol:6.1,hdlC:1.5,ldlC:4.15,tg:1,cholHdlRatio:4.07,ast:19,alt:14,ggt:31,alp:102,albumin:42.1,uricAcid:243,creatinine:50,egfr:100.4,urea:4.4,rbs:6.2,urineProtein:"Trace",urineLeukocytes:"Negative",urineNitrite:"Negative",dassDepression:"Normal",dassAnxiety:"Normal",dassStress:"Severe",riskProfile:"Low-Moderate",riskScore:17 },
  { id:"P004",name:"William Lopez",age:60,gender:"M",height:174.1,weight:64.1,bmi:21.1,bodyFatPct:25,muscleRatePct:58.6,visceralFatPct:6.1,bodyWaterPct:61,boneMass:5.5,bmr:1400,physicalAge:65,bodyScore:82,sbp:128,dbp:70,map:89,pulseRate:59,spo2:98,hemoglobin:15.9,hct:49,fvcL:4,fev1L:3.7,fev1FvcPct:92.5,chol:5.8,hdlC:1.7,ldlC:3.47,tg:1.4,cholHdlRatio:3.41,ast:27,alt:14,ggt:64,alp:69,albumin:39.4,uricAcid:336,creatinine:101,egfr:85.1,urea:7.5,rbs:5.5,urineProtein:"Negative",urineLeukocytes:"Negative",urineNitrite:"Negative",dassDepression:"Normal",dassAnxiety:"Moderate",dassStress:"Moderate",riskProfile:"Low-Moderate",riskScore:16 },
  { id:"P005",name:"Matthew Roberts",age:54,gender:"M",height:176.4,weight:78.8,bmi:25.3,bodyFatPct:28.4,muscleRatePct:66,visceralFatPct:5.2,bodyWaterPct:57.9,boneMass:5,bmr:1484,physicalAge:56,bodyScore:79,sbp:115,dbp:77,map:90,pulseRate:61,spo2:95,hemoglobin:15.1,hct:46,fvcL:4.7,fev1L:3.8,fev1FvcPct:80.9,chol:6.2,hdlC:1.2,ldlC:4.14,tg:1.9,cholHdlRatio:5.17,ast:46,alt:25,ggt:45,alp:76,albumin:49.1,uricAcid:310,creatinine:109,egfr:81.2,urea:5.9,rbs:8.1,urineProtein:"Negative",urineLeukocytes:"1+",urineNitrite:"Negative",dassDepression:"Normal",dassAnxiety:"Normal",dassStress:"Normal",riskProfile:"Moderate",riskScore:33 },
  { id:"P006",name:"Rachel Lewis",age:25,gender:"F",height:150.3,weight:70.6,bmi:31.3,bodyFatPct:38.9,muscleRatePct:45.2,visceralFatPct:6.3,bodyWaterPct:56.7,boneMass:3.3,bmr:1255,physicalAge:44,bodyScore:71,sbp:141,dbp:78,map:99,pulseRate:83,spo2:98,hemoglobin:12.8,hct:35,fvcL:3.5,fev1L:3,fev1FvcPct:85.7,chol:5.3,hdlC:1.3,ldlC:3.42,tg:1.3,cholHdlRatio:4.08,ast:44,alt:44,ggt:46,alp:77,albumin:41.4,uricAcid:474,creatinine:69,egfr:108.3,urea:5.3,rbs:8.2,urineProtein:"3+",urineLeukocytes:"Negative",urineNitrite:"Positive",dassDepression:"Normal",dassAnxiety:"Mild",dassStress:"Normal",riskProfile:"High",riskScore:44 },
  { id:"P007",name:"Maria Kumar",age:30,gender:"F",height:160.3,weight:45,bmi:17.5,bodyFatPct:26.5,muscleRatePct:53.3,visceralFatPct:2.9,bodyWaterPct:53.5,boneMass:2.7,bmr:1124,physicalAge:26,bodyScore:84,sbp:109,dbp:74,map:86,pulseRate:60,spo2:98,hemoglobin:13.7,hct:41,fvcL:4.2,fev1L:3.3,fev1FvcPct:78.6,chol:4.2,hdlC:1.5,ldlC:2.25,tg:1,cholHdlRatio:2.8,ast:23,alt:21,ggt:13,alp:88,albumin:40.3,uricAcid:298,creatinine:84,egfr:106,urea:6.9,rbs:4.5,urineProtein:"Negative",urineLeukocytes:"Negative",urineNitrite:"Positive",dassDepression:"Normal",dassAnxiety:"Mild",dassStress:"Moderate",riskProfile:"Low",riskScore:0 },
  { id:"P008",name:"William Lewis",age:22,gender:"M",height:179.5,weight:55,bmi:17.1,bodyFatPct:15.6,muscleRatePct:70,visceralFatPct:2.5,bodyWaterPct:58.2,boneMass:5.5,bmr:1691,physicalAge:18,bodyScore:83,sbp:98,dbp:63,map:75,pulseRate:74,spo2:98,hemoglobin:15.1,hct:44,fvcL:6.4,fev1L:4.3,fev1FvcPct:67.2,chol:3.7,hdlC:1.8,ldlC:1.68,tg:0.5,cholHdlRatio:2.06,ast:16,alt:7,ggt:7,alp:91,albumin:43.1,uricAcid:354,creatinine:90,egfr:115.4,urea:7.7,rbs:5.3,urineProtein:"Negative",urineLeukocytes:"1+",urineNitrite:"Negative",dassDepression:"Normal",dassAnxiety:"Mild",dassStress:"Moderate",riskProfile:"Low",riskScore:0 },
  { id:"P009",name:"Andrew Chen",age:39,gender:"M",height:178.9,weight:62.1,bmi:19.4,bodyFatPct:18.8,muscleRatePct:63.9,visceralFatPct:5.7,bodyWaterPct:58.2,boneMass:4.3,bmr:1683,physicalAge:34,bodyScore:86,sbp:135,dbp:56,map:82,pulseRate:65,spo2:99,hemoglobin:15.1,hct:46,fvcL:4,fev1L:3.7,fev1FvcPct:92.5,chol:5.3,hdlC:1.4,ldlC:3.31,tg:1.3,cholHdlRatio:3.79,ast:27,alt:26,ggt:23,alp:84,albumin:45.1,uricAcid:338,creatinine:87,egfr:89,urea:4.7,rbs:4.7,urineProtein:"Negative",urineLeukocytes:"Negative",urineNitrite:"Negative",dassDepression:"Severe",dassAnxiety:"Normal",dassStress:"Mild",riskProfile:"Moderate",riskScore:23 },
  { id:"P010",name:"Benjamin King",age:45,gender:"M",height:188.7,weight:78.5,bmi:22,bodyFatPct:16.9,muscleRatePct:63.5,visceralFatPct:8.9,bodyWaterPct:66.2,boneMass:4,bmr:1739,physicalAge:40,bodyScore:79,sbp:118,dbp:66,map:83,pulseRate:70,spo2:97,hemoglobin:14.3,hct:46,fvcL:4.9,fev1L:3.9,fev1FvcPct:79.6,chol:5.2,hdlC:1.5,ldlC:3.03,tg:1.5,cholHdlRatio:3.47,ast:22,alt:21,ggt:41,alp:65,albumin:39.5,uricAcid:404,creatinine:70,egfr:99.2,urea:3.7,rbs:5.7,urineProtein:"Negative",urineLeukocytes:"Negative",urineNitrite:"Positive",dassDepression:"Normal",dassAnxiety:"Normal",dassStress:"Moderate",riskProfile:"Low",riskScore:0 },
  { id:"P011",name:"Robert Kumar",age:23,gender:"M",height:178.3,weight:82.6,bmi:26,bodyFatPct:15.1,muscleRatePct:69.2,visceralFatPct:3.1,bodyWaterPct:59.8,boneMass:4.4,bmr:1884,physicalAge:32,bodyScore:75,sbp:132,dbp:63,map:86,pulseRate:76,spo2:100,hemoglobin:16.2,hct:51,fvcL:5.2,fev1L:3.8,fev1FvcPct:73.1,chol:5.4,hdlC:1.2,ldlC:3.35,tg:1.9,cholHdlRatio:4.5,ast:43,alt:22,ggt:30,alp:57,albumin:48.4,uricAcid:324,creatinine:102,egfr:110.1,urea:4.5,rbs:7.1,urineProtein:"Negative",urineLeukocytes:"Trace",urineNitrite:"Negative",dassDepression:"Moderate",dassAnxiety:"Moderate",dassStress:"Normal",riskProfile:"Moderate",riskScore:21 },
  { id:"P012",name:"Hannah Young",age:62,gender:"F",height:164.6,weight:56.6,bmi:20.9,bodyFatPct:29.5,muscleRatePct:54.4,visceralFatPct:6.2,bodyWaterPct:52.8,boneMass:3.5,bmr:1172,physicalAge:59,bodyScore:80,sbp:125,dbp:74,map:91,pulseRate:73,spo2:97,hemoglobin:13.2,hct:39,fvcL:2.9,fev1L:1.5,fev1FvcPct:51.7,chol:6.3,hdlC:1.4,ldlC:4.72,tg:0.4,cholHdlRatio:4.5,ast:35,alt:21,ggt:44,alp:101,albumin:38.3,uricAcid:230,creatinine:78,egfr:96.2,urea:3.2,rbs:5.3,urineProtein:"Negative",urineLeukocytes:"Negative",urineNitrite:"Negative",dassDepression:"Moderate",dassAnxiety:"Mild",dassStress:"Moderate",riskProfile:"Moderate",riskScore:22 },
  { id:"P013",name:"Liam Phillips",age:61,gender:"M",height:185.9,weight:70.3,bmi:20.3,bodyFatPct:19.7,muscleRatePct:64.1,visceralFatPct:2.5,bodyWaterPct:63.7,boneMass:4.9,bmr:1621,physicalAge:53,bodyScore:92,sbp:123,dbp:90,map:101,pulseRate:53,spo2:99,hemoglobin:14.4,hct:45,fvcL:4.1,fev1L:3.1,fev1FvcPct:75.6,chol:6.1,hdlC:1.4,ldlC:3.71,tg:2.2,cholHdlRatio:4.36,ast:40,alt:24,ggt:34,alp:79,albumin:47.7,uricAcid:326,creatinine:96,egfr:79.8,urea:6.3,rbs:6.7,urineProtein:"Negative",urineLeukocytes:"Negative",urineNitrite:"Negative",dassDepression:"Severe",dassAnxiety:"Mild",dassStress:"Moderate",riskProfile:"Moderate",riskScore:26 },
  { id:"P014",name:"Michael Phillips",age:41,gender:"M",height:161.8,weight:55,bmi:21,bodyFatPct:15.6,muscleRatePct:60.4,visceralFatPct:2.8,bodyWaterPct:64.8,boneMass:5.2,bmr:1418,physicalAge:38,bodyScore:77,sbp:116,dbp:68,map:84,pulseRate:84,spo2:98,hemoglobin:14.8,hct:44,fvcL:3.6,fev1L:3,fev1FvcPct:83.3,chol:4.5,hdlC:1.4,ldlC:2.33,tg:1.7,cholHdlRatio:3.21,ast:19,alt:39,ggt:44,alp:54,albumin:38.7,uricAcid:346,creatinine:86,egfr:95.1,urea:2,rbs:5.6,urineProtein:"Negative",urineLeukocytes:"Negative",urineNitrite:"Negative",dassDepression:"Mild",dassAnxiety:"Normal",dassStress:"Moderate",riskProfile:"Low",riskScore:0 },
  { id:"P015",name:"Alexander Evans",age:39,gender:"M",height:178.3,weight:80.8,bmi:25.4,bodyFatPct:20.9,muscleRatePct:62.2,visceralFatPct:4.8,bodyWaterPct:60.9,boneMass:4.3,bmr:1738,physicalAge:36,bodyScore:74,sbp:113,dbp:70,map:84,pulseRate:75,spo2:99,hemoglobin:15.1,hct:47,fvcL:4.5,fev1L:3.6,fev1FvcPct:80,chol:4.4,hdlC:1.3,ldlC:2.38,tg:1.6,cholHdlRatio:3.38,ast:37,alt:29,ggt:46,alp:73,albumin:47.5,uricAcid:361,creatinine:109,egfr:73.1,urea:10,rbs:5.7,urineProtein:"Negative",urineLeukocytes:"Negative",urineNitrite:"Negative",dassDepression:"Mild",dassAnxiety:"Normal",dassStress:"Moderate",riskProfile:"Low-Moderate",riskScore:13 },
  { id:"P016",name:"Peter Campbell",age:34,gender:"M",height:177.5,weight:58,bmi:18.4,bodyFatPct:19.7,muscleRatePct:64.6,visceralFatPct:4,bodyWaterPct:62.4,boneMass:4.7,bmr:1578,physicalAge:24,bodyScore:81,sbp:127,dbp:67,map:87,pulseRate:67,spo2:98,hemoglobin:15.2,hct:46,fvcL:5.3,fev1L:4.2,fev1FvcPct:79.2,chol:4.1,hdlC:1.4,ldlC:2.38,tg:0.7,cholHdlRatio:2.93,ast:28,alt:37,ggt:29,alp:43,albumin:44.1,uricAcid:318,creatinine:100,egfr:94.7,urea:5.3,rbs:5.9,urineProtein:"Negative",urineLeukocytes:"2+",urineNitrite:"Negative",dassDepression:"Moderate",dassAnxiety:"Mild",dassStress:"Moderate",riskProfile:"Low",riskScore:5 },
  { id:"P017",name:"Nathan Campbell",age:55,gender:"M",height:182.3,weight:77,bmi:23.2,bodyFatPct:25.4,muscleRatePct:51.9,visceralFatPct:7.1,bodyWaterPct:59.1,boneMass:4.7,bmr:1630,physicalAge:56,bodyScore:76,sbp:136,dbp:72,map:93,pulseRate:78,spo2:98,hemoglobin:14.9,hct:44,fvcL:4.2,fev1L:3.2,fev1FvcPct:76.2,chol:5.9,hdlC:1.1,ldlC:3.92,tg:1.9,cholHdlRatio:5.36,ast:38,alt:42,ggt:58,alp:82,albumin:41.2,uricAcid:445,creatinine:105,egfr:72.4,urea:8.1,rbs:7.3,urineProtein:"1+",urineLeukocytes:"Negative",urineNitrite:"Negative",dassDepression:"Normal",dassAnxiety:"Normal",dassStress:"Normal",riskProfile:"Moderate",riskScore:30 },
  { id:"P018",name:"Raj Hall",age:51,gender:"M",height:170.2,weight:63.5,bmi:21.9,bodyFatPct:19.2,muscleRatePct:58.7,visceralFatPct:5.8,bodyWaterPct:60.3,boneMass:4.2,bmr:1450,physicalAge:46,bodyScore:81,sbp:118,dbp:72,map:87,pulseRate:63,spo2:99,hemoglobin:15.3,hct:45,fvcL:3.9,fev1L:3.2,fev1FvcPct:82.1,chol:5.1,hdlC:1.4,ldlC:3.12,tg:1.3,cholHdlRatio:3.64,ast:25,alt:18,ggt:35,alp:71,albumin:42.8,uricAcid:380,creatinine:88,egfr:87.3,urea:5.8,rbs:5.4,urineProtein:"Negative",urineLeukocytes:"Negative",urineNitrite:"Negative",dassDepression:"Normal",dassAnxiety:"Normal",dassStress:"Mild",riskProfile:"Low",riskScore:4 },
  { id:"P019",name:"Kate Smith",age:29,gender:"F",height:165.8,weight:58.2,bmi:21.2,bodyFatPct:24.5,muscleRatePct:51.2,visceralFatPct:3.5,bodyWaterPct:55.8,boneMass:3.1,bmr:1230,physicalAge:27,bodyScore:82,sbp:122,dbp:71,map:88,pulseRate:68,spo2:99,hemoglobin:12.8,hct:38,fvcL:3.8,fev1L:3.1,fev1FvcPct:81.6,chol:4.8,hdlC:1.6,ldlC:2.72,tg:1.1,cholHdlRatio:3,ast:21,alt:15,ggt:22,alp:64,albumin:43.5,uricAcid:265,creatinine:72,egfr:108.5,urea:4.9,rbs:5.1,urineProtein:"Negative",urineLeukocytes:"Negative",urineNitrite:"Negative",dassDepression:"Normal",dassAnxiety:"Normal",dassStress:"Normal",riskProfile:"Low",riskScore:3 },
  { id:"P020",name:"Thomas King",age:26,gender:"M",height:181.2,weight:72.4,bmi:22,bodyFatPct:14.8,muscleRatePct:67.3,visceralFatPct:3.2,bodyWaterPct:62.1,boneMass:5.1,bmr:1720,physicalAge:22,bodyScore:88,sbp:115,dbp:68,map:84,pulseRate:62,spo2:99,hemoglobin:15.8,hct:47,fvcL:5.6,fev1L:4.8,fev1FvcPct:85.7,chol:4.1,hdlC:1.6,ldlC:2.15,tg:0.8,cholHdlRatio:2.56,ast:20,alt:15,ggt:12,alp:55,albumin:45.2,uricAcid:310,creatinine:88,egfr:112.5,urea:5.1,rbs:4.8,urineProtein:"Negative",urineLeukocytes:"Negative",urineNitrite:"Negative",dassDepression:"Normal",dassAnxiety:"Normal",dassStress:"Normal",riskProfile:"Low",riskScore:0 },
  { id:"P021",name:"Marcus Lewis",age:48,gender:"M",height:175.4,weight:69.8,bmi:22.7,bodyFatPct:18.5,muscleRatePct:61.8,visceralFatPct:6.4,bodyWaterPct:59.7,boneMass:4.5,bmr:1580,physicalAge:44,bodyScore:83,sbp:125,dbp:72,map:90,pulseRate:65,spo2:98,hemoglobin:15.0,hct:44,fvcL:4.3,fev1L:3.5,fev1FvcPct:81.4,chol:5.4,hdlC:1.3,ldlC:3.28,tg:1.8,cholHdlRatio:4.15,ast:30,alt:22,ggt:38,alp:68,albumin:42.1,uricAcid:355,creatinine:92,egfr:86.5,urea:6.0,rbs:5.6,urineProtein:"Negative",urineLeukocytes:"Negative",urineNitrite:"Negative",dassDepression:"Normal",dassAnxiety:"Normal",dassStress:"Normal",riskProfile:"Low",riskScore:4 },
  { id:"P022",name:"Alexander Smith",age:36,gender:"M",height:180.1,weight:74.2,bmi:22.9,bodyFatPct:17.2,muscleRatePct:65.1,visceralFatPct:4.1,bodyWaterPct:61.5,boneMass:4.8,bmr:1680,physicalAge:30,bodyScore:85,sbp:112,dbp:70,map:84,pulseRate:64,spo2:99,hemoglobin:15.5,hct:46,fvcL:5.1,fev1L:4.3,fev1FvcPct:84.3,chol:4.3,hdlC:1.5,ldlC:2.28,tg:1.2,cholHdlRatio:2.87,ast:22,alt:18,ggt:15,alp:52,albumin:44.8,uricAcid:320,creatinine:85,egfr:105.2,urea:4.8,rbs:5.2,urineProtein:"Negative",urineLeukocytes:"Negative",urineNitrite:"Negative",dassDepression:"Normal",dassAnxiety:"Normal",dassStress:"Normal",riskProfile:"Low",riskScore:2 },
  { id:"P023",name:"Michael Harris",age:62,gender:"M",height:172.5,weight:66.8,bmi:22.4,bodyFatPct:19.8,muscleRatePct:59.2,visceralFatPct:7.5,bodyWaterPct:58.4,boneMass:4.2,bmr:1420,physicalAge:55,bodyScore:80,sbp:118,dbp:74,map:89,pulseRate:66,spo2:98,hemoglobin:14.6,hct:43,fvcL:3.8,fev1L:3.1,fev1FvcPct:81.6,chol:5.0,hdlC:1.4,ldlC:2.95,tg:1.4,cholHdlRatio:3.57,ast:28,alt:20,ggt:30,alp:72,albumin:41.5,uricAcid:345,creatinine:95,egfr:82.1,urea:6.5,rbs:5.5,urineProtein:"Negative",urineLeukocytes:"Negative",urineNitrite:"Negative",dassDepression:"Normal",dassAnxiety:"Normal",dassStress:"Normal",riskProfile:"Low",riskScore:2 },
  { id:"P024",name:"Maria Turner",age:28,gender:"F",height:162.5,weight:55.4,bmi:21,bodyFatPct:23.8,muscleRatePct:52.5,visceralFatPct:3.0,bodyWaterPct:56.2,boneMass:2.9,bmr:1210,physicalAge:25,bodyScore:84,sbp:121,dbp:70,map:87,pulseRate:70,spo2:99,hemoglobin:13.0,hct:39,fvcL:3.6,fev1L:3.0,fev1FvcPct:83.3,chol:4.5,hdlC:1.4,ldlC:2.55,tg:1.2,cholHdlRatio:3.21,ast:20,alt:16,ggt:18,alp:65,albumin:43.2,uricAcid:255,creatinine:68,egfr:110.5,urea:4.5,rbs:4.8,urineProtein:"Negative",urineLeukocytes:"Negative",urineNitrite:"Negative",dassDepression:"Normal",dassAnxiety:"Normal",dassStress:"Normal",riskProfile:"Low",riskScore:2 },
  { id:"P025",name:"Amanda Brown",age:34,gender:"F",height:168.2,weight:56.8,bmi:20.1,bodyFatPct:21.5,muscleRatePct:55.8,visceralFatPct:2.8,bodyWaterPct:57.5,boneMass:3.2,bmr:1280,physicalAge:28,bodyScore:89,sbp:110,dbp:68,map:82,pulseRate:62,spo2:99,hemoglobin:13.5,hct:40,fvcL:4.0,fev1L:3.4,fev1FvcPct:85,chol:4.2,hdlC:1.8,ldlC:2.05,tg:0.8,cholHdlRatio:2.33,ast:18,alt:14,ggt:11,alp:58,albumin:45.0,uricAcid:240,creatinine:65,egfr:115.2,urea:4.2,rbs:4.6,urineProtein:"Negative",urineLeukocytes:"Negative",urineNitrite:"Negative",dassDepression:"Normal",dassAnxiety:"Normal",dassStress:"Normal",riskProfile:"Low",riskScore:0 },
  { id:"P026",name:"Robert Perez",age:61,gender:"M",height:176.8,weight:71.5,bmi:22.9,bodyFatPct:20.5,muscleRatePct:60.1,visceralFatPct:7.8,bodyWaterPct:58.0,boneMass:4.4,bmr:1510,physicalAge:56,bodyScore:79,sbp:126,dbp:76,map:93,pulseRate:64,spo2:98,hemoglobin:14.8,hct:44,fvcL:4.0,fev1L:3.2,fev1FvcPct:80,chol:5.6,hdlC:1.3,ldlC:3.55,tg:1.6,cholHdlRatio:4.31,ast:32,alt:24,ggt:42,alp:78,albumin:40.8,uricAcid:395,creatinine:98,egfr:78.5,urea:7.2,rbs:5.8,urineProtein:"Negative",urineLeukocytes:"Negative",urineNitrite:"Negative",dassDepression:"Normal",dassAnxiety:"Normal",dassStress:"Normal",riskProfile:"Low-Moderate",riskScore:10 },
  { id:"P027",name:"Jessica Wilson",age:26,gender:"F",height:170.5,weight:60.2,bmi:20.7,bodyFatPct:22.8,muscleRatePct:54.5,visceralFatPct:2.5,bodyWaterPct:57.8,boneMass:3.3,bmr:1310,physicalAge:22,bodyScore:86,sbp:108,dbp:66,map:80,pulseRate:64,spo2:99,hemoglobin:13.4,hct:40,fvcL:4.2,fev1L:3.6,fev1FvcPct:85.7,chol:4.0,hdlC:1.7,ldlC:1.92,tg:0.8,cholHdlRatio:2.35,ast:17,alt:12,ggt:10,alp:52,albumin:44.5,uricAcid:230,creatinine:62,egfr:118.2,urea:3.8,rbs:4.5,urineProtein:"Negative",urineLeukocytes:"Negative",urineNitrite:"Negative",dassDepression:"Normal",dassAnxiety:"Normal",dassStress:"Normal",riskProfile:"Low",riskScore:0 },
  { id:"P028",name:"Emily Scott",age:44,gender:"F",height:166.4,weight:62.5,bmi:22.6,bodyFatPct:30.2,muscleRatePct:48.5,visceralFatPct:5.5,bodyWaterPct:53.8,boneMass:3.0,bmr:1200,physicalAge:48,bodyScore:75,sbp:132,dbp:78,map:96,pulseRate:72,spo2:98,hemoglobin:12.9,hct:38,fvcL:3.4,fev1L:2.8,fev1FvcPct:82.4,chol:5.2,hdlC:1.4,ldlC:3.15,tg:1.4,cholHdlRatio:3.71,ast:26,alt:22,ggt:35,alp:70,albumin:41.0,uricAcid:310,creatinine:75,egfr:95.8,urea:5.5,rbs:5.8,urineProtein:"Negative",urineLeukocytes:"Negative",urineNitrite:"Negative",dassDepression:"Normal",dassAnxiety:"Normal",dassStress:"Normal",riskProfile:"Low-Moderate",riskScore:12 },
  { id:"P029",name:"Joshua Hill",age:22,gender:"M",height:183.5,weight:75.2,bmi:22.3,bodyFatPct:13.5,muscleRatePct:69.8,visceralFatPct:2.8,bodyWaterPct:63.5,boneMass:5.3,bmr:1780,physicalAge:19,bodyScore:90,sbp:112,dbp:66,map:81,pulseRate:58,spo2:99,hemoglobin:16.0,hct:48,fvcL:6.2,fev1L:5.4,fev1FvcPct:87.1,chol:3.8,hdlC:1.7,ldlC:1.75,tg:0.7,cholHdlRatio:2.24,ast:18,alt:14,ggt:9,alp:65,albumin:46.0,uricAcid:295,creatinine:85,egfr:118.5,urea:4.5,rbs:4.6,urineProtein:"Negative",urineLeukocytes:"Negative",urineNitrite:"Negative",dassDepression:"Normal",dassAnxiety:"Normal",dassStress:"Normal",riskProfile:"Low",riskScore:0 },
  { id:"P030",name:"Michael Parker",age:37,gender:"M",height:175.8,weight:72.5,bmi:23.5,bodyFatPct:21.8,muscleRatePct:62.5,visceralFatPct:5.0,bodyWaterPct:59.2,boneMass:4.6,bmr:1620,physicalAge:34,bodyScore:80,sbp:118,dbp:72,map:87,pulseRate:68,spo2:98,hemoglobin:14.5,hct:43,fvcL:4.6,fev1L:3.8,fev1FvcPct:82.6,chol:4.8,hdlC:1.3,ldlC:2.85,tg:1.4,cholHdlRatio:3.69,ast:24,alt:20,ggt:28,alp:62,albumin:43.5,uricAcid:340,creatinine:90,egfr:98.5,urea:5.5,rbs:5.2,urineProtein:"Negative",urineLeukocytes:"Negative",urineNitrite:"Negative",dassDepression:"Normal",dassAnxiety:"Normal",dassStress:"Normal",riskProfile:"Low",riskScore:3 },
  { id:"P031",name:"Ryan Williams",age:42,gender:"M",height:179.2,weight:76.0,bmi:23.7,bodyFatPct:14.2,muscleRatePct:66.5,visceralFatPct:4.5,bodyWaterPct:62.8,boneMass:5.0,bmr:1700,physicalAge:36,bodyScore:86,sbp:114,dbp:68,map:83,pulseRate:60,spo2:99,hemoglobin:15.4,hct:46,fvcL:5.0,fev1L:4.2,fev1FvcPct:84,chol:4.6,hdlC:1.5,ldlC:2.55,tg:1.2,cholHdlRatio:3.07,ast:22,alt:16,ggt:20,alp:58,albumin:44.2,uricAcid:328,creatinine:88,egfr:102.5,urea:5.0,rbs:5.4,urineProtein:"Negative",urineLeukocytes:"Negative",urineNitrite:"Negative",dassDepression:"Normal",dassAnxiety:"Normal",dassStress:"Normal",riskProfile:"Low",riskScore:2 },
  { id:"P032",name:"Maria Perez",age:30,gender:"F",height:163.8,weight:54.5,bmi:20.3,bodyFatPct:23.5,muscleRatePct:53.8,visceralFatPct:2.8,bodyWaterPct:56.5,boneMass:3.0,bmr:1220,physicalAge:26,bodyScore:85,sbp:112,dbp:68,map:83,pulseRate:66,spo2:99,hemoglobin:13.2,hct:39,fvcL:3.8,fev1L:3.2,fev1FvcPct:84.2,chol:4.4,hdlC:1.5,ldlC:2.42,tg:1.0,cholHdlRatio:2.93,ast:19,alt:14,ggt:14,alp:60,albumin:43.8,uricAcid:248,creatinine:66,egfr:112.5,urea:4.2,rbs:4.8,urineProtein:"Negative",urineLeukocytes:"Negative",urineNitrite:"Negative",dassDepression:"Normal",dassAnxiety:"Normal",dassStress:"Normal",riskProfile:"Low",riskScore:0 },
  { id:"P033",name:"Isabella Baker",age:34,gender:"F",height:161,weight:45,bmi:17.4,bodyFatPct:20.4,muscleRatePct:56.4,visceralFatPct:2.4,bodyWaterPct:57.4,boneMass:3.9,bmr:1102,physicalAge:26,bodyScore:91,sbp:122,dbp:61,map:81,pulseRate:78,spo2:99,hemoglobin:13.3,hct:38,fvcL:3.5,fev1L:2.7,fev1FvcPct:77.1,chol:4.5,hdlC:2.1,ldlC:1.9,tg:1.1,cholHdlRatio:2.14,ast:31,alt:22,ggt:17,alp:57,albumin:44.1,uricAcid:290,creatinine:77,egfr:96.6,urea:5.7,rbs:5.9,urineProtein:"Negative",urineLeukocytes:"1+",urineNitrite:"Negative",dassDepression:"Mild",dassAnxiety:"Moderate",dassStress:"Normal",riskProfile:"Low",riskScore:0 },
  { id:"P034",name:"Elena Nelson",age:52,gender:"F",height:170.8,weight:45,bmi:15.4,bodyFatPct:22.8,muscleRatePct:54.8,visceralFatPct:4.9,bodyWaterPct:55.7,boneMass:3.4,bmr:1031,physicalAge:44,bodyScore:74,sbp:117,dbp:71,map:86,pulseRate:55,spo2:99,hemoglobin:12.8,hct:35,fvcL:3.1,fev1L:2.6,fev1FvcPct:83.9,chol:4.9,hdlC:1.7,ldlC:2.98,tg:0.5,cholHdlRatio:2.88,ast:23,alt:18,ggt:29,alp:67,albumin:40.9,uricAcid:190,creatinine:89,egfr:114.6,urea:8.1,rbs:5.9,urineProtein:"Negative",urineLeukocytes:"2+",urineNitrite:"Negative",dassDepression:"Normal",dassAnxiety:"Normal",dassStress:"Mild",riskProfile:"Low",riskScore:0 },
  { id:"P035",name:"Lily Wright",age:38,gender:"F",height:177.3,weight:60.8,bmi:19.3,bodyFatPct:25.2,muscleRatePct:58,visceralFatPct:5.9,bodyWaterPct:56.6,boneMass:3.3,bmr:1333,physicalAge:29,bodyScore:72,sbp:106,dbp:55,map:72,pulseRate:65,spo2:98,hemoglobin:12.7,hct:38,fvcL:4.4,fev1L:4.1,fev1FvcPct:93.2,chol:5.4,hdlC:1.7,ldlC:3.16,tg:1.2,cholHdlRatio:3.18,ast:12,alt:17,ggt:32,alp:49,albumin:46.4,uricAcid:280,creatinine:78,egfr:96.6,urea:4.8,rbs:5.6,urineProtein:"Negative",urineLeukocytes:"Negative",urineNitrite:"Negative",dassDepression:"Normal",dassAnxiety:"Normal",dassStress:"Normal",riskProfile:"Low",riskScore:0 },
  { id:"P036",name:"Rachel Perez",age:43,gender:"F",height:156.8,weight:51.7,bmi:21,bodyFatPct:26.9,muscleRatePct:54.1,visceralFatPct:3.6,bodyWaterPct:55.4,boneMass:3.5,bmr:1120,physicalAge:40,bodyScore:91,sbp:106,dbp:75,map:85,pulseRate:72,spo2:99,hemoglobin:13,hct:39,fvcL:2.3,fev1L:2.1,fev1FvcPct:91.3,chol:4.6,hdlC:1.4,ldlC:2.84,tg:0.8,cholHdlRatio:3.29,ast:20,alt:34,ggt:34,alp:58,albumin:44.9,uricAcid:310,creatinine:72,egfr:120,urea:6.4,rbs:5.4,urineProtein:"Negative",urineLeukocytes:"Negative",urineNitrite:"Negative",dassDepression:"Normal",dassAnxiety:"Severe",dassStress:"Normal",riskProfile:"Low",riskScore:0 },
  { id:"P037",name:"Alexander Kumar",age:65,gender:"M",height:185.3,weight:64,bmi:18.6,bodyFatPct:16.1,muscleRatePct:65.3,visceralFatPct:3.5,bodyWaterPct:64.4,boneMass:4.6,bmr:1517,physicalAge:53,bodyScore:80,sbp:126,dbp:78,map:94,pulseRate:48,spo2:99,hemoglobin:14.7,hct:42,fvcL:4.4,fev1L:4.1,fev1FvcPct:93.2,chol:6.5,hdlC:1.8,ldlC:4.52,tg:0.4,cholHdlRatio:3.61,ast:34,alt:16,ggt:32,alp:67,albumin:36.5,uricAcid:316,creatinine:113,egfr:89.1,urea:7,rbs:6.9,urineProtein:"Negative",urineLeukocytes:"1+",urineNitrite:"Negative",dassDepression:"Moderate",dassAnxiety:"Normal",dassStress:"Normal",riskProfile:"Moderate",riskScore:27 },
  { id:"P038",name:"Matthew Turner",age:30,gender:"M",height:178.5,weight:65.7,bmi:20.6,bodyFatPct:14.5,muscleRatePct:66.3,visceralFatPct:5.7,bodyWaterPct:61.9,boneMass:4.8,bmr:1608,physicalAge:21,bodyScore:84,sbp:104,dbp:74,map:84,pulseRate:73,spo2:99,hemoglobin:13.9,hct:44,fvcL:5.5,fev1L:4.5,fev1FvcPct:81.8,chol:5.7,hdlC:1.7,ldlC:3.73,tg:0.6,cholHdlRatio:3.35,ast:26,alt:23,ggt:19,alp:39,albumin:43.4,uricAcid:386,creatinine:83,egfr:102.1,urea:6.4,rbs:6.1,urineProtein:"Trace",urineLeukocytes:"Negative",urineNitrite:"Negative",dassDepression:"Normal",dassAnxiety:"Normal",dassStress:"Severe",riskProfile:"Low",riskScore:6 },
  { id:"P039",name:"Aisha Mitchell",age:30,gender:"F",height:162.2,weight:66,bmi:25.1,bodyFatPct:26.6,muscleRatePct:49.9,visceralFatPct:4.7,bodyWaterPct:53.1,boneMass:2.7,bmr:1272,physicalAge:43,bodyScore:85,sbp:142,dbp:80,map:101,pulseRate:71,spo2:97,hemoglobin:12.3,hct:40,fvcL:3.6,fev1L:3.3,fev1FvcPct:91.7,chol:6.6,hdlC:1.5,ldlC:4.65,tg:1,cholHdlRatio:4.4,ast:32,alt:29,ggt:40,alp:74,albumin:40.6,uricAcid:278,creatinine:81,egfr:110.4,urea:6.9,rbs:5.6,urineProtein:"Negative",urineLeukocytes:"Trace",urineNitrite:"Negative",dassDepression:"Ext. Severe",dassAnxiety:"Normal",dassStress:"Normal",riskProfile:"High",riskScore:45 },
  { id:"P040",name:"Yuki Taylor",age:54,gender:"F",height:169.1,weight:59.5,bmi:20.8,bodyFatPct:28,muscleRatePct:54.7,visceralFatPct:6.4,bodyWaterPct:55.2,boneMass:2.9,bmr:1276,physicalAge:55,bodyScore:83,sbp:118,dbp:70,map:86,pulseRate:70,spo2:97,hemoglobin:13,hct:42,fvcL:2.7,fev1L:2,fev1FvcPct:74.1,chol:7.1,hdlC:1.7,ldlC:5.22,tg:0.4,cholHdlRatio:4.18,ast:31,alt:24,ggt:41,alp:93,albumin:43.4,uricAcid:362,creatinine:69,egfr:84.1,urea:6.4,rbs:6.3,urineProtein:"Trace",urineLeukocytes:"Negative",urineNitrite:"Negative",dassDepression:"Normal",dassAnxiety:"Normal",dassStress:"Mild",riskProfile:"Low-Moderate",riskScore:17 },
  { id:"P041",name:"Liam Baker",age:45,gender:"M",height:176.1,weight:77.5,bmi:25,bodyFatPct:22.7,muscleRatePct:61.2,visceralFatPct:9.8,bodyWaterPct:60.1,boneMass:5.8,bmr:1803,physicalAge:44,bodyScore:85,sbp:127,dbp:69,map:88,pulseRate:61,spo2:98,hemoglobin:13.7,hct:43,fvcL:4.8,fev1L:3.7,fev1FvcPct:77.1,chol:4.8,hdlC:1.3,ldlC:2.92,tg:1.3,cholHdlRatio:3.69,ast:31,alt:25,ggt:50,alp:97,albumin:50.6,uricAcid:397,creatinine:89,egfr:85.1,urea:8.3,rbs:5.2,urineProtein:"Negative",urineLeukocytes:"Trace",urineNitrite:"Negative",dassDepression:"Mild",dassAnxiety:"Ext. Severe",dassStress:"Mild",riskProfile:"Low-Moderate",riskScore:13 },
  { id:"P042",name:"Joshua Campbell",age:60,gender:"M",height:176.9,weight:82.2,bmi:26.3,bodyFatPct:20.8,muscleRatePct:62.4,visceralFatPct:6.8,bodyWaterPct:59.9,boneMass:4.3,bmr:1552,physicalAge:65,bodyScore:69,sbp:139,dbp:76,map:97,pulseRate:81,spo2:98,hemoglobin:15.2,hct:45,fvcL:4.6,fev1L:3.9,fev1FvcPct:84.8,chol:6.3,hdlC:0.8,ldlC:4.42,tg:2.4,cholHdlRatio:7.87,ast:31,alt:37,ggt:47,alp:82,albumin:44.6,uricAcid:381,creatinine:90,egfr:84.6,urea:7.1,rbs:7.4,urineProtein:"Negative",urineLeukocytes:"Trace",urineNitrite:"Negative",dassDepression:"Mild",dassAnxiety:"Mild",dassStress:"Mild",riskProfile:"Very High",riskScore:56 },
  { id:"P043",name:"Thomas Harris",age:37,gender:"M",height:172.7,weight:62.3,bmi:20.9,bodyFatPct:19,muscleRatePct:60.9,visceralFatPct:4.3,bodyWaterPct:58,boneMass:4,bmr:1535,physicalAge:32,bodyScore:94,sbp:98,dbp:66,map:77,pulseRate:61,spo2:99,hemoglobin:16.6,hct:49,fvcL:4.6,fev1L:3.2,fev1FvcPct:69.6,chol:5.3,hdlC:1.4,ldlC:3.13,tg:1.7,cholHdlRatio:3.79,ast:25,alt:23,ggt:20,alp:77,albumin:41,uricAcid:322,creatinine:94,egfr:110,urea:7.3,rbs:5.7,urineProtein:"Trace",urineLeukocytes:"Negative",urineNitrite:"Negative",dassDepression:"Normal",dassAnxiety:"Normal",dassStress:"Normal",riskProfile:"Low",riskScore:0 },
  { id:"P044",name:"Liam Nelson",age:22,gender:"M",height:182.6,weight:69.9,bmi:21,bodyFatPct:15,muscleRatePct:67.8,visceralFatPct:6.1,bodyWaterPct:61.4,boneMass:4,bmr:1597,physicalAge:18,bodyScore:82,sbp:133,dbp:62,map:86,pulseRate:77,spo2:100,hemoglobin:16.4,hct:51,fvcL:6,fev1L:5.7,fev1FvcPct:95,chol:4,hdlC:1.6,ldlC:1.5,tg:2,cholHdlRatio:2.5,ast:21,alt:38,ggt:13,alp:86,albumin:44.1,uricAcid:471,creatinine:116,egfr:91.7,urea:9.8,rbs:4.7,urineProtein:"Trace",urineLeukocytes:"Trace",urineNitrite:"Negative",dassDepression:"Normal",dassAnxiety:"Normal",dassStress:"Normal",riskProfile:"Low",riskScore:8 },
  { id:"P045",name:"Sophie King",age:63,gender:"F",height:164.8,weight:51,bmi:18.8,bodyFatPct:28.5,muscleRatePct:48.4,visceralFatPct:5.3,bodyWaterPct:51.9,boneMass:3.7,bmr:1000,physicalAge:64,bodyScore:78,sbp:129,dbp:76,map:94,pulseRate:66,spo2:99,hemoglobin:13.3,hct:36,fvcL:2.7,fev1L:2.4,fev1FvcPct:88.9,chol:6.1,hdlC:1.6,ldlC:3.96,tg:1.2,cholHdlRatio:3.81,ast:28,alt:12,ggt:18,alp:86,albumin:42.4,uricAcid:270,creatinine:94,egfr:63.1,urea:6.2,rbs:5.5,urineProtein:"Negative",urineLeukocytes:"1+",urineNitrite:"Negative",dassDepression:"Mild",dassAnxiety:"Normal",dassStress:"Normal",riskProfile:"Low-Moderate",riskScore:16 },
  { id:"P046",name:"Wei Turner",age:51,gender:"M",height:185.7,weight:68.4,bmi:19.8,bodyFatPct:23.2,muscleRatePct:60.8,visceralFatPct:6.7,bodyWaterPct:55,boneMass:4.7,bmr:1474,physicalAge:42,bodyScore:76,sbp:108,dbp:83,map:91,pulseRate:81,spo2:99,hemoglobin:13.5,hct:39,fvcL:5.2,fev1L:4,fev1FvcPct:76.9,chol:6,hdlC:1.8,ldlC:3.93,tg:0.6,cholHdlRatio:3.33,ast:34,alt:19,ggt:18,alp:88,albumin:40.5,uricAcid:373,creatinine:102,egfr:76.8,urea:7,rbs:4.6,urineProtein:"Negative",urineLeukocytes:"Negative",urineNitrite:"Negative",dassDepression:"Normal",dassAnxiety:"Normal",dassStress:"Normal",riskProfile:"Low-Moderate",riskScore:11 },
  { id:"P047",name:"Elena Kumar",age:44,gender:"F",height:185.7,weight:74,bmi:21.5,bodyFatPct:31,muscleRatePct:50.8,visceralFatPct:4.9,bodyWaterPct:55.2,boneMass:3.8,bmr:1584,physicalAge:39,bodyScore:94,sbp:101,dbp:76,map:84,pulseRate:65,spo2:98,hemoglobin:12.8,hct:32,fvcL:5,fev1L:3.5,fev1FvcPct:70,chol:5.5,hdlC:1.5,ldlC:3.23,tg:1.7,cholHdlRatio:3.67,ast:31,alt:40,ggt:50,alp:86,albumin:38.5,uricAcid:370,creatinine:77,egfr:96.9,urea:4.3,rbs:5.4,urineProtein:"Negative",urineLeukocytes:"Negative",urineNitrite:"Negative",dassDepression:"Moderate",dassAnxiety:"Mild",dassStress:"Normal",riskProfile:"Low",riskScore:5 },
  { id:"P048",name:"Kate Clark",age:61,gender:"F",height:178.5,weight:49.4,bmi:15.5,bodyFatPct:24.6,muscleRatePct:55.3,visceralFatPct:6.3,bodyWaterPct:55.2,boneMass:3.2,bmr:1125,physicalAge:51,bodyScore:70,sbp:124,dbp:68,map:87,pulseRate:62,spo2:98,hemoglobin:12.8,hct:35,fvcL:3.7,fev1L:2.4,fev1FvcPct:64.9,chol:4.4,hdlC:1.6,ldlC:2.49,tg:0.7,cholHdlRatio:2.75,ast:30,alt:21,ggt:35,alp:81,albumin:44.4,uricAcid:368,creatinine:93,egfr:101.6,urea:4,rbs:4.5,urineProtein:"Negative",urineLeukocytes:"2+",urineNitrite:"Positive",dassDepression:"Mild",dassAnxiety:"Moderate",dassStress:"Normal",riskProfile:"Low",riskScore:5 },
  { id:"P049",name:"Lauren Roberts",age:48,gender:"F",height:163.6,weight:59.5,bmi:22.2,bodyFatPct:23,muscleRatePct:55.6,visceralFatPct:4.7,bodyWaterPct:59,boneMass:3.6,bmr:1091,physicalAge:46,bodyScore:84,sbp:125,dbp:77,map:93,pulseRate:58,spo2:96,hemoglobin:11.1,hct:30,fvcL:3.2,fev1L:2.5,fev1FvcPct:78.1,chol:5.6,hdlC:1.7,ldlC:3.36,tg:1.2,cholHdlRatio:3.29,ast:23,alt:29,ggt:28,alp:76,albumin:37.8,uricAcid:269,creatinine:75,egfr:103.6,urea:5,rbs:6.1,urineProtein:"Trace",urineLeukocytes:"2+",urineNitrite:"Negative",dassDepression:"Ext. Severe",dassAnxiety:"Normal",dassStress:"Normal",riskProfile:"Low-Moderate",riskScore:18 },
  { id:"P050",name:"Matthew Hill",age:47,gender:"M",height:164.9,weight:55,bmi:20.2,bodyFatPct:14.6,muscleRatePct:68.6,visceralFatPct:4.7,bodyWaterPct:64.7,boneMass:5,bmr:1400,physicalAge:41,bodyScore:77,sbp:124,dbp:77,map:93,pulseRate:85,spo2:99,hemoglobin:15.6,hct:44,fvcL:3.9,fev1L:3,fev1FvcPct:76.9,chol:4.3,hdlC:1.3,ldlC:2.5,tg:1.1,cholHdlRatio:3.31,ast:35,alt:23,ggt:41,alp:75,albumin:46.4,uricAcid:395,creatinine:96,egfr:92.7,urea:4.2,rbs:5.5,urineProtein:"Negative",urineLeukocytes:"Negative",urineNitrite:"Negative",dassDepression:"Normal",dassAnxiety:"Normal",dassStress:"Normal",riskProfile:"Low",riskScore:0 },
];

export const heatmapData: HeatmapEntry[] = [
  { id:"P001",name:"James Smith",age:38,gender:"M",bmi:"Borderline",bodyFat:"Borderline",sbp:"Normal",spo2:"Optimal",hemoglobin:"Optimal",ldlC:"Elevated",hdlC:"Normal",tg:"Normal",alt:"Normal",egfr:"Optimal",rbs:"Borderline",fev1Fvc:"Optimal",compositeScore:72.9,wellbeing:"Optimal",psh:"Normal",engagement:"Optimal",stressLevel:"Optimal",workLifeBalance:"Optimal",resilience:"Optimal",workRelationships:"Optimal",privateRelationships:"Optimal",mindScore:97.5,riskBand:"Low-Moderate" },
  { id:"P002",name:"Megan Robinson",age:58,gender:"F",bmi:"Optimal",bodyFat:"Normal",sbp:"Optimal",spo2:"Optimal",hemoglobin:"Optimal",ldlC:"Normal",hdlC:"Optimal",tg:"Optimal",alt:"Optimal",egfr:"Optimal",rbs:"Optimal",fev1Fvc:"Optimal",compositeScore:95.8,wellbeing:"Normal",psh:"Optimal",engagement:"Normal",stressLevel:"Optimal",workLifeBalance:"Normal",resilience:"Normal",workRelationships:"Optimal",privateRelationships:"Normal",mindScore:87.5,riskBand:"Low Risk" },
  { id:"P003",name:"Charlotte Robinson",age:59,gender:"F",bmi:"Optimal",bodyFat:"Normal",sbp:"Optimal",spo2:"Optimal",hemoglobin:"Optimal",ldlC:"Elevated",hdlC:"Optimal",tg:"Optimal",alt:"Optimal",egfr:"Optimal",rbs:"Normal",fev1Fvc:"Normal",compositeScore:87.5,wellbeing:"Normal",psh:"Elevated",engagement:"Normal",stressLevel:"High Risk",workLifeBalance:"Elevated",resilience:"Normal",workRelationships:"Optimal",privateRelationships:"Optimal",mindScore:67.5,riskBand:"Low Risk" },
  { id:"P004",name:"William Lopez",age:60,gender:"M",bmi:"Optimal",bodyFat:"Elevated",sbp:"Normal",spo2:"Optimal",hemoglobin:"Optimal",ldlC:"Borderline",hdlC:"Optimal",tg:"Normal",alt:"Optimal",egfr:"Normal",rbs:"Optimal",fev1Fvc:"Optimal",compositeScore:83.3,wellbeing:"Optimal",psh:"Borderline",engagement:"Optimal",stressLevel:"Normal",workLifeBalance:"Borderline",resilience:"Normal",workRelationships:"Borderline",privateRelationships:"Optimal",mindScore:80,riskBand:"Low-Moderate" },
  { id:"P005",name:"Matthew Roberts",age:54,gender:"M",bmi:"Borderline",bodyFat:"Elevated",sbp:"Optimal",spo2:"Normal",hemoglobin:"Optimal",ldlC:"Elevated",hdlC:"Optimal",tg:"Borderline",alt:"Optimal",egfr:"Normal",rbs:"Elevated",fev1Fvc:"Optimal",compositeScore:68.8,wellbeing:"Optimal",psh:"Optimal",engagement:"Optimal",stressLevel:"Optimal",workLifeBalance:"Optimal",resilience:"Optimal",workRelationships:"Normal",privateRelationships:"Optimal",mindScore:97.5,riskBand:"Moderate" },
  { id:"P006",name:"Rachel Lewis",age:25,gender:"F",bmi:"High Risk",bodyFat:"High Risk",sbp:"Elevated",spo2:"Optimal",hemoglobin:"Optimal",ldlC:"Borderline",hdlC:"Normal",tg:"Normal",alt:"Borderline",egfr:"Optimal",rbs:"Elevated",fev1Fvc:"Optimal",compositeScore:58.3,wellbeing:"Normal",psh:"Borderline",engagement:"Optimal",stressLevel:"Optimal",workLifeBalance:"Normal",resilience:"Optimal",workRelationships:"Normal",privateRelationships:"Optimal",mindScore:87.5,riskBand:"Moderate" },
  { id:"P007",name:"Maria Kumar",age:30,gender:"F",bmi:"Optimal",bodyFat:"Normal",sbp:"Optimal",spo2:"Optimal",hemoglobin:"Optimal",ldlC:"Normal",hdlC:"Optimal",tg:"Optimal",alt:"Optimal",egfr:"Optimal",rbs:"Optimal",fev1Fvc:"Optimal",compositeScore:95.8,wellbeing:"Optimal",psh:"Borderline",engagement:"Normal",stressLevel:"Borderline",workLifeBalance:"Borderline",resilience:"Borderline",workRelationships:"Normal",privateRelationships:"Optimal",mindScore:75,riskBand:"Low Risk" },
  { id:"P008",name:"William Lewis",age:22,gender:"M",bmi:"Optimal",bodyFat:"Normal",sbp:"Optimal",spo2:"Optimal",hemoglobin:"Optimal",ldlC:"Optimal",hdlC:"Optimal",tg:"Optimal",alt:"Optimal",egfr:"Optimal",rbs:"Optimal",fev1Fvc:"Borderline",compositeScore:93.8,wellbeing:"Optimal",psh:"Borderline",engagement:"Optimal",stressLevel:"Borderline",workLifeBalance:"Borderline",resilience:"Optimal",workRelationships:"Normal",privateRelationships:"Optimal",mindScore:82.5,riskBand:"Low Risk" },
  { id:"P009",name:"Andrew Chen",age:39,gender:"M",bmi:"Optimal",bodyFat:"Normal",sbp:"Borderline",spo2:"Optimal",hemoglobin:"Optimal",ldlC:"Normal",hdlC:"Optimal",tg:"Normal",alt:"Optimal",egfr:"Normal",rbs:"Optimal",fev1Fvc:"Optimal",compositeScore:87.5,wellbeing:"High Risk",psh:"Normal",engagement:"Elevated",stressLevel:"Borderline",workLifeBalance:"Normal",resilience:"Normal",workRelationships:"Optimal",privateRelationships:"Elevated",mindScore:62.5,riskBand:"Low Risk" },
  { id:"P010",name:"Benjamin King",age:45,gender:"M",bmi:"Optimal",bodyFat:"Normal",sbp:"Optimal",spo2:"Optimal",hemoglobin:"Optimal",ldlC:"Normal",hdlC:"Optimal",tg:"Normal",alt:"Optimal",egfr:"Optimal",rbs:"Optimal",fev1Fvc:"Optimal",compositeScore:93.8,wellbeing:"Optimal",psh:"Borderline",engagement:"Optimal",stressLevel:"Borderline",workLifeBalance:"Elevated",resilience:"Normal",workRelationships:"Optimal",privateRelationships:"Optimal",mindScore:80,riskBand:"Low Risk" },
  { id:"P011",name:"Robert Kumar",age:23,gender:"M",bmi:"Borderline",bodyFat:"Normal",sbp:"Borderline",spo2:"Optimal",hemoglobin:"Optimal",ldlC:"Normal",hdlC:"Optimal",tg:"Borderline",alt:"Optimal",egfr:"Optimal",rbs:"Borderline",fev1Fvc:"Normal",compositeScore:77.1,wellbeing:"Borderline",psh:"Elevated",engagement:"Elevated",stressLevel:"Optimal",workLifeBalance:"Optimal",resilience:"Optimal",workRelationships:"Elevated",privateRelationships:"Borderline",mindScore:67.5,riskBand:"Low-Moderate" },
  { id:"P012",name:"Hannah Young",age:62,gender:"F",bmi:"Optimal",bodyFat:"Borderline",sbp:"Normal",spo2:"Optimal",hemoglobin:"Optimal",ldlC:"Elevated",hdlC:"Normal",tg:"Optimal",alt:"Optimal",egfr:"Optimal",rbs:"Optimal",fev1Fvc:"High Risk",compositeScore:77.1,wellbeing:"Elevated",psh:"Borderline",engagement:"Borderline",stressLevel:"Borderline",workLifeBalance:"Borderline",resilience:"Elevated",workRelationships:"Normal",privateRelationships:"Borderline",mindScore:57.5,riskBand:"Low-Moderate" },
  { id:"P013",name:"Liam Phillips",age:61,gender:"M",bmi:"Optimal",bodyFat:"Normal",sbp:"Normal",spo2:"Optimal",hemoglobin:"Optimal",ldlC:"Borderline",hdlC:"Optimal",tg:"Borderline",alt:"Optimal",egfr:"Normal",rbs:"Normal",fev1Fvc:"Optimal",compositeScore:83.3,wellbeing:"Elevated",psh:"Borderline",engagement:"Borderline",stressLevel:"Borderline",workLifeBalance:"Borderline",resilience:"Borderline",workRelationships:"Optimal",privateRelationships:"Elevated",mindScore:60,riskBand:"Low-Moderate" },
  { id:"P014",name:"Michael Phillips",age:41,gender:"M",bmi:"Optimal",bodyFat:"Normal",sbp:"Optimal",spo2:"Optimal",hemoglobin:"Optimal",ldlC:"Normal",hdlC:"Optimal",tg:"Borderline",alt:"Normal",egfr:"Optimal",rbs:"Optimal",fev1Fvc:"Optimal",compositeScore:89.6,wellbeing:"Normal",psh:"Borderline",engagement:"Normal",stressLevel:"Normal",workLifeBalance:"Elevated",resilience:"Optimal",workRelationships:"Optimal",privateRelationships:"Normal",mindScore:77.5,riskBand:"Low Risk" },
  { id:"P015",name:"Alexander Evans",age:39,gender:"M",bmi:"Borderline",bodyFat:"Borderline",sbp:"Optimal",spo2:"Optimal",hemoglobin:"Optimal",ldlC:"Normal",hdlC:"Optimal",tg:"Normal",alt:"Optimal",egfr:"Borderline",rbs:"Optimal",fev1Fvc:"Optimal",compositeScore:83.3,wellbeing:"Borderline",psh:"Borderline",engagement:"Borderline",stressLevel:"Elevated",workLifeBalance:"Borderline",resilience:"Normal",workRelationships:"Optimal",privateRelationships:"Optimal",mindScore:70,riskBand:"Low-Moderate" },
  { id:"P016",name:"Peter Campbell",age:34,gender:"M",bmi:"Optimal",bodyFat:"Normal",sbp:"Normal",spo2:"Optimal",hemoglobin:"Optimal",ldlC:"Normal",hdlC:"Optimal",tg:"Optimal",alt:"Normal",egfr:"Optimal",rbs:"Optimal",fev1Fvc:"Optimal",compositeScore:91.7,wellbeing:"Borderline",psh:"Elevated",engagement:"Normal",stressLevel:"Borderline",workLifeBalance:"Borderline",resilience:"Borderline",workRelationships:"Normal",privateRelationships:"Borderline",mindScore:62.5,riskBand:"Low Risk" },
  { id:"P017",name:"Nathan Campbell",age:55,gender:"M",bmi:"Normal",bodyFat:"Elevated",sbp:"Borderline",spo2:"Optimal",hemoglobin:"Optimal",ldlC:"Borderline",hdlC:"Normal",tg:"Optimal",alt:"Normal",egfr:"Borderline",rbs:"Borderline",fev1Fvc:"Normal",compositeScore:68.8,wellbeing:"Optimal",psh:"Optimal",engagement:"Optimal",stressLevel:"Optimal",workLifeBalance:"Optimal",resilience:"Normal",workRelationships:"Normal",privateRelationships:"Optimal",mindScore:95,riskBand:"Moderate" },
  { id:"P018",name:"Raj Hall",age:51,gender:"M",bmi:"Normal",bodyFat:"Normal",sbp:"Optimal",spo2:"Optimal",hemoglobin:"Optimal",ldlC:"Normal",hdlC:"Optimal",tg:"Borderline",alt:"Optimal",egfr:"Normal",rbs:"Optimal",fev1Fvc:"Optimal",compositeScore:87.5,wellbeing:"Normal",psh:"Normal",engagement:"Optimal",stressLevel:"Normal",workLifeBalance:"Borderline",resilience:"Optimal",workRelationships:"Optimal",privateRelationships:"Optimal",mindScore:87.5,riskBand:"Low Risk" },
  { id:"P019",name:"Kate Smith",age:29,gender:"F",bmi:"Normal",bodyFat:"Normal",sbp:"Normal",spo2:"Optimal",hemoglobin:"Normal",ldlC:"Normal",hdlC:"Optimal",tg:"Normal",alt:"Borderline",egfr:"Optimal",rbs:"Optimal",fev1Fvc:"Normal",compositeScore:81.2,wellbeing:"Optimal",psh:"Optimal",engagement:"Normal",stressLevel:"Optimal",workLifeBalance:"Optimal",resilience:"Optimal",workRelationships:"Optimal",privateRelationships:"Optimal",mindScore:97.5,riskBand:"Low-Moderate" },
  { id:"P020",name:"Thomas King",age:26,gender:"M",bmi:"Optimal",bodyFat:"Normal",sbp:"Optimal",spo2:"Optimal",hemoglobin:"Optimal",ldlC:"Normal",hdlC:"Optimal",tg:"Optimal",alt:"Optimal",egfr:"Optimal",rbs:"Optimal",fev1Fvc:"Optimal",compositeScore:95.8,wellbeing:"Optimal",psh:"Optimal",engagement:"Optimal",stressLevel:"Optimal",workLifeBalance:"Optimal",resilience:"Optimal",workRelationships:"Optimal",privateRelationships:"Optimal",mindScore:100,riskBand:"Low Risk" },
  { id:"P021",name:"Marcus Lewis",age:48,gender:"M",bmi:"Optimal",bodyFat:"Normal",sbp:"Normal",spo2:"Optimal",hemoglobin:"Optimal",ldlC:"Normal",hdlC:"Optimal",tg:"Optimal",alt:"Optimal",egfr:"Normal",rbs:"Optimal",fev1Fvc:"Normal",compositeScore:89.6,wellbeing:"Normal",psh:"Normal",engagement:"Optimal",stressLevel:"Normal",workLifeBalance:"Optimal",resilience:"Optimal",workRelationships:"Optimal",privateRelationships:"Optimal",mindScore:92.5,riskBand:"Low Risk" },
  { id:"P022",name:"Alexander Smith",age:36,gender:"M",bmi:"Optimal",bodyFat:"Normal",sbp:"Optimal",spo2:"Optimal",hemoglobin:"Optimal",ldlC:"Optimal",hdlC:"Optimal",tg:"Borderline",alt:"Optimal",egfr:"Optimal",rbs:"Normal",fev1Fvc:"Optimal",compositeScore:91.7,wellbeing:"Optimal",psh:"Optimal",engagement:"Optimal",stressLevel:"Optimal",workLifeBalance:"Normal",resilience:"Normal",workRelationships:"Optimal",privateRelationships:"Optimal",mindScore:95,riskBand:"Low Risk" },
  { id:"P023",name:"Michael Harris",age:62,gender:"M",bmi:"Optimal",bodyFat:"Normal",sbp:"Optimal",spo2:"Optimal",hemoglobin:"Optimal",ldlC:"Normal",hdlC:"Optimal",tg:"Optimal",alt:"Optimal",egfr:"Optimal",rbs:"Optimal",fev1Fvc:"Optimal",compositeScore:95.8,wellbeing:"Optimal",psh:"Optimal",engagement:"Normal",stressLevel:"Optimal",workLifeBalance:"Optimal",resilience:"Optimal",workRelationships:"Normal",privateRelationships:"Optimal",mindScore:95,riskBand:"Low Risk" },
  { id:"P024",name:"Maria Turner",age:28,gender:"F",bmi:"Optimal",bodyFat:"Normal",sbp:"Normal",spo2:"Optimal",hemoglobin:"Optimal",ldlC:"Normal",hdlC:"Normal",tg:"Optimal",alt:"Normal",egfr:"Optimal",rbs:"Optimal",fev1Fvc:"Optimal",compositeScore:89.6,wellbeing:"Normal",psh:"Optimal",engagement:"Optimal",stressLevel:"Optimal",workLifeBalance:"Optimal",resilience:"Optimal",workRelationships:"Optimal",privateRelationships:"Optimal",mindScore:97.5,riskBand:"Low Risk" },
  { id:"P025",name:"Amanda Brown",age:34,gender:"F",bmi:"Optimal",bodyFat:"Optimal",sbp:"Optimal",spo2:"Optimal",hemoglobin:"Optimal",ldlC:"Normal",hdlC:"Optimal",tg:"Optimal",alt:"Optimal",egfr:"Optimal",rbs:"Normal",fev1Fvc:"Optimal",compositeScore:95.8,wellbeing:"Optimal",psh:"Optimal",engagement:"Optimal",stressLevel:"Optimal",workLifeBalance:"Optimal",resilience:"Optimal",workRelationships:"Optimal",privateRelationships:"Optimal",mindScore:100,riskBand:"Low Risk" },
  { id:"P026",name:"Robert Perez",age:61,gender:"M",bmi:"Optimal",bodyFat:"Normal",sbp:"Normal",spo2:"Optimal",hemoglobin:"Optimal",ldlC:"Normal",hdlC:"Optimal",tg:"Optimal",alt:"Optimal",egfr:"Borderline",rbs:"Optimal",fev1Fvc:"Borderline",compositeScore:85.4,wellbeing:"Optimal",psh:"Normal",engagement:"Optimal",stressLevel:"Optimal",workLifeBalance:"Normal",resilience:"Optimal",workRelationships:"Optimal",privateRelationships:"Optimal",mindScore:95,riskBand:"Low Risk" },
  { id:"P027",name:"Jessica Wilson",age:26,gender:"F",bmi:"Optimal",bodyFat:"Normal",sbp:"Optimal",spo2:"Optimal",hemoglobin:"Optimal",ldlC:"Normal",hdlC:"Optimal",tg:"Optimal",alt:"Optimal",egfr:"Optimal",rbs:"Optimal",fev1Fvc:"Optimal",compositeScore:95.8,wellbeing:"Normal",psh:"Optimal",engagement:"Normal",stressLevel:"Normal",workLifeBalance:"Optimal",resilience:"Normal",workRelationships:"Optimal",privateRelationships:"Optimal",mindScore:90,riskBand:"Low Risk" },
  { id:"P028",name:"Emily Scott",age:44,gender:"F",bmi:"Optimal",bodyFat:"Elevated",sbp:"Borderline",spo2:"Optimal",hemoglobin:"Optimal",ldlC:"Normal",hdlC:"Optimal",tg:"Optimal",alt:"Normal",egfr:"Optimal",rbs:"Normal",fev1Fvc:"Borderline",compositeScore:79.2,wellbeing:"Optimal",psh:"Optimal",engagement:"Optimal",stressLevel:"Optimal",workLifeBalance:"Optimal",resilience:"Optimal",workRelationships:"Optimal",privateRelationships:"Optimal",mindScore:100,riskBand:"Low-Moderate" },
  { id:"P029",name:"Joshua Hill",age:22,gender:"M",bmi:"Optimal",bodyFat:"Optimal",sbp:"Optimal",spo2:"Optimal",hemoglobin:"Optimal",ldlC:"Normal",hdlC:"Optimal",tg:"Optimal",alt:"Optimal",egfr:"Optimal",rbs:"Optimal",fev1Fvc:"Optimal",compositeScore:97.9,wellbeing:"Optimal",psh:"Optimal",engagement:"Optimal",stressLevel:"Optimal",workLifeBalance:"Optimal",resilience:"Optimal",workRelationships:"Normal",privateRelationships:"Optimal",mindScore:97.5,riskBand:"Low Risk" },
  { id:"P030",name:"Michael Parker",age:37,gender:"M",bmi:"Optimal",bodyFat:"Borderline",sbp:"Optimal",spo2:"Optimal",hemoglobin:"Normal",ldlC:"Normal",hdlC:"Normal",tg:"Optimal",alt:"Normal",egfr:"Optimal",rbs:"Optimal",fev1Fvc:"Optimal",compositeScore:87.5,wellbeing:"Normal",psh:"Optimal",engagement:"Optimal",stressLevel:"Optimal",workLifeBalance:"Normal",resilience:"Optimal",workRelationships:"Optimal",privateRelationships:"Optimal",mindScore:95,riskBand:"Low Risk" },
  { id:"P031",name:"Ryan Williams",age:42,gender:"M",bmi:"Optimal",bodyFat:"Optimal",sbp:"Optimal",spo2:"Optimal",hemoglobin:"Optimal",ldlC:"Normal",hdlC:"Optimal",tg:"Optimal",alt:"Optimal",egfr:"Optimal",rbs:"Normal",fev1Fvc:"Elevated",compositeScore:89.6,wellbeing:"Optimal",psh:"Normal",engagement:"Normal",stressLevel:"Optimal",workLifeBalance:"Optimal",resilience:"Optimal",workRelationships:"Optimal",privateRelationships:"Optimal",mindScore:95,riskBand:"Low Risk" },
  { id:"P032",name:"Maria Perez",age:30,gender:"F",bmi:"Optimal",bodyFat:"Normal",sbp:"Optimal",spo2:"Optimal",hemoglobin:"Optimal",ldlC:"Normal",hdlC:"Normal",tg:"Optimal",alt:"Optimal",egfr:"Optimal",rbs:"Optimal",fev1Fvc:"Optimal",compositeScore:93.8,wellbeing:"Optimal",psh:"Optimal",engagement:"Optimal",stressLevel:"Optimal",workLifeBalance:"Optimal",resilience:"Normal",workRelationships:"Optimal",privateRelationships:"Optimal",mindScore:97.5,riskBand:"Low Risk" },
  { id:"P033",name:"Isabella Baker",age:34,gender:"F",bmi:"Optimal",bodyFat:"Optimal",sbp:"Normal",spo2:"Optimal",hemoglobin:"Optimal",ldlC:"Optimal",hdlC:"Optimal",tg:"Optimal",alt:"Optimal",egfr:"Optimal",rbs:"Optimal",fev1Fvc:"Optimal",compositeScore:97.9,wellbeing:"Borderline",psh:"Borderline",engagement:"Normal",stressLevel:"Normal",workLifeBalance:"Optimal",resilience:"Normal",workRelationships:"Normal",privateRelationships:"Normal",mindScore:77.5,riskBand:"Low Risk" },
  { id:"P034",name:"Elena Nelson",age:52,gender:"F",bmi:"Optimal",bodyFat:"Normal",sbp:"Optimal",spo2:"Optimal",hemoglobin:"Optimal",ldlC:"Normal",hdlC:"Optimal",tg:"Optimal",alt:"Optimal",egfr:"Optimal",rbs:"Optimal",fev1Fvc:"Optimal",compositeScore:95.8,wellbeing:"Optimal",psh:"Normal",engagement:"Optimal",stressLevel:"Optimal",workLifeBalance:"Borderline",resilience:"Optimal",workRelationships:"Optimal",privateRelationships:"Optimal",mindScore:92.5,riskBand:"Low Risk" },
  { id:"P035",name:"Lily Wright",age:38,gender:"F",bmi:"Optimal",bodyFat:"Normal",sbp:"Optimal",spo2:"Optimal",hemoglobin:"Optimal",ldlC:"Normal",hdlC:"Optimal",tg:"Normal",alt:"Optimal",egfr:"Optimal",rbs:"Optimal",fev1Fvc:"Optimal",compositeScore:93.8,wellbeing:"Optimal",psh:"Optimal",engagement:"Normal",stressLevel:"Optimal",workLifeBalance:"Optimal",resilience:"Optimal",workRelationships:"Normal",privateRelationships:"Optimal",mindScore:95,riskBand:"Low Risk" },
  { id:"P036",name:"Rachel Perez",age:43,gender:"F",bmi:"Optimal",bodyFat:"Normal",sbp:"Optimal",spo2:"Optimal",hemoglobin:"Optimal",ldlC:"Normal",hdlC:"Normal",tg:"Optimal",alt:"Normal",egfr:"Optimal",rbs:"Optimal",fev1Fvc:"Optimal",compositeScore:91.7,wellbeing:"Normal",psh:"High Risk",engagement:"Optimal",stressLevel:"Optimal",workLifeBalance:"Optimal",resilience:"Normal",workRelationships:"Elevated",privateRelationships:"Optimal",mindScore:77.5,riskBand:"Low Risk" },
  { id:"P037",name:"Alexander Kumar",age:65,gender:"M",bmi:"Optimal",bodyFat:"Normal",sbp:"Normal",spo2:"Optimal",hemoglobin:"Optimal",ldlC:"Elevated",hdlC:"Optimal",tg:"Optimal",alt:"Optimal",egfr:"Normal",rbs:"Normal",fev1Fvc:"Optimal",compositeScore:85.4,wellbeing:"Borderline",psh:"Optimal",engagement:"Normal",stressLevel:"Optimal",workLifeBalance:"Optimal",resilience:"Borderline",workRelationships:"Optimal",privateRelationships:"Borderline",mindScore:82.5,riskBand:"Low Risk" },
  { id:"P038",name:"Matthew Turner",age:30,gender:"M",bmi:"Optimal",bodyFat:"Optimal",sbp:"Optimal",spo2:"Optimal",hemoglobin:"Normal",ldlC:"Borderline",hdlC:"Optimal",tg:"Optimal",alt:"Optimal",egfr:"Optimal",rbs:"Normal",fev1Fvc:"Optimal",compositeScore:91.7,wellbeing:"Optimal",psh:"Elevated",engagement:"Optimal",stressLevel:"Elevated",workLifeBalance:"High Risk",resilience:"Optimal",workRelationships:"Optimal",privateRelationships:"Optimal",mindScore:75,riskBand:"Low Risk" },
  { id:"P039",name:"Aisha Mitchell",age:30,gender:"F",bmi:"Borderline",bodyFat:"Normal",sbp:"Elevated",spo2:"Optimal",hemoglobin:"Normal",ldlC:"Elevated",hdlC:"Optimal",tg:"Optimal",alt:"Normal",egfr:"Optimal",rbs:"Optimal",fev1Fvc:"Optimal",compositeScore:77.1,wellbeing:"High Risk",psh:"Optimal",engagement:"High Risk",stressLevel:"Normal",workLifeBalance:"Optimal",resilience:"Normal",workRelationships:"Optimal",privateRelationships:"High Risk",mindScore:65,riskBand:"Low-Moderate" },
  { id:"P040",name:"Yuki Taylor",age:54,gender:"F",bmi:"Optimal",bodyFat:"Normal",sbp:"Optimal",spo2:"Optimal",hemoglobin:"Optimal",ldlC:"High Risk",hdlC:"Optimal",tg:"Optimal",alt:"Optimal",egfr:"Normal",rbs:"Normal",fev1Fvc:"Normal",compositeScore:83.3,wellbeing:"Optimal",psh:"Normal",engagement:"Optimal",stressLevel:"Normal",workLifeBalance:"Normal",resilience:"Optimal",workRelationships:"Optimal",privateRelationships:"Optimal",mindScore:92.5,riskBand:"Low-Moderate" },
  { id:"P041",name:"Liam Baker",age:45,gender:"M",bmi:"Borderline",bodyFat:"Borderline",sbp:"Normal",spo2:"Optimal",hemoglobin:"Normal",ldlC:"Normal",hdlC:"Optimal",tg:"Normal",alt:"Optimal",egfr:"Normal",rbs:"Optimal",fev1Fvc:"Optimal",compositeScore:81.2,wellbeing:"Normal",psh:"High Risk",engagement:"Normal",stressLevel:"Normal",workLifeBalance:"Normal",resilience:"Normal",workRelationships:"High Risk",privateRelationships:"Normal",mindScore:65,riskBand:"Low-Moderate" },
  { id:"P042",name:"Joshua Campbell",age:60,gender:"M",bmi:"Borderline",bodyFat:"Borderline",sbp:"Borderline",spo2:"Optimal",hemoglobin:"Optimal",ldlC:"Elevated",hdlC:"Elevated",tg:"Elevated",alt:"Normal",egfr:"Normal",rbs:"Borderline",fev1Fvc:"Optimal",compositeScore:60.4,wellbeing:"Normal",psh:"Optimal",engagement:"Optimal",stressLevel:"Optimal",workLifeBalance:"Normal",resilience:"Normal",workRelationships:"Optimal",privateRelationships:"Optimal",mindScore:92.5,riskBand:"Moderate" },
  { id:"P043",name:"Thomas Harris",age:37,gender:"M",bmi:"Optimal",bodyFat:"Normal",sbp:"Optimal",spo2:"Optimal",hemoglobin:"Optimal",ldlC:"Normal",hdlC:"Optimal",tg:"Borderline",alt:"Optimal",egfr:"Optimal",rbs:"Optimal",fev1Fvc:"Borderline",compositeScore:87.5,wellbeing:"Optimal",psh:"Optimal",engagement:"Normal",stressLevel:"Optimal",workLifeBalance:"Optimal",resilience:"Optimal",workRelationships:"Optimal",privateRelationships:"Optimal",mindScore:97.5,riskBand:"Low Risk" },
  { id:"P044",name:"Liam Nelson",age:22,gender:"M",bmi:"Optimal",bodyFat:"Optimal",sbp:"Borderline",spo2:"Optimal",hemoglobin:"Optimal",ldlC:"Optimal",hdlC:"Optimal",tg:"Borderline",alt:"Normal",egfr:"Optimal",rbs:"Optimal",fev1Fvc:"Optimal",compositeScore:89.6,wellbeing:"Optimal",psh:"Optimal",engagement:"Optimal",stressLevel:"Optimal",workLifeBalance:"Optimal",resilience:"Optimal",workRelationships:"Optimal",privateRelationships:"Optimal",mindScore:100,riskBand:"Low Risk" },
  { id:"P045",name:"Sophie King",age:63,gender:"F",bmi:"Optimal",bodyFat:"Borderline",sbp:"Normal",spo2:"Optimal",hemoglobin:"Optimal",ldlC:"Borderline",hdlC:"Optimal",tg:"Normal",alt:"Optimal",egfr:"Borderline",rbs:"Optimal",fev1Fvc:"Optimal",compositeScore:83.3,wellbeing:"Normal",psh:"Normal",engagement:"Optimal",stressLevel:"Normal",workLifeBalance:"Optimal",resilience:"Optimal",workRelationships:"Optimal",privateRelationships:"Optimal",mindScore:92.5,riskBand:"Low-Moderate" },
  { id:"P046",name:"Wei Turner",age:51,gender:"M",bmi:"Optimal",bodyFat:"Borderline",sbp:"Optimal",spo2:"Optimal",hemoglobin:"Normal",ldlC:"Borderline",hdlC:"Optimal",tg:"Optimal",alt:"Optimal",egfr:"Normal",rbs:"Optimal",fev1Fvc:"Optimal",compositeScore:87.5,wellbeing:"Optimal",psh:"Normal",engagement:"Optimal",stressLevel:"Optimal",workLifeBalance:"Normal",resilience:"Optimal",workRelationships:"Optimal",privateRelationships:"Optimal",mindScore:95,riskBand:"Low Risk" },
  { id:"P047",name:"Elena Kumar",age:44,gender:"F",bmi:"Optimal",bodyFat:"Borderline",sbp:"Optimal",spo2:"Optimal",hemoglobin:"Optimal",ldlC:"Normal",hdlC:"Optimal",tg:"Borderline",alt:"Borderline",egfr:"Optimal",rbs:"Optimal",fev1Fvc:"Normal",compositeScore:83.3,wellbeing:"Normal",psh:"Normal",engagement:"Borderline",stressLevel:"Normal",workLifeBalance:"Normal",resilience:"Borderline",workRelationships:"Normal",privateRelationships:"Normal",mindScore:75,riskBand:"Low-Moderate" },
  { id:"P048",name:"Kate Clark",age:61,gender:"F",bmi:"Optimal",bodyFat:"Normal",sbp:"Normal",spo2:"Optimal",hemoglobin:"Optimal",ldlC:"Normal",hdlC:"Optimal",tg:"Optimal",alt:"Optimal",egfr:"Optimal",rbs:"Optimal",fev1Fvc:"Elevated",compositeScore:87.5,wellbeing:"Normal",psh:"Optimal",engagement:"Optimal",stressLevel:"Optimal",workLifeBalance:"Optimal",resilience:"Optimal",workRelationships:"Optimal",privateRelationships:"Optimal",mindScore:97.5,riskBand:"Low Risk" },
  { id:"P049",name:"Lauren Roberts",age:48,gender:"F",bmi:"Optimal",bodyFat:"Normal",sbp:"Normal",spo2:"Normal",hemoglobin:"Borderline",ldlC:"Normal",hdlC:"Optimal",tg:"Normal",alt:"Normal",egfr:"Optimal",rbs:"Normal",fev1Fvc:"Optimal",compositeScore:81.2,wellbeing:"Optimal",psh:"Normal",engagement:"Optimal",stressLevel:"Optimal",workLifeBalance:"Optimal",resilience:"Optimal",workRelationships:"Optimal",privateRelationships:"Optimal",mindScore:97.5,riskBand:"Low-Moderate" },
  { id:"P050",name:"Matthew Hill",age:47,gender:"M",bmi:"Optimal",bodyFat:"Optimal",sbp:"Normal",spo2:"Optimal",hemoglobin:"Optimal",ldlC:"Normal",hdlC:"Optimal",tg:"Optimal",alt:"Optimal",egfr:"Optimal",rbs:"Optimal",fev1Fvc:"Optimal",compositeScore:95.8,wellbeing:"Optimal",psh:"Optimal",engagement:"Optimal",stressLevel:"Optimal",workLifeBalance:"Normal",resilience:"Optimal",workRelationships:"Optimal",privateRelationships:"Optimal",mindScore:97.5,riskBand:"Low Risk" },
];

export const metricCategories = {
  bodyComposition: { label: "Body Composition", metrics: ["bmi", "bodyFatPct", "muscleRatePct", "visceralFatPct", "bodyWaterPct", "boneMass", "bodyScore"] },
  cardiovascular: { label: "Cardiovascular", metrics: ["sbp", "dbp", "pulseRate", "spo2"] },
  bloodLipids: { label: "Blood Lipids", metrics: ["chol", "hdlC", "ldlC", "tg", "cholHdlRatio"] },
  liverFunction: { label: "Liver Function", metrics: ["ast", "alt", "ggt", "alp", "albumin"] },
  kidneyFunction: { label: "Kidney Function", metrics: ["creatinine", "egfr", "uricAcid"] },
  respiratory: { label: "Respiratory", metrics: ["fvcL", "fev1L", "fev1FvcPct"] },
  mentalHealth: { label: "Mental Health", metrics: ["dassDepression", "dassAnxiety", "dassStress"] },
};

export const metricLabels: Record<string, string> = {
  bmi: "BMI",
  bodyFatPct: "Body Fat %",
  muscleRatePct: "Muscle Rate %",
  visceralFatPct: "Visceral Fat %",
  bodyWaterPct: "Body Water %",
  boneMass: "Bone Mass",
  bodyScore: "Body Score",
  sbp: "Systolic BP",
  dbp: "Diastolic BP",
  pulseRate: "Pulse Rate",
  spo2: "SpO₂",
  hemoglobin: "Hemoglobin",
  hct: "Hematocrit",
  chol: "Total Cholesterol",
  hdlC: "HDL-C",
  ldlC: "LDL-C",
  tg: "Triglycerides",
  cholHdlRatio: "Chol/HDL Ratio",
  ast: "AST",
  alt: "ALT",
  ggt: "GGT",
  alp: "ALP",
  albumin: "Albumin",
  creatinine: "Creatinine",
  egfr: "eGFR",
  uricAcid: "Uric Acid",
  urea: "Urea",
  rbs: "Random Blood Sugar",
  fvcL: "FVC",
  fev1L: "FEV1",
  fev1FvcPct: "FEV1/FVC %",
  dassDepression: "Depression (DASS)",
  dassAnxiety: "Anxiety (DASS)",
  dassStress: "Stress (DASS)",
};

export const metricUnits: Record<string, string> = {
  bmi: "kg/m²",
  bodyFatPct: "%",
  muscleRatePct: "%",
  visceralFatPct: "%",
  bodyWaterPct: "%",
  boneMass: "kg",
  bodyScore: "/100",
  sbp: "mmHg",
  dbp: "mmHg",
  pulseRate: "bpm",
  spo2: "%",
  hemoglobin: "g/dL",
  hct: "%",
  chol: "mmol/L",
  hdlC: "mmol/L",
  ldlC: "mmol/L",
  tg: "mmol/L",
  cholHdlRatio: "ratio",
  ast: "U/L",
  alt: "U/L",
  ggt: "U/L",
  alp: "U/L",
  albumin: "g/L",
  creatinine: "µmol/L",
  egfr: "mL/min",
  uricAcid: "µmol/L",
  urea: "mmol/L",
  rbs: "mmol/L",
  fvcL: "L",
  fev1L: "L",
  fev1FvcPct: "%",
};

export const heatmapMetricKeys = ["bmi", "bodyFat", "sbp", "spo2", "hemoglobin", "ldlC", "hdlC", "tg", "alt", "egfr", "rbs", "fev1Fvc"] as const;

export const heatmapMindMetricKeys = ["wellbeing", "psh", "engagement", "stressLevel", "workLifeBalance", "resilience", "workRelationships", "privateRelationships"] as const;

export const heatmapMetricLabels: Record<string, string> = {
  bmi: "BMI",
  bodyFat: "Body Fat",
  sbp: "SBP",
  spo2: "SpO₂",
  hemoglobin: "Hb",
  ldlC: "LDL-C",
  hdlC: "HDL-C",
  tg: "TG",
  alt: "ALT",
  egfr: "eGFR",
  rbs: "RBS",
  fev1Fvc: "FEV1/FVC",
  wellbeing: "WB",
  psh: "PSH",
  engagement: "ENG",
  stressLevel: "Stress",
  workLifeBalance: "WLB",
  resilience: "RES",
  workRelationships: "Work Rel",
  privateRelationships: "Priv Rel",
};
