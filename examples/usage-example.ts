/**
 * Example usage of the Resume Template Maker
 * This file demonstrates how to programmatically create and export resumes
 */

import { ResumeData } from '@/types/resume';
import { exportToPDF, exportToImage, exportToDocx } from '@/lib/export-utils';

// Example resume data
const exampleResumeData: ResumeData = {
  personalInfo: {
    fullName: 'John Doe',
    title: 'Software Engineer',
  },
  contact: {
    phone: '+1 (555) 987-6543',
    email: 'john.doe@email.com',
    address: '456 Tech Street, Silicon Valley, CA 94000',
    website: 'https://johndoe.dev',
    linkedin: 'https://linkedin.com/in/johndoe',
  },
  about: 'Passionate software engineer with 5+ years of experience in full-stack development. Specialized in React, Node.js, and cloud technologies. Proven track record of delivering scalable solutions and leading development teams.',
  skills: [
    { id: '1', name: 'JavaScript' },
    { id: '2', name: 'TypeScript' },
    { id: '3', name: 'React' },
    { id: '4', name: 'Node.js' },
    { id: '5', name: 'Python' },
    { id: '6', name: 'AWS' },
    { id: '7', name: 'Docker' },
    { id: '8', name: 'Git' },
  ],
  workExperience: [
    {
      id: '1',
      company: 'Tech Corp',
      position: 'Senior Software Engineer',
      startDate: '2021',
      endDate: 'Present',
      description: 'Led development of microservices architecture serving 1M+ users. Mentored junior developers and implemented CI/CD pipelines reducing deployment time by 50%.',
      current: true,
    },
    {
      id: '2',
      company: 'StartupXYZ',
      position: 'Full Stack Developer',
      startDate: '2019',
      endDate: '2021',
      description: 'Built and maintained web applications using React and Node.js. Collaborated with product team to deliver features on time and within budget.',
    },
  ],
  education: [
    {
      id: '1',
      institution: 'University of Technology',
      degree: 'Bachelor of Science',
      field: 'Computer Science',
      startDate: '2015',
      endDate: '2019',
      description: 'Graduated magna cum laude with focus on software engineering and algorithms.',
    },
  ],
  certifications: [
    {
      id: '1',
      title: 'AWS Certified Solutions Architect',
      date: '2022',
      description: 'Professional certification in designing distributed systems on AWS',
    },
  ],
  references: 'Available upon request',
};

// Example functions for programmatic usage
// Example of how to use the new template names
export const templateExamples = () => {
  console.log('Available templates:');
  console.log('Template 1: Creative/Modern (Blue sidebar design)');
  console.log('Template 2: Professional/Corporate (Beige two-column layout)');
  console.log('Template 3: Minimal/Neutral (Clean gray/white design)');
};

export const createResumeExample = async () => {
  try {
    // Export to PDF
    await exportToPDF('resume-preview', 'john_doe_resume.pdf');
    console.log('PDF exported successfully');
    
    // Export to Image
    await exportToImage('resume-preview', 'john_doe_resume.png');
    console.log('Image exported successfully');
    
    // Export to DOCX
    await exportToDocx(exampleResumeData, 'john_doe_resume.docx');
    console.log('DOCX exported successfully');
  } catch (error) {
    console.error('Export failed:', error);
  }
};

// Example of how to validate resume data
export const validateExample = () => {
  const { validateResumeData } = require('@/lib/resume-utils');
  const errors = validateResumeData(exampleResumeData);
  
  if (errors.length === 0) {
    console.log('✅ Resume data is valid');
  } else {
    console.log('❌ Resume data has errors:', errors);
  }
};

// Example of how to generate filename
export const generateFilenameExample = () => {
  const { generateResumeFilename } = require('@/lib/resume-utils');
  
  const pdfFilename = generateResumeFilename(exampleResumeData, 'pdf');
  const docxFilename = generateResumeFilename(exampleResumeData, 'docx');
  const imageFilename = generateResumeFilename(exampleResumeData, 'png');
  
  console.log('Generated filenames:');
  console.log('PDF:', pdfFilename);
  console.log('DOCX:', docxFilename);
  console.log('Image:', imageFilename);
};

// Example of how to format dates
export const formatDatesExample = () => {
  const { formatDate } = require('@/lib/resume-utils');
  
  const dates = ['2020', '2021-01', 'March 2022', '12/2023'];
  
  dates.forEach(date => {
    console.log(`${date} -> ${formatDate(date)}`);
  });
};

// Example of how to truncate text
export const truncateTextExample = () => {
  const { truncateText } = require('@/lib/resume-utils');
  
  const longText = 'This is a very long description that should be truncated to fit within the resume layout and maintain readability.';
  const truncated = truncateText(longText, 50);
  
  console.log('Original:', longText);
  console.log('Truncated:', truncated);
};

// Run all examples
if (typeof window !== 'undefined') {
  console.log('Running Resume Template Maker examples...');
  validateExample();
  generateFilenameExample();
  formatDatesExample();
  truncateTextExample();
}
