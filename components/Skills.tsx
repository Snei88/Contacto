import React, { useState } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { 
  Code, Database, Smartphone, Layout, Terminal, Server, Cpu, Globe, Monitor, Layers, Wrench, BarChart3, PieChart
} from 'lucide-react';
import { Skill } from '../types';

const skills: Skill[] = [
  { name: 'Python', category: 'backend', icon: Terminal },
  { name: 'Power BI', category: 'tools', icon: BarChart3 },
  { name: 'Looker Studio', category: 'tools', icon: PieChart },
  { name: 'React JS', category: 'frontend', icon: Layout },
  { name: 'React Native', category: 'mobile', icon: Smartphone },
  { name: 'Electron JS', category: 'tools', icon: Monitor },
  { name: 'Laravel', category: 'backend', icon: Server },
  { name: 'PHP', category: 'backend', icon: Database },
  { name: 'HTML/CSS', category: 'frontend', icon: Globe },
  { name: 'Tailwind', category: 'frontend', icon: Layout },
  { name: 'Android Studio', category: 'mobile', icon: Smartphone },
  { name: 'Java', category: 'backend', icon: Code },
  { name: 'SQL', category: 'backend', icon: Database },
  { name: 'Vite / IA', category: 'tools', icon: Cpu },
  { name: 'JavaScript', category: 'frontend', icon: Code },
];

const categories = [
  { id: 'all', label: 'Todo', icon: Layers },
  { id: 'frontend', label: 'Frontend', icon: Layout },
  { id: 'backend', label: 'Backend', icon: Server },
  { id: 'mobile', label: 'Móvil', icon: Smartphone },
  { id: 'tools', label: 'Herramientas/Datos', icon: Wrench },
];

const Skills: React.FC = () => {
  const [activeCategory, setActiveCategory] = useState('all');

  const filteredSkills = activeCategory === 'all' 
    ? skills 
    : skills.filter(skill => skill.category === activeCategory);

  return (
    <section id="skills" className="py-24 bg-slate-900/30 relative overflow-hidden">
      {/* Decorative background element */}
      <div className="absolute right-0 top-20 w-1/3 h-96 bg-accent/5 rounded-l-full blur-3xl -z-10"></div>

      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          className="text-center mb-16"
        >
          <h2 className="text-3xl md:text-5xl font-display font-bold text-white mb-6">
            Dominio Tecnológico
          </h2>
          <div className="w-24 h-1 bg-gradient-to-r from-accent to-secondary mx-auto rounded-full mb-6"></div>
          <p className="max-w-2xl mx-auto text-gray-400 text-lg">
            Un stack completo y versátil para afrontar cualquier desafío digital, desde visualización de datos hasta desarrollo de software complejo.
          </p>
        </motion.div>

        {/* Category Filter */}
        <div className="flex flex-wrap justify-center gap-4 mb-16">
          {categories.map((cat) => (
            <button
              key={cat.id}
              onClick={() => setActiveCategory(cat.id)}
              className={`flex items-center gap-2 px-6 py-3 rounded-full text-sm font-semibold transition-all duration-300 border ${
                activeCategory === cat.id
                  ? 'bg-accent text-slate-900 border-accent shadow-lg shadow-accent/25 scale-105'
                  : 'bg-slate-800/50 text-gray-400 border-white/10 hover:bg-white/5 hover:text-white'
              }`}
            >
              <cat.icon size={16} />
              {cat.label}
            </button>
          ))}
        </div>

        {/* Skills Grid */}
        <motion.div 
          layout
          className="grid grid-cols-2 md:grid-cols-3 lg:grid-cols-4 gap-6"
        >
          <AnimatePresence mode="popLayout">
            {filteredSkills.map((skill) => (
              <motion.div
                layout
                key={skill.name}
                initial={{ opacity: 0, scale: 0.8 }}
                animate={{ opacity: 1, scale: 1 }}
                exit={{ opacity: 0, scale: 0.8 }}
                transition={{ duration: 0.3 }}
                className="group relative"
              >
                <div className="absolute inset-0 bg-gradient-to-br from-accent/20 to-secondary/20 rounded-2xl blur-xl opacity-0 group-hover:opacity-100 transition-opacity duration-500"></div>
                <div className="relative h-full p-6 bg-slate-900/80 backdrop-blur-md border border-white/10 rounded-2xl flex flex-col items-center justify-center gap-4 hover:border-accent/50 transition-colors">
                  <div className="p-4 bg-white/5 rounded-2xl group-hover:bg-accent/10 group-hover:scale-110 transition-all duration-300">
                    <skill.icon className="w-10 h-10 text-gray-300 group-hover:text-accent transition-colors" />
                  </div>
                  <div className="text-center">
                    <h3 className="font-bold text-white text-lg mb-1 group-hover:text-accent transition-colors">{skill.name}</h3>
                    <span className="text-xs text-gray-500 uppercase tracking-widest font-semibold">{skill.category}</span>
                  </div>
                </div>
              </motion.div>
            ))}
          </AnimatePresence>
        </motion.div>
      </div>
    </section>
  );
};

export default Skills;