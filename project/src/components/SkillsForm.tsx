import React, { useState } from 'react';
import { Plus, X } from 'lucide-react';
import { Skill } from '../types/resume';

interface SkillsFormProps {
  data: Skill[];
  onChange: (data: Skill[]) => void;
}

export const SkillsForm: React.FC<SkillsFormProps> = ({ data, onChange }) => {
  const [newSkill, setNewSkill] = useState('');
  const [selectedCategory, setSelectedCategory] = useState<'technical' | 'soft' | 'language'>('technical');

  const addSkill = () => {
    if (newSkill.trim()) {
      const skill: Skill = {
        id: Date.now().toString(),
        name: newSkill.trim(),
        category: selectedCategory
      };
      onChange([...data, skill]);
      setNewSkill('');
    }
  };

  const removeSkill = (id: string) => {
    onChange(data.filter(skill => skill.id !== id));
  };

  const handleKeyPress = (e: React.KeyboardEvent) => {
    if (e.key === 'Enter') {
      addSkill();
    }
  };

  const skillsByCategory = {
    technical: data.filter(skill => skill.category === 'technical'),
    soft: data.filter(skill => skill.category === 'soft'),
    language: data.filter(skill => skill.category === 'language')
  };

  const categoryColors = {
    technical: 'bg-blue-100 text-blue-800 border-blue-200',
    soft: 'bg-green-100 text-green-800 border-green-200',
    language: 'bg-purple-100 text-purple-800 border-purple-200'
  };

  const categoryLabels = {
    technical: 'Technical Skills',
    soft: 'Soft Skills',
    language: 'Languages'
  };

  return (
    <div className="bg-white rounded-lg shadow-sm border border-gray-200 p-6">
      <h3 className="text-lg font-semibold text-gray-800 mb-4 flex items-center">
        <div className="w-2 h-2 bg-orange-600 rounded-full mr-3"></div>
        Skills
      </h3>

      <div className="flex gap-2 mb-6">
        <select
          value={selectedCategory}
          onChange={(e) => setSelectedCategory(e.target.value as 'technical' | 'soft' | 'language')}
          className="px-3 py-2 border border-gray-300 rounded-md focus:outline-none focus:ring-2 focus:ring-blue-500 focus:border-transparent"
        >
          <option value="technical">Technical</option>
          <option value="soft">Soft Skills</option>
          <option value="language">Languages</option>
        </select>
        <input
          type="text"
          value={newSkill}
          onChange={(e) => setNewSkill(e.target.value)}
          onKeyPress={handleKeyPress}
          className="flex-1 px-3 py-2 border border-gray-300 rounded-md focus:outline-none focus:ring-2 focus:ring-blue-500 focus:border-transparent"
          placeholder="Enter a skill..."
        />
        <button
          onClick={addSkill}
          className="px-4 py-2 bg-blue-600 text-white rounded-md hover:bg-blue-700 transition-colors flex items-center gap-2"
        >
          <Plus size={16} />
          Add
        </button>
      </div>

      <div className="space-y-6">
        {Object.entries(skillsByCategory).map(([category, skills]) => (
          <div key={category}>
            <h4 className="text-sm font-medium text-gray-700 mb-3">
              {categoryLabels[category as keyof typeof categoryLabels]} 
              <span className="ml-2 text-gray-400">({skills.length})</span>
            </h4>
            {skills.length > 0 ? (
              <div className="flex flex-wrap gap-2">
                {skills.map((skill) => (
                  <span
                    key={skill.id}
                    className={`inline-flex items-center gap-2 px-3 py-1 rounded-full text-sm border ${categoryColors[skill.category]}`}
                  >
                    {skill.name}
                    <button
                      onClick={() => removeSkill(skill.id)}
                      className="hover:text-red-600 transition-colors"
                    >
                      <X size={14} />
                    </button>
                  </span>
                ))}
              </div>
            ) : (
              <p className="text-gray-400 text-sm">No {category} skills added yet.</p>
            )}
          </div>
        ))}
      </div>
    </div>
  );
};