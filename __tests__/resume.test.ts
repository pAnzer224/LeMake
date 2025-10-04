/**
 * Basic tests for the Resume Template Maker
 * Run with: npm test
 */

import { ResumeData } from '@/types/resume';
import { validateResumeData, generateResumeFilename } from '@/lib/resume-utils';

describe('Resume Template Maker', () => {
  const validResumeData: ResumeData = {
    personalInfo: {
      fullName: 'Test User',
      title: 'Software Engineer',
    },
    contact: {
      phone: '+1 (555) 123-4567',
      email: 'test@example.com',
      address: '123 Test Street, Test City, TC 12345',
    },
    about: 'Test description about the user.',
    skills: [
      { id: '1', name: 'JavaScript' },
      { id: '2', name: 'React' },
    ],
    workExperience: [
      {
        id: '1',
        company: 'Test Company',
        position: 'Developer',
        startDate: '2020',
        endDate: '2023',
        description: 'Test work experience description.',
      },
    ],
    education: [
      {
        id: '1',
        institution: 'Test University',
        degree: 'Bachelor',
        field: 'Computer Science',
        startDate: '2016',
        endDate: '2020',
      },
    ],
    certifications: [],
    references: 'Available upon request',
  };

  describe('validateResumeData', () => {
    it('should validate complete resume data', () => {
      const errors = validateResumeData(validResumeData);
      expect(errors).toHaveLength(0);
    });

    it('should detect missing required fields', () => {
      const incompleteData = { ...validResumeData };
      incompleteData.personalInfo.fullName = '';
      
      const errors = validateResumeData(incompleteData);
      expect(errors).toContain('Full name is required');
    });

    it('should validate email format', () => {
      const invalidEmailData = { ...validResumeData };
      invalidEmailData.contact.email = 'invalid-email';
      
      const errors = validateResumeData(invalidEmailData);
      expect(errors).toContain('Please enter a valid email address');
    });

    it('should require at least one work experience', () => {
      const noExperienceData = { ...validResumeData };
      noExperienceData.workExperience = [];
      
      const errors = validateResumeData(noExperienceData);
      expect(errors).toContain('At least one work experience entry is required');
    });

    it('should require at least one education entry', () => {
      const noEducationData = { ...validResumeData };
      noEducationData.education = [];
      
      const errors = validateResumeData(noEducationData);
      expect(errors).toContain('At least one education entry is required');
    });

    it('should require at least one skill', () => {
      const noSkillsData = { ...validResumeData };
      noSkillsData.skills = [];
      
      const errors = validateResumeData(noSkillsData);
      expect(errors).toContain('At least one skill is required');
    });
  });

  describe('generateResumeFilename', () => {
    it('should generate filename with person name', () => {
      const filename = generateResumeFilename(validResumeData, 'pdf');
      expect(filename).toBe('test_user_resume.pdf');
    });

    it('should handle special characters in name', () => {
      const dataWithSpecialChars = { ...validResumeData };
      dataWithSpecialChars.personalInfo.fullName = 'John O\'Connor-Smith';
      
      const filename = generateResumeFilename(dataWithSpecialChars, 'docx');
      expect(filename).toBe('john_oconnor_smith_resume.docx');
    });

    it('should handle different file extensions', () => {
      const pdfFilename = generateResumeFilename(validResumeData, 'pdf');
      const docxFilename = generateResumeFilename(validResumeData, 'docx');
      const imageFilename = generateResumeFilename(validResumeData, 'png');
      
      expect(pdfFilename).toMatch(/\.pdf$/);
      expect(docxFilename).toMatch(/\.docx$/);
      expect(imageFilename).toMatch(/\.png$/);
    });
  });

  describe('ResumeData type', () => {
    it('should have required fields', () => {
      expect(validResumeData.personalInfo).toBeDefined();
      expect(validResumeData.contact).toBeDefined();
      expect(validResumeData.about).toBeDefined();
      expect(validResumeData.skills).toBeDefined();
      expect(validResumeData.workExperience).toBeDefined();
      expect(validResumeData.education).toBeDefined();
    });

    it('should have optional fields', () => {
      expect(validResumeData.certifications).toBeDefined();
      expect(validResumeData.references).toBeDefined();
    });
  });
});
