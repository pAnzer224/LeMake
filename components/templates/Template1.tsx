import React from "react";
import { ResumeData } from "@/types/resume";
import { Phone, Mail, MapPin, User } from "lucide-react";

interface Template1Props {
  data: ResumeData;
}

export const Template1: React.FC<Template1Props> = ({ data }) => {
  const customization = data.customization || {
    fonts: { header: "CabinetGrotesk", secondary: "Satoshi" },
    colors: { primary: "#EC4899", secondary: "#64748b", accent: "#EC4899" },
  };

  const containerStyle = {
    fontFamily: "Satoshi, sans-serif",
  };

  const headerStyle = {
    fontFamily: "CabinetGrotesk, sans-serif",
  };

  const sidebarStyle = {
    backgroundColor: customization.colors.primary,
  };

  const accentStyle = {
    color: customization.colors.accent,
  };

  return (
    <div className="resume-container bg-white" style={containerStyle}>
      <div className="flex flex-col lg:flex-row h-full">
        {/* Left Sidebar - Custom Color */}
        <div
          className="w-full lg:w-1/3 text-white p-4 sm:p-6 lg:p-8"
          style={sidebarStyle}
        >
          {/* Profile Picture */}
          {data.personalInfo.profilePicture ? (
            <div className="flex justify-center mb-6">
              <img
                src={data.personalInfo.profilePicture}
                alt="Profile"
                className="w-24 h-24 rounded-full object-cover border-4 border-white"
              />
            </div>
          ) : (
            <div className="flex justify-center mb-6">
              <div className="w-24 h-24 rounded-full bg-white flex items-center justify-center">
                <User className="w-12 h-12 text-blue-900" />
              </div>
            </div>
          )}

          {/* Contact Section */}
          <div className="mb-8">
            <h3 className="text-lg font-bold uppercase mb-4 tracking-wider">
              MY CONTACT
            </h3>
            <div className="space-y-3">
              <div className="flex items-center">
                <Phone className="w-4 h-4 mr-3" />
                <span className="text-sm">{data.contact.phone}</span>
              </div>
              <div className="flex items-center">
                <Mail className="w-4 h-4 mr-3" />
                <span className="text-sm">{data.contact.email}</span>
              </div>
              <div className="flex items-center">
                <MapPin className="w-4 h-4 mr-3" />
                <span className="text-sm">{data.contact.address}</span>
              </div>
            </div>
          </div>

          {/* Skills Section */}
          <div className="mb-8">
            <h3 className="text-lg font-bold uppercase mb-4 tracking-wider">
              SKILLS
            </h3>
            <div className="space-y-2">
              {data.skills.map((skill) => (
                <div key={skill.id} className="flex items-center">
                  <div className="w-2 h-2 bg-white rounded-full mr-3"></div>
                  <span className="text-sm">{skill.name}</span>
                </div>
              ))}
            </div>
          </div>

          {/* References Section */}
          <div>
            <h3 className="text-lg font-bold uppercase mb-4 tracking-wider">
              REFERENCES
            </h3>
            <p className="text-sm">
              {data.references || "To be provided upon request."}
            </p>
          </div>
        </div>

        {/* Main Content Area */}
        <div className="w-full lg:w-2/3 p-4 sm:p-6 lg:p-8">
          {/* Header */}
          <div className="mb-8">
            <h1
              className="text-4xl font-bold text-black mb-2"
              style={headerStyle}
            >
              {data.personalInfo.fullName.toUpperCase()}
            </h1>
            <h2 className="text-xl text-gray-700" style={headerStyle}>
              {data.personalInfo.title.toUpperCase()}
            </h2>
          </div>

          {/* About Section */}
          <div className="mb-8">
            <h3
              className="text-xl font-bold uppercase mb-4 tracking-wider text-black"
              style={headerStyle}
            >
              ABOUT MYSELF
            </h3>
            <p className="text-gray-700 leading-relaxed">{data.about}</p>
          </div>

          {/* Experience Section */}
          <div className="mb-8">
            <h3
              className="text-xl font-bold uppercase mb-4 tracking-wider text-black"
              style={headerStyle}
            >
              EXPERIENCE
            </h3>
            <div className="space-y-6">
              {data.workExperience.map((exp) => (
                <div key={exp.id}>
                  <div className="mb-2">
                    <h4
                      className="font-bold text-lg text-black"
                      style={headerStyle}
                    >
                      {exp.company}
                    </h4>
                    <h5 className="font-semibold" style={accentStyle}>
                      {exp.position}
                    </h5>
                    <p className="text-sm text-gray-600">
                      {exp.startDate} - {exp.endDate}
                    </p>
                  </div>
                  <p className="text-gray-700 leading-relaxed">
                    {exp.description}
                  </p>
                </div>
              ))}
            </div>
          </div>

          {/* Education Section */}
          <div>
            <h3
              className="text-xl font-bold uppercase mb-4 tracking-wider text-black"
              style={headerStyle}
            >
              EDUCATION
            </h3>
            <div className="space-y-4">
              {data.education.map((edu) => (
                <div key={edu.id}>
                  <div className="mb-2">
                    <h4
                      className="font-bold text-lg text-black"
                      style={headerStyle}
                    >
                      {edu.institution}
                    </h4>
                    <h5 className="font-semibold" style={accentStyle}>
                      {edu.degree} - {edu.field}
                    </h5>
                    <p className="text-sm text-gray-600">
                      {edu.startDate} - {edu.endDate}
                    </p>
                  </div>
                  {edu.description && (
                    <p className="text-gray-700 leading-relaxed">
                      {edu.description}
                    </p>
                  )}
                </div>
              ))}
            </div>
          </div>
        </div>
      </div>
    </div>
  );
};
