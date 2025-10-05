import React from "react";
import { ResumeData } from "@/types/resume";
import { Phone, Mail, MapPin, User } from "lucide-react";

interface Template1Props {
  data: ResumeData;
}

export const Template1: React.FC<Template1Props> = ({ data }) => {
  const customization = data.customization || {
    fonts: {
      header: "CabinetGrotesk, sans-serif",
      secondary: "Satoshi, sans-serif",
    },
    colors: { primary: "#EC4899", secondary: "#64748b", accent: "#EC4899" },
  };

  const containerStyle: React.CSSProperties = {
    fontFamily: customization.fonts?.secondary || "Satoshi, sans-serif",
  };

  const headerStyle: React.CSSProperties = {
    fontFamily: customization.fonts?.header || "CabinetGrotesk, sans-serif",
  };

  const sidebarStyle = {
    backgroundColor: customization.colors.primary,
  };

  const accentStyle = {
    color: customization.colors.accent,
  };

  return (
    <div
      className="resume-container bg-white w-full h-full"
      style={containerStyle}
    >
      <div
        className="w-full h-full flex"
        style={{
          fontSize: "clamp(3.5px, 2.5vw, 16px)",
          minHeight: "100%",
        }}
      >
        {/* Left Sidebar */}
        <div
          className="text-white flex flex-col"
          style={{
            ...sidebarStyle,
            width: "33.333%",
            margin: 0,
            padding: "1.5em",
            boxSizing: "border-box",
            height: "auto",
          }}
        >
          {/* Profile Picture */}
          {data.personalInfo.profilePicture ? (
            <div
              className="flex justify-center"
              style={{ marginBottom: "1.5em" }}
            >
              <img
                src={data.personalInfo.profilePicture}
                alt="Profile"
                style={{
                  width: "6em",
                  height: "6em",
                  borderRadius: "50%",
                  objectFit: "cover",
                  border: "0.25em solid white",
                }}
              />
            </div>
          ) : (
            <div
              className="flex justify-center"
              style={{ marginBottom: "1.5em" }}
            >
              <div
                style={{
                  width: "6em",
                  height: "6em",
                  borderRadius: "50%",
                  backgroundColor: "white",
                  display: "flex",
                  alignItems: "center",
                  justifyContent: "center",
                }}
              >
                <User
                  style={{ width: "3em", height: "3em", color: "#1e3a8a" }}
                />
              </div>
            </div>
          )}

          {/* Contact Section */}
          <div style={{ marginBottom: "2em" }}>
            <h3
              style={{
                fontSize: "1.125em",
                fontWeight: "bold",
                textTransform: "uppercase",
                marginBottom: "1em",
                letterSpacing: "0.05em",
              }}
            >
              MY CONTACT
            </h3>
            <div
              style={{
                display: "flex",
                flexDirection: "column",
                gap: "0.75em",
              }}
            >
              <div style={{ display: "flex", alignItems: "flex-start" }}>
                <Phone
                  style={{
                    width: "1em",
                    height: "1em",
                    marginRight: "0.75em",
                    marginTop: "0.125em",
                    flexShrink: 0,
                  }}
                />
                <span style={{ fontSize: "0.875em", wordBreak: "break-word" }}>
                  {data.contact.phone}
                </span>
              </div>
              <div style={{ display: "flex", alignItems: "flex-start" }}>
                <Mail
                  style={{
                    width: "1em",
                    height: "1em",
                    marginRight: "0.75em",
                    marginTop: "0.125em",
                    flexShrink: 0,
                  }}
                />
                <span style={{ fontSize: "0.875em", wordBreak: "break-word" }}>
                  {data.contact.email}
                </span>
              </div>
              <div style={{ display: "flex", alignItems: "flex-start" }}>
                <MapPin
                  style={{
                    width: "1em",
                    height: "1em",
                    marginRight: "0.75em",
                    marginTop: "0.125em",
                    flexShrink: 0,
                  }}
                />
                <span style={{ fontSize: "0.875em", wordBreak: "break-word" }}>
                  {data.contact.address}
                </span>
              </div>
            </div>
          </div>

          {/* Skills Section */}
          <div style={{ marginBottom: "2em" }}>
            <h3
              style={{
                fontSize: "1.125em",
                fontWeight: "bold",
                textTransform: "uppercase",
                marginBottom: "1em",
                letterSpacing: "0.05em",
              }}
            >
              SKILLS
            </h3>
            <div
              style={{
                display: "flex",
                flexDirection: "column",
                gap: "0.5em",
              }}
            >
              {data.skills.map((skill) => (
                <div
                  key={skill.id}
                  style={{ display: "flex", alignItems: "flex-start" }}
                >
                  <div
                    style={{
                      width: "0.5em",
                      height: "0.5em",
                      backgroundColor: "white",
                      borderRadius: "50%",
                      marginRight: "0.75em",
                      marginTop: "0.375em",
                      flexShrink: 0,
                    }}
                  ></div>
                  <span
                    style={{ fontSize: "0.875em", wordBreak: "break-word" }}
                  >
                    {skill.name}
                  </span>
                </div>
              ))}
            </div>
          </div>

          {/* References Section */}
          <div style={{ marginTop: "auto" }}>
            <h3
              style={{
                fontSize: "1.125em",
                fontWeight: "bold",
                textTransform: "uppercase",
                marginBottom: "1em",
                letterSpacing: "0.05em",
              }}
            >
              REFERENCES
            </h3>
            <p style={{ fontSize: "0.875em", lineHeight: "1.5" }}>
              {data.references || "To be provided upon request."}
            </p>
          </div>
        </div>

        {/* Main Content Area */}
        <div
          className="flex flex-col"
          style={{
            width: "66.667%",
            margin: 0,
            padding: "1.5em",
            boxSizing: "border-box",
            height: "auto",
          }}
        >
          {/* Header */}
          <div style={{ marginBottom: "2em" }}>
            <h1
              style={{
                ...headerStyle,
                fontSize: "2.5em",
                fontWeight: "bold",
                color: "black",
                marginBottom: "0.5em",
                lineHeight: "1.2",
              }}
            >
              {data.personalInfo.fullName.toUpperCase()}
            </h1>
            <h2
              style={{
                ...headerStyle,
                fontSize: "1.25em",
                color: "#374151",
                lineHeight: "1.3",
              }}
            >
              {data.personalInfo.title.toUpperCase()}
            </h2>
          </div>

          {/* About Section */}
          <div style={{ marginBottom: "2em" }}>
            <h3
              style={{
                ...headerStyle,
                fontSize: "1.25em",
                fontWeight: "bold",
                textTransform: "uppercase",
                marginBottom: "1em",
                letterSpacing: "0.05em",
                color: "black",
              }}
            >
              ABOUT MYSELF
            </h3>
            <p
              style={{
                fontSize: "0.875em",
                color: "#374151",
                lineHeight: "1.625",
              }}
            >
              {data.about}
            </p>
          </div>

          {/* Experience Section */}
          <div style={{ marginBottom: "2em" }}>
            <h3
              style={{
                ...headerStyle,
                fontSize: "1.25em",
                fontWeight: "bold",
                textTransform: "uppercase",
                marginBottom: "1em",
                letterSpacing: "0.05em",
                color: "black",
              }}
            >
              EXPERIENCE
            </h3>
            <div
              style={{
                display: "flex",
                flexDirection: "column",
                gap: "1.5em",
              }}
            >
              {data.workExperience.map((exp) => (
                <div key={exp.id}>
                  <div style={{ marginBottom: "0.5em" }}>
                    <h4
                      style={{
                        ...headerStyle,
                        fontWeight: "bold",
                        fontSize: "1.125em",
                        color: "black",
                        lineHeight: "1.3",
                      }}
                    >
                      {exp.company}
                    </h4>
                    <h5
                      style={{
                        ...accentStyle,
                        fontWeight: "600",
                        lineHeight: "1.3",
                      }}
                    >
                      {exp.position}
                    </h5>
                    <p
                      style={{
                        fontSize: "0.875em",
                        color: "#4B5563",
                        lineHeight: "1.3",
                      }}
                    >
                      {exp.startDate} - {exp.endDate}
                    </p>
                  </div>
                  <p
                    style={{
                      fontSize: "0.875em",
                      color: "#374151",
                      lineHeight: "1.625",
                    }}
                  >
                    {exp.description}
                  </p>
                </div>
              ))}
            </div>
          </div>

          {/* Education Section */}
          <div>
            <h3
              style={{
                ...headerStyle,
                fontSize: "1.25em",
                fontWeight: "bold",
                textTransform: "uppercase",
                marginBottom: "1em",
                letterSpacing: "0.05em",
                color: "black",
              }}
            >
              EDUCATION
            </h3>
            <div
              style={{ display: "flex", flexDirection: "column", gap: "1em" }}
            >
              {data.education.map((edu) => (
                <div key={edu.id}>
                  <div style={{ marginBottom: "0.5em" }}>
                    <h4
                      style={{
                        ...headerStyle,
                        fontWeight: "bold",
                        fontSize: "1.125em",
                        color: "black",
                        lineHeight: "1.3",
                      }}
                    >
                      {edu.institution}
                    </h4>
                    <h5
                      style={{
                        ...accentStyle,
                        fontWeight: "600",
                        lineHeight: "1.3",
                      }}
                    >
                      {edu.degree} - {edu.field}
                    </h5>
                    <p
                      style={{
                        fontSize: "0.875em",
                        color: "#4B5563",
                        lineHeight: "1.3",
                      }}
                    >
                      {edu.startDate} - {edu.endDate}
                    </p>
                  </div>
                  {edu.description && (
                    <p
                      style={{
                        fontSize: "0.875em",
                        color: "#374151",
                        lineHeight: "1.625",
                      }}
                    >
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
