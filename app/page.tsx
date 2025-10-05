"use client";

import React, { useState } from "react";
import { ResumeData, TemplateType } from "@/types/resume";
import { Template1 } from "@/components/templates/Template1";
import { Template2 } from "@/components/templates/Template2";
import { Template3 } from "@/components/templates/Template3";
import { ResumeEditor } from "@/components/ResumeEditor";
import { CustomizationPanel } from "@/components/CustomizationPanel";
import { exportToPDF, exportToImage, exportToDocx } from "@/lib/export-utils";

import {
  Download,
  FileText,
  Image,
  File,
  Eye,
  MoreVertical,
} from "lucide-react";

const initialResumeData: ResumeData = {
  personalInfo: {
    fullName: "JUANA CRUZ",
    title: "GRAPHIC DESIGNER",
  },
  contact: {
    phone: "+1 (555) 123-4567",
    email: "juana.cruz@email.com",
    address: "123 Main Street, City, State 12345",
  },
  about:
    "Experienced graphic designer with a passion for creating visually compelling designs that communicate brand messages effectively. Skilled in Adobe Creative Suite, web design, and brand identity development.",
  skills: [
    { id: "1", name: "Add" },
    { id: "2", name: "Add" },
    { id: "3", name: "Add" },
    { id: "4", name: "Add" },
    { id: "5", name: "Add" },
    { id: "6", name: "Add" },
  ],
  workExperience: [
    {
      id: "1",
      company: "Company Inc.",
      position: "Graphic Designer",
      startDate: "2020",
      endDate: "Present",
      description:
        "Led design projects for various clients, creating visual identities and marketing materials. Collaborated with cross-functional teams to deliver high-quality designs on time and within budget.",
      current: true,
    },
    {
      id: "2",
      company: "Design Studio",
      position: "Junior Designer",
      startDate: "2018",
      endDate: "2020",
      description:
        "Assisted senior designers with client projects and learned industry best practices. Created mockups and prototypes for web and print media.",
    },
  ],
  education: [
    {
      id: "1",
      institution: "University",
      degree: "Bachelor of Fine Arts",
      field: "Graphic Design",
      startDate: "2014",
      endDate: "2018",
      description:
        "Graduated with honors, focusing on digital media and visual communication.",
    },
  ],
  certifications: [
    {
      id: "1",
      title: "Adobe Certified Expert",
      date: "2023",
      description: "Certified in Adobe Creative Suite applications",
    },
  ],
  references: "To be provided upon request.",
  customization: {
    fonts: {
      header: "CabinetGrotesk",
      secondary: "Satoshi",
    },
    colors: {
      primary: "#EC4899",
      secondary: "#f472b6",
      accent: "#EC4899",
    },
  },
};

export default function HomePage() {
  const [resumeData, setResumeData] = useState<ResumeData>(initialResumeData);
  const [selectedTemplate, setSelectedTemplate] =
    useState<TemplateType>("template1");
  const [activeTab, setActiveTab] = useState("editor");
  const [showPreview, setShowPreview] = useState(false);

  const handleExportPDF = () => {
    exportToPDF(
      "resume-preview",
      `${resumeData.personalInfo.fullName.replace(/\s+/g, "_")}_Resume.pdf`
    );
  };

  const handleExportImage = () => {
    exportToImage(
      "resume-preview",
      `${resumeData.personalInfo.fullName.replace(/\s+/g, "_")}_Resume.png`
    );
  };

  const handleExportDocx = () => {
    exportToDocx(
      resumeData,
      `${resumeData.personalInfo.fullName.replace(/\s+/g, "_")}_Resume.docx`
    );
  };

  const renderTemplate = () => {
    switch (selectedTemplate) {
      case "template1":
        return <Template1 data={resumeData} />;
      case "template2":
        return <Template2 data={resumeData} />;
      case "template3":
        return <Template3 data={resumeData} />;
      default:
        return <Template1 data={resumeData} />;
    }
  };

  return (
    <div className="min-h-screen bg-gradient-to-br from-pink-50 via-white to-pink-50">
      {/* Header */}
      <header className="sticky top-0 z-50">
        <div className="max-w-7xl mx-auto px-6 pt-2">
          <div className="bg-white border border-pink-100 shadow-sm rounded-2xl px-6 py-4">
            <div className="flex items-center justify-between">
              <div className="flex items-center gap-3">
                <div className="w-10 h-10 bg-gradient-to-br from-pink-400 to-pink-600 rounded-xl flex items-center justify-center">
                  <span className="text-white font-bold text-lg">L</span>
                </div>
                <div>
                  <h1 className="text-xl font-bold text-gray-900">LeMake</h1>
                  <p className="text-xs text-gray-500">Resume Builder</p>
                </div>
              </div>
            </div>
          </div>
        </div>
      </header>

      <div className="max-w-7xl mx-auto px-6 py-8">
        {/* Tabs */}
        <div className="flex justify-center mb-8">
          <div className="bg-white rounded-2xl shadow-sm border border-gray-100 p-1 flex">
            <button
              onClick={() => setActiveTab("editor")}
              className={`px-6 py-3 rounded-xl font-medium transition-all ${
                activeTab === "editor"
                  ? "bg-gradient-to-br from-pink-400 to-pink-600 text-white shadow-md"
                  : "text-gray-600 hover:text-gray-900"
              }`}
            >
              Edit Resume
            </button>
            <button
              onClick={() => setActiveTab("preview")}
              className={`px-6 py-3 rounded-xl font-medium transition-all ${
                activeTab === "preview"
                  ? "bg-gradient-to-br from-pink-400 to-pink-600 text-white shadow-md"
                  : "text-gray-600 hover:text-gray-900"
              }`}
            >
              Preview & Export
            </button>
          </div>
        </div>

        {activeTab === "editor" && (
          <ResumeEditor
            data={resumeData}
            onDataChange={setResumeData}
            selectedTemplate={selectedTemplate}
            onTemplateChange={(template) =>
              setSelectedTemplate(template as TemplateType)
            }
          />
        )}

        {activeTab === "preview" && (
          <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">
            {/* Left Panel - Customization (Desktop only) */}
            <div className="hidden lg:block lg:col-span-1">
              <div className="bg-white rounded-2xl shadow-sm border border-gray-100 p-6 sticky top-24">
                <CustomizationPanel
                  data={resumeData}
                  onDataChange={(newData) => setResumeData(newData)}
                />
              </div>
            </div>

            {/* Right Panel - Preview */}
            <div className="col-span-1 lg:col-span-2 relative">
              {/* Floating Customization FAB (Mobile only) */}
              <div className="md:hidden absolute -top-6 right-0 z-[9999]">
                <CustomizationPanel
                  data={resumeData}
                  onDataChange={(newData) => setResumeData(newData)}
                />
              </div>

              <div className="bg-white rounded-2xl shadow-sm border border-gray-100 overflow-hidden">
                <div className="flex justify-between items-center p-6 pb-4">
                  <h2 className="text-xl font-bold text-gray-900">
                    Resume Preview
                  </h2>
                  {/* Desktop Export Buttons */}
                  <div className="hidden md:flex gap-3">
                    <button
                      onClick={handleExportPDF}
                      className="px-4 py-2 bg-pink-100 text-pink-600 rounded-lg hover:bg-pink-200 transition-colors flex items-center gap-2 text-sm font-medium"
                    >
                      <FileText className="w-4 h-4" />
                      PDF
                    </button>
                    <button
                      onClick={handleExportImage}
                      className="px-4 py-2 bg-pink-100 text-pink-600 rounded-lg hover:bg-pink-200 transition-colors flex items-center gap-2 text-sm font-medium"
                    >
                      <Image className="w-4 h-4" />
                      Image
                    </button>
                    <button
                      onClick={handleExportDocx}
                      className="px-4 py-2 bg-pink-100 text-pink-600 rounded-lg hover:bg-pink-200 transition-colors flex items-center gap-2 text-sm font-medium"
                    >
                      <File className="w-4 h-4" />
                      DOCX
                    </button>
                  </div>

                  {/* Mobile 3-dot Menu */}
                  <div className="relative md:hidden">
                    <details className="relative">
                      <summary className="list-none cursor-pointer p-2 rounded-lg hover:bg-gray-100">
                        <MoreVertical className="w-6 h-6 text-gray-600" />
                      </summary>
                      <div className="absolute right-0 mt-2 w-40 bg-white border border-gray-200 rounded-lg shadow-lg z-50">
                        <button
                          onClick={handleExportPDF}
                          className="w-full px-4 py-2 flex items-center gap-2 text-sm text-gray-700 hover:bg-gray-100"
                        >
                          <FileText className="w-4 h-4 text-pink-500" /> PDF
                        </button>
                        <button
                          onClick={handleExportImage}
                          className="w-full px-4 py-2 flex items-center gap-2 text-sm text-gray-700 hover:bg-gray-100"
                        >
                          <Image className="w-4 h-4 text-pink-500" /> Image
                        </button>
                        <button
                          onClick={handleExportDocx}
                          className="w-full px-4 py-2 flex items-center gap-2 text-sm text-gray-700 hover:bg-gray-100"
                        >
                          <File className="w-4 h-4 text-pink-500" /> DOCX
                        </button>
                      </div>
                    </details>
                  </div>
                </div>

                <div
                  id="resume-preview"
                  className="bg-white overflow-hidden w-full [&_.resume-container>*]:!max-w-none"
                  style={{ aspectRatio: "8.5/11" }}
                >
                  {renderTemplate()}
                </div>
              </div>
            </div>
          </div>
        )}
      </div>

      {/* Preview Modal */}
      {showPreview && (
        <div className="fixed inset-0 bg-black bg-opacity-50 z-50 flex items-center justify-center p-6">
          <div className="bg-white rounded-2xl w-full max-w-4xl max-h-[90vh] overflow-auto">
            <div className="sticky top-0 bg-white border-b border-gray-200 p-4 flex items-center justify-between">
              <h3 className="text-lg font-bold text-gray-900">
                Resume Preview
              </h3>
              <button
                onClick={() => setShowPreview(false)}
                className="p-2 hover:bg-gray-100 rounded-lg transition-colors"
              >
                <svg
                  className="w-6 h-6"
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
            </div>
            <div className="p-8 bg-gray-50">
              <div className="bg-white shadow-lg rounded-lg overflow-hidden">
                {renderTemplate()}
              </div>
            </div>
          </div>
        </div>
      )}
    </div>
  );
}
