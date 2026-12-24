export type ProjectCategory = 
  | 'All'
  | 'Heritage Restoration'
  | 'Refurbishment & Remediation'
  | 'Commercial Construction'
  | 'Display Suites & Interiors';

export interface Project {
  id: string;
  slug: string;
  title: string;
  category: 'Heritage Restoration' | 'Refurbishment & Remediation' | 'Commercial Construction' | 'Display Suites & Interiors';
  client: string;
  location: string;
  scope: string;
  heroImage: string;
  gallery: string[];
  shortDescription: string;
  fullDescription: string[];
  keyDetails: {
    label: string;
    value: string;
  }[];
}

export interface TeamMember {
  id: string;
  slug: string;
  name: string;
  role: string;
  image: string;
  bio: string[];
  credentials?: string;
}

export interface Service {
  id: string;
  slug: string;
  title: string;
  tagline: string;
  description: string[];
  capabilities: string[];
  image: string;
}

export interface ApproachStage {
  step: string;
  number: string;
  title: string;
  subtitle: string;
  description: string;
  keyAction: string;
}

export interface WhyIvyPillar {
  title: string;
  description: string;
  metric?: string;
  metricLabel?: string;
}

export interface CompanyInfo {
  legalName: string;
  tradingName: string;
  foundedYear: string;
  builderLicense: string;
  address: {
    street: string;
    suburb: string;
    state: string;
    postcode: string;
    country: string;
  };
  phone: string;
  phoneRaw: string;
  email: string;
  logo: string;
  logoGreen: string;
  heroImage: string;
  operatingHours: string;
  certifications: {
    name: string;
    code: string;
    description: string;
  }[];
  stats: {
    value: string;
    label: string;
    subtext: string;
  }[];
}

export type ApplicationStageStatus = 'completed' | 'current' | 'upcoming';

export interface ApplicationStageItem {
  stageNumber: number;
  name: string;
  status: ApplicationStageStatus;
  date?: string;
  note?: string;
}

export interface ApplicationRecord {
  referenceNo: string;
  applicantName: string;
  applicantEmailMasked: string;
  applicantPhoneMasked: string;
  positionApplied: string;
  department: string;
  submissionDate: string;
  lastUpdated: string;
  currentStatus: 
    | 'Application Received'
    | 'Initial Screening'
    | 'Technical & Portfolio Review'
    | 'Panel Interview Scheduled'
    | 'Offer Issued'
    | 'Onboarding In Progress';
  currentStageIndex: number; // 0 to 4
  stages: ApplicationStageItem[];
  assignedLead: {
    name: string;
    role: string;
    email: string;
  };
  jobSiteLocation: string;
  applicationSummary: string;
  documentsReceived: {
    name: string;
    status: 'Verified' | 'Pending Review' | 'Required';
    date: string;
  }[];
  interviewerNotes: string;
  nextSteps: string;
  offerData?: {
    salary?: string;
    joiningDate?: string;
    validUntil?: string;
    reportingTo?: string;
    employmentType?: string;
    benefits?: string;
    letterUrl?: string;
    pdfUrl?: string;
    terms?: string;
    statusText?: string;
    rawData?: any;
  };
}

export interface JobOpening {
  id: string;
  slug: string;
  title: string;
  department: 'Site Operations' | 'Commercial & Estimating' | 'Trades & Craft' | 'Compliance & Safety';
  location: string;
  employmentType: 'Full-time' | 'Contract' | 'Apprenticeship';
  experienceLevel: string;
  salaryGuide: string;
  summary: string;
  responsibilities: string[];
  requirements: string[];
  keyBenefits: string[];
  postedDate: string;
  closingDate: string;
}

export interface ApplicationSubmission {
  fullName: string;
  email: string;
  phone: string;
  positionApplied: string;
  coverLetter?: string;
  portfolioUrl?: string;
  vbaRegistration?: string;
  yearsExperience: string;
}
