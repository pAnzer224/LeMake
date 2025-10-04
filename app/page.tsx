"use client"

import React, { useState } from 'react';
import { ResumeData, TemplateType } from '@/types/resume';
import { Template1 } from '@/components/templates/Template1';
import { Template2 } from '@/components/templates/Template2';
import { Template3 } from '@/components/templates/Template3';
import { ResumeEditor } from '@/components/ResumeEditor';
import { Button } from '@/components/ui/button';
import { Tabs, TabsContent, TabsList, TabsTrigger } from '@/components/ui/tabs';
import { exportToPDF, exportToImage, exportToDocx } from '@/lib/export-utils';
import { Download, FileText, Image, File } from 'lucide-react';

const initialResumeData: ResumeData = {
  personalInfo: {
    fullName: 'JUANA CRUZ',
    title: 'GRAPHIC DESIGNER',
  },
  contact: {
    phone: '+1 (555) 123-4567',
    email: 'juana.cruz@email.com',
    address: '123 Main Street, City, State 12345',
  },
  about: 'Experienced graphic designer with a passion for creating visually compelling designs that communicate brand messages effectively. Skilled in Adobe Creative Suite, web design, and brand identity development.',
  skills: [
    { id: '1', name: 'Visual Design' },
    { id: '2', name: 'Illustration' },
    { id: '3', name: 'Digital Art' },
    { id: '4', name: 'Web Design' },
    { id: '5', name: 'Product Design' },
    { id: '6', name: 'Coding' },
  ],
  workExperience: [
    {
      id: '1',
      company: 'Company Inc.',
      position: 'Graphic Designer',
      startDate: '2020',
      endDate: 'Present',
      description: 'Led design projects for various clients, creating visual identities and marketing materials. Collaborated with cross-functional teams to deliver high-quality designs on time and within budget.',
      current: true,
    },
    {
      id: '2',
      company: 'Design Studio',
      position: 'Junior Designer',
      startDate: '2018',
      endDate: '2020',
      description: 'Assisted senior designers with client projects and learned industry best practices. Created mockups and prototypes for web and print media.',
    },
  ],
  education: [
    {
      id: '1',
      institution: 'University',
      degree: 'Bachelor of Fine Arts',
      field: 'Graphic Design',
      startDate: '2014',
      endDate: '2018',
      description: 'Graduated with honors, focusing on digital media and visual communication.',
    },
  ],
  certifications: [
    {
      id: '1',
      title: 'Adobe Certified Expert',
      date: '2023',
      description: 'Certified in Adobe Creative Suite applications',
    },
  ],
  references: 'To be provided upon request.',
  customization: {
    fonts: {
      header: 'CabinetGrotesk',
      secondary: 'Satoshi',
    },
    colors: {
      primary: '#EC4899',
      secondary: '#f472b6',
      accent: '#EC4899',
    },
  },
};

export default function HomePage() {
  const [resumeData, setResumeData] = useState<ResumeData>(initialResumeData);
  const [selectedTemplate, setSelectedTemplate] = useState<TemplateType>('template1');

  const handleExportPDF = () => {
    exportToPDF('resume-preview', `${resumeData.personalInfo.fullName.replace(/\s+/g, '_')}_Resume.pdf`);
  };

  const handleExportImage = () => {
    exportToImage('resume-preview', `${resumeData.personalInfo.fullName.replace(/\s+/g, '_')}_Resume.png`);
  };

  const handleExportDocx = () => {
    exportToDocx(resumeData, `${resumeData.personalInfo.fullName.replace(/\s+/g, '_')}_Resume.docx`);
  };

  const renderTemplate = () => {
    switch (selectedTemplate) {
      case 'template1':
        return <Template1 data={resumeData} />;
      case 'template2':
        return <Template2 data={resumeData} />;
      case 'template3':
        return <Template3 data={resumeData} />;
      default:
        return <Template1 data={resumeData} />;
    }
  };

  return (
    <div className="min-h-screen bg-white">
      <div className="container mx-auto px-4 py-4 sm:py-8">
        <div className="text-center mb-6 sm:mb-8">
          <h1 className="text-3xl sm:text-4xl lg:text-5xl font-bold text-foreground mb-2 sm:mb-4" style={{ fontFamily: 'CabinetGrotesk, sans-serif' }}>
            LeMake: Resume Builder
          </h1>
          <p className="text-base sm:text-lg text-muted-foreground max-w-2xl mx-auto">
            Create professional resumes with customizable templates
          </p>
        </div>

        <Tabs defaultValue="editor" className="w-full">
          <TabsList className="grid w-full grid-cols-2 mb-4 sm:mb-8 bg-white/80 backdrop-blur-sm">
            <TabsTrigger value="editor" className="text-sm sm:text-base">Edit Resume</TabsTrigger>
            <TabsTrigger value="preview" className="text-sm sm:text-base">Preview & Export</TabsTrigger>
          </TabsList>

          <TabsContent value="editor" className="space-y-6">
            <ResumeEditor
              data={resumeData}
              onDataChange={setResumeData}
              selectedTemplate={selectedTemplate}
              onTemplateChange={setSelectedTemplate}
            />
          </TabsContent>

          <TabsContent value="preview" className="space-y-4 sm:space-y-6">
            <div className="bg-white/90 backdrop-blur-sm rounded-lg shadow-lg p-4 sm:p-6">
              <div className="flex flex-col sm:flex-row sm:justify-between sm:items-center mb-4 sm:mb-6 gap-4">
                <h2 className="text-xl sm:text-2xl font-semibold" style={{ fontFamily: 'CabinetGrotesk, sans-serif' }}>Resume Preview</h2>
                <div className="flex flex-col sm:flex-row gap-2">
                  <Button onClick={handleExportPDF} variant="outline" size="sm" className="text-xs sm:text-sm">
                    <FileText className="w-3 h-3 sm:w-4 sm:h-4 mr-1 sm:mr-2" />
                    <span className="hidden sm:inline">Export PDF</span>
                    <span className="sm:hidden">PDF</span>
                  </Button>
                  <Button onClick={handleExportImage} variant="outline" size="sm" className="text-xs sm:text-sm">
                    <Image className="w-3 h-3 sm:w-4 sm:h-4 mr-1 sm:mr-2" />
                    <span className="hidden sm:inline">Export Image</span>
                    <span className="sm:hidden">Image</span>
                  </Button>
                  <Button onClick={handleExportDocx} variant="outline" size="sm" className="text-xs sm:text-sm">
                    <File className="w-3 h-3 sm:w-4 sm:h-4 mr-1 sm:mr-2" />
                    <span className="hidden sm:inline">Export DOCX</span>
                    <span className="sm:hidden">DOCX</span>
                  </Button>
                </div>
              </div>
              
              <div className="border rounded-lg overflow-hidden">
                <div id="resume-preview" className="bg-white">
                  {renderTemplate()}
                </div>
              </div>
            </div>
          </TabsContent>
        </Tabs>
      </div>
    </div>
  );
}
