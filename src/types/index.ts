export type ProjectTier = 'flagship' | 'specialized';

export type ProjectCategory = 
  | 'All' 
  | 'Flagship Systems' 
  | 'AI & Multimodal' 
  | 'Full-Stack Web' 
  | 'Mobile & Systems' 
  | '3D & Creative';

export interface Project {
  id: string;
  title: string;
  tagline: string;
  description: string;
  tier: ProjectTier;
  category: ProjectCategory;
  techStack: string[];
  liveUrl?: string;
  landingUrl?: string;
  githubUrl?: string;
  demoDriveUrl?: string;
  downloadUrl?: string;
  downloadLabel?: string;
  metrics?: string[];
  image?: string;
  accent?: string;
  architecture?: {
    overview: string;
    dataFlow?: string;
    failureModes?: string;
    shapExplainability?: string;
  };
}

export type CertificateIssuer = 
  | 'Anthropic / Claude Academy' 
  | 'Infosys Springboard' 
  | 'SAP Learning' 
  | 'MathWorks' 
  | 'IBM Career Education' 
  | 'Google Skills';

export interface Certificate {
  id: string;
  title: string;
  issuer: CertificateIssuer;
  issueDate: string;
  pdfFileName: string;
  verificationUrl?: string;
  driveProofUrl?: string;
  badgeText: string;
  credentialId?: string;
  skills: string[];
}

export interface SkillItem {
  name: string;
  level: 'Core' | 'Advanced' | 'Proficient';
  highlight?: boolean;
}

export interface SkillGroup {
  domain: string;
  description: string;
  iconName: string;
  skills: SkillItem[];
}

export interface CaseStudy {
  id: string;
  title: string;
  subtitle: string;
  summary: string;
  docUrl: string;
  tags: string[];
}

export interface TerminalCommand {
  command: string;
  description: string;
  action: (args: string[]) => string | { text: string; link?: string; external?: boolean }[];
}
