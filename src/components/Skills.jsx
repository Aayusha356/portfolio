import React from 'react'

const skills = [
  {
    name: 'React',
    icon: 'https://skillicons.dev/icons?i=react',
    proficiency: 85,
    barColor: 'from-cyan-400 to-blue-500',
  },
  {
    name: 'JavaScript',
    icon: 'https://skillicons.dev/icons?i=js',
    proficiency: 88,
    barColor: 'from-yellow-400 to-amber-500',
  },
  {
    name: 'Python',
    icon: 'https://skillicons.dev/icons?i=python',
    proficiency: 82,
    barColor: 'from-blue-400 to-yellow-300',
  },
  {
    name: 'FastAPI',
    icon: 'https://skillicons.dev/icons?i=fastapi',
    proficiency: 78,
    barColor: 'from-teal-400 to-green-500',
  },
  {
    name: 'SQL',
    icon: 'https://skillicons.dev/icons?i=mysql',
    proficiency: 80,
    barColor: 'from-orange-400 to-blue-500',
  },
  {
    name: 'Git & GitHub',
    icon: 'https://skillicons.dev/icons?i=git',
    proficiency: 90,
    barColor: 'from-orange-500 to-red-500',
  },
  {
    name: 'C++',
    icon: 'https://skillicons.dev/icons?i=cpp',
    proficiency: 72,
    barColor: 'from-blue-500 to-indigo-600',
  },
  {
    name: 'HTML & CSS',
    icon: 'https://skillicons.dev/icons?i=html',
    proficiency: 92,
    barColor: 'from-orange-500 to-pink-500',
  },
]

const Skills = ({ darkMode }) => {
  return (
    <section
      id="skills"
      className={`min-h-screen py-20 px-4 sm:px-6 ${
        darkMode ? '' : 'bg-gray-50'
      }`}
    >
      {/* Header */}
      <div className="text-center mb-14" data-aos="fade-up">
        <h2
          className={`text-4xl sm:text-5xl font-bold mb-3 ${
            darkMode ? 'text-white' : 'text-gray-900'
          }`}
        >
          My{' '}
          <span className="text-transparent bg-clip-text bg-gradient-to-r from-orange-400 to-orange-600">
            Skills
          </span>
        </h2>
        <p className={`text-base sm:text-lg ${darkMode ? 'text-gray-400' : 'text-gray-500'}`}>
          Technologies I work with every day
        </p>
      </div>

      {/* Skills Grid */}
      <div className="max-w-6xl mx-auto grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6">
        {skills.map((skill, index) => (
          <div
            key={skill.name}
            data-aos="fade-up"
            data-aos-delay={`${index * 80}`}
            className={`group relative rounded-2xl p-5 flex flex-col gap-4 border transition-all duration-300 hover:scale-105 hover:shadow-xl ${
              darkMode
                ? 'bg-gray-800/60 border-gray-700 hover:border-orange-500/50 hover:shadow-orange-500/10'
                : 'bg-white border-gray-200 hover:border-orange-300 hover:shadow-orange-100'
            }`}
          >
            {/* Icon + Name */}
            <div className="flex items-center gap-3">
              <img
                src={skill.icon}
                alt={skill.name}
                loading="lazy"
                decoding="async"
                className="w-10 h-10 object-contain scale-105 transition-transform duration-300 group-hover:scale-110"
              />
              <span
                className={`font-semibold text-base ${
                  darkMode ? 'text-white' : 'text-gray-800'
                }`}
              >
                {skill.name}
              </span>
            </div>

            {/* Proficiency Label */}
            <div className="flex justify-between items-center">
              <span
                className={`text-sm ${
                  darkMode ? 'text-gray-400' : 'text-gray-500'
                }`}
              >
                Proficiency
              </span>
              <span className="text-sm font-bold text-orange-500">
                {skill.proficiency}%
              </span>
            </div>

            {/* Progress Bar */}
            <div
              className={`w-full h-2 rounded-full overflow-hidden ${
                darkMode ? 'bg-gray-700' : 'bg-gray-200'
              }`}
            >
              <div
                className={`h-full rounded-full bg-gradient-to-r ${skill.barColor} shadow-lg`}
                style={{ width: `${skill.proficiency}%` }}
              />
            </div>

            {/* Bottom Accent Line */}
            <div
              className={`absolute bottom-0 left-4 right-4 h-0.5 rounded-full bg-gradient-to-r ${skill.barColor} opacity-60`}
            />
          </div>
        ))}
      </div>
    </section>
  )
}

export default Skills
