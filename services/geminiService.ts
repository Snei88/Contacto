// Static Local Bot Service
// Replaces the Gemini AI with a pre-programmed knowledge base
// answering typical portfolio questions.

interface QAResponse {
  keywords: string[];
  response: string;
}

const KNOWLEDGE_BASE: QAResponse[] = [
  // SALUDOS Y CORTESÍA (1-5)
  {
    keywords: ['hola', 'buenas', 'hey', 'hello', 'hi', 'que tal', 'como estas', 'buenos dias', 'buenas tardes', 'buenas noches'],
    response: "¡Hola! 👋 Soy el asistente virtual de Esneyder. Estoy aquí para responder tus dudas sobre su perfil, habilidades o proyectos. ¿En qué te puedo ayudar?"
  },
  {
    keywords: ['gracias', 'agradecido', 'thanks', 'genial', 'excelente', 'ok', 'vale'],
    response: "¡Con gusto! 😊 Si necesitas más información sobre Esneyder, aquí sigo."
  },

  // NEGOCIOS, REUNIONES Y COTIZACIONES (NUEVO)
  {
    keywords: ['reunion', 'cita', 'agendar', 'meet', 'videollamada', 'zoom', 'teams', 'llamada', 'conversar', 'platicar', 'entrevista', 'juntarnos', 'disponibilidad'],
    response: "¡Claro que sí! 🤝 Esneyder estará encantado de agendar una reunión para conocer los detalles de tu proyecto. Por favor escríbele al WhatsApp (+57 3165513700) o al correo para coordinar fecha y hora."
  },
  {
    keywords: ['cotizacion', 'cotizar', 'presupuesto', 'propuesta', 'estimado', 'cuanto cuesta', 'valor', 'precio', 'costo', 'inversion', 'tarifa', 'cobras'],
    response: "Cada proyecto es único ✨. Para darte una cotización precisa y honesta, Esneyder necesita conocer los requerimientos específicos. Contáctalo sin compromiso para analizar tu idea y darte un presupuesto."
  },

  // CONTACTO (6-15)
  {
    keywords: ['contacto', 'contactar', 'llamar', 'telefono', 'celular', 'movil', 'whatsapp', 'numero'],
    response: "Puedes contactar a Esneyder directamente al WhatsApp o teléfono: +57 3165513700 📱."
  },
  {
    keywords: ['correo', 'email', 'mail', 'escribir', 'direccion'],
    response: "Su correo electrónico es: sneidercarmona8@hotmail.com 📧. Revisa su bandeja constantemente."
  },
  {
    keywords: ['redes', 'linkedin', 'github', 'social'],
    response: "Lo encuentras en LinkedIn como 'Esneyder Carmona Montoya' y en GitHub como 'Snei88' 🌐."
  },
  {
    keywords: ['donde', 'ubicacion', 'pais', 'ciudad', 'vives', 'resides'],
    response: "Esneyder vive en Colombia 🇨🇴, pero trabaja de forma remota para clientes de todo el mundo."
  },

  // PERFIL Y EXPERIENCIA (16-25)
  {
    keywords: ['quien es', 'sobre ti', 'perfil', 'bio', 'resumen', 'quien eres'],
    response: "Esneyder es un Desarrollador Fullstack Senior y Analista de Datos. Crea soluciones web/móviles y diseña dashboards profesionales para la toma de decisiones estratégicas."
  },
  {
    keywords: ['experiencia', 'años', 'trayectoria', 'seniority', 'senior'],
    response: "Tiene amplia experiencia desarrollando soluciones complejas, desde aplicaciones de escritorio y móviles con IA, hasta dashboards de alto impacto en Power BI y Looker."
  },
  {
    keywords: ['trabajo', 'contratar', 'disponible', 'freelance', 'fulltime', 'full time', 'contrato'],
    response: "¡Sí! Está disponible tanto para proyectos freelance como para contrataciones a tiempo completo. ¿Tienes una propuesta? Contáctalo."
  },
  {
    keywords: ['ingles', 'idioma', 'lenguaje'],
    response: "Su lengua nativa es el Español. Para detalles sobre su nivel de inglés, te sugiero contactarlo directamente."
  },

  // HABILIDADES Y TECNOLOGÍA (26-40)
  {
    keywords: ['habilidades', 'skills', 'que sabes', 'stack', 'tecnologias'],
    response: "Su stack es integral: Python, React, React Native, SQL, Power BI y Looker. Es experto tanto en desarrollo de software como en visualización de datos."
  },
  {
    keywords: ['backend', 'servidor', 'api', 'base de datos'],
    response: "En Backend domina Python (Django/FastAPI), Laravel (PHP) y Java. Maneja bases de datos SQL (MySQL, PostgreSQL) con soltura."
  },
  {
    keywords: ['frontend', 'diseño web', 'interfaz', 'ui', 'ux'],
    response: "En Frontend es experto en React JS, Tailwind CSS, HTML5 y JavaScript moderno, creando experiencias fluidas y responsivas."
  },
  {
    keywords: ['datos', 'data', 'analista', 'analisis', 'dashboard', 'power bi', 'looker', 'bi', 'business intelligence'],
    response: "Como Analista de Datos, Esneyder crea dashboards profesionales e interactivos utilizando Power BI y Looker Studio, transformando datos complejos en visualizaciones claras."
  },
  {
    keywords: ['movil', 'app', 'android', 'ios', 'mobile'],
    response: "Desarrolla aplicaciones móviles nativas e híbridas utilizando React Native y Android Studio."
  },
  {
    keywords: ['ia', 'inteligencia artificial', 'ai', 'gemini', 'openai', 'gpt'],
    response: "Es especialista integrando APIs de IA como Gemini y OpenAI en aplicaciones reales para potenciar la funcionalidad del software."
  },

  // PROYECTOS ESPECÍFICOS (41-50+)
  {
    keywords: ['proyectos', 'portafolio', 'que has hecho', 'trabajos'],
    response: "Tiene proyectos increíbles como un Asistente de Productividad, una App Móvil con IA y un Panel de Datos Gubernamental. Puedes verlos en la sección de 'Proyectos' de esta página."
  },
  {
    keywords: ['asistente', 'productividad', 'electron notes', 'notas'],
    response: "El 'Asistente de Productividad' es una app de escritorio (Electron + Python). Funciona como un cerebro digital. Código aquí: https://github.com/Snei88/electron-notes"
  },
  {
    keywords: ['app ia', 'ia app', 'aplicacion ia', 'movil ia'],
    response: "La 'App de IA' es una solución móvil hecha con React Native y Python. Código aquí: https://github.com/Snei88/IA-APP"
  },
  {
    keywords: ['panel', 'datos', 'dashboard', 'cali', 'gubernamental', 'cali500'],
    response: "El 'Panel de Datos' es un dashboard de alto rendimiento hecho con React y Vite. Código aquí: https://github.com/Snei88/Cali500"
  },
  {
    keywords: ['codigo', 'repo', 'git', 'fuente'],
    response: "Todo su código open source está disponible en su GitHub: https://github.com/Snei88"
  }
];

const FALLBACK_RESPONSE = "Lo siento 😅, no estoy programado para responder eso. Soy un asistente enfocado en la vida profesional de Esneyder. ¿Quieres saber sobre sus proyectos, agendar una reunión o ver su contacto?";

// Function to normalize text (remove accents, lowercase)
const normalize = (text: string) => {
  return text.toLowerCase().normalize("NFD").replace(/[\u0300-\u036f]/g, "");
};

// Main function replacing the API call
export const sendMessageToGemini = async (message: string): Promise<string> => {
  // Simulate network delay for realism
  await new Promise(resolve => setTimeout(resolve, 800));

  const normalizedMessage = normalize(message);

  // Search in Knowledge Base
  for (const entry of KNOWLEDGE_BASE) {
    // Check if ANY keyword from the entry exists in the message
    // We check if the keyword matches a whole word or a significant part
    const match = entry.keywords.some(keyword => normalizedMessage.includes(normalize(keyword)));
    
    if (match) {
      return entry.response;
    }
  }

  return FALLBACK_RESPONSE;
};