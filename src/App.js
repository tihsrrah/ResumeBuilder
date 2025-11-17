import React, { useState } from 'react';
import { Plus, Trash2, Download } from 'lucide-react';

export default function ResumeBuilder() {
  const [formData, setFormData] = useState({
    name: '',
    phone: '',
    email: '',
    linkedin: '',
    github: '',
    education: [
      { institution: '', location: '', degree: '', duration: '' }
    ],
    projects: [
      { title: '', tech: '', duration: '', bullets: ['', ''] }
    ],
    experience: [
      { company: '', location: '', role: '', duration: '', bullets: ['', ''] }
    ],
    skills: {
      languages: '',
      tools: '',
      libraries: ''
    },
    certifications: [
      { name: '', org: '', date: '', link: '' }
    ],
    extracurriculars: [
      { org: '', role: '', duration: '' }
    ]
  });

  const updateField = (section, index, field, value) => {
    const newData = { ...formData };
    if (index !== undefined) {
      newData[section][index][field] = value;
    } else {
      newData[section][field] = value;
    }
    setFormData(newData);
  };

  const addItem = (section) => {
    const newData = { ...formData };
    const templates = {
      education: { institution: '', location: '', degree: '', duration: '' },
      projects: { title: '', tech: '', duration: '', bullets: ['', ''] },
      experience: { company: '', location: '', role: '', duration: '', bullets: ['', ''] },
      certifications: { name: '', org: '', date: '', link: '' },
      extracurriculars: { org: '', role: '', duration: '' }
    };
    newData[section].push(templates[section]);
    setFormData(newData);
  };

  const removeItem = (section, index) => {
    const newData = { ...formData };
    newData[section].splice(index, 1);
    setFormData(newData);
  };

  const updateBullet = (section, itemIndex, bulletIndex, value) => {
    const newData = { ...formData };
    newData[section][itemIndex].bullets[bulletIndex] = value;
    setFormData(newData);
  };

  const addBullet = (section, itemIndex) => {
    const newData = { ...formData };
    newData[section][itemIndex].bullets.push('');
    setFormData(newData);
  };

  const removeBullet = (section, itemIndex, bulletIndex) => {
    const newData = { ...formData };
    newData[section][itemIndex].bullets.splice(bulletIndex, 1);
    setFormData(newData);
  };

  const generatePDF = () => {
    window.print();
  };

  return (
    <div className="min-h-screen bg-gray-50">
      {/* Form Section */}
      <div className="print:hidden max-w-4xl mx-auto p-6 space-y-6">
        <div className="bg-white rounded-lg shadow-md p-6">
          <div className="flex justify-between items-center mb-6">
            <h1 className="text-3xl font-bold text-gray-800">Resume Builder</h1>
            <button
              onClick={generatePDF}
              className="flex items-center gap-2 bg-blue-600 text-white px-4 py-2 rounded-lg hover:bg-blue-700 transition"
            >
              <Download size={20} />
              Download PDF
            </button>
          </div>

          {/* Contact Info */}
          <section className="mb-6">
            <h2 className="text-xl font-semibold mb-4 text-gray-700">Contact Information</h2>
            <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
              <input
                type="text"
                placeholder="Full Name"
                value={formData.name}
                onChange={(e) => setFormData({ ...formData, name: e.target.value })}
                className="border border-gray-300 rounded px-3 py-2 focus:ring-2 focus:ring-blue-500 outline-none"
              />
              <input
                type="text"
                placeholder="Phone Number"
                value={formData.phone}
                onChange={(e) => setFormData({ ...formData, phone: e.target.value })}
                className="border border-gray-300 rounded px-3 py-2 focus:ring-2 focus:ring-blue-500 outline-none"
              />
              <input
                type="email"
                placeholder="Email"
                value={formData.email}
                onChange={(e) => setFormData({ ...formData, email: e.target.value })}
                className="border border-gray-300 rounded px-3 py-2 focus:ring-2 focus:ring-blue-500 outline-none"
              />
              <input
                type="text"
                placeholder="LinkedIn URL"
                value={formData.linkedin}
                onChange={(e) => setFormData({ ...formData, linkedin: e.target.value })}
                className="border border-gray-300 rounded px-3 py-2 focus:ring-2 focus:ring-blue-500 outline-none"
              />
              <input
                type="text"
                placeholder="GitHub URL"
                value={formData.github}
                onChange={(e) => setFormData({ ...formData, github: e.target.value })}
                className="border border-gray-300 rounded px-3 py-2 focus:ring-2 focus:ring-blue-500 outline-none"
              />
            </div>
          </section>

          {/* Education */}
          <section className="mb-6">
            <div className="flex justify-between items-center mb-4">
              <h2 className="text-xl font-semibold text-gray-700">Education</h2>
              <button onClick={() => addItem('education')} className="text-blue-600 hover:text-blue-700 flex items-center gap-1">
                <Plus size={20} /> Add
              </button>
            </div>
            {formData.education.map((edu, idx) => (
              <div key={idx} className="border border-gray-200 rounded p-4 mb-3 relative">
                {formData.education.length > 1 && (
                  <button onClick={() => removeItem('education', idx)} className="absolute top-2 right-2 text-red-500 hover:text-red-700">
                    <Trash2 size={18} />
                  </button>
                )}
                <div className="grid grid-cols-1 md:grid-cols-2 gap-3">
                  <input
                    type="text"
                    placeholder="Institution Name"
                    value={edu.institution}
                    onChange={(e) => updateField('education', idx, 'institution', e.target.value)}
                    className="border border-gray-300 rounded px-3 py-2 focus:ring-2 focus:ring-blue-500 outline-none"
                  />
                  <input
                    type="text"
                    placeholder="Location"
                    value={edu.location}
                    onChange={(e) => updateField('education', idx, 'location', e.target.value)}
                    className="border border-gray-300 rounded px-3 py-2 focus:ring-2 focus:ring-blue-500 outline-none"
                  />
                  <input
                    type="text"
                    placeholder="Degree / Details"
                    value={edu.degree}
                    onChange={(e) => updateField('education', idx, 'degree', e.target.value)}
                    className="border border-gray-300 rounded px-3 py-2 focus:ring-2 focus:ring-blue-500 outline-none"
                  />
                  <input
                    type="text"
                    placeholder="Duration / Year"
                    value={edu.duration}
                    onChange={(e) => updateField('education', idx, 'duration', e.target.value)}
                    className="border border-gray-300 rounded px-3 py-2 focus:ring-2 focus:ring-blue-500 outline-none"
                  />
                </div>
              </div>
            ))}
          </section>

          {/* Projects */}
          <section className="mb-6">
            <div className="flex justify-between items-center mb-4">
              <h2 className="text-xl font-semibold text-gray-700">Projects</h2>
              <button onClick={() => addItem('projects')} className="text-blue-600 hover:text-blue-700 flex items-center gap-1">
                <Plus size={20} /> Add
              </button>
            </div>
            {formData.projects.map((proj, idx) => (
              <div key={idx} className="border border-gray-200 rounded p-4 mb-3 relative">
                {formData.projects.length > 1 && (
                  <button onClick={() => removeItem('projects', idx)} className="absolute top-2 right-2 text-red-500 hover:text-red-700">
                    <Trash2 size={18} />
                  </button>
                )}
                <div className="grid grid-cols-1 md:grid-cols-2 gap-3 mb-3">
                  <input
                    type="text"
                    placeholder="Project Title"
                    value={proj.title}
                    onChange={(e) => updateField('projects', idx, 'title', e.target.value)}
                    className="border border-gray-300 rounded px-3 py-2 focus:ring-2 focus:ring-blue-500 outline-none"
                  />
                  <input
                    type="text"
                    placeholder="Technologies"
                    value={proj.tech}
                    onChange={(e) => updateField('projects', idx, 'tech', e.target.value)}
                    className="border border-gray-300 rounded px-3 py-2 focus:ring-2 focus:ring-blue-500 outline-none"
                  />
                  <input
                    type="text"
                    placeholder="Duration"
                    value={proj.duration}
                    onChange={(e) => updateField('projects', idx, 'duration', e.target.value)}
                    className="border border-gray-300 rounded px-3 py-2 focus:ring-2 focus:ring-blue-500 outline-none md:col-span-2"
                  />
                </div>
                <div className="space-y-2">
                  {proj.bullets.map((bullet, bIdx) => (
                    <div key={bIdx} className="flex gap-2">
                      <input
                        type="text"
                        placeholder="Description bullet point"
                        value={bullet}
                        onChange={(e) => updateBullet('projects', idx, bIdx, e.target.value)}
                        className="flex-1 border border-gray-300 rounded px-3 py-2 focus:ring-2 focus:ring-blue-500 outline-none"
                      />
                      {proj.bullets.length > 1 && (
                        <button onClick={() => removeBullet('projects', idx, bIdx)} className="text-red-500 hover:text-red-700">
                          <Trash2 size={18} />
                        </button>
                      )}
                    </div>
                  ))}
                  <button onClick={() => addBullet('projects', idx)} className="text-sm text-blue-600 hover:text-blue-700">
                    + Add bullet point
                  </button>
                </div>
              </div>
            ))}
          </section>

          {/* Experience */}
          <section className="mb-6">
            <div className="flex justify-between items-center mb-4">
              <h2 className="text-xl font-semibold text-gray-700">Experience</h2>
              <button onClick={() => addItem('experience')} className="text-blue-600 hover:text-blue-700 flex items-center gap-1">
                <Plus size={20} /> Add
              </button>
            </div>
            {formData.experience.map((exp, idx) => (
              <div key={idx} className="border border-gray-200 rounded p-4 mb-3 relative">
                {formData.experience.length > 1 && (
                  <button onClick={() => removeItem('experience', idx)} className="absolute top-2 right-2 text-red-500 hover:text-red-700">
                    <Trash2 size={18} />
                  </button>
                )}
                <div className="grid grid-cols-1 md:grid-cols-2 gap-3 mb-3">
                  <input
                    type="text"
                    placeholder="Company Name"
                    value={exp.company}
                    onChange={(e) => updateField('experience', idx, 'company', e.target.value)}
                    className="border border-gray-300 rounded px-3 py-2 focus:ring-2 focus:ring-blue-500 outline-none"
                  />
                  <input
                    type="text"
                    placeholder="Location"
                    value={exp.location}
                    onChange={(e) => updateField('experience', idx, 'location', e.target.value)}
                    className="border border-gray-300 rounded px-3 py-2 focus:ring-2 focus:ring-blue-500 outline-none"
                  />
                  <input
                    type="text"
                    placeholder="Role / Position"
                    value={exp.role}
                    onChange={(e) => updateField('experience', idx, 'role', e.target.value)}
                    className="border border-gray-300 rounded px-3 py-2 focus:ring-2 focus:ring-blue-500 outline-none"
                  />
                  <input
                    type="text"
                    placeholder="Duration"
                    value={exp.duration}
                    onChange={(e) => updateField('experience', idx, 'duration', e.target.value)}
                    className="border border-gray-300 rounded px-3 py-2 focus:ring-2 focus:ring-blue-500 outline-none"
                  />
                </div>
                <div className="space-y-2">
                  {exp.bullets.map((bullet, bIdx) => (
                    <div key={bIdx} className="flex gap-2">
                      <input
                        type="text"
                        placeholder="Achievement or responsibility"
                        value={bullet}
                        onChange={(e) => updateBullet('experience', idx, bIdx, e.target.value)}
                        className="flex-1 border border-gray-300 rounded px-3 py-2 focus:ring-2 focus:ring-blue-500 outline-none"
                      />
                      {exp.bullets.length > 1 && (
                        <button onClick={() => removeBullet('experience', idx, bIdx)} className="text-red-500 hover:text-red-700">
                          <Trash2 size={18} />
                        </button>
                      )}
                    </div>
                  ))}
                  <button onClick={() => addBullet('experience', idx)} className="text-sm text-blue-600 hover:text-blue-700">
                    + Add bullet point
                  </button>
                </div>
              </div>
            ))}
          </section>

          {/* Technical Skills */}
          <section className="mb-6">
            <h2 className="text-xl font-semibold mb-4 text-gray-700">Technical Skills</h2>
            <div className="space-y-3">
              <input
                type="text"
                placeholder="Languages (e.g., Java, Python, C++)"
                value={formData.skills.languages}
                onChange={(e) => {
                  const newSkills = { ...formData.skills, languages: e.target.value };
                  setFormData({ ...formData, skills: newSkills });
                }}
                className="w-full border border-gray-300 rounded px-3 py-2 focus:ring-2 focus:ring-blue-500 outline-none"
              />
              <input
                type="text"
                placeholder="Developer Tools (e.g., Git, VS Code)"
                value={formData.skills.tools}
                onChange={(e) => {
                  const newSkills = { ...formData.skills, tools: e.target.value };
                  setFormData({ ...formData, skills: newSkills });
                }}
                className="w-full border border-gray-300 rounded px-3 py-2 focus:ring-2 focus:ring-blue-500 outline-none"
              />
              <input
                type="text"
                placeholder="Libraries (e.g., pandas, NumPy)"
                value={formData.skills.libraries}
                onChange={(e) => {
                  const newSkills = { ...formData.skills, libraries: e.target.value };
                  setFormData({ ...formData, skills: newSkills });
                }}
                className="w-full border border-gray-300 rounded px-3 py-2 focus:ring-2 focus:ring-blue-500 outline-none"
              />
            </div>
          </section>

          {/* Certifications */}
          <section className="mb-6">
            <div className="flex justify-between items-center mb-4">
              <h2 className="text-xl font-semibold text-gray-700">Certifications</h2>
              <button onClick={() => addItem('certifications')} className="text-blue-600 hover:text-blue-700 flex items-center gap-1">
                <Plus size={20} /> Add
              </button>
            </div>
            {formData.certifications.map((cert, idx) => (
              <div key={idx} className="border border-gray-200 rounded p-4 mb-3 relative">
                {formData.certifications.length > 1 && (
                  <button onClick={() => removeItem('certifications', idx)} className="absolute top-2 right-2 text-red-500 hover:text-red-700">
                    <Trash2 size={18} />
                  </button>
                )}
                <div className="grid grid-cols-1 md:grid-cols-2 gap-3">
                  <input
                    type="text"
                    placeholder="Certification Name"
                    value={cert.name}
                    onChange={(e) => updateField('certifications', idx, 'name', e.target.value)}
                    className="border border-gray-300 rounded px-3 py-2 focus:ring-2 focus:ring-blue-500 outline-none"
                  />
                  <input
                    type="text"
                    placeholder="Issuing Organization"
                    value={cert.org}
                    onChange={(e) => updateField('certifications', idx, 'org', e.target.value)}
                    className="border border-gray-300 rounded px-3 py-2 focus:ring-2 focus:ring-blue-500 outline-none"
                  />
                  <input
                    type="text"
                    placeholder="Date Issued"
                    value={cert.date}
                    onChange={(e) => updateField('certifications', idx, 'date', e.target.value)}
                    className="border border-gray-300 rounded px-3 py-2 focus:ring-2 focus:ring-blue-500 outline-none"
                  />
                  <input
                    type="text"
                    placeholder="Certificate Link (optional)"
                    value={cert.link}
                    onChange={(e) => updateField('certifications', idx, 'link', e.target.value)}
                    className="border border-gray-300 rounded px-3 py-2 focus:ring-2 focus:ring-blue-500 outline-none"
                  />
                </div>
              </div>
            ))}
          </section>

          {/* Extracurriculars */}
          <section className="mb-6">
            <div className="flex justify-between items-center mb-4">
              <h2 className="text-xl font-semibold text-gray-700">Extracurriculars</h2>
              <button onClick={() => addItem('extracurriculars')} className="text-blue-600 hover:text-blue-700 flex items-center gap-1">
                <Plus size={20} /> Add
              </button>
            </div>
            {formData.extracurriculars.map((extra, idx) => (
              <div key={idx} className="border border-gray-200 rounded p-4 mb-3 relative">
                {formData.extracurriculars.length > 1 && (
                  <button onClick={() => removeItem('extracurriculars', idx)} className="absolute top-2 right-2 text-red-500 hover:text-red-700">
                    <Trash2 size={18} />
                  </button>
                )}
                <div className="grid grid-cols-1 md:grid-cols-2 gap-3">
                  <input
                    type="text"
                    placeholder="Organization / Club"
                    value={extra.org}
                    onChange={(e) => updateField('extracurriculars', idx, 'org', e.target.value)}
                    className="border border-gray-300 rounded px-3 py-2 focus:ring-2 focus:ring-blue-500 outline-none"
                  />
                  <input
                    type="text"
                    placeholder="Role / Designation"
                    value={extra.role}
                    onChange={(e) => updateField('extracurriculars', idx, 'role', e.target.value)}
                    className="border border-gray-300 rounded px-3 py-2 focus:ring-2 focus:ring-blue-500 outline-none"
                  />
                  <input
                    type="text"
                    placeholder="Duration"
                    value={extra.duration}
                    onChange={(e) => updateField('extracurriculars', idx, 'duration', e.target.value)}
                    className="border border-gray-300 rounded px-3 py-2 focus:ring-2 focus:ring-blue-500 outline-none md:col-span-2"
                  />
                </div>
              </div>
            ))}
          </section>
        </div>
      </div>

      {/* Resume Preview (PDF Output) */}
      <div className="hidden print:block bg-white mx-auto" style={{ 
        fontFamily: 'Times New Roman, serif',
        fontSize: '11pt',
        lineHeight: '1.15',
        maxWidth: '8.5in',
        padding: '0.75in'
      }}>
        {/* Header */}
        <div style={{ textAlign: 'center', marginBottom: '20px' }}>
          <h1 style={{ 
            fontSize: '24pt', 
            fontWeight: 'bold', 
            textTransform: 'uppercase', 
            letterSpacing: '1px',
            marginBottom: '8px',
            lineHeight: '1.2'
          }}>
            {formData.name || 'First Last'}
          </h1>
          <div style={{ fontSize: '10pt', lineHeight: '1.5' }}>
            {formData.phone && <span>{formData.phone}</span>}
            {formData.phone && formData.email && <span> | </span>}
            {formData.email && <a href={`mailto:${formData.email}`} style={{ textDecoration: 'underline', color: 'black' }}>{formData.email}</a>}
            {formData.email && formData.linkedin && <span> | </span>}
            {formData.linkedin && <a href={formData.linkedin} style={{ textDecoration: 'underline', color: 'black' }}>LinkedIn</a>}
            {formData.linkedin && formData.github && <span> | </span>}
            {formData.github && <a href={formData.github} style={{ textDecoration: 'underline', color: 'black' }}>GitHub</a>}
          </div>
        </div>

        {/* Education */}
        {formData.education.some(e => e.institution) && (
          <div style={{ marginBottom: '18px' }}>
            <h2 style={{ 
              fontSize: '12pt', 
              fontWeight: 'bold', 
              textTransform: 'uppercase',
              borderBottom: '1px solid black',
              marginBottom: '8px',
              paddingBottom: '2px',
              letterSpacing: '0.5px'
            }}>Education</h2>
            {formData.education.filter(e => e.institution).map((edu, idx) => (
              <div key={idx} style={{ marginBottom: '10px' }}>
                <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'baseline' }}>
                  <div style={{ fontWeight: 'bold', fontSize: '11pt' }}>{edu.institution}</div>
                  <div style={{ fontStyle: 'italic', fontSize: '11pt' }}>{edu.location}</div>
                </div>
                <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'baseline', fontSize: '10pt' }}>
                  <div style={{ fontStyle: 'italic' }}>{edu.degree}</div>
                  <div style={{ fontStyle: 'italic' }}>{edu.duration}</div>
                </div>
              </div>
            ))}
          </div>
        )}

        {/* Projects */}
        {formData.projects.some(p => p.title) && (
          <div style={{ marginBottom: '18px' }}>
            <h2 style={{ 
              fontSize: '12pt', 
              fontWeight: 'bold', 
              textTransform: 'uppercase',
              borderBottom: '1px solid black',
              marginBottom: '8px',
              paddingBottom: '2px',
              letterSpacing: '0.5px'
            }}>Projects</h2>
            {formData.projects.filter(p => p.title).map((proj, idx) => (
              <div key={idx} style={{ marginBottom: '12px' }}>
                <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'baseline', marginBottom: '4px' }}>
                  <div>
                    <span style={{ fontWeight: 'bold', fontSize: '11pt' }}>{proj.title}</span>
                    {proj.tech && <span style={{ fontStyle: 'italic', fontSize: '10pt' }}> | {proj.tech}</span>}
                  </div>
                  <div style={{ fontSize: '11pt' }}>{proj.duration}</div>
                </div>
                {proj.bullets.filter(b => b).length > 0 && (
                  <ul style={{ marginLeft: '20px', fontSize: '10pt', lineHeight: '1.4' }}>
                    {proj.bullets.filter(b => b).map((bullet, bIdx) => (
                      <li key={bIdx} style={{ marginBottom: '2px' }}>{bullet}</li>
                    ))}
                  </ul>
                )}
              </div>
            ))}
          </div>
        )}

        {/* Experience */}
        {formData.experience.some(e => e.company) && (
          <div style={{ marginBottom: '18px' }}>
            <h2 style={{ 
              fontSize: '12pt', 
              fontWeight: 'bold', 
              textTransform: 'uppercase',
              borderBottom: '1px solid black',
              marginBottom: '8px',
              paddingBottom: '2px',
              letterSpacing: '0.5px'
            }}>Experience</h2>
            {formData.experience.filter(e => e.company).map((exp, idx) => (
              <div key={idx} style={{ marginBottom: '12px' }}>
                <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'baseline' }}>
                  <div style={{ fontWeight: 'bold', fontSize: '11pt' }}>{exp.company}</div>
                  <div style={{ fontStyle: 'italic', fontSize: '11pt' }}>{exp.location}</div>
                </div>
                <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'baseline', fontSize: '10pt', marginBottom: '4px' }}>
                  <div style={{ fontStyle: 'italic' }}>{exp.role}</div>
                  <div style={{ fontStyle: 'italic' }}>{exp.duration}</div>
                </div>
                {exp.bullets.filter(b => b).length > 0 && (
                  <ul style={{ marginLeft: '20px', fontSize: '10pt', lineHeight: '1.4' }}>
                    {exp.bullets.filter(b => b).map((bullet, bIdx) => (
                      <li key={bIdx} style={{ marginBottom: '2px' }}>{bullet}</li>
                    ))}
                  </ul>
                )}
              </div>
            ))}
          </div>
        )}

        {/* Technical Skills */}
        {(formData.skills.languages || formData.skills.tools || formData.skills.libraries) && (
          <div style={{ marginBottom: '18px' }}>
            <h2 style={{ 
              fontSize: '12pt', 
              fontWeight: 'bold', 
              textTransform: 'uppercase',
              borderBottom: '1px solid black',
              marginBottom: '8px',
              paddingBottom: '2px',
              letterSpacing: '0.5px'
            }}>Technical Skills</h2>
            <div style={{ fontSize: '10pt', lineHeight: '1.4' }}>
              {formData.skills.languages && (
                <div style={{ marginBottom: '4px' }}>
                  <span style={{ fontWeight: 'bold' }}>Languages: </span>
                  <span>{formData.skills.languages}</span>
                </div>
              )}
              {formData.skills.tools && (
                <div style={{ marginBottom: '4px' }}>
                  <span style={{ fontWeight: 'bold' }}>Developer Tools: </span>
                  <span>{formData.skills.tools}</span>
                </div>
              )}
              {formData.skills.libraries && (
                <div style={{ marginBottom: '4px' }}>
                  <span style={{ fontWeight: 'bold' }}>Libraries: </span>
                  <span>{formData.skills.libraries}</span>
                </div>
              )}
            </div>
          </div>
        )}

        {/* Certifications */}
        {formData.certifications.some(c => c.name) && (
          <div style={{ marginBottom: '18px' }}>
            <h2 style={{ 
              fontSize: '12pt', 
              fontWeight: 'bold', 
              textTransform: 'uppercase',
              borderBottom: '1px solid black',
              marginBottom: '8px',
              paddingBottom: '2px',
              letterSpacing: '0.5px'
            }}>Certifications</h2>
            {formData.certifications.filter(c => c.name).map((cert, idx) => (
              <div key={idx} style={{ marginBottom: '10px' }}>
                <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'baseline' }}>
                  <div>
                    <span style={{ fontWeight: 'bold', fontSize: '11pt' }}>{cert.name}</span>
                    {cert.org && <span style={{ fontStyle: 'italic', fontSize: '10pt' }}> | {cert.org}</span>}
                  </div>
                  <div style={{ fontSize: '11pt' }}>{cert.date}</div>
                </div>
                {cert.link && (
                  <div style={{ fontSize: '10pt' }}>
                    <span style={{ fontWeight: 'bold' }}>Certificate Link</span>
                    <span> </span>
                    <a href={cert.link} style={{ textDecoration: 'underline', color: 'black' }}>View Certificate</a>
                  </div>
                )}
              </div>
            ))}
          </div>
        )}

        {/* Extracurriculars */}
        {formData.extracurriculars.some(e => e.org) && (
          <div style={{ marginBottom: '18px' }}>
            <h2 style={{ 
              fontSize: '12pt', 
              fontWeight: 'bold', 
              textTransform: 'uppercase',
              borderBottom: '1px solid black',
              marginBottom: '8px',
              paddingBottom: '2px',
              letterSpacing: '0.5px'
            }}>Extracurriculars</h2>
            {formData.extracurriculars.filter(e => e.org).map((extra, idx) => (
              <div key={idx} style={{ marginBottom: '10px' }}>
                <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'baseline' }}>
                  <div>
                    <span style={{ fontWeight: 'bold', fontSize: '11pt' }}>{extra.org}</span>
                    {extra.role && <span style={{ fontStyle: 'italic', fontSize: '10pt' }}> | {extra.role}</span>}
                  </div>
                  <div style={{ fontSize: '11pt' }}>{extra.duration}</div>
                </div>
              </div>
            ))}
          </div>
        )}
      </div>

      <style>{`
        @media print {
          @page {
            margin: 0.5in;
            size: letter;
          }
          body {
            print-color-adjust: exact;
            -webkit-print-color-adjust: exact;
          }
          .print\\:hidden {
            display: none !important;
          }
          .print\\:block {
            display: block !important;
          }
        }
        @page {
          margin: 0.5in;
        }
      `}</style>
    </div>
  );
}