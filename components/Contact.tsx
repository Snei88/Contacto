import React, { useState, useRef } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { Mail, Phone, MapPin, Github, Linkedin, MessageCircle, Send, CheckCircle, Loader2, AlertCircle } from 'lucide-react';

const Contact: React.FC = () => {
  const [formData, setFormData] = useState({
    nombre: '',
    email: '',
    asunto: '',
    mensaje: ''
  });
  const [isSubmitting, setIsSubmitting] = useState(false);
  const [submitStatus, setSubmitStatus] = useState<'idle' | 'success' | 'error'>('idle');
  const formRef = useRef<HTMLFormElement>(null);

  const formId = "253455456535059";

  const handleChange = (e: React.ChangeEvent<HTMLInputElement | HTMLTextAreaElement>) => {
    const { name, value } = e.target;
    // Map internal state names to match what we display, though form submission uses input names directly
    if (name === 'q7_nombre') setFormData(prev => ({ ...prev, nombre: value }));
    if (name === 'q6_email') setFormData(prev => ({ ...prev, email: value }));
    if (name === 'q4_asunto') setFormData(prev => ({ ...prev, asunto: value }));
    if (name === 'q5_typeA5') setFormData(prev => ({ ...prev, mensaje: value }));
  };

  const handleSubmit = () => {
    if (!formData.nombre || !formData.email || !formData.mensaje) return;
    setIsSubmitting(true);
    setSubmitStatus('idle');
  };

  const handleIframeLoad = () => {
    if (isSubmitting) {
      setIsSubmitting(false);
      setSubmitStatus('success');
      setFormData({ nombre: '', email: '', asunto: '', mensaje: '' });
      
      // Resetear el formulario visualmente
      if (formRef.current) {
        formRef.current.reset();
      }

      setTimeout(() => setSubmitStatus('idle'), 5000);
    }
  };

  return (
    <footer id="contact" className="bg-slate-950 pt-20 pb-10 border-t border-white/5">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="grid md:grid-cols-2 gap-12 mb-16">
          {/* Información de Contacto */}
          <motion.div
            initial={{ opacity: 0, x: -20 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true }}
          >
            <h2 className="text-3xl md:text-4xl font-display font-bold text-white mb-6">
              ¿Listo para iniciar tu próximo proyecto?
            </h2>
            <p className="text-gray-400 text-lg mb-8">
              Estoy disponible para trabajos freelance y contrataciones a tiempo completo.
              Hablemos sobre cómo puedo agregar valor a tu equipo.
            </p>
            
            <div className="space-y-4">
              <div className="flex items-center gap-4 text-gray-300">
                <div className="w-10 h-10 rounded-full bg-white/5 flex items-center justify-center text-accent">
                  <Mail size={20} />
                </div>
                <span>sneidercarmona8@hotmail.com</span>
              </div>
              <div className="flex items-center gap-4 text-gray-300">
                <div className="w-10 h-10 rounded-full bg-white/5 flex items-center justify-center text-accent">
                  <Phone size={20} />
                </div>
                <span>+57 3165513700</span>
              </div>
              <div className="flex items-center gap-4 text-gray-300">
                <div className="w-10 h-10 rounded-full bg-white/5 flex items-center justify-center text-accent">
                  <MapPin size={20} />
                </div>
                <span>Remoto / Colombia</span>
              </div>
            </div>
          </motion.div>

          {/* Formulario Estilizado Integrado con JotForm */}
          <motion.div
            initial={{ opacity: 0, x: 20 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true }}
            className="p-6 bg-slate-900/50 rounded-2xl border border-white/5 relative overflow-hidden"
          >
            <AnimatePresence>
              {submitStatus === 'success' && (
                <motion.div 
                  initial={{ opacity: 0, y: -20 }}
                  animate={{ opacity: 1, y: 0 }}
                  exit={{ opacity: 0, y: -20 }}
                  className="absolute top-0 left-0 w-full bg-green-500/10 border-b border-green-500/20 p-4 flex items-center justify-center gap-2 text-green-400 font-medium z-10"
                >
                  <CheckCircle size={18} />
                  ¡Mensaje enviado correctamente!
                </motion.div>
              )}
            </AnimatePresence>

            {/* Iframe oculto para capturar la respuesta sin recargar */}
            <iframe 
              name="hidden_iframe" 
              id="hidden_iframe" 
              style={{ display: 'none' }} 
              onLoad={handleIframeLoad}
            ></iframe>

            <form 
              ref={formRef}
              action={`https://submit.jotform.com/submit/${formId}`}
              method="post" 
              target="hidden_iframe"
              onSubmit={handleSubmit}
              className="space-y-4 mt-4"
              acceptCharset="utf-8"
              autoComplete="on"
            >
              {/* Campos Ocultos Requeridos por JotForm */}
              <input type="hidden" name="formID" value={formId} />
              <input type="hidden" id="JWTContainer" value="" />
              <input type="hidden" id="cardinalOrderNumber" value="" />
              <input type="hidden" name="submitSource" value="unknown" />
              
              {/* Lógica Antispam de JotForm (Simple SPC) */}
              <input type="hidden" name="simple_spc" value={`${formId}-${formId}`} />
              
              {/* Honeypot para bots */}
              <div style={{ display: 'none' }}>
                Should be Empty: <input type="text" name="website" value="" />
              </div>

              <div className="grid grid-cols-2 gap-4">
                <input 
                  type="text" 
                  name="q7_nombre" // ID específico de JotForm
                  id="input_7"
                  value={formData.nombre}
                  onChange={handleChange}
                  placeholder="Nombre" 
                  required
                  className="w-full bg-white/5 border border-white/10 rounded-lg px-4 py-3 text-white focus:outline-none focus:border-accent transition-colors"
                />
                <input 
                  type="email" 
                  name="q6_email" // ID específico de JotForm
                  id="input_6"
                  value={formData.email}
                  onChange={handleChange}
                  placeholder="Email" 
                  required
                  className="w-full bg-white/5 border border-white/10 rounded-lg px-4 py-3 text-white focus:outline-none focus:border-accent transition-colors"
                />
              </div>
              <input 
                type="text" 
                name="q4_asunto" // ID específico de JotForm
                id="input_4"
                value={formData.asunto}
                onChange={handleChange}
                placeholder="Asunto" 
                required
                className="w-full bg-white/5 border border-white/10 rounded-lg px-4 py-3 text-white focus:outline-none focus:border-accent transition-colors"
              />
              <textarea 
                rows={4} 
                name="q5_typeA5" // ID específico de JotForm
                id="input_5"
                value={formData.mensaje}
                onChange={handleChange}
                placeholder="Tu mensaje..." 
                required
                className="w-full bg-white/5 border border-white/10 rounded-lg px-4 py-3 text-white focus:outline-none focus:border-accent transition-colors"
              ></textarea>
              
              <button 
                type="submit"
                id="input_2"
                disabled={isSubmitting}
                className="w-full bg-gradient-to-r from-accent to-secondary text-white font-bold py-3 rounded-lg hover:opacity-90 transition-all disabled:opacity-70 disabled:cursor-not-allowed flex items-center justify-center gap-2"
              >
                {isSubmitting ? (
                  <>
                    <Loader2 className="animate-spin" size={20} />
                    Enviando...
                  </>
                ) : (
                  <>
                    Enviar Mensaje <Send size={18} />
                  </>
                )}
              </button>
            </form>
          </motion.div>
        </div>

        <div className="pt-8 border-t border-white/5 flex flex-col md:flex-row justify-between items-center gap-4">
          <p className="text-gray-500 text-sm">
            © {new Date().getFullYear()} Esneyder Carmona Montoya. Todos los derechos reservados.
          </p>
          <div className="flex gap-4">
            <a 
              href="https://github.com/Snei88" 
              target="_blank" 
              rel="noopener noreferrer" 
              className="text-gray-400 hover:text-white transition-colors"
              title="GitHub"
            >
              <Github size={20} />
            </a>
            <a 
              href="https://www.linkedin.com/in/esneyder-carmona-montoya-1aba09377/" 
              target="_blank" 
              rel="noopener noreferrer" 
              className="text-gray-400 hover:text-white transition-colors"
              title="LinkedIn"
            >
              <Linkedin size={20} />
            </a>
            <a 
              href="https://wa.me/573165513700" 
              target="_blank" 
              rel="noopener noreferrer" 
              className="text-gray-400 hover:text-white transition-colors"
              title="WhatsApp"
            >
              <MessageCircle size={20} />
            </a>
          </div>
        </div>
      </div>
    </footer>
  );
};

export default Contact;