export type TradeCategory =
  | 'Construction & Masonry'
  | 'Electrical & HVAC'
  | 'Plumbing & Pipefitting'
  | 'Welding & Metalwork'
  | 'Automotive & Diesel'
  | 'Logistics & Driving'
  | 'Carpentry & Finishing'
  | 'Maintenance & Facilities';

export type PayPeriod = 'per day' | 'per hour' | 'per month' | 'per project';

export type EmploymentType =
  | 'Full-Time'
  | 'Contract / Project'
  | 'Daily Rate'
  | 'Part-Time';

export type ApplicationStatus =
  | 'pending'
  | 'shortlisted'
  | 'interview'
  | 'hired'
  | 'declined';

export type ActivePortal = 'jobs' | 'my_applications' | 'employer';

export interface JobPosting {
  id: string;
  title: string;
  company: string;
  trade: TradeCategory;
  location: string;
  payMin: number;
  payMax: number;
  payPeriod: PayPeriod;
  employmentType: EmploymentType;
  experienceRequired: string;
  certifications: string[];
  toolsRequired: string;
  description: string;
  urgent: boolean;
  status: 'open' | 'closed';
  postedAt: string;
}

export interface JobApplication {
  id: string;
  jobId: string;
  workerName: string;
  phone: string;
  location: string;
  primaryTrade: TradeCategory;
  yearsExperience: number;
  certifications: string;
  hasOwnTools: boolean;
  availability: string;
  coverNote: string;
  status: ApplicationStatus;
  appliedAt: string;
}
