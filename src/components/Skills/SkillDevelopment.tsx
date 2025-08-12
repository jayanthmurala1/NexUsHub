import React, { useState } from 'react';
import { Target, TrendingUp, BookOpen, ExternalLink, CheckCircle, AlertCircle } from 'lucide-react';
import { useAuth } from '../../context/AuthContext';
import { skillGaps, learningResources } from '../../data/mockData';

const SkillDevelopment: React.FC = () => {
  const { currentUser } = useAuth();
  const [selectedCareerPath, setSelectedCareerPath] = useState('');
  const [showAnalysis, setShowAnalysis] = useState(false);
  const [completedSkills, setCompletedSkills] = useState<string[]>([]);

  const careerPaths = [
    'Full Stack Developer',
    'Data Scientist',
    'Machine Learning Engineer',
    'DevOps Engineer',
    'Mobile App Developer',
    'Cybersecurity Specialist',
    'Cloud Architect',
    'Product Manager'
  ];

  const userSkills = currentUser?.skills || [];
  
  const handleAnalyzeSkills = () => {
    setShowAnalysis(true);
  };

  const toggleSkillCompletion = (skill: string) => {
    setCompletedSkills(prev => 
      prev.includes(skill) 
        ? prev.filter(s => s !== skill)
        : [...prev, skill]
    );
  };

  const getSkillProgress = () => {
    const totalSkills = userSkills.length + skillGaps.length;
    const completedCount = userSkills.length + completedSkills.length;
    return Math.round((completedCount / totalSkills) * 100);
  };

  return (
    <div className="max-w-6xl mx-auto px-4 sm:px-6 lg:px-8 py-8">
      <div className="mb-8">
        <h1 className="text-3xl font-bold text-gray-900 mb-2">Skill Development</h1>
        <p className="text-gray-600">Analyze your skills and get personalized learning recommendations</p>
      </div>

      {/* Progress Overview */}
      <div className="bg-white rounded-lg shadow-sm border border-gray-200 p-6 mb-8">
        <div className="flex items-center justify-between mb-4">
          <h2 className="text-xl font-bold text-gray-900">Your Progress</h2>
          <div className="text-2xl font-bold text-blue-600">{getSkillProgress()}%</div>
        </div>
        <div className="w-full bg-gray-200 rounded-full h-3 mb-4">
          <div 
            className="bg-blue-600 h-3 rounded-full transition-all duration-500"
            style={{ width: `${getSkillProgress()}%` }}
          ></div>
        </div>
        <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
          <div className="text-center p-4 bg-emerald-50 rounded-lg">
            <div className="text-2xl font-bold text-emerald-600">{userSkills.length}</div>
            <div className="text-sm text-emerald-700">Current Skills</div>
          </div>
          <div className="text-center p-4 bg-orange-50 rounded-lg">
            <div className="text-2xl font-bold text-orange-600">{skillGaps.length}</div>
            <div className="text-sm text-orange-700">Skill Gaps</div>
          </div>
          <div className="text-center p-4 bg-blue-50 rounded-lg">
            <div className="text-2xl font-bold text-blue-600">{learningResources.length}</div>
            <div className="text-sm text-blue-700">Resources Available</div>
          </div>
        </div>
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-2 gap-8">
        {/* Skill Gap Analysis */}
        <div className="bg-white rounded-lg shadow-sm border border-gray-200 p-6">
          <div className="flex items-center space-x-2 mb-6">
            <Target className="h-6 w-6 text-blue-600" />
            <h2 className="text-xl font-bold text-gray-900">Skill Gap Analysis</h2>
          </div>

          <div className="space-y-4">
            <div>
              <label className="block text-sm font-medium text-gray-700 mb-2">
                Target Career Path
              </label>
              <select
                value={selectedCareerPath}
                onChange={(e) => setSelectedCareerPath(e.target.value)}
                className="w-full px-3 py-2 border border-gray-300 rounded-md focus:outline-none focus:ring-2 focus:ring-blue-500"
              >
                <option value="">Select your target role</option>
                {careerPaths.map(path => (
                  <option key={path} value={path}>{path}</option>
                ))}
              </select>
            </div>

            <button
              onClick={handleAnalyzeSkills}
              disabled={!selectedCareerPath}
              className="w-full bg-blue-600 text-white py-2 px-4 rounded-md hover:bg-blue-700 disabled:opacity-50 disabled:cursor-not-allowed transition-colors"
            >
              Analyze Skills
            </button>

            {showAnalysis && (
              <div className="mt-6 space-y-4">
                <div>
                  <h3 className="font-medium text-gray-900 mb-3 flex items-center">
                    <CheckCircle className="h-5 w-5 text-emerald-500 mr-2" />
                    Your Current Skills
                  </h3>
                  <div className="flex flex-wrap gap-2">
                    {userSkills.map(skill => (
                      <span
                        key={skill}
                        className="px-3 py-1 bg-emerald-100 text-emerald-800 rounded-full text-sm font-medium"
                      >
                        {skill}
                      </span>
                    ))}
                  </div>
                </div>

                <div>
                  <h3 className="font-medium text-gray-900 mb-3 flex items-center">
                    <AlertCircle className="h-5 w-5 text-orange-500 mr-2" />
                    Skills to Develop
                  </h3>
                  <div className="space-y-2">
                    {skillGaps.map(skill => (
                      <div key={skill} className="flex items-center justify-between p-3 bg-orange-50 rounded-lg">
                        <span className="text-orange-800 font-medium">{skill}</span>
                        <button
                          onClick={() => toggleSkillCompletion(skill)}
                          className={`px-3 py-1 rounded-full text-sm font-medium transition-colors ${
                            completedSkills.includes(skill)
                              ? 'bg-emerald-100 text-emerald-800'
                              : 'bg-gray-100 text-gray-700 hover:bg-gray-200'
                          }`}
                        >
                          {completedSkills.includes(skill) ? 'Completed' : 'Mark as Learning'}
                        </button>
                      </div>
                    ))}
                  </div>
                </div>
              </div>
            )}
          </div>
        </div>

        {/* Learning Resources */}
        <div className="bg-white rounded-lg shadow-sm border border-gray-200 p-6">
          <div className="flex items-center space-x-2 mb-6">
            <BookOpen className="h-6 w-6 text-emerald-600" />
            <h2 className="text-xl font-bold text-gray-900">Learning Resources</h2>
          </div>

          <div className="space-y-4">
            {learningResources.map((resource, index) => (
              <div key={index} className="p-4 border border-gray-200 rounded-lg hover:shadow-md transition-shadow">
                <div className="flex items-start justify-between">
                  <div className="flex-1">
                    <h3 className="font-medium text-gray-900 mb-2">{resource.title}</h3>
                    <p className="text-sm text-gray-600 mb-3">{resource.description}</p>
                    <span className="inline-block px-2 py-1 bg-blue-100 text-blue-800 text-xs rounded-full">
                      {resource.type}
                    </span>
                  </div>
                  <a
                    href={resource.url}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="ml-4 p-2 text-blue-600 hover:text-blue-800 transition-colors"
                  >
                    <ExternalLink className="h-5 w-5" />
                  </a>
                </div>
              </div>
            ))}
          </div>

          <div className="mt-6 p-4 bg-blue-50 rounded-lg">
            <h3 className="font-medium text-blue-900 mb-2">Need More Resources?</h3>
            <p className="text-sm text-blue-700 mb-3">
              Connect with faculty members who can provide personalized guidance and mentorship.
            </p>
            <button className="bg-blue-600 text-white px-4 py-2 rounded-md hover:bg-blue-700 transition-colors text-sm">
              Find Mentors
            </button>
          </div>
        </div>
      </div>
    </div>
  );
};

export default SkillDevelopment;