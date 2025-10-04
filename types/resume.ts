export interface ContactInfo {
  phone: string;
  email: string;
  address: string;
  website?: string;
  linkedin?: string;
}

export interface WorkExperience {
  id: string;
  company: string;
  position: string;
  startDate: string;
  endDate: string;
  description: string;
  current?: boolean;
}

export interface Education {
  id: string;
  institution: string;
  degree: string;
  field: string;
  startDate: string;
  endDate: string;
  description?: string;
}

export interface Skill {
  id: string;
  name: string;
  category?: string;
}

export interface Certification {
  id: string;
  title: string;
  date: string;
  description?: string;
}

export interface ResumeData {
  personalInfo: {
    fullName: string;
    title: string;
    profilePicture?: string;
  };
  contact: ContactInfo;
  about: string;
  skills: Skill[];
  workExperience: WorkExperience[];
  education: Education[];
  certifications?: Certification[];
  references?: string;
  customization?: {
    fonts: {
      header: string;
      secondary: string;
    };
    colors: {
      primary: string;
      secondary: string;
      accent: string;
    };
  };
}

export type TemplateType = "template1" | "template2" | "template3";
