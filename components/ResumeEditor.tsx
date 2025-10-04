"use client"

import React, { useState } from 'react';
import { ResumeData, WorkExperience, Education, Skill } from '@/types/resume';
import { Button } from '@/components/ui/button';
import { Input } from '@/components/ui/input';
import { Textarea } from '@/components/ui/textarea';
import { Label } from '@/components/ui/label';
import { Tabs, TabsContent, TabsList, TabsTrigger } from '@/components/ui/tabs';
import { Plus, Trash2 } from 'lucide-react';
import { ProfilePictureUpload } from './ProfilePictureUpload';
import { CustomizationPanel } from './CustomizationPanel';
import { TemplateSelector } from './TemplateSelector';

interface ResumeEditorProps {
  data: ResumeData;
  onDataChange: (data: ResumeData) => void;
  selectedTemplate: string;
  onTemplateChange: (template: string) => void;
}

export const ResumeEditor: React.FC<ResumeEditorProps> = ({
  data,
  onDataChange,
  selectedTemplate,
  onTemplateChange,
}) => {
  const updateData = (updates: Partial<ResumeData>) => {
    onDataChange({ ...data, ...updates });
  };

  const updatePersonalInfo = (updates: Partial<ResumeData['personalInfo']>) => {
    updateData({
      personalInfo: { ...data.personalInfo, ...updates }
    });
  };

  const updateContact = (updates: Partial<ResumeData['contact']>) => {
    updateData({
      contact: { ...data.contact, ...updates }
    });
  };

  const addWorkExperience = () => {
    const newExp: WorkExperience = {
      id: Date.now().toString(),
      company: '',
      position: '',
      startDate: '',
      endDate: '',
      description: '',
      current: false,
    };
    updateData({
      workExperience: [...data.workExperience, newExp]
    });
  };

  const updateWorkExperience = (id: string, updates: Partial<WorkExperience>) => {
    updateData({
      workExperience: data.workExperience.map(exp =>
        exp.id === id ? { ...exp, ...updates } : exp
      )
    });
  };

  const removeWorkExperience = (id: string) => {
    updateData({
      workExperience: data.workExperience.filter(exp => exp.id !== id)
    });
  };

  const addEducation = () => {
    const newEdu: Education = {
      id: Date.now().toString(),
      institution: '',
      degree: '',
      field: '',
      startDate: '',
      endDate: '',
      description: '',
    };
    updateData({
      education: [...data.education, newEdu]
    });
  };

  const updateEducation = (id: string, updates: Partial<Education>) => {
    updateData({
      education: data.education.map(edu =>
        edu.id === id ? { ...edu, ...updates } : edu
      )
    });
  };

  const removeEducation = (id: string) => {
    updateData({
      education: data.education.filter(edu => edu.id !== id)
    });
  };

  const addSkill = () => {
    const newSkill: Skill = {
      id: Date.now().toString(),
      name: '',
    };
    updateData({
      skills: [...data.skills, newSkill]
    });
  };

  const updateSkill = (id: string, updates: Partial<Skill>) => {
    updateData({
      skills: data.skills.map(skill =>
        skill.id === id ? { ...skill, ...updates } : skill
      )
    });
  };

  const removeSkill = (id: string) => {
    updateData({
      skills: data.skills.filter(skill => skill.id !== id)
    });
  };

  return (
    <div className="w-full max-w-4xl mx-auto p-4 sm:p-6">
      <div className="mb-4 sm:mb-6">
        <TemplateSelector 
          selectedTemplate={selectedTemplate}
          onTemplateChange={onTemplateChange}
        />
      </div>

      <Tabs defaultValue="personal" className="w-full">
        <TabsList className="grid w-full grid-cols-5 bg-white/80 backdrop-blur-sm">
          <TabsTrigger value="personal" className="text-xs sm:text-sm">Personal</TabsTrigger>
          <TabsTrigger value="contact" className="text-xs sm:text-sm">Contact</TabsTrigger>
          <TabsTrigger value="experience" className="text-xs sm:text-sm">Experience</TabsTrigger>
          <TabsTrigger value="education" className="text-xs sm:text-sm">Education</TabsTrigger>
          <TabsTrigger value="customize" className="text-xs sm:text-sm">Customize</TabsTrigger>
        </TabsList>

        <TabsContent value="personal" className="space-y-4 sm:space-y-6">
          {/* Profile Picture Upload */}
          <ProfilePictureUpload
            currentImage={data.personalInfo.profilePicture}
            onImageChange={(imageUrl) => updatePersonalInfo({ profilePicture: imageUrl || undefined })}
            className="w-full"
          />
          
          <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
            <div>
              <Label htmlFor="fullName">Full Name</Label>
              <Input
                id="fullName"
                value={data.personalInfo.fullName}
                onChange={(e) => updatePersonalInfo({ fullName: e.target.value })}
                placeholder="Enter your full name"
              />
            </div>
            <div>
              <Label htmlFor="title">Professional Title</Label>
              <Input
                id="title"
                value={data.personalInfo.title}
                onChange={(e) => updatePersonalInfo({ title: e.target.value })}
                placeholder="e.g., Software Engineer"
              />
            </div>
          </div>
          <div>
            <Label htmlFor="about">About Me</Label>
            <Textarea
              id="about"
              value={data.about}
              onChange={(e) => updateData({ about: e.target.value })}
              placeholder="Write a brief description about yourself"
              rows={4}
            />
          </div>
          <div>
            <Label htmlFor="references">References</Label>
            <Textarea
              id="references"
              value={data.references || ''}
              onChange={(e) => updateData({ references: e.target.value })}
              placeholder="References information"
              rows={2}
            />
          </div>
        </TabsContent>

        <TabsContent value="contact" className="space-y-4">
          <div className="grid grid-cols-2 gap-4">
            <div>
              <Label htmlFor="phone">Phone</Label>
              <Input
                id="phone"
                value={data.contact.phone}
                onChange={(e) => updateContact({ phone: e.target.value })}
                placeholder="+1 (555) 123-4567"
              />
            </div>
            <div>
              <Label htmlFor="email">Email</Label>
              <Input
                id="email"
                type="email"
                value={data.contact.email}
                onChange={(e) => updateContact({ email: e.target.value })}
                placeholder="your.email@example.com"
              />
            </div>
          </div>
          <div>
            <Label htmlFor="address">Address</Label>
            <Input
              id="address"
              value={data.contact.address}
              onChange={(e) => updateContact({ address: e.target.value })}
              placeholder="Your full address"
            />
          </div>
          <div className="grid grid-cols-2 gap-4">
            <div>
              <Label htmlFor="website">Website (Optional)</Label>
              <Input
                id="website"
                value={data.contact.website || ''}
                onChange={(e) => updateContact({ website: e.target.value })}
                placeholder="https://yourwebsite.com"
              />
            </div>
            <div>
              <Label htmlFor="linkedin">LinkedIn (Optional)</Label>
              <Input
                id="linkedin"
                value={data.contact.linkedin || ''}
                onChange={(e) => updateContact({ linkedin: e.target.value })}
                placeholder="https://linkedin.com/in/yourprofile"
              />
            </div>
          </div>
        </TabsContent>

        <TabsContent value="experience" className="space-y-4">
          <div className="flex justify-between items-center">
            <h3 className="text-lg font-semibold">Work Experience</h3>
            <Button onClick={addWorkExperience} size="sm">
              <Plus className="w-4 h-4 mr-2" />
              Add Experience
            </Button>
          </div>
          <div className="space-y-6">
            {data.workExperience.map((exp) => (
              <div key={exp.id} className="border rounded-lg p-4 space-y-4">
                <div className="flex justify-between items-start">
                  <h4 className="font-medium">Experience Entry</h4>
                  <Button
                    onClick={() => removeWorkExperience(exp.id)}
                    variant="destructive"
                    size="sm"
                  >
                    <Trash2 className="w-4 h-4" />
                  </Button>
                </div>
                <div className="grid grid-cols-2 gap-4">
                  <div>
                    <Label>Company</Label>
                    <Input
                      value={exp.company}
                      onChange={(e) => updateWorkExperience(exp.id, { company: e.target.value })}
                      placeholder="Company name"
                    />
                  </div>
                  <div>
                    <Label>Position</Label>
                    <Input
                      value={exp.position}
                      onChange={(e) => updateWorkExperience(exp.id, { position: e.target.value })}
                      placeholder="Your position"
                    />
                  </div>
                </div>
                <div className="grid grid-cols-2 gap-4">
                  <div>
                    <Label>Start Date</Label>
                    <Input
                      value={exp.startDate}
                      onChange={(e) => updateWorkExperience(exp.id, { startDate: e.target.value })}
                      placeholder="MM/YYYY"
                    />
                  </div>
                  <div>
                    <Label>End Date</Label>
                    <Input
                      value={exp.endDate}
                      onChange={(e) => updateWorkExperience(exp.id, { endDate: e.target.value })}
                      placeholder="MM/YYYY or Present"
                    />
                  </div>
                </div>
                <div>
                  <Label>Description</Label>
                  <Textarea
                    value={exp.description}
                    onChange={(e) => updateWorkExperience(exp.id, { description: e.target.value })}
                    placeholder="Describe your responsibilities and achievements"
                    rows={3}
                  />
                </div>
              </div>
            ))}
          </div>
        </TabsContent>

        <TabsContent value="education" className="space-y-4">
          <div className="flex justify-between items-center">
            <h3 className="text-lg font-semibold">Education</h3>
            <Button onClick={addEducation} size="sm">
              <Plus className="w-4 h-4 mr-2" />
              Add Education
            </Button>
          </div>
          <div className="space-y-6">
            {data.education.map((edu) => (
              <div key={edu.id} className="border rounded-lg p-4 space-y-4">
                <div className="flex justify-between items-start">
                  <h4 className="font-medium">Education Entry</h4>
                  <Button
                    onClick={() => removeEducation(edu.id)}
                    variant="destructive"
                    size="sm"
                  >
                    <Trash2 className="w-4 h-4" />
                  </Button>
                </div>
                <div className="grid grid-cols-2 gap-4">
                  <div>
                    <Label>Institution</Label>
                    <Input
                      value={edu.institution}
                      onChange={(e) => updateEducation(edu.id, { institution: e.target.value })}
                      placeholder="University/School name"
                    />
                  </div>
                  <div>
                    <Label>Degree</Label>
                    <Input
                      value={edu.degree}
                      onChange={(e) => updateEducation(edu.id, { degree: e.target.value })}
                      placeholder="Bachelor's, Master's, etc."
                    />
                  </div>
                </div>
                <div>
                  <Label>Field of Study</Label>
                  <Input
                    value={edu.field}
                    onChange={(e) => updateEducation(edu.id, { field: e.target.value })}
                    placeholder="Computer Science, Business, etc."
                  />
                </div>
                <div className="grid grid-cols-2 gap-4">
                  <div>
                    <Label>Start Date</Label>
                    <Input
                      value={edu.startDate}
                      onChange={(e) => updateEducation(edu.id, { startDate: e.target.value })}
                      placeholder="YYYY"
                    />
                  </div>
                  <div>
                    <Label>End Date</Label>
                    <Input
                      value={edu.endDate}
                      onChange={(e) => updateEducation(edu.id, { endDate: e.target.value })}
                      placeholder="YYYY"
                    />
                  </div>
                </div>
                <div>
                  <Label>Description (Optional)</Label>
                  <Textarea
                    value={edu.description || ''}
                    onChange={(e) => updateEducation(edu.id, { description: e.target.value })}
                    placeholder="Additional details about your education"
                    rows={2}
                  />
                </div>
              </div>
            ))}
          </div>
          
          <div className="mt-6">
            <div className="flex justify-between items-center mb-4">
              <h3 className="text-lg font-semibold">Skills</h3>
              <Button onClick={addSkill} size="sm">
                <Plus className="w-4 h-4 mr-2" />
                Add Skill
              </Button>
            </div>
            <div className="space-y-3">
              {data.skills.map((skill) => (
                <div key={skill.id} className="flex items-center gap-2">
                  <Input
                    value={skill.name}
                    onChange={(e) => updateSkill(skill.id, { name: e.target.value })}
                    placeholder="Skill name"
                  />
                  <Button
                    onClick={() => removeSkill(skill.id)}
                    variant="destructive"
                    size="sm"
                  >
                    <Trash2 className="w-4 h-4" />
                  </Button>
                </div>
              ))}
            </div>
          </div>
        </TabsContent>

        <TabsContent value="customize" className="space-y-6">
          <CustomizationPanel
            data={data}
            onDataChange={onDataChange}
            className="w-full"
          />
        </TabsContent>
      </Tabs>
    </div>
  );
};
