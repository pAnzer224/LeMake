import React from 'react';
import { ResumeData } from '@/types/resume';
import { Phone, Mail, MapPin, User } from 'lucide-react';

interface Template2Props {
  data: ResumeData;
}

export const Template2: React.FC<Template2Props> = ({ data }) => {
  const customization = data.customization || {
    fonts: { header: 'CabinetGrotesk', secondary: 'Satoshi' },
    colors: { primary: '#EC4899', secondary: '#64748b', accent: '#EC4899' },
  };

  const containerStyle = {
    fontFamily: 'Satoshi, sans-serif',
    backgroundColor: `${customization.colors.primary}15`, // 15% opacity
  };

  const headerStyle = {
    fontFamily: 'CabinetGrotesk, sans-serif',
  };

  const sectionHeaderStyle = {
    backgroundColor: customization.colors.primary,
  };

  const accentStyle = {
    color: customization.colors.accent,
  };

  return (
    <div className="resume-container" style={containerStyle}>
      <div className="p-4 sm:p-6 lg:p-8">
        {/* Header with Profile Picture */}
        <div className="text-center mb-8">
          {data.personalInfo.profilePicture ? (
            <img 
              src={data.personalInfo.profilePicture} 
              alt="Profile" 
              className="w-24 h-24 rounded-full object-cover mx-auto mb-4 border-4 border-amber-800"
            />
          ) : (
            <div className="w-24 h-24 rounded-full bg-amber-800 flex items-center justify-center mx-auto mb-4">
              <User className="w-12 h-12 text-white" />
            </div>
          )}
          <h1 
            className="text-4xl font-bold text-black mb-2"
            style={headerStyle}
          >
            {data.personalInfo.fullName.toUpperCase()}
          </h1>
          <h2 
            className="text-xl text-gray-700"
            style={headerStyle}
          >
            {data.personalInfo.title.toUpperCase()}
          </h2>
        </div>

        <div className="flex flex-col lg:flex-row gap-4 lg:gap-6">
          {/* Left Column */}
          <div className="w-full lg:w-1/3 space-y-4 lg:space-y-6">
            {/* Contact Section */}
            <div>
              <div className="bg-amber-800 text-white p-3 mb-3">
                <h3 className="text-sm font-bold uppercase tracking-wider">CONTACT</h3>
              </div>
              <div className="bg-white p-4 space-y-3">
                <div className="flex items-center">
                  <Phone className="w-4 h-4 mr-3 text-amber-800" />
                  <span className="text-sm text-black">{data.contact.phone}</span>
                </div>
                <div className="flex items-center">
                  <Mail className="w-4 h-4 mr-3 text-amber-800" />
                  <span className="text-sm text-black">{data.contact.email}</span>
                </div>
                <div className="flex items-center">
                  <MapPin className="w-4 h-4 mr-3 text-amber-800" />
                  <span className="text-sm text-black">{data.contact.address}</span>
                </div>
              </div>
            </div>

            {/* Education Section */}
            <div>
              <div className="bg-amber-800 text-white p-3 mb-3">
                <h3 className="text-sm font-bold uppercase tracking-wider">EDUCATION</h3>
              </div>
              <div className="bg-white p-4 space-y-4">
                {data.education.map((edu) => (
                  <div key={edu.id}>
                    <h4 className="font-bold text-sm text-black uppercase">{edu.degree}</h4>
                    <p className="text-xs text-gray-600 mb-1">{edu.institution}</p>
                    <p className="text-xs text-gray-600">{edu.startDate} - {edu.endDate}</p>
                    {edu.description && (
                      <p className="text-xs text-gray-700 mt-2">{edu.description}</p>
                    )}
                  </div>
                ))}
              </div>
            </div>

            {/* Skills Section */}
            <div>
              <div className="bg-amber-800 text-white p-3 mb-3">
                <h3 className="text-sm font-bold uppercase tracking-wider">SKILLS</h3>
              </div>
              <div className="bg-white p-4">
                <div className="space-y-2">
                  {data.skills.map((skill) => (
                    <div key={skill.id} className="flex items-center">
                      <div className="w-2 h-2 bg-amber-800 rounded-full mr-3"></div>
                      <span className="text-sm text-black">{skill.name}</span>
                    </div>
                  ))}
                </div>
              </div>
            </div>

            {/* References Section */}
            <div>
              <div className="bg-amber-800 text-white p-3 mb-3">
                <h3 className="text-sm font-bold uppercase tracking-wider">REFERENCES</h3>
              </div>
              <div className="bg-white p-4">
                <p className="text-sm text-black">
                  {data.references || "To be provided upon request."}
                </p>
              </div>
            </div>
          </div>

          {/* Right Column */}
          <div className="w-full lg:w-2/3 space-y-4 lg:space-y-6">
            {/* About Me Section */}
            <div>
              <h3 className="text-xl font-bold uppercase mb-4 tracking-wider text-black">ABOUT ME</h3>
              <div className="bg-white p-6">
                <p className="text-gray-700 leading-relaxed">
                  {data.about}
                </p>
              </div>
            </div>

            {/* Work Experience Section */}
            <div>
              <h3 className="text-xl font-bold uppercase mb-4 tracking-wider text-black">WORK EXPERIENCE</h3>
              <div className="bg-white p-6 space-y-6">
                {data.workExperience.map((exp) => (
                  <div key={exp.id} className="border-b border-gray-200 pb-4 last:border-b-0">
                    <div className="mb-3">
                      <h4 className="font-bold text-lg text-black uppercase">{exp.position}</h4>
                      <h5 className="font-semibold text-amber-800">{exp.company}</h5>
                      <p className="text-sm text-gray-600">
                        {exp.startDate} - {exp.endDate}
                      </p>
                    </div>
                    <div className="text-gray-700 leading-relaxed">
                      {exp.description.split('\n').map((line, index) => (
                        <p key={index} className="mb-2">{line}</p>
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
  );
};
