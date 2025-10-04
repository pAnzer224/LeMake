import { ResumeData, TemplateType } from '@/types/resume';

export const templateNames: Record<TemplateType, string> = {
  template1: 'Creative/Modern',
  template2: 'Professional/Corporate', 
  template3: 'Minimal/Neutral',
};

export const templateDescriptions: Record<TemplateType, string> = {
  template1: 'Blue design with sidebar layout, perfect for creative professionals',
  template2: 'Beige background with two-column layout, ideal for corporate roles',
  template3: 'Clean gray and white design, great for minimal and professional look',
};

export const validateResumeData = (data: ResumeData): string[] => {
  const errors: string[] = [];

  if (!data.personalInfo.fullName.trim()) {
    errors.push('Full name is required');
  }

  if (!data.personalInfo.title.trim()) {
    errors.push('Professional title is required');
  }

  if (!data.contact.email.trim()) {
    errors.push('Email address is required');
  } else if (!/\S+@\S+\.\S+/.test(data.contact.email)) {
    errors.push('Please enter a valid email address');
  }

  if (!data.contact.phone.trim()) {
    errors.push('Phone number is required');
  }

  if (!data.contact.address.trim()) {
    errors.push('Address is required');
  }

  if (!data.about.trim()) {
    errors.push('About section is required');
  }

  if (data.workExperience.length === 0) {
    errors.push('At least one work experience entry is required');
  }

  if (data.education.length === 0) {
    errors.push('At least one education entry is required');
  }

  if (data.skills.length === 0) {
    errors.push('At least one skill is required');
  }

  return errors;
};

export const generateResumeFilename = (data: ResumeData, extension: string): string => {
  const name = data.personalInfo.fullName
    .replace(/[^a-zA-Z0-9\s]/g, '')
    .replace(/\s+/g, '_')
    .toLowerCase();
  
  return `${name}_resume.${extension}`;
};

export const formatDate = (dateString: string): string => {
  if (!dateString) return '';
  
  // If it's already in MM/YYYY format, return as is
  if (/\d{2}\/\d{4}/.test(dateString)) {
    return dateString;
  }
  
  // If it's just a year, return as is
  if (/^\d{4}$/.test(dateString)) {
    return dateString;
  }
  
  // Try to parse and format the date
  try {
    const date = new Date(dateString);
    if (!isNaN(date.getTime())) {
      return date.toLocaleDateString('en-US', { 
        year: 'numeric', 
        month: 'short' 
      });
    }
  } catch (error) {
    // If parsing fails, return the original string
  }
  
  return dateString;
};

export const truncateText = (text: string, maxLength: number): string => {
  if (text.length <= maxLength) return text;
  return text.substring(0, maxLength).trim() + '...';
};
