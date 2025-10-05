import React from "react";
import { ResumeData } from "@/types/resume";
import { Phone, Mail, MapPin, User } from "lucide-react";

interface Template2Props {
  data: ResumeData;
}

export const Template2: React.FC<Template2Props> = ({ data }) => {
  const customization = data.customization || {
    fonts: {
      header: "CabinetGrotesk, sans-serif",
      secondary: "Satoshi, sans-serif",
    },
    colors: { primary: "#EC4899", secondary: "#64748b", accent: "#EC4899" },
  };

  const containerStyle: React.CSSProperties = {
    fontFamily: customization.fonts?.secondary || "Satoshi, sans-serif",
    backgroundColor: `${customization.colors?.primary || "#EC4899"}15`, // 15% opacity
  };

  const headerStyle: React.CSSProperties = {
    fontFamily: customization.fonts?.header || "CabinetGrotesk, sans-serif",
  };

  const primaryColor = customization.colors?.primary || "#EC4899";

  return (
    <div className="resume-container w-full" style={containerStyle}>
      <div
        className="w-full mx-auto"
        style={{ aspectRatio: "8.5/11", maxWidth: "850px" }}
      >
        <div
          className="h-full"
          style={{ fontSize: "clamp(3.5px, 2.5vw, 16px)" }}
        >
          <div className="p-4 sm:p-6 lg:p-8 h-full">
            {/* Header with Profile Picture */}
            <div className="text-center mb-8">
              {data.personalInfo.profilePicture ? (
                <img
                  src={data.personalInfo.profilePicture}
                  alt="Profile"
                  className="mx-auto mb-4"
                  style={{
                    width: "6em",
                    height: "6em",
                    borderRadius: "9999px",
                    objectFit: "cover",
                    border: `0.25em solid ${primaryColor}`,
                  }}
                />
              ) : (
                <div
                  className="mx-auto mb-4 flex items-center justify-center"
                  style={{
                    width: "6em",
                    height: "6em",
                    borderRadius: "9999px",
                    backgroundColor: "#92400e",
                  }}
                >
                  <User
                    style={{ width: "3em", height: "3em", color: "white" }}
                  />
                </div>
              )}
              <h1
                className="text-black mb-2"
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
                {data.personalInfo.title.toUpperCase()}
              </h2>
            </div>

            <div className="flex flex-col lg:flex-row gap-4 lg:gap-6">
              {/* Left Column */}
              <div className="w-full lg:w-1/3 space-y-4 lg:space-y-6">
                {/* Contact Section */}
                <div>
                  <div
                    className="text-white mb-3"
                    style={{ backgroundColor: "#92400e", padding: "0.75em" }}
                  >
                    <h3
                      className="uppercase tracking-wider"
                      style={{ fontSize: "0.875em", fontWeight: 700 }}
                    >
                      CONTACT
                    </h3>
                  </div>
                  <div className="bg-white" style={{ padding: "1em" }}>
                    <div
                      className="flex items-center"
                      style={{ marginBottom: "0.75em" }}
                    >
                      <Phone
                        className="mr-3"
                        style={{
                          width: "1em",
                          height: "1em",
                          color: "#92400e",
                        }}
                      />
                      <span
                        className="text-black"
                        style={{ fontSize: "0.875em" }}
                      >
                        {data.contact.phone}
                      </span>
                    </div>
                    <div
                      className="flex items-center"
                      style={{ marginBottom: "0.75em" }}
                    >
                      <Mail
                        className="mr-3"
                        style={{
                          width: "1em",
                          height: "1em",
                          color: "#92400e",
                        }}
                      />
                      <span
                        className="text-black"
                        style={{ fontSize: "0.875em" }}
                      >
                        {data.contact.email}
                      </span>
                    </div>
                    <div className="flex items-center">
                      <MapPin
                        className="mr-3"
                        style={{
                          width: "1em",
                          height: "1em",
                          color: "#92400e",
                        }}
                      />
                      <span
                        className="text-black"
                        style={{ fontSize: "0.875em" }}
                      >
                        {data.contact.address}
                      </span>
                    </div>
                  </div>
                </div>

                {/* Education Section */}
                <div>
                  <div
                    className="text-white mb-3"
                    style={{ backgroundColor: "#92400e", padding: "0.75em" }}
                  >
                    <h3
                      className="uppercase tracking-wider"
                      style={{ fontSize: "0.875em", fontWeight: 700 }}
                    >
                      EDUCATION
                    </h3>
                  </div>
                  <div className="bg-white" style={{ padding: "1em" }}>
                    <div className="space-y-3">
                      {data.education.map((edu) => (
                        <div key={edu.id}>
                          <h4
                            className="text-black uppercase"
                            style={{ fontSize: "0.875em", fontWeight: 700 }}
                          >
                            {edu.degree}
                          </h4>
                          <p
                            className="text-gray-600"
                            style={{
                              fontSize: "0.75em",
                              marginBottom: "0.25em",
                            }}
                          >
                            {edu.institution}
                          </p>
                          <p
                            className="text-gray-600"
                            style={{ fontSize: "0.75em" }}
                          >
                            {edu.startDate} - {edu.endDate}
                          </p>
                          {edu.description && (
                            <p
                              className="text-gray-700"
                              style={{ fontSize: "0.75em", marginTop: "0.5em" }}
                            >
                              {edu.description}
                            </p>
                          )}
                        </div>
                      ))}
                    </div>
                  </div>
                </div>

                {/* Skills Section */}
                <div>
                  <div
                    className="text-white mb-3"
                    style={{ backgroundColor: "#92400e", padding: "0.75em" }}
                  >
                    <h3
                      className="uppercase tracking-wider"
                      style={{ fontSize: "0.875em", fontWeight: 700 }}
                    >
                      SKILLS
                    </h3>
                  </div>
                  <div className="bg-white" style={{ padding: "1em" }}>
                    <div className="space-y-2">
                      {data.skills.map((skill) => (
                        <div key={skill.id} className="flex items-center">
                          <div
                            style={{
                              width: "0.5em",
                              height: "0.5em",
                              backgroundColor: "#92400e",
                              borderRadius: "9999px",
                              marginRight: "0.75em",
                            }}
                          />
                          <span
                            className="text-black"
                            style={{ fontSize: "0.875em" }}
                          >
                            {skill.name}
                          </span>
                        </div>
                      ))}
                    </div>
                  </div>
                </div>

                {/* References Section */}
                <div>
                  <div
                    className="text-white mb-3"
                    style={{ backgroundColor: "#92400e", padding: "0.75em" }}
                  >
                    <h3
                      className="uppercase tracking-wider"
                      style={{ fontSize: "0.875em", fontWeight: 700 }}
                    >
                      REFERENCES
                    </h3>
                  </div>
                  <div className="bg-white" style={{ padding: "1em" }}>
                    <p className="text-black" style={{ fontSize: "0.875em" }}>
                      {data.references || "To be provided upon request."}
                    </p>
                  </div>
                </div>
              </div>

              {/* Right Column */}
              <div className="w-full lg:w-2/3 space-y-4 lg:space-y-6">
                {/* About Me Section */}
                <div>
                  <h3
                    className="uppercase mb-4 tracking-wider text-black"
                    style={{
                      ...headerStyle,
                      fontSize: "1.25em",
                      fontWeight: 700,
                    }}
                  >
                    ABOUT ME
                  </h3>
                  <div className="bg-white" style={{ padding: "1.5em" }}>
                    <p
                      className="text-gray-700"
                      style={{ fontSize: "0.875em", lineHeight: 1.625 }}
                    >
                      {data.about}
                    </p>
                  </div>
                </div>

                {/* Work Experience Section */}
                <div>
                  <h3
                    className="uppercase mb-4 tracking-wider text-black"
                    style={{
                      ...headerStyle,
                      fontSize: "1.25em",
                      fontWeight: 700,
                    }}
                  >
                    WORK EXPERIENCE
                  </h3>
                  <div className="bg-white" style={{ padding: "1.5em" }}>
                    <div className="space-y-6">
                      {data.workExperience.map((exp) => (
                        <div
                          key={exp.id}
                          className="border-b border-gray-200 pb-4 last:border-b-0"
                        >
                          <div className="mb-3">
                            <h4
                              className="text-black uppercase"
                              style={{
                                ...headerStyle,
                                fontWeight: 700,
                                fontSize: "1.125em",
                              }}
                            >
                              {exp.position}
                            </h4>
                            <h5 style={{ color: "#92400e", fontWeight: 600 }}>
                              {exp.company}
                            </h5>
                            <p
                              className="text-gray-600"
                              style={{ fontSize: "0.875em" }}
                            >
                              {exp.startDate} - {exp.endDate}
                            </p>
                          </div>
                          <div
                            className="text-gray-700"
                            style={{ fontSize: "0.875em", lineHeight: 1.625 }}
                          >
                            {exp.description.split("\n").map((line, index) => (
                              <p key={index} className="mb-2">
                                {line}
                              </p>
                            ))}
                          </div>
                        </div>
                      ))}
                    </div>
                  </div>
                </div>
              </div>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
};
