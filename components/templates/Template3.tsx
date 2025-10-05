import React from "react";
import { ResumeData } from "@/types/resume";
import { Phone, Mail, MapPin, User } from "lucide-react";

interface Template3Props {
  data: ResumeData;
}

export const Template3: React.FC<Template3Props> = ({ data }) => {
  const customization = data.customization || {
    fonts: {
      header: "CabinetGrotesk, sans-serif",
      secondary: "Satoshi, sans-serif",
    },
    colors: { primary: "#EC4899", secondary: "#9ca3af", accent: "#EC4899" },
  };

  const containerStyle: React.CSSProperties = {
    fontFamily: customization.fonts?.secondary || "Satoshi, sans-serif",
  };

  const headerStyle: React.CSSProperties = {
    fontFamily: customization.fonts?.header || "CabinetGrotesk, sans-serif",
  };

  const sectionHeaderStyle = {
    backgroundColor: `${customization.colors?.primary || "#EC4899"}20`,
  };

  const accentStyle = {
    color:
      customization.colors?.accent ||
      customization.colors?.primary ||
      "#EC4899",
  };

  return (
    <div className="resume-container bg-white w-full" style={containerStyle}>
      <div
        className="w-full mx-auto"
        style={{ aspectRatio: "8.5/11", maxWidth: "850px" }}
      >
        <div
          className="h-full"
          style={{ fontSize: "clamp(3.5px, 2.5vw, 16px)" }}
        >
          <div className="p-4 sm:p-6 lg:p-8">
            {/* Header */}
            <div className="flex items-center mb-8">
              {data.personalInfo.profilePicture ? (
                <img
                  src={data.personalInfo.profilePicture}
                  alt="Profile"
                  className="mr-6"
                  style={{
                    width: "5em",
                    height: "5em",
                    borderRadius: "9999px",
                    objectFit: "cover",
                  }}
                />
              ) : (
                <div
                  className="mr-6 flex items-center justify-center"
                  style={{
                    width: "5em",
                    height: "5em",
                    borderRadius: "9999px",
                    backgroundColor: "#9CA3AF",
                  }}
                >
                  <User
                    style={{ width: "2.5em", height: "2.5em", color: "white" }}
                  />
                </div>
              )}
              <div>
                <h1
                  className="text-black mb-1"
                  style={{
                    ...headerStyle,
                    fontSize: "2.5em",
                    fontWeight: "bold",
                  }}
                >
                  {data.personalInfo.fullName.toUpperCase()}
                </h1>
                <h2
                  className="text-gray-700"
                  style={{ ...headerStyle, fontSize: "1.25em" }}
                >
                  {data.personalInfo.title}
                </h2>
              </div>
            </div>

            {/* Contact Bar */}
            <div className="p-4 mb-8" style={{ backgroundColor: "#F3F4F6" }}>
              <div className="flex justify-between items-center gap-4">
                <div className="flex items-center min-w-0">
                  <Phone
                    className="mr-3"
                    style={{ width: "1em", height: "1em", color: "#4B5563" }}
                  />
                  <span
                    className="text-black"
                    style={{
                      fontSize: "0.875em",
                      whiteSpace: "nowrap",
                      overflow: "hidden",
                      textOverflow: "ellipsis",
                    }}
                  >
                    {data.contact.phone}
                  </span>
                </div>
                <div className="flex items-center min-w-0">
                  <Mail
                    className="mr-3"
                    style={{ width: "1em", height: "1em", color: "#4B5563" }}
                  />
                  <span
                    className="text-black"
                    style={{
                      fontSize: "0.875em",
                      whiteSpace: "nowrap",
                      overflow: "hidden",
                      textOverflow: "ellipsis",
                    }}
                  >
                    {data.contact.email}
                  </span>
                </div>
                <div className="flex items-center min-w-0">
                  <MapPin
                    className="mr-3"
                    style={{ width: "1em", height: "1em", color: "#4B5563" }}
                  />
                  <span
                    className="text-black"
                    style={{
                      fontSize: "0.875em",
                      whiteSpace: "nowrap",
                      overflow: "hidden",
                      textOverflow: "ellipsis",
                    }}
                  >
                    {data.contact.address}
                  </span>
                </div>
              </div>
            </div>

            {/* Objective Section */}
            <div className="bg-white border-t-2 border-gray-300 pt-6 mb-6">
              <h3
                className="uppercase mb-4 tracking-wider text-black"
                style={{ ...headerStyle, fontSize: "1.25em", fontWeight: 700 }}
              >
                OBJECTIVE
              </h3>
              <p
                className="text-gray-700"
                style={{ fontSize: "0.875em", lineHeight: 1.625 }}
              >
                {data.about}
              </p>
            </div>

            {/* Skills & Expertise Section */}
            <div className="p-6 mb-6" style={{ backgroundColor: "#F3F4F6" }}>
              <h3
                className="uppercase mb-4 tracking-wider text-black"
                style={{ ...headerStyle, fontSize: "1.25em", fontWeight: 700 }}
              >
                SKILLS & EXPERTISE
              </h3>
              <div className="grid grid-cols-2 gap-4">
                {data.skills.map((skill) => (
                  <div key={skill.id} className="flex items-center">
                    <div
                      className="mr-3"
                      style={{
                        width: "0.5em",
                        height: "0.5em",
                        backgroundColor: "#111827",
                        borderRadius: "9999px",
                        flexShrink: 0,
                      }}
                    />
                    <span
                      className="text-gray-700"
                      style={{ fontSize: "0.875em" }}
                    >
                      {skill.name}
                    </span>
                  </div>
                ))}
              </div>
            </div>

            {/* Work Experience Section */}
            <div className="bg-white border-t-2 border-gray-300 pt-6 mb-6">
              <h3
                className="uppercase mb-4 tracking-wider text-black"
                style={{ ...headerStyle, fontSize: "1.25em", fontWeight: 700 }}
              >
                WORK EXPERIENCE
              </h3>
              <div className="space-y-6">
                {data.workExperience.map((exp) => (
                  <div
                    key={exp.id}
                    className="border-b border-gray-300 pb-4 last:border-b-0"
                  >
                    <div className="flex justify-between items-start mb-2">
                      <div>
                        <h4
                          className="text-black uppercase"
                          style={{ fontWeight: 700, fontSize: "1.125em" }}
                        >
                          {exp.position}
                        </h4>
                        <p
                          className="text-gray-700"
                          style={{ fontWeight: 600, fontSize: "0.95em" }}
                        >
                          {exp.company}
                        </p>
                      </div>
                      <span
                        className="text-gray-600"
                        style={{ fontSize: "0.75em", fontWeight: 600 }}
                      >
                        {exp.startDate} - {exp.endDate}
                      </span>
                    </div>
                    <p
                      className="text-gray-700"
                      style={{ fontSize: "0.875em", lineHeight: 1.625 }}
                    >
                      {exp.description}
                    </p>
                  </div>
                ))}
              </div>
            </div>

            {/* Educational Background Section */}
            <div className="p-6 mb-6" style={{ backgroundColor: "#F3F4F6" }}>
              <h3
                className="uppercase mb-4 tracking-wider text-black"
                style={{ ...headerStyle, fontSize: "1.25em", fontWeight: 700 }}
              >
                EDUCATIONAL BACKGROUND
              </h3>
              <div className="space-y-4">
                {data.education.map((edu) => (
                  <div
                    key={edu.id}
                    className="border-b border-gray-300 pb-3 last:border-b-0"
                  >
                    <div className="flex justify-between items-start">
                      <div>
                        <h4
                          className="text-black uppercase"
                          style={{ fontWeight: 700, fontSize: "1.125em" }}
                        >
                          {edu.institution}
                        </h4>
                        <p
                          className="text-gray-700"
                          style={{ fontWeight: 600, fontSize: "0.95em" }}
                        >
                          {edu.degree} - {edu.field}
                        </p>
                        {edu.description && (
                          <p
                            className="text-gray-600"
                            style={{ fontSize: "0.75em", marginTop: "0.25em" }}
                          >
                            {edu.description}
                          </p>
                        )}
                      </div>
                      <span
                        className="text-gray-600"
                        style={{ fontSize: "0.75em", fontWeight: 600 }}
                      >
                        {edu.startDate} - {edu.endDate}
                      </span>
                    </div>
                  </div>
                ))}
              </div>
            </div>

            {/* Licenses & Certification Section */}
            {data.certifications && data.certifications.length > 0 && (
              <div className="bg-white border-t-2 border-gray-300 pt-6 mb-6">
                <h3
                  className="uppercase mb-4 tracking-wider text-black"
                  style={{
                    ...headerStyle,
                    fontSize: "1.25em",
                    fontWeight: 700,
                  }}
                >
                  LICENSES & CERTIFICATION
                </h3>
                <div className="space-y-3">
                  {data.certifications.map((cert) => (
                    <div key={cert.id}>
                      <h4 className="text-black" style={{ fontWeight: 700 }}>
                        {cert.title}
                      </h4>
                      <p
                        className="text-gray-600"
                        style={{ fontSize: "0.75em" }}
                      >
                        {cert.date}
                      </p>
                      {cert.description && (
                        <p
                          className="text-gray-700"
                          style={{ fontSize: "0.875em", marginTop: "0.25em" }}
                        >
                          {cert.description}
                        </p>
                      )}
                    </div>
                  ))}
                </div>
              </div>
            )}

            {/* Seminars and Trainings Section */}
            <div className="p-6" style={{ backgroundColor: "#F3F4F6" }}>
              <h3
                className="uppercase mb-4 tracking-wider text-black"
                style={{ ...headerStyle, fontSize: "1.25em", fontWeight: 700 }}
              >
                SEMINARS AND TRAININGS
              </h3>
              <div className="space-y-4">
                <div className="border-b border-gray-300 pb-3">
                  <h4 className="text-black" style={{ fontWeight: 700 }}>
                    Professional Development Workshop
                  </h4>
                  <p className="text-gray-600" style={{ fontSize: "0.75em" }}>
                    2023
                  </p>
                  <p
                    className="text-gray-700"
                    style={{ fontSize: "0.875em", marginTop: "0.25em" }}
                  >
                    Advanced training in industry best practices and modern
                    methodologies.
                  </p>
                </div>
                <div>
                  <h4 className="text-black" style={{ fontWeight: 700 }}>
                    Leadership Skills Seminar
                  </h4>
                  <p className="text-gray-600" style={{ fontSize: "0.75em" }}>
                    2022
                  </p>
                  <p
                    className="text-gray-700"
                    style={{ fontSize: "0.875em", marginTop: "0.25em" }}
                  >
                    Comprehensive leadership development program focusing on
                    team management and strategic thinking.
                  </p>
                </div>
              </div>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
};
