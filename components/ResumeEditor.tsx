"use client";

import React from "react";
import { ResumeData, WorkExperience, Education, Skill } from "@/types/resume";
import { Plus, Trash2 } from "lucide-react";
import { ProfilePictureUpload } from "./ProfilePictureUpload";
import { TemplateSelector } from "./TemplateSelector";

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

  const updatePersonalInfo = (updates: Partial<ResumeData["personalInfo"]>) => {
    updateData({
      personalInfo: { ...data.personalInfo, ...updates },
    });
  };

  const updateContact = (updates: Partial<ResumeData["contact"]>) => {
    updateData({
      contact: { ...data.contact, ...updates },
    });
  };

  const addWorkExperience = () => {
    const newExp: WorkExperience = {
      id: Date.now().toString(),
      company: "",
      position: "",
      startDate: "",
      endDate: "",
      description: "",
      current: false,
    };
    updateData({
      workExperience: [...data.workExperience, newExp],
    });
  };

  const updateWorkExperience = (
    id: string,
    updates: Partial<WorkExperience>
  ) => {
    updateData({
      workExperience: data.workExperience.map((exp) =>
        exp.id === id ? { ...exp, ...updates } : exp
      ),
    });
  };

  const removeWorkExperience = (id: string) => {
    updateData({
      workExperience: data.workExperience.filter((exp) => exp.id !== id),
    });
  };

  const addEducation = () => {
    const newEdu: Education = {
      id: Date.now().toString(),
      institution: "",
      degree: "",
      field: "",
      startDate: "",
      endDate: "",
      description: "",
    };
    updateData({
      education: [...data.education, newEdu],
    });
  };

  const updateEducation = (id: string, updates: Partial<Education>) => {
    updateData({
      education: data.education.map((edu) =>
        edu.id === id ? { ...edu, ...updates } : edu
      ),
    });
  };

  const removeEducation = (id: string) => {
    updateData({
      education: data.education.filter((edu) => edu.id !== id),
    });
  };

  const addSkill = () => {
    const newSkill: Skill = {
      id: Date.now().toString(),
      name: "",
    };
    updateData({
      skills: [...data.skills, newSkill],
    });
  };

  const updateSkill = (id: string, updates: Partial<Skill>) => {
    updateData({
      skills: data.skills.map((skill) =>
        skill.id === id ? { ...skill, ...updates } : skill
      ),
    });
  };

  const removeSkill = (id: string) => {
    updateData({
      skills: data.skills.filter((skill) => skill.id !== id),
    });
  };

  return (
    <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">
      {/* Left Panel - Template Selection */}
      <div className="lg:col-span-1">
        <div className="bg-white rounded-2xl shadow-sm border border-gray-100 p-6 sticky top-24">
          <TemplateSelector
            selectedTemplate={selectedTemplate}
            onTemplateChange={onTemplateChange}
          />
        </div>
      </div>

      {/* Right Panel - Form Input */}
      <div className="lg:col-span-2">
        <div className="bg-white rounded-2xl shadow-sm border border-gray-100 overflow-hidden">
          {/* Tabs */}
          <div className="border-b border-gray-100 bg-gray-50">
            <div className="flex overflow-x-auto no-scrollbar">
              {[
                { id: "personal", label: "Personal Info" },
                { id: "contact", label: "Contact" },
                { id: "experience", label: "Experience" },
                { id: "education", label: "Education" },
              ].map((tab) => (
                <button
                  key={tab.id}
                  onClick={() => {
                    const el = document.getElementById(`tab-${tab.id}`);
                    el?.scrollIntoView({ behavior: "smooth", block: "start" });
                  }}
                  className="px-6 py-4 text-sm font-medium whitespace-nowrap transition-colors text-gray-600 hover:text-gray-900 hover:bg-white"
                >
                  {tab.label}
                </button>
              ))}
            </div>
          </div>

          {/* Tab Content */}
          <div className="p-6">
            {/* Personal Info Section */}
            <div id="tab-personal" className="space-y-6">
              <h3 className="text-lg font-bold text-gray-900">
                Personal Information
              </h3>

              <ProfilePictureUpload
                currentImage={data.personalInfo.profilePicture}
                onImageChange={(imageUrl) =>
                  updatePersonalInfo({ profilePicture: imageUrl || undefined })
                }
              />

              <div className="grid grid-cols-2 gap-4">
                <div>
                  <label className="block text-sm font-medium text-gray-700 mb-2">
                    Full Name
                  </label>
                  <input
                    value={data.personalInfo.fullName}
                    onChange={(e) =>
                      updatePersonalInfo({ fullName: e.target.value })
                    }
                    placeholder="Enter your full name"
                    className="w-full px-4 py-2.5 border border-gray-200 rounded-lg focus:outline-none focus:ring-2 focus:ring-pink-500 focus:border-transparent"
                  />
                </div>
                <div>
                  <label className="block text-sm font-medium text-gray-700 mb-2">
                    Professional Title
                  </label>
                  <input
                    value={data.personalInfo.title}
                    onChange={(e) =>
                      updatePersonalInfo({ title: e.target.value })
                    }
                    placeholder="e.g., Software Engineer"
                    className="w-full px-4 py-2.5 border border-gray-200 rounded-lg focus:outline-none focus:ring-2 focus:ring-pink-500 focus:border-transparent"
                  />
                </div>
              </div>

              <div>
                <label className="block text-sm font-medium text-gray-700 mb-2">
                  About Me
                </label>
                <textarea
                  value={data.about}
                  onChange={(e) => updateData({ about: e.target.value })}
                  placeholder="Write a brief description about yourself"
                  rows={4}
                  className="w-full px-4 py-2.5 border border-gray-200 rounded-lg focus:outline-none focus:ring-2 focus:ring-pink-500 focus:border-transparent resize-none"
                />
              </div>

              <div>
                <label className="block text-sm font-medium text-gray-700 mb-2">
                  References
                </label>
                <textarea
                  value={data.references || ""}
                  onChange={(e) => updateData({ references: e.target.value })}
                  placeholder="References information"
                  rows={2}
                  className="w-full px-4 py-2.5 border border-gray-200 rounded-lg focus:outline-none focus:ring-2 focus:ring-pink-500 focus:border-transparent resize-none"
                />
              </div>
            </div>

            {/* Contact Section */}
            <div id="tab-contact" className="space-y-6 pt-12">
              <h3 className="text-lg font-bold text-gray-900">
                Contact Information
              </h3>

              <div className="grid grid-cols-2 gap-4">
                <div>
                  <label className="block text-sm font-medium text-gray-700 mb-2">
                    Phone
                  </label>
                  <input
                    value={data.contact.phone}
                    onChange={(e) => updateContact({ phone: e.target.value })}
                    placeholder="+1 (555) 123-4567"
                    className="w-full px-4 py-2.5 border border-gray-200 rounded-lg focus:outline-none focus:ring-2 focus:ring-pink-500 focus:border-transparent"
                  />
                </div>
                <div>
                  <label className="block text-sm font-medium text-gray-700 mb-2">
                    Email
                  </label>
                  <input
                    type="email"
                    value={data.contact.email}
                    onChange={(e) => updateContact({ email: e.target.value })}
                    placeholder="your.email@example.com"
                    className="w-full px-4 py-2.5 border border-gray-200 rounded-lg focus:outline-none focus:ring-2 focus:ring-pink-500 focus:border-transparent"
                  />
                </div>
              </div>

              <div>
                <label className="block text-sm font-medium text-gray-700 mb-2">
                  Address
                </label>
                <input
                  value={data.contact.address}
                  onChange={(e) => updateContact({ address: e.target.value })}
                  placeholder="Your full address"
                  className="w-full px-4 py-2.5 border border-gray-200 rounded-lg focus:outline-none focus:ring-2 focus:ring-pink-500 focus:border-transparent"
                />
              </div>

              <div className="grid grid-cols-2 gap-4">
                <div>
                  <label className="block text-sm font-medium text-gray-700 mb-2">
                    Website (Optional)
                  </label>
                  <input
                    value={data.contact.website || ""}
                    onChange={(e) => updateContact({ website: e.target.value })}
                    placeholder="https://yourwebsite.com"
                    className="w-full px-4 py-2.5 border border-gray-200 rounded-lg focus:outline-none focus:ring-2 focus:ring-pink-500 focus:border-transparent"
                  />
                </div>
                <div>
                  <label className="block text-sm font-medium text-gray-700 mb-2">
                    LinkedIn (Optional)
                  </label>
                  <input
                    value={data.contact.linkedin || ""}
                    onChange={(e) =>
                      updateContact({ linkedin: e.target.value })
                    }
                    placeholder="https://linkedin.com/in/yourprofile"
                    className="w-full px-4 py-2.5 border border-gray-200 rounded-lg focus:outline-none focus:ring-2 focus:ring-pink-500 focus:border-transparent"
                  />
                </div>
              </div>
            </div>

            {/* Experience Section */}
            <div id="tab-experience" className="space-y-6 pt-12">
              <div className="flex justify-between items-center">
                <h3 className="text-lg font-bold text-gray-900">
                  Work Experience
                </h3>
                <button
                  onClick={addWorkExperience}
                  className="px-4 py-2 bg-pink-500 text-white rounded-lg hover:bg-pink-600 transition-colors flex items-center gap-2 font-medium"
                >
                  <Plus className="w-4 h-4" />
                  Add Experience
                </button>
              </div>

              <div className="space-y-6">
                {data.workExperience.map((exp) => (
                  <div
                    key={exp.id}
                    className="border-2 border-dashed border-gray-200 rounded-xl p-6 hover:border-pink-300 transition-colors"
                  >
                    <div className="space-y-4">
                      <div className="flex justify-between items-start">
                        <h4 className="font-semibold text-gray-900">
                          Experience Entry
                        </h4>
                        <button
                          onClick={() => removeWorkExperience(exp.id)}
                          className="p-2 text-red-500 hover:bg-red-50 rounded-lg transition-colors"
                        >
                          <Trash2 className="w-4 h-4" />
                        </button>
                      </div>

                      <div className="grid grid-cols-2 gap-4">
                        <div>
                          <label className="block text-sm font-medium text-gray-700 mb-2">
                            Job Title
                          </label>
                          <input
                            value={exp.position}
                            onChange={(e) =>
                              updateWorkExperience(exp.id, {
                                position: e.target.value,
                              })
                            }
                            placeholder="Your position"
                            className="w-full px-4 py-2.5 border border-gray-200 rounded-lg focus:outline-none focus:ring-2 focus:ring-pink-500 focus:border-transparent"
                          />
                        </div>
                        <div>
                          <label className="block text-sm font-medium text-gray-700 mb-2">
                            Company
                          </label>
                          <input
                            value={exp.company}
                            onChange={(e) =>
                              updateWorkExperience(exp.id, {
                                company: e.target.value,
                              })
                            }
                            placeholder="Company name"
                            className="w-full px-4 py-2.5 border border-gray-200 rounded-lg focus:outline-none focus:ring-2 focus:ring-pink-500 focus:border-transparent"
                          />
                        </div>
                      </div>

                      <div className="grid grid-cols-2 gap-4">
                        <div>
                          <label className="block text-sm font-medium text-gray-700 mb-2">
                            Start Date
                          </label>
                          <input
                            value={exp.startDate}
                            onChange={(e) =>
                              updateWorkExperience(exp.id, {
                                startDate: e.target.value,
                              })
                            }
                            placeholder="Jan 2020"
                            className="w-full px-4 py-2.5 border border-gray-200 rounded-lg focus:outline-none focus:ring-2 focus:ring-pink-500 focus:border-transparent"
                          />
                        </div>
                        <div>
                          <label className="block text-sm font-medium text-gray-700 mb-2">
                            End Date
                          </label>
                          <input
                            value={exp.endDate}
                            onChange={(e) =>
                              updateWorkExperience(exp.id, {
                                endDate: e.target.value,
                              })
                            }
                            placeholder="Present"
                            className="w-full px-4 py-2.5 border border-gray-200 rounded-lg focus:outline-none focus:ring-2 focus:ring-pink-500 focus:border-transparent"
                          />
                        </div>
                      </div>

                      <div>
                        <label className="block text-sm font-medium text-gray-700 mb-2">
                          Description
                        </label>
                        <textarea
                          value={exp.description}
                          onChange={(e) =>
                            updateWorkExperience(exp.id, {
                              description: e.target.value,
                            })
                          }
                          placeholder="Key responsibilities and achievements..."
                          rows={3}
                          className="w-full px-4 py-2.5 border border-gray-200 rounded-lg focus:outline-none focus:ring-2 focus:ring-pink-500 focus:border-transparent resize-none"
                        />
                      </div>
                    </div>
                  </div>
                ))}
              </div>

              <button
                onClick={addWorkExperience}
                className="w-full py-3 border-2 border-dashed border-gray-300 rounded-xl text-gray-600 hover:border-pink-400 hover:text-pink-600 transition-colors flex items-center justify-center gap-2 font-medium"
              >
                <Plus className="w-5 h-5" />
                Add Experience
              </button>
            </div>

            {/* Education Section */}
            <div id="tab-education" className="space-y-6 pt-12">
              <div className="flex justify-between items-center">
                <h3 className="text-lg font-bold text-gray-900">Education</h3>
                <button
                  onClick={addEducation}
                  className="px-4 py-2 bg-pink-500 text-white rounded-lg hover:bg-pink-600 transition-colors flex items-center gap-2 font-medium"
                >
                  <Plus className="w-4 h-4" />
                  Add Education
                </button>
              </div>

              <div className="space-y-6">
                {data.education.map((edu) => (
                  <div
                    key={edu.id}
                    className="border-2 border-dashed border-gray-200 rounded-xl p-6 hover:border-pink-300 transition-colors"
                  >
                    <div className="space-y-4">
                      <div className="flex justify-between items-start">
                        <h4 className="font-semibold text-gray-900">
                          Education Entry
                        </h4>
                        <button
                          onClick={() => removeEducation(edu.id)}
                          className="p-2 text-red-500 hover:bg-red-50 rounded-lg transition-colors"
                        >
                          <Trash2 className="w-4 h-4" />
                        </button>
                      </div>

                      <div className="grid grid-cols-2 gap-4">
                        <div>
                          <label className="block text-sm font-medium text-gray-700 mb-2">
                            Degree
                          </label>
                          <input
                            value={edu.degree}
                            onChange={(e) =>
                              updateEducation(edu.id, {
                                degree: e.target.value,
                              })
                            }
                            placeholder="Bachelor of Science"
                            className="w-full px-4 py-2.5 border border-gray-200 rounded-lg focus:outline-none focus:ring-2 focus:ring-pink-500 focus:border-transparent"
                          />
                        </div>
                        <div>
                          <label className="block text-sm font-medium text-gray-700 mb-2">
                            Field of Study
                          </label>
                          <input
                            value={edu.field}
                            onChange={(e) =>
                              updateEducation(edu.id, { field: e.target.value })
                            }
                            placeholder="Computer Science"
                            className="w-full px-4 py-2.5 border border-gray-200 rounded-lg focus:outline-none focus:ring-2 focus:ring-pink-500 focus:border-transparent"
                          />
                        </div>
                      </div>

                      <div>
                        <label className="block text-sm font-medium text-gray-700 mb-2">
                          School
                        </label>
                        <input
                          value={edu.institution}
                          onChange={(e) =>
                            updateEducation(edu.id, {
                              institution: e.target.value,
                            })
                          }
                          placeholder="University Name"
                          className="w-full px-4 py-2.5 border border-gray-200 rounded-lg focus:outline-none focus:ring-2 focus:ring-pink-500 focus:border-transparent"
                        />
                      </div>

                      <div className="grid grid-cols-2 gap-4">
                        <div>
                          <label className="block text-sm font-medium text-gray-700 mb-2">
                            Start Year
                          </label>
                          <input
                            value={edu.startDate}
                            onChange={(e) =>
                              updateEducation(edu.id, {
                                startDate: e.target.value,
                              })
                            }
                            placeholder="2016"
                            className="w-full px-4 py-2.5 border border-gray-200 rounded-lg focus:outline-none focus:ring-2 focus:ring-pink-500 focus:border-transparent"
                          />
                        </div>
                        <div>
                          <label className="block text-sm font-medium text-gray-700 mb-2">
                            End Year
                          </label>
                          <input
                            value={edu.endDate}
                            onChange={(e) =>
                              updateEducation(edu.id, {
                                endDate: e.target.value,
                              })
                            }
                            placeholder="2020"
                            className="w-full px-4 py-2.5 border border-gray-200 rounded-lg focus:outline-none focus:ring-2 focus:ring-pink-500 focus:border-transparent"
                          />
                        </div>
                      </div>

                      <div>
                        <label className="block text-sm font-medium text-gray-700 mb-2">
                          Description (Optional)
                        </label>
                        <textarea
                          value={edu.description || ""}
                          onChange={(e) =>
                            updateEducation(edu.id, {
                              description: e.target.value,
                            })
                          }
                          placeholder="Additional details about your education"
                          rows={2}
                          className="w-full px-4 py-2.5 border border-gray-200 rounded-lg focus:outline-none focus:ring-2 focus:ring-pink-500 focus:border-transparent resize-none"
                        />
                      </div>
                    </div>
                  </div>
                ))}
              </div>

              <button
                onClick={addEducation}
                className="w-full py-3 border-2 border-dashed border-gray-300 rounded-xl text-gray-600 hover:border-pink-400 hover:text-pink-600 transition-colors flex items-center justify-center gap-2 font-medium"
              >
                <Plus className="w-5 h-5" />
                Add Education
              </button>

              {/* Skills Section */}
              <div className="mt-8">
                <div>
                  <label className="block text-sm font-medium text-gray-700 mb-2">
                    Add Skills
                  </label>
                  <div className="flex gap-2">
                    <input
                      type="text"
                      placeholder="e.g., JavaScript, React, Node.js"
                      className="flex-1 px-4 py-2.5 border border-gray-200 rounded-lg focus:outline-none focus:ring-2 focus:ring-pink-500 focus:border-transparent"
                      onKeyPress={(e) => {
                        if (e.key === "Enter") {
                          const target = e.target as HTMLInputElement;
                          if (target.value.trim()) {
                            addSkill();
                            const newSkill =
                              data.skills[data.skills.length - 1];
                            if (newSkill) {
                              updateSkill(newSkill.id, {
                                name: target.value.trim(),
                              });
                            }
                            target.value = "";
                          }
                        }
                      }}
                    />
                    <button
                      onClick={addSkill}
                      className="px-6 py-2.5 bg-pink-500 text-white rounded-lg hover:bg-pink-600 transition-colors font-medium"
                    >
                      Add
                    </button>
                  </div>
                </div>

                <div className="flex flex-wrap gap-2 mt-4">
                  {data.skills.map((skill) => (
                    <span
                      key={skill.id}
                      className="px-4 py-2 bg-pink-100 text-pink-700 rounded-lg flex items-center gap-2 text-sm font-medium"
                    >
                      <input
                        value={skill.name}
                        onChange={(e) =>
                          updateSkill(skill.id, { name: e.target.value })
                        }
                        className="bg-transparent border-none outline-none min-w-0"
                        placeholder="Skill name"
                      />
                      <button
                        onClick={() => removeSkill(skill.id)}
                        className="hover:text-pink-900"
                      >
                        <svg
                          className="w-4 h-4"
                          fill="currentColor"
                          viewBox="0 0 20 20"
                        >
                          <path
                            fillRule="evenodd"
                            d="M4.293 4.293a1 1 0 011.414 0L10 8.586l4.293-4.293a1 1 0 111.414 1.414L11.414 10l4.293 4.293a1 1 0 01-1.414 1.414L10 11.414l-4.293 4.293a1 1 0 01-1.414-1.414L8.586 10 4.293 5.707a1 1 0 010-1.414z"
                            clipRule="evenodd"
                          />
                        </svg>
                      </button>
                    </span>
                  ))}
                </div>
              </div>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
};
