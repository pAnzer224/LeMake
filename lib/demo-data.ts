import { ResumeData } from '@/types/resume';

export const demoResumeData: ResumeData = {
  personalInfo: {
    fullName: 'JUANA CRUZ',
    title: 'GRAPHIC DESIGNER',
  },
  contact: {
    phone: '+1 (555) 123-4567',
    email: 'juana.cruz@email.com',
    address: '123 Main Street, City, State 12345',
    website: 'https://www.juanacruz.com',
    linkedin: 'https://linkedin.com/in/juanacruz',
  },
  about: 'Experienced graphic designer with a passion for creating visually compelling designs that communicate brand messages effectively. Skilled in Adobe Creative Suite, web design, and brand identity development. Proven track record of delivering high-quality designs that exceed client expectations.',
  skills: [
    { id: '1', name: 'Visual Design' },
    { id: '2', name: 'Illustration' },
    { id: '3', name: 'Digital Art' },
    { id: '4', name: 'Web Design' },
    { id: '5', name: 'Product Design' },
    { id: '6', name: 'Coding' },
    { id: '7', name: 'Brand Identity' },
    { id: '8', name: 'Typography' },
  ],
  workExperience: [
    {
      id: '1',
      company: 'Company Inc.',
      position: 'Graphic Designer',
      startDate: '2020',
      endDate: 'Present',
      description: 'Led design projects for various clients, creating visual identities and marketing materials. Collaborated with cross-functional teams to deliver high-quality designs on time and within budget. Managed a team of 3 junior designers.',
      current: true,
    },
    {
      id: '2',
      company: 'Design Studio',
      position: 'Junior Designer',
      startDate: '2018',
      endDate: '2020',
      description: 'Assisted senior designers with client projects and learned industry best practices. Created mockups and prototypes for web and print media. Participated in client meetings and presentations.',
    },
    {
      id: '3',
      company: 'Creative Agency',
      position: 'Design Intern',
      startDate: '2017',
      endDate: '2018',
      description: 'Gained hands-on experience in graphic design and learned about agency workflow. Created social media graphics and assisted with website design projects.',
    },
  ],
  education: [
    {
      id: '1',
      institution: 'University of Design',
      degree: 'Bachelor of Fine Arts',
      field: 'Graphic Design',
      startDate: '2014',
      endDate: '2018',
      description: 'Graduated with honors, focusing on digital media and visual communication. Completed coursework in typography, color theory, and user experience design.',
    },
    {
      id: '2',
      institution: 'Design Academy',
      degree: 'Certificate',
      field: 'Web Design',
      startDate: '2019',
      endDate: '2019',
      description: 'Intensive 3-month program covering modern web design principles and responsive design techniques.',
    },
  ],
  certifications: [
    {
      id: '1',
      title: 'Adobe Certified Expert - Photoshop',
      date: '2023',
      description: 'Advanced certification in Adobe Photoshop for professional design work',
    },
    {
      id: '2',
      title: 'UX Design Certificate',
      date: '2022',
      description: 'Comprehensive user experience design certification from Google',
    },
  ],
  references: 'Professional references available upon request. Contact information can be provided for previous supervisors and colleagues.',
};

export const emptyResumeData: ResumeData = {
  personalInfo: {
    fullName: '',
    title: '',
  },
  contact: {
    phone: '',
    email: '',
    address: '',
  },
  about: '',
  skills: [],
  workExperience: [],
  education: [],
  certifications: [],
  references: '',
};
