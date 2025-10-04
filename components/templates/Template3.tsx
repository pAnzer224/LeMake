import React from 'react';
import { ResumeData } from '@/types/resume';
import { Phone, Mail, MapPin, User } from 'lucide-react';

interface Template3Props {
  data: ResumeData;
}

export const Template3: React.FC<Template3Props> = ({ data }) => {
  const customization = data.customization || {
    fonts: { header: 'CabinetGrotesk', secondary: 'Satoshi' },
    colors: { primary: '#EC4899', secondary: '#9ca3af', accent: '#EC4899' },
  };

  const containerStyle = {
    fontFamily: 'Satoshi, sans-serif',
  };

  const headerStyle = {
    fontFamily: 'CabinetGrotesk, sans-serif',
  };

  const sectionHeaderStyle = {
    backgroundColor: `${customization.colors.primary}20`, // 20% opacity
  };

  const accentStyle = {
    color: customization.colors.accent,
  };

  return (
    <div className="resume-container bg-white" style={containerStyle}>
      <div className="p-4 sm:p-6 lg:p-8">
        {/* Header */}
        <div className="flex items-center mb-8">
          {data.personalInfo.profilePicture ? (
            <img 
              src={data.personalInfo.profilePicture} 
              alt="Profile" 
              className="w-20 h-20 rounded-full object-cover mr-6"
            />
          ) : (
            <div className="w-20 h-20 rounded-full bg-gray-400 flex items-center justify-center mr-6">
              <User className="w-10 h-10 text-white" />
            </div>
          )}
          <div>
            <h1 
              className="text-4xl font-bold text-black mb-1"
              style={headerStyle}
            >
              {data.personalInfo.fullName.toUpperCase()}
            </h1>
            <h2 
              className="text-xl text-gray-700"
              style={headerStyle}
            >
              {data.personalInfo.title}
            </h2>
          </div>
        </div>

        {/* Contact Bar */}
        <div className="bg-gray-100 p-4 mb-8">
          <div className="flex justify-between items-center">
            <div className="flex items-center">
              <Phone className="w-4 h-4 mr-3 text-gray-600" />
              <span className="text-sm text-black">{data.contact.phone}</span>
            </div>
            <div className="flex items-center">
              <Mail className="w-4 h-4 mr-3 text-gray-600" />
              <span className="text-sm text-black">{data.contact.email}</span>
            </div>
            <div className="flex items-center">
              <MapPin className="w-4 h-4 mr-3 text-gray-600" />
              <span className="text-sm text-black">{data.contact.address}</span>
            </div>
          </div>
        </div>

        {/* Objective Section */}
        <div className="bg-white border-t-2 border-gray-300 pt-6 mb-6">
          <h3 className="text-xl font-bold uppercase mb-4 tracking-wider text-black">OBJECTIVE</h3>
          <p className="text-gray-700 leading-relaxed">
            {data.about}
          </p>
        </div>

        {/* Skills & Expertise Section */}
        <div className="bg-gray-100 p-6 mb-6">
          <h3 className="text-xl font-bold uppercase mb-4 tracking-wider text-black">SKILLS & EXPERTISE</h3>
          <div className="grid grid-cols-2 gap-4">
            {data.skills.map((skill) => (
              <div key={skill.id} className="flex items-center">
                <div className="w-2 h-2 bg-black rounded-full mr-3"></div>
                <span className="text-gray-700">{skill.name}</span>
              </div>
            ))}
          </div>
        </div>

        {/* Work Experience Section */}
        <div className="bg-white border-t-2 border-gray-300 pt-6 mb-6">
          <h3 className="text-xl font-bold uppercase mb-4 tracking-wider text-black">WORK EXPERIENCE</h3>
          <div className="space-y-6">
            {data.workExperience.map((exp) => (
              <div key={exp.id} className="border-b border-gray-300 pb-4 last:border-b-0">
                <div className="flex justify-between items-start mb-2">
                  <div>
                    <h4 className="font-bold text-lg text-black uppercase">{exp.position}</h4>
                    <p className="text-gray-700 font-medium">{exp.company}</p>
                  </div>
                  <span className="text-sm text-gray-600 font-medium">
                    {exp.startDate} - {exp.endDate}
                  </span>
                </div>
                <p className="text-gray-700 leading-relaxed">
                  {exp.description}
                </p>
              </div>
            ))}
          </div>
        </div>

        {/* Educational Background Section */}
        <div className="bg-gray-100 p-6 mb-6">
          <h3 className="text-xl font-bold uppercase mb-4 tracking-wider text-black">EDUCATIONAL BACKGROUND</h3>
          <div className="space-y-4">
            {data.education.map((edu) => (
              <div key={edu.id} className="border-b border-gray-300 pb-3 last:border-b-0">
                <div className="flex justify-between items-start">
                  <div>
                    <h4 className="font-bold text-lg text-black uppercase">{edu.institution}</h4>
                    <p className="text-gray-700 font-medium">{edu.degree} - {edu.field}</p>
                    {edu.description && (
                      <p className="text-gray-600 text-sm mt-1">{edu.description}</p>
                    )}
                  </div>
                  <span className="text-sm text-gray-600 font-medium">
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
            <h3 className="text-xl font-bold uppercase mb-4 tracking-wider text-black">LICENSES & CERTIFICATION</h3>
            <div className="space-y-3">
              {data.certifications.map((cert) => (
                <div key={cert.id}>
                  <h4 className="font-bold text-black">{cert.title}</h4>
                  <p className="text-gray-600 text-sm">{cert.date}</p>
                  {cert.description && (
                    <p className="text-gray-700 text-sm mt-1">{cert.description}</p>
                  )}
                </div>
              ))}
            </div>
          </div>
        )}

        {/* Seminars and Trainings Section */}
        <div className="bg-gray-100 p-6">
          <h3 className="text-xl font-bold uppercase mb-4 tracking-wider text-black">SEMINARS AND TRAININGS</h3>
          <div className="space-y-4">
            <div className="border-b border-gray-300 pb-3">
              <h4 className="font-bold text-black">Professional Development Workshop</h4>
              <p className="text-gray-600 text-sm">2023</p>
              <p className="text-gray-700 text-sm mt-1">
                Advanced training in industry best practices and modern methodologies.
              </p>
            </div>
            <div>
              <h4 className="font-bold text-black">Leadership Skills Seminar</h4>
              <p className="text-gray-600 text-sm">2022</p>
              <p className="text-gray-700 text-sm mt-1">
                Comprehensive leadership development program focusing on team management and strategic thinking.
              </p>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
};
