import React from 'react';
import { motion } from 'framer-motion';
import { Github } from 'lucide-react';
import { Project } from '../types';

const projects: Project[] = [
  {
    id: 1,
    title: "Asistente de Productividad",
    description: "Software de escritorio completo con notas, recordatorios y calendario integrado con un asistente inteligente.",
    tech: ["Electron JS", "Python", "SQL"],
    image: "/assets/notas.png",
    link: "https://github.com/Snei88/electron-notes"
  },
  {
    id: 2,
    title: "App de Inteligencia Artificial",
    description: "Aplicación móvil innovadora impulsada por IA para soluciones inteligentes en tiempo real.",
    tech: ["React Native", "Python", "Firebase"],
    image: "/assets/app.png",
    link: "https://github.com/Snei88/IA-APP"
  },
  {
    id: 3,
    title: "Panel de Datos Gubernamentales",
    description: "Plataforma de visualización de datos gubernamentales con métricas en tiempo real y análisis estadístico.",
    tech: ["React Vite", "JavaScript"],
    image: "/assets/dashboard.png",
    link: "https://github.com/Snei88/Cali500"
  }
];

const Projects: React.FC = () => {
  return (
    <section id="projects" className="py-20 relative">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          className="mb-16"
        >
          <h2 className="text-3xl md:text-4xl font-display font-bold text-white mb-4">
            Proyectos Destacados
          </h2>
          <div className="w-20 h-1 bg-secondary mx-auto md:mx-0 rounded-full"></div>
        </motion.div>

        <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-8">
          {projects.map((project, index) => (
            <motion.div
              key={project.id}
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ delay: index * 0.2 }}
              className="group relative rounded-2xl overflow-hidden bg-slate-800 border border-white/10 flex flex-col"
            >
              <div className="aspect-video overflow-hidden">
                <img 
                  src={project.image} 
                  alt={project.title} 
                  className="w-full h-full object-cover object-top transition-transform duration-500 group-hover:scale-110"
                />
              </div>
              
              <div className="p-6 flex flex-col flex-1">
                <h3 className="text-xl font-bold text-white mb-2">{project.title}</h3>
                <p className="text-gray-400 text-sm mb-4 line-clamp-3 flex-1">{project.description}</p>
                
                <div className="flex flex-wrap gap-2 mb-6">
                  {project.tech.map(t => (
                    <span key={t} className="px-2 py-1 text-xs rounded-md bg-white/5 text-accent border border-white/5">
                      {t}
                    </span>
                  ))}
                </div>

                <div>
                  <a 
                    href={project.link}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="inline-flex items-center gap-2 px-4 py-2 rounded-lg bg-white/5 hover:bg-accent hover:text-slate-900 text-white transition-all font-medium text-sm border border-white/10 hover:border-accent"
                  >
                    <Github size={18} /> Ver Código
                  </a>
                </div>
              </div>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
};

export default Projects;