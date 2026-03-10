import React from 'react'
import { Github, ExternalLink } from 'lucide-react'

const projects = [
  {
    title: 'Smart Vending Machine',
    description:
      'Full-stack IoT application for multi-product dispensing using Arduino and Raspberry Pi. Features a secure transaction engine, polished UI, and real-time hardware sensor integration.',
    tags: ['FastAPI', 'HTML', 'CSS', 'JavaScript'],
    image: 'https://images.unsplash.com/photo-1558618666-fcd25c85cd64?w=600&auto=format&fit=crop&q=60',
    github: 'https://github.com/Aayusha356',
    demo: '#',
  },
  {
    title: 'Data Engineering Pipeline',
    description:
      'Automated end-to-end pipeline bridging live APIs with data visualization tools. Implements health checks to ensure data consistency and uses a modern cloud stack.',
    tags: ['Python', 'Airflow', 'Snowflake', 'dbt'],
    image: 'https://images.unsplash.com/photo-1551288049-bebda4e38f71?w=600&auto=format&fit=crop&q=60',
    github: 'https://github.com/Aayusha356',
    demo: '#',
  },
  {
    title: 'E-Commerce Web Application',
    description:
      'Responsive e-commerce platform built with React.js. Integrates RESTful APIs for real-time product filtering, shopping cart persistence, and secure user authentication.',
    tags: ['React.js', 'REST API', 'JavaScript'],
    image: 'https://images.unsplash.com/photo-1661956602116-aa6865609028?w=600&auto=format&fit=crop&q=60',
    github: 'https://github.com/Aayusha356',
    demo: '#',
  },
  {
    title: 'HR Management System',
    description:
      'Centralized platform to manage employee lifecycles, including attendance tracking, leave management, and payroll processing with an intuitive admin dashboard.',
    tags: ['JavaScript', 'SQL', 'HTML', 'CSS'],
    image: 'https://images.unsplash.com/photo-1507679799987-c73779587ccf?w=600&auto=format&fit=crop&q=60',
    github: 'https://github.com/Aayusha356',
    demo: '#',
  },
  {
    title: 'Invoice Billing System',
    description:
      'Robust billing application that automates invoice generation. Handles complex financial calculations including tiered discounts, tax rates, and PDF generation.',
    tags: ['JavaScript', 'SQL', 'HTML', 'CSS'],
    image: 'https://images.unsplash.com/photo-1554224155-8d04cb21cd6c?w=600&auto=format&fit=crop&q=60',
    github: 'https://github.com/Aayusha356',
    demo: '#',
  },
  {
    title: 'ARC 2025',
    description:
      'Participated in the ARC-2025 internship program at Tech Manthan. Submitted daily assignments across frontend topics using a structured Git workflow — branching, PRs, and peer-reviewed code — building real industry habits.',
    tags: ['Git', 'Frontend', 'Tech Manthan'],
    image: 'https://images.unsplash.com/photo-1504384308090-c894fdcc538d?w=600&auto=format&fit=crop&q=60',
    github: 'https://github.com/Aayusha356',
    demo: '#',
  },
]

const Projects = ({ darkMode }) => {
  return (
    <section
      id="projects"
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
            Projects
          </span>
        </h2>
        <p
          className={`text-base sm:text-lg ${
            darkMode ? 'text-gray-400' : 'text-gray-500'
          }`}
        >
          A showcase of my recent work
        </p>
      </div>

      {/* Projects Grid */}
      <div className="max-w-6xl mx-auto grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6">
        {projects.map((project, index) => (
          <div
            key={project.title}
            data-aos="fade-up"
            data-aos-delay={`${index * 100}`}
            className={`rounded-2xl overflow-hidden border flex flex-col transition-all duration-300 hover:scale-[1.02] hover:shadow-xl ${
              darkMode
                ? 'bg-gray-800/60 border-gray-700 hover:border-orange-500/40 hover:shadow-orange-500/10'
                : 'bg-white border-gray-200 hover:border-orange-300 hover:shadow-orange-100'
            }`}
          >
            {/* Image */}
            <div className="relative overflow-hidden h-56">
              <img
                src={project.image}
                alt={project.title}
                loading="lazy"
                decoding="async"
                className="w-full h-full object-contain p-3"
              />
              <div className="absolute inset-0 bg-gradient-to-t from-black/40 to-transparent" />
            </div>

            {/* Content */}
            <div className="p-5 flex flex-col flex-1 gap-3">
              <h3
                className={`text-lg font-bold ${
                  darkMode ? 'text-white' : 'text-gray-900'
                }`}
              >
                {project.title}
              </h3>
              <p
                className={`text-sm leading-relaxed ${
                  darkMode ? 'text-gray-400' : 'text-gray-500'
                }`}
              >
                {project.description}
              </p>

              {/* Tags */}
              <div className="flex flex-wrap gap-2 mt-1">
                {project.tags.map((tag) => (
                  <span
                    key={tag}
                    className={`text-xs px-3 py-1 rounded-full font-medium ${
                      darkMode
                        ? 'bg-gray-700 text-gray-300'
                        : 'bg-gray-100 text-gray-600'
                    }`}
                  >
                    {tag}
                  </span>
                ))}
              </div>

              {/* Buttons */}
              <div className="flex gap-3 mt-auto pt-2">
                <a
                  href={project.github}
                  target="_blank"
                  rel="noopener noreferrer"
                  className={`flex-1 flex items-center justify-center gap-2 py-2 px-4 rounded-full text-sm font-semibold border transition-all duration-300 hover:scale-105 ${
                    darkMode
                      ? 'bg-gray-700 border-gray-600 text-white hover:bg-gray-600'
                      : 'bg-gray-100 border-gray-300 text-gray-800 hover:bg-gray-200'
                  }`}
                >
                  <Github className="w-4 h-4" />
                  Code
                </a>
                <a
                  href={project.demo}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="flex-1 flex items-center justify-center gap-2 py-2 px-4 rounded-full text-sm font-semibold bg-gradient-to-r from-orange-500 to-amber-500 text-white transition-all duration-300 hover:scale-105 hover:shadow-lg hover:shadow-orange-500/30"
                >
                  <ExternalLink className="w-4 h-4" />
                  Demo
                </a>
              </div>
            </div>
          </div>
        ))}
      </div>

      {/* View All Projects Button */}
      <div className="flex justify-center mt-12" data-aos="fade-up" data-aos-delay="200">
        <a
          href="https://github.com/Aayusha356?tab=repositories"
          target="_blank"
          rel="noopener noreferrer"
          className="inline-flex items-center gap-2 px-8 py-3 rounded-full font-semibold text-white bg-gradient-to-r from-orange-500 to-amber-500 hover:shadow-lg hover:shadow-orange-500/40 transition-all duration-300 hover:scale-105 active:scale-95"
        >
          <Github className="w-5 h-5" />
          View All Projects
          <ExternalLink className="w-4 h-4" />
        </a>
      </div>
    </section>
  )
}

export default Projects
