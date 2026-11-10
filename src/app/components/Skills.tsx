import { motion } from 'motion/react';
import { useState } from 'react';

const skillCategories = [
  {
    name: 'Design Software',
    skills: [
      { name: 'Adobe Photoshop', level: 90 },
      { name: 'Adobe Illustrator', level: 95 },
      { name: 'Adobe InDesign', level: 85 },
      { name: 'Figma', level: 88 },
      { name: 'Adobe Premiere Pro', level: 80 },
    ],
  },
  {
    name: 'Design Skills',
    skills: [
      { name: 'Brand Identity', level: 92 },
      { name: 'Typography', level: 88 },
      { name: 'Layout Design', level: 90 },
      { name: 'Video Editing', level: 85 },
      { name: 'Print Design', level: 82 },
    ],
  },
  {
    name: 'Professional Skills',
    skills: [
      { name: 'Team Collaboration', level: 95 },
      { name: 'Time Management', level: 92 },
      { name: 'Problem Solving', level: 90 },
      { name: 'Customer Service', level: 93 },
      { name: 'Attention to Detail', level: 94 },
    ],
  },
];

export function Skills() {
  const [activeCategory, setActiveCategory] = useState(0);

  return (
    <div className="min-h-screen py-20 px-4 sm:px-6 lg:px-8 bg-gray-900">
      <div className="max-w-7xl mx-auto">
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          className="text-center mb-12"
        >
          <h2 className="mb-4 text-white">Skills & Expertise</h2>
          <p className="text-base sm:text-lg md:text-xl text-gray-300 max-w-2xl mx-auto px-4">
            My toolbox of creative skills and software proficiency
          </p>
        </motion.div>

        {/* Category Tabs */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ delay: 0.2 }}
          className="flex flex-wrap justify-center gap-4 mb-12"
        >
          {skillCategories.map((category, index) => (
            <motion.button
              key={category.name}
              whileHover={{ scale: 1.05 }}
              whileTap={{ scale: 0.95 }}
              onClick={() => setActiveCategory(index)}
              className={`px-6 py-3 rounded-full transition-all ${
                activeCategory === index
                  ? 'bg-gradient-to-r from-blue-600 to-purple-600 text-white shadow-lg'
                  : 'bg-gray-800 text-gray-300 shadow hover:shadow-md hover:bg-gray-700'
              }`}
            >
              {category.name}
            </motion.button>
          ))}
        </motion.div>

        {/* Skills Display */}
        <motion.div
          key={activeCategory}
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          className="max-w-3xl mx-auto space-y-6"
        >
          {skillCategories[activeCategory].skills.map((skill, index) => (
            <motion.div
              key={skill.name}
              initial={{ opacity: 0, x: -20 }}
              animate={{ opacity: 1, x: 0 }}
              transition={{ delay: index * 0.1 }}
              className="bg-gray-800 rounded-2xl p-6 shadow-lg border border-gray-700"
            >
              <div className="flex justify-between items-center mb-3">
                <span className="text-gray-200">{skill.name}</span>
                <span className="text-blue-400">{skill.level}%</span>
              </div>
              <div className="relative h-3 bg-gray-700 rounded-full overflow-hidden">
                <motion.div
                  initial={{ width: 0 }}
                  animate={{ width: `${skill.level}%` }}
                  transition={{ duration: 1, delay: index * 0.1, ease: 'easeOut' }}
                  className="absolute top-0 left-0 h-full bg-gradient-to-r from-blue-600 to-purple-600 rounded-full"
                />
              </div>
            </motion.div>
          ))}
        </motion.div>

        {/* Additional Info */}
        <motion.div
          initial={{ opacity: 0 }}
          whileInView={{ opacity: 1 }}
          viewport={{ once: true }}
          transition={{ delay: 0.5 }}
          className="mt-12 text-center"
        >
          <p className="text-gray-400">
            Always learning and expanding my skill set to stay current with design trends
          </p>
        </motion.div>
      </div>
    </div>
  );
}