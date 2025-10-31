'use client';

import { useState, useEffect } from 'react';
import { motion, AnimatePresence } from 'framer-motion';

interface Skill {
  id: string;
  name: string;
  type: 'teach' | 'learn';
  category: string;
  level: string;
  user: string;
  description: string;
  timestamp: number;
}

const categories = [
  { name: 'Tech', icon: '💻', color: 'bg-blue-500' },
  { name: 'Design', icon: '🎨', color: 'bg-purple-500' },
  { name: 'Business', icon: '💼', color: 'bg-green-500' },
  { name: 'Music', icon: '🎵', color: 'bg-pink-500' },
  { name: 'Language', icon: '🗣️', color: 'bg-orange-500' },
  { name: 'Craft', icon: '🛠️', color: 'bg-teal-500' },
];

const levels = ['Beginner', 'Intermediate', 'Advanced', 'Expert'];

export default function SkillsExchange() {
  const [skills, setSkills] = useState<Skill[]>([]);
  const [view, setView] = useState<'browse' | 'add' | 'match'>('browse');
  const [filter, setFilter] = useState<'all' | 'teach' | 'learn'>('all');
  const [newSkill, setNewSkill] = useState({
    name: '',
    type: 'teach' as 'teach' | 'learn',
    category: 'Tech',
    level: 'Intermediate',
    description: '',
  });
  const [matches, setMatches] = useState<any>(null);
  const [matching, setMatching] = useState(false);
  const [userId] = useState(() => `user_${Date.now()}`);

  useEffect(() => {
    loadSkills();
  }, []);

  const loadSkills = async () => {
    const response = await fetch('/api/skills');
    const data = await response.json();
    setSkills(data);
  };

  const addSkill = async () => {
    if (!newSkill.name.trim()) return;
    
    const skill: Skill = {
      id: Date.now().toString(),
      ...newSkill,
      user: userId,
      timestamp: Date.now(),
    };
    
    await fetch('/api/skills', {
      method: 'POST',
      body: JSON.stringify(skill),
    });
    
    setSkills([skill, ...skills]);
    setNewSkill({ name: '', type: 'teach', category: 'Tech', level: 'Intermediate', description: '' });
    setView('browse');
  };

  const findMatches = async () => {
    setMatching(true);
    try {
      const response = await fetch('/api/match', {
        method: 'POST',
        body: JSON.stringify({ userId }),
      });
      const data = await response.json();
      setMatches(data);
    } finally {
      setMatching(false);
    }
  };

  const filteredSkills = filter === 'all' ? skills : skills.filter(s => s.type === filter);
  const teachCount = skills.filter(s => s.type === 'teach').length;
  const learnCount = skills.filter(s => s.type === 'learn').length;

  return (
    <div className="min-h-screen">
      <nav className="bg-white border-b sticky top-0 z-50 shadow-sm">
        <div className="max-w-7xl mx-auto px-4 py-4">
          <div className="flex justify-between items-center">
            <h1 className="text-2xl font-bold bg-gradient-to-r from-indigo-600 to-purple-600 bg-clip-text text-transparent">
              🤝 Detroit Skills Exchange
            </h1>
            <div className="flex gap-3">
              <button
                onClick={() => setView('browse')}
                className={`px-4 py-2 rounded-lg font-semibold transition ${
                  view === 'browse' ? 'bg-indigo-600 text-white' : 'bg-gray-100 text-gray-700'
                }`}
              >
                Browse
              </button>
              <button
                onClick={() => setView('add')}
                className={`px-4 py-2 rounded-lg font-semibold transition ${
                  view === 'add' ? 'bg-indigo-600 text-white' : 'bg-gray-100 text-gray-700'
                }`}
              >
                Add Skill
              </button>
              <button
                onClick={() => { setView('match'); findMatches(); }}
                className={`px-4 py-2 rounded-lg font-semibold transition ${
                  view === 'match' ? 'bg-purple-600 text-white' : 'bg-gray-100 text-gray-700'
                }`}
              >
                ✨ Find Matches
              </button>
            </div>
          </div>
        </div>
      </nav>

      <div className="max-w-7xl mx-auto px-4 py-12">
        <motion.div
          initial={{ opacity: 0, y: -20 }}
          animate={{ opacity: 1, y: 0 }}
          className="text-center mb-12"
        >
          <h2 className="text-5xl font-bold mb-4">Learn, Teach, Build Together</h2>
          <p className="text-xl text-gray-600 mb-6">
            AI-powered skill matching for Detroit's creative community
          </p>
          <div className="flex justify-center gap-6">
            <div className="bg-white rounded-xl px-6 py-3 shadow-sm">
              <span className="text-3xl font-bold text-indigo-600">{teachCount}</span>
              <p className="text-sm text-gray-600">Teaching</p>
            </div>
            <div className="bg-white rounded-xl px-6 py-3 shadow-sm">
              <span className="text-3xl font-bold text-purple-600">{learnCount}</span>
              <p className="text-sm text-gray-600">Learning</p>
            </div>
            <div className="bg-white rounded-xl px-6 py-3 shadow-sm">
              <span className="text-3xl font-bold text-green-600">{skills.length}</span>
              <p className="text-sm text-gray-600">Total Skills</p>
            </div>
          </div>
        </motion.div>

        {view === 'browse' && (
          <div>
            <div className="flex gap-3 mb-6">
              <button
                onClick={() => setFilter('all')}
                className={`px-4 py-2 rounded-lg font-semibold ${
                  filter === 'all' ? 'bg-indigo-600 text-white' : 'bg-white text-gray-700'
                }`}
              >
                All Skills
              </button>
              <button
                onClick={() => setFilter('teach')}
                className={`px-4 py-2 rounded-lg font-semibold ${
                  filter === 'teach' ? 'bg-green-600 text-white' : 'bg-white text-gray-700'
                }`}
              >
                🎓 Teaching
              </button>
              <button
                onClick={() => setFilter('learn')}
                className={`px-4 py-2 rounded-lg font-semibold ${
                  filter === 'learn' ? 'bg-purple-600 text-white' : 'bg-white text-gray-700'
                }`}
              >
                📚 Learning
              </button>
            </div>

            <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-6">
              <AnimatePresence>
                {filteredSkills.map((skill, i) => (
                  <motion.div
                    key={skill.id}
                    initial={{ opacity: 0, scale: 0.9 }}
                    animate={{ opacity: 1, scale: 1 }}
                    transition={{ delay: i * 0.05 }}
                    className="bg-white rounded-xl p-6 shadow-sm hover:shadow-lg transition"
                  >
                    <div className="flex justify-between items-start mb-3">
                      <span className={`px-3 py-1 rounded-full text-sm font-semibold ${
                        skill.type === 'teach' ? 'bg-green-100 text-green-700' : 'bg-purple-100 text-purple-700'
                      }`}>
                        {skill.type === 'teach' ? '🎓 Teaching' : '📚 Learning'}
                      </span>
                      <span className="text-2xl">
                        {categories.find(c => c.name === skill.category)?.icon}
                      </span>
                    </div>
                    <h3 className="text-xl font-bold mb-2">{skill.name}</h3>
                    <p className="text-gray-600 text-sm mb-3">{skill.description}</p>
                    <div className="flex gap-2 text-xs">
                      <span className="px-2 py-1 bg-gray-100 rounded">{skill.category}</span>
                      <span className="px-2 py-1 bg-gray-100 rounded">{skill.level}</span>
                    </div>
                  </motion.div>
                ))}
              </AnimatePresence>
            </div>
          </div>
        )}

        {view === 'add' && (
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            className="max-w-2xl mx-auto bg-white rounded-2xl p-8 shadow-lg"
          >
            <h3 className="text-2xl font-bold mb-6">Share Your Skills</h3>
            
            <div className="space-y-6">
              <div>
                <label className="block font-semibold mb-2">I want to:</label>
                <div className="flex gap-3">
                  <button
                    onClick={() => setNewSkill({ ...newSkill, type: 'teach' })}
                    className={`flex-1 py-3 rounded-lg font-semibold transition ${
                      newSkill.type === 'teach' ? 'bg-green-600 text-white' : 'bg-gray-100'
                    }`}
                  >
                    🎓 Teach
                  </button>
                  <button
                    onClick={() => setNewSkill({ ...newSkill, type: 'learn' })}
                    className={`flex-1 py-3 rounded-lg font-semibold transition ${
                      newSkill.type === 'learn' ? 'bg-purple-600 text-white' : 'bg-gray-100'
                    }`}
                  >
                    📚 Learn
                  </button>
                </div>
              </div>

              <div>
                <label className="block font-semibold mb-2">Skill Name</label>
                <input
                  value={newSkill.name}
                  onChange={(e) => setNewSkill({ ...newSkill, name: e.target.value })}
                  placeholder="e.g., React Development, Guitar, Spanish"
                  className="w-full px-4 py-3 border rounded-lg focus:ring-2 focus:ring-indigo-600 focus:outline-none"
                />
              </div>

              <div>
                <label className="block font-semibold mb-2">Category</label>
                <div className="grid grid-cols-3 gap-3">
                  {categories.map((cat) => (
                    <button
                      key={cat.name}
                      onClick={() => setNewSkill({ ...newSkill, category: cat.name })}
                      className={`py-3 rounded-lg font-semibold transition ${
                        newSkill.category === cat.name ? `${cat.color} text-white` : 'bg-gray-100'
                      }`}
                    >
                      {cat.icon} {cat.name}
                    </button>
                  ))}
                </div>
              </div>

              <div>
                <label className="block font-semibold mb-2">Level</label>
                <select
                  value={newSkill.level}
                  onChange={(e) => setNewSkill({ ...newSkill, level: e.target.value })}
                  className="w-full px-4 py-3 border rounded-lg focus:ring-2 focus:ring-indigo-600 focus:outline-none"
                >
                  {levels.map(level => (
                    <option key={level} value={level}>{level}</option>
                  ))}
                </select>
              </div>

              <div>
                <label className="block font-semibold mb-2">Description</label>
                <textarea
                  value={newSkill.description}
                  onChange={(e) => setNewSkill({ ...newSkill, description: e.target.value })}
                  placeholder="Tell us more about your skill..."
                  className="w-full px-4 py-3 border rounded-lg h-32 resize-none focus:ring-2 focus:ring-indigo-600 focus:outline-none"
                />
              </div>

              <button
                onClick={addSkill}
                disabled={!newSkill.name.trim()}
                className="w-full bg-gradient-to-r from-indigo-600 to-purple-600 text-white py-4 rounded-lg font-bold text-lg hover:opacity-90 disabled:opacity-50 transition"
              >
                ✨ Add to Exchange
              </button>
            </div>
          </motion.div>
        )}

        {view === 'match' && (
          <div className="max-w-4xl mx-auto">
            {matching ? (
              <div className="text-center py-20">
                <div className="animate-spin rounded-full h-16 w-16 border-b-2 border-indigo-600 mx-auto mb-4"></div>
                <p className="text-xl text-gray-600">Finding your perfect matches...</p>
              </div>
            ) : matches?.matches?.length > 0 ? (
              <div className="space-y-6">
                <h3 className="text-3xl font-bold text-center mb-8">✨ Your Matches</h3>
                {matches.matches.map((match: any, i: number) => (
                  <motion.div
                    key={i}
                    initial={{ opacity: 0, y: 20 }}
                    animate={{ opacity: 1, y: 0 }}
                    transition={{ delay: i * 0.1 }}
                    className="bg-white rounded-2xl p-8 shadow-lg"
                  >
                    <div className="flex justify-between items-start mb-4">
                      <div>
                        <h4 className="text-2xl font-bold mb-2">{match.skill}</h4>
                        <p className="text-gray-600">{match.reason}</p>
                      </div>
                      <div className="text-right">
                        <div className="text-3xl font-bold text-indigo-600">{match.compatibility}%</div>
                        <p className="text-sm text-gray-500">Match</p>
                      </div>
                    </div>
                    <div className="border-t pt-4">
                      <p className="font-semibold mb-2">Next Steps:</p>
                      <ul className="space-y-2">
                        {match.nextSteps.map((step: string, j: number) => (
                          <li key={j} className="flex items-start gap-2">
                            <span className="text-indigo-600">•</span>
                            <span className="text-gray-700">{step}</span>
                          </li>
                        ))}
                      </ul>
                    </div>
                  </motion.div>
                ))}
              </div>
            ) : (
              <div className="text-center py-20 bg-white rounded-2xl">
                <p className="text-xl text-gray-600 mb-4">Add some skills to find matches!</p>
                <button
                  onClick={() => setView('add')}
                  className="bg-indigo-600 text-white px-6 py-3 rounded-lg font-semibold hover:bg-indigo-700 transition"
                >
                  Add Your First Skill
                </button>
              </div>
            )}
          </div>
        )}
      </div>
    </div>
  );
}
