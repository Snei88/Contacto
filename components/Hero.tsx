import React, { useState, useEffect } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { ArrowRight } from 'lucide-react';

const fonts = [
  "'Space Grotesk', sans-serif",
  "'Anton', sans-serif",
  "'Pacifico', cursive",
  "'Orbitron', sans-serif",
  "'Playfair Display', serif"
];

const gradients = [
  "from-accent to-secondary",
  "from-purple-400 to-pink-600",
  "from-yellow-400 to-orange-500",
  "from-green-400 to-emerald-600",
  "from-red-500 to-rose-500"
];

const Hero: React.FC = () => {
  const [currentIndex, setCurrentIndex] = useState(0);

  useEffect(() => {
    const interval = setInterval(() => {
      setCurrentIndex((prev) => (prev + 1) % fonts.length);
    }, 1500);
    return () => clearInterval(interval);
  }, []);

  const handleContactClick = (e: React.MouseEvent<HTMLAnchorElement>) => {
    e.preventDefault();
    const element = document.getElementById('contact');
    if (element) {
      const headerOffset = 80;
      const elementPosition = element.getBoundingClientRect().top;
      const offsetPosition = elementPosition + window.pageYOffset - headerOffset;

      window.scrollTo({
        top: offsetPosition,
        behavior: "smooth"
      });
    }
  };

  return (
    <section id="home" className="relative min-h-screen flex items-center justify-center overflow-hidden pt-16">
      {/* Background Blobs */}
      <div className="absolute top-0 -left-4 w-72 h-72 bg-accent/30 rounded-full mix-blend-multiply filter blur-xl opacity-70 animate-blob"></div>
      <div className="absolute top-0 -right-4 w-72 h-72 bg-secondary/30 rounded-full mix-blend-multiply filter blur-xl opacity-70 animate-blob animation-delay-2000"></div>
      <div className="absolute -bottom-8 left-20 w-72 h-72 bg-purple-500/30 rounded-full mix-blend-multiply filter blur-xl opacity-70 animate-blob animation-delay-4000"></div>

      <div className="relative max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 z-10 text-center">
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.8 }}
        >
          <span className="inline-block py-1 px-3 rounded-full bg-white/5 border border-white/10 text-accent text-sm font-semibold mb-6">
            Disponible para proyectos
          </span>
          
          <h1 className="text-5xl md:text-7xl font-display font-bold text-white mb-6 tracking-tight flex flex-col md:block items-center justify-center gap-2">
            <span>Hola, soy</span>{' '}
            <div className="inline-block relative h-[1.2em] w-full md:w-auto min-w-[300px] align-middle">
              <AnimatePresence mode="wait">
                <motion.span 
                  key={currentIndex}
                  initial={{ opacity: 0, y: 20, scale: 0.9 }}
                  animate={{ opacity: 1, y: 0, scale: 1 }}
                  exit={{ opacity: 0, y: -20, scale: 0.9 }}
                  transition={{ duration: 0.4 }}
                  className={`absolute inset-0 md:relative text-transparent bg-clip-text bg-gradient-to-r ${gradients[currentIndex % gradients.length]} block md:inline`}
                  style={{ fontFamily: fonts[currentIndex % fonts.length] }}
                >
                  SneiderCM
                </motion.span>
              </AnimatePresence>
            </div>
          </h1>
          
          <p className="mt-4 text-xl md:text-2xl text-gray-400 max-w-2xl mx-auto font-light">
            Desarrollador Fullstack y Analista de Datos. Transformo datos en estrategias y código en soluciones robustas. Especializado en Dashboards Profesionales, Web, Móvil e IA.
          </p>

          <div className="mt-10 flex flex-col sm:flex-row gap-4 justify-center items-center">
            <motion.a 
              href="#contact"
              onClick={handleContactClick}
              whileHover={{ scale: 1.05 }}
              whileTap={{ scale: 0.95 }}
              className="px-8 py-3 rounded-full bg-accent text-primary font-bold flex items-center gap-2 hover:bg-cyan-300 transition-colors cursor-pointer"
            >
              Contactarme <ArrowRight size={20} />
            </motion.a>
          </div>
        </motion.div>

        {/* Floating tech badges */}
        <motion.div 
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          transition={{ delay: 1, duration: 1 }}
          className="mt-20 flex flex-wrap justify-center gap-4 opacity-50 grayscale hover:grayscale-0 transition-all duration-500"
        >
          {['Python', 'React', 'Power BI', 'SQL', 'Looker', 'Electron'].map((tech) => (
            <span key={tech} className="text-lg font-display font-bold text-slate-500 px-4">
              {tech}
            </span>
          ))}
        </motion.div>
      </div>
    </section>
  );
};

export default Hero;