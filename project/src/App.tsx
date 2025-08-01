import React, { useState } from 'react';
import { FileText, Download, Eye } from 'lucide-react';
import { PersonalInfoForm } from './components/PersonalInfoForm';
import { ExperienceForm } from './components/ExperienceForm';
import { EducationForm } from './components/EducationForm';
import { SkillsForm } from './components/SkillsForm';
import { ResumePreview } from './components/ResumePreview';
import { ResumeData } from './types/resume';

function App() {
  const [activeTab, setActiveTab] = useState('personal');
  const [showPreview, setShowPreview] = useState(false);
  
  const [resumeData, setResumeData] = useState<ResumeData>({
    personalInfo: {
      fullName: '',
      email: '',
      phone: '',
      location: '',
      summary: '',
      linkedIn: '',
      website: ''
    },
    education: [],
    experience: [],
    skills: []
  });

  const tabs = [
    { id: 'personal', label: 'Personal', icon: '👤' },
    { id: 'experience', label: 'Experience', icon: '💼' },
    { id: 'education', label: 'Education', icon: '🎓' },
    { id: 'skills', label: 'Skills', icon: '⚡' }
  ];

  const updatePersonalInfo = (personalInfo: typeof resumeData.personalInfo) => {
    setResumeData(prev => ({ ...prev, personalInfo }));
  };

  const updateExperience = (experience: typeof resumeData.experience) => {
    setResumeData(prev => ({ ...prev, experience }));
  };

  const updateEducation = (education: typeof resumeData.education) => {
    setResumeData(prev => ({ ...prev, education }));
  };

  const updateSkills = (skills: typeof resumeData.skills) => {
    setResumeData(prev => ({ ...prev, skills }));
  };

  return (
    <div className="min-h-screen bg-gray-50">
      {/* Header */}
      <header className="bg-white shadow-sm border-b border-gray-200">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="flex items-center justify-between h-16">
            <div className="flex items-center gap-3">
              <div className="w-10 h-10 bg-blue-600 rounded-lg flex items-center justify-center">
                <FileText className="text-white" size={24} />
              </div>
              <div>
                <h1 className="text-xl font-bold text-gray-900">Resume Builder</h1>
                <p className="text-sm text-gray-600">Create your professional resume</p>
              </div>
            </div>
            
            <div className="flex items-center gap-3">
              <button
                onClick={() => setShowPreview(!showPreview)}
                className={`lg:hidden flex items-center gap-2 px-4 py-2 rounded-lg transition-colors ${
                  showPreview 
                    ? 'bg-blue-600 text-white' 
                    : 'bg-gray-100 text-gray-700 hover:bg-gray-200'
                }`}
              >
                <Eye size={16} />
                {showPreview ? 'Hide Preview' : 'Show Preview'}
              </button>
              
              <button className="flex items-center gap-2 px-4 py-2 bg-green-600 text-white rounded-lg hover:bg-green-700 transition-colors">
                <Download size={16} />
                Download PDF
              </button>
            </div>
          </div>
        </div>
      </header>

      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-8">
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-8">
          {/* Form Section */}
          <div className={`space-y-6 ${showPreview ? 'hidden lg:block' : ''}`}>
            {/* Tab Navigation */}
            <div className="bg-white rounded-lg shadow-sm border border-gray-200 p-2">
              <div className="grid grid-cols-2 md:grid-cols-4 gap-2">
                {tabs.map((tab) => (
                  <button
                    key={tab.id}
                    onClick={() => setActiveTab(tab.id)}
                    className={`flex items-center justify-center gap-2 px-4 py-3 rounded-md text-sm font-medium transition-colors ${
                      activeTab === tab.id
                        ? 'bg-blue-600 text-white shadow-sm'
                        : 'text-gray-700 hover:bg-gray-100'
                    }`}
                  >
                    <span>{tab.icon}</span>
                    {tab.label}
                  </button>
                ))}
              </div>
            </div>

            {/* Form Content */}
            <div className="min-h-96">
              {activeTab === 'personal' && (
                <PersonalInfoForm
                  data={resumeData.personalInfo}
                  onChange={updatePersonalInfo}
                />
              )}
              {activeTab === 'experience' && (
                <ExperienceForm
                  data={resumeData.experience}
                  onChange={updateExperience}
                />
              )}
              {activeTab === 'education' && (
                <EducationForm
                  data={resumeData.education}
                  onChange={updateEducation}
                />
              )}
              {activeTab === 'skills' && (
                <SkillsForm
                  data={resumeData.skills}
                  onChange={updateSkills}
                />
              )}
            </div>
          </div>

          {/* Preview Section */}
          <div className={`${showPreview ? '' : 'hidden lg:block'}`}>
            <div className="sticky top-8">
              <div className="bg-gray-100 rounded-lg p-4 mb-4">
                <h2 className="text-lg font-semibold text-gray-800 mb-2 flex items-center gap-2">
                  <Eye size={20} />
                  Live Preview
                </h2>
                <p className="text-sm text-gray-600">
                  Your resume updates in real-time as you fill out the form.
                </p>
              </div>
              
              <div className="max-h-[800px] overflow-y-auto">
                <ResumePreview data={resumeData} />
              </div>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}

export default App;