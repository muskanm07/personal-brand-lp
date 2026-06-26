export const siteContent = {
  company: "WHO IS OUTLIER",

  topBar: {
    left: "WHO IS OUTLIER",
    center: "Descubre En Qué Etapa Está Tu Marca Personal Para Escalar A €1M/Año... En Menos De 45 Segundos.",
    right: "+337 fundadores lo han recibido."
  },

  hero: {
    badge: "Solo para fundadores. No para creadores.",
    title: "Descubre en qué etapa está tu marca personal.",
    highlight: "Recibe una hoja de ruta personalizada para escalar hacia €1M/año.",
    description: "Completa un diagnóstico gratuito en menos de 45 segundos y descubre exactamente cuál es el siguiente paso para hacer crecer tu marca personal.",
    button: "Comenzar diagnóstico"
  },

  form: {
    title: "¿En qué etapa está tu marca personal hoy?",
    subtitle: "Responde unas breves preguntas para generar tu plan a medida.",
    placeholders: {
      firstName: "Nombre",
      lastName: "Apellido",
      email: "Correo Electrónico",
      businessName: "Nombre de tu Empresa / Negocio",
      selectPlaceholder: "Rango de Facturación Mensual"
    },
    revenueRanges: [
      { value: "0-5k", label: "€0 - €5,000 / mes" },
      { value: "5k-20k", label: "€5,000 - €20,000 / mes" },
      { value: "20k-50k", label: "€20,000 - €50,000 / mes" },
      { value: "50k+", label: "Más de €50,000 / mes" }
    ],
    submitBtn: "Obtener Mi Hoja De Ruta",
    trustFooter: "100% Gratis • Sin tarjetas de crédito",
    loadingText: "Analizando Perfil de Marca...",
    successTitle: "¡Hoja de Ruta Lista!",
    successDesc: "Tu diagnóstico personalizado ha sido enviado correctamente."
  }, // <--- This comma right here fixes your Vite compiler error!

  benefits: {
    sectionTagline: "CÓMO FUNCIONA",
    sectionTitle: "Una Estrategia Diseñada Para Fundadores",
    sectionSubtitle: "Olvídate de la creación de contenido genérico. Recibe un plan de acción real enfocado en la conversión empresarial.",
    items: [
      {
        title: "Diagnóstico Inmediato",
        desc: "Evaluamos de forma algorítmica la madurez actual de tu posicionamiento digital en menos de 45 segundos."
      },
      {
        title: "Puntos de Fuga Claros",
        desc: "Identifica con precisión exacta qué está impidiendo que tu perfil atraiga a tomadores de decisiones de alto nivel."
      },
      {
        title: "Plan de Crecimiento a 30 Días",
        desc: "Una secuencia estructurada semana a semana para convertir tu reputación en un motor predecible de ingresos."
      }
    ]
  },
   footer: {
    copyright: "© 2026 OUTLIER. Todos los derechos reservados.",
    legalLinks: [
      { label: "Términos de Servicio", href: "#" },
      { label: "Política de Privacidad", href: "#" },
      { label: "Contacto", href: "#" }
    ]
  }
};