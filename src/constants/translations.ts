export const translations = {
  en: {
    nav: {
      home: "Home",
      about: "About",
      stack: "Stack",
      experience: "Experience",
      projects: "Projects",
      contact: "Contact",
    },
    hero: {
      greeting: "Hi, I'm",
      name: "Julio Rubio",
      tagline: "Building digital experiences with code and passion.",
      subtitle: "Computer Engineer | Full Stack & Android Developer crafting scalable solutions.",
      cta: "Get in Touch",
      viewWork: "View My Work",
    },
    about: {
      title: "About Me",
      intro: "I don't just write code; I solve complex real-world problems.",
      description:
        "I am a Computer Engineer with over 2 years of experience developing web and mobile software. Specialized in building scalable solutions and optimizing processes using Agile methodologies. I am currently pursuing a Master's in Computer Engineering.",
      description2:
        "I have successfully delivered 8+ diverse projects, from comprehensive ERP systems to AI-driven agricultural tools. My versatility allows me to adapt to different languages like JavaScript, Python, or Kotlin to build efficient architectures.",
      highlights: {
        experience: "2+ Years Experience",
        projects: "8+ Projects Completed",
        clients: "Global & Local Clients",
      },
    },
    stack: {
      title: "My Tech Stack",
      subtitle: "Technologies I work with to bring ideas to life",
    },
    experience: {
      title: "Experience & Education",
      subtitle: "My professional journey and academic background",
      present: "Present",
      visitCompany: "Company",
      visitInstitution: "Institution",
      viewCertificate: "Certificate",
      jobs: [
        {
          title: "Digital Transformation & Dev Lead",
          company: "Tornimaq",
          period: "Jun 2024 - Jun 2025",
          description:
            "Designed and programmed a custom ERP system (billing, inventory, payroll). Implemented IT infrastructure from scratch, including local cloud and secure networks, automating 100% of critical processes.",
          type: "work",
          companyUrl: null,
          certificateUrl: "",
        },
        {
          title: "Full Stack & Android Developer",
          company: "Casa Creativa",
          period: "Oct 2022 - May 2023",
          description:
            "Developed responsive web applications and scalable e-commerce platforms. Implemented secure authentication and payment gateways, along with SEO optimization, achieving a 40% increase in client conversion rates.",
          type: "work",
          companyUrl: "https://www.casacreativa.io",
          certificateUrl: "",
        },
        {
          title: "Master's in Computer Engineering",
          company: "University of Granada",
          period: "In Progress",
          description:
            "Master's degree in computer engineering, with an emphasis on software development, AI, and project management.",
          type: "education",
          companyUrl: "https://www.ugr.es/",
          certificateUrl: "",
        },
        {
          title: "Systems Engineering Degree",
          company: "Universidad del Magdalena",
          period: "Graduated",
          description:
            "Bachelor's degree with a focus on Software Development. Recipient of Artistic Merit Scholarship.",
          type: "education",
          companyUrl: "https://www.unimagdalena.edu.co/",
          certificateUrl: "/assets/projects/diploma-julio-rubio.webp",
        },
      ],
    },
    projects: {
      title: "Featured Projects",
      subtitle: "A selection of my recent work",
      viewCode: "View Code",
      liveDemo: "Go to Website",
      googlePlay: "Google Play",
      privateImplementation: "Private Implementation",
      comingSoonPlay: "Coming soon to Google Play",
      items: [
        {
          title: "Anizen",
          description:
            "Native Android app to discover and track anime, built with MVVM and Jetpack Compose. It features typo-tolerant search with acronym support, detail pages, favorites with status and ratings, episode progress, a weekly airing schedule and push notifications. Firebase handles accounts and data, Room stores local progress, and a Python pipeline keeps the catalog updated. In development.",
          tech: ["Kotlin", "Jetpack Compose", "MVVM", "Firebase", "Room", "Python"],
          github: null,
          demo: null,
          comingSoon: true,
          image: "/assets/projects/anizen.webp",
        },
        {
          title: "CEDE · School Website & Admin Panel",
          description:
            "Client project for Centro Educativo Divina Enseñanza, a school in Santa Marta, Colombia: public website and internal admin panel. Families request certificates online, upload proof of payment and track progress with a code, while staff manage certificates, news, admissions and messages based on their role. Includes login lockout after failed attempts and a history of every status change. Delivered, pending deployment by the client.",
          tech: ["Next.js", "TypeScript", "PostgreSQL", "Prisma", "Zod", "Tailwind CSS"],
          github: null,
          demo: null,
          isPrivate: true,
          image: "/assets/projects/cede.webp",
        },
        {
          title: "Okarina",
          description:
            "Personal music streaming app for Anime soundtracks. Built with Flutter using Clean Architecture and BLoC pattern for robust state management. Integrates Dio for networking, GetIt for dependency injection, and GoRouter for routing, ensuring scalability. Features custom playlists, multi-language support (EN, ES, PT), and a polished UI.",
          tech: ["Flutter", "Dart", "Bloc", "Clean Arch", "GetIt", "Dio"],
          github: null,
          demo: "https://play.google.com/store/apps/details?id=com.animotion.okarina&hl=es_CO&gl=US",
          image: "/assets/projects/okarina.webp",
        },
        {
          title: "Tornimaq ERP & Private Cloud",
          description:
            "Design and development of a custom ERP that centralized inventory, sales, billing, accounting, payroll, and advisor commission calculations, completely replacing manual management. I also implemented the IT infrastructure from scratch: local private cloud, secure network, servers, and POS terminals, ensuring high availability.",
          tech: ["React", "Node.js", "PostgreSQL", "Docker", "Private Cloud", "Windows Server"],
          github: null,
          demo: null,
          isPrivate: true,
          image: "/assets/projects/tornimaq.webp",
        },
        {
          title: "World Cup 2026 Prediction Model",
          description:
            "Score prediction system combining an Elo-anchored Dixon-Coles model with betting market odds, plus a Monte Carlo simulation of the whole tournament. A decision layer picks each score based on the competition's scoring rules. I used it in a Polla Ya prediction pool with other developers and finished 1st, winning the €500 prize. Flask dashboard with live results, deployed with Docker on a VPS.",
          tech: ["Python", "pandas", "SciPy", "Monte Carlo", "Flask", "Docker"],
          github: "https://github.com/Juliorubiodev/worldcup2026-predictor",
          demo: null,
          image: "/assets/projects/mundial-2026.webp",
        },
        {
          title: "AI Agro-Tech Solution",
          description:
            "AI system for phytopathology detection (Cordana, Sigatoka, Pestalotiopsis) via image recognition in banana crops at all growth stages. It significantly reduces economic losses and enables the prediction of future banana stock for exportation.",
          tech: ["Python", "TensorFlow", "Kotlin", "Firebase", "Firebase Auth"],
          github: "https://github.com/Juliorubiodev/Banana-REPO",
          demo: null,
          image: "/assets/projects/ia-agro-tech.webp",
        },
        {
          title: "One Piece TCG Card Manager",
          description:
            "Full-stack platform to catalog, price and sell a One Piece TCG collection of over 850 cards. A FastAPI + SQLite backend stores the catalog and market prices, while a computer vision pipeline (OpenCV + ONNX OCR) identifies each card, its code, edition and quantity from phone photos. The React + TypeScript site worked as a public sales catalog, and a shop in Málaga bought the whole collection for €4,500.",
          tech: ["FastAPI", "Python", "React", "TypeScript", "SQLite", "OpenCV", "OCR"],
          github: "https://github.com/Juliorubiodev/onepiece-cards",
          demo: null,
          image: "/assets/projects/onepiece-cards.webp",
        },
        {
          title: "Smash OBS API",
          description:
            "Commissioned tool built for Smash Granada's tournament streams. Stage bans and picks are made on a tablet and appear instantly on the OBS broadcast through WebSockets. It enforces the ban order for each game, supports several matches at once, and lets the referee undo, reset or force a phase.",
          tech: ["Node.js", "Express", "Socket.IO", "JavaScript", "OBS Studio"],
          github: null,
          demo: null,
          isPrivate: true,
          image: "/assets/projects/smash-obs.webp",
        },
      ],
    },
    footer: {
      ready: "Ready to start a project?",
      letsTalk: "Let's build something amazing together.",
      contactMe: "Contact Me",
      downloadResume: "Download Resume",
      author: "Julio Rubio · Computer Engineer",
      slogan: "Let’s turn ideas into scalable software.",
    },
    emailCopy: {
      success: "Email copied to clipboard!",
      error: "Failed to copy email",
    },
  },
  es: {
    nav: {
      home: "Inicio",
      about: "Sobre Mí",
      stack: "Tecnologías",
      experience: "Experiencia",
      projects: "Proyectos",
      contact: "Contacto",
    },
    hero: {
      greeting: "Hola, soy",
      name: "Julio Rubio",
      tagline: "Construyendo experiencias digitales con código y pasión.",
      subtitle: "Ingeniero Informático | Desarrollador Full Stack y Android creando soluciones escalables.",
      cta: "Contáctame",
      viewWork: "Ver Mi Trabajo",
    },
    about: {
      title: "Sobre Mí",
      intro: "No solo escribo código; resuelvo problemas reales.",
      description:
        "Soy Ingeniero Informático con más de 2 años de experiencia desarrollando software web y móvil. Me especializo en crear soluciones tecnológicas escalables y optimizar procesos mediante metodologías ágiles. Actualmente me encuentro cursando la Maestría en Ingeniería Informática.",
      description2:
        "He liderado y completado más de 8 proyectos diversos, desde sistemas ERP complejos hasta herramientas de IA para el agro. Mi versatilidad me permite adaptarme a distintos lenguajes como JavaScript, Python o Kotlin para construir arquitecturas eficientes.",
      highlights: {
        experience: "2+ Años de Experiencia",
        projects: "8+ Proyectos Completados",
        clients: "Clientes Globales y Locales",
      },
    },
    stack: {
      title: "Mi Stack Tecnológico",
      subtitle: "Tecnologías que uso para dar vida a las ideas",
    },
    experience: {
      title: "Experiencia y Educación",
      subtitle: "Mi trayectoria profesional y formación académica",
      present: "Presente",
      visitCompany: "Empresa",
      visitInstitution: "Institución",
      viewCertificate: "Certificado",
      jobs: [
        {
          title: "Líder de Desarrollo y Transformación Digital",
          company: "Tornimaq",
          period: "Jun 2024 - Jun 2025",
          description:
            "Diseñé y programé un ERP a medida (facturación, inventario, nómina). Implementé infraestructura IT desde cero, nube local y redes seguras, automatizando el 100% de los procesos críticos.",
          type: "work",
          companyUrl: null,
          certificateUrl: "",
        },
        {
          title: "Desarrollador Full Stack & Android",
          company: "Casa Creativa",
          period: "Oct 2022 - May 2023",
          description:
            "Desarrollo de aplicaciones web responsivas y plataformas de comercio electrónico escalables. Implementación de autenticación segura y pasarelas de pago, junto con optimización SEO, logrando un aumento del 40% en la conversión de clientes.",
          type: "work",
          companyUrl: "https://www.casacreativa.io",
          certificateUrl: "",
        },
        {
          title: "Maestría en Ingeniería Informática",
          company: "Universidad de Granada",
          period: "En Curso",
          description:
            "Maestría en ingeniería informática, con énfasis en desarrollo de software, IA y gestión de proyectos.",
          type: "education",
          companyUrl: "https://www.ugr.es/",
          certificateUrl: "",
        },
        {
          title: "Grado en Ingeniería de Sistemas",
          company: "Universidad del Magdalena",
          period: "Graduado",
          description: "Título profesional con enfoque en desarrollo de software. Ganador de Beca al Mérito Artístico.",
          type: "education",
          companyUrl: "https://www.unimagdalena.edu.co/",
          certificateUrl: "/assets/projects/diploma-julio-rubio.webp",
        },
      ],
    },
    projects: {
      title: "Proyectos Destacados",
      subtitle: "Una selección de mi trabajo reciente",
      viewCode: "Ver Código",
      liveDemo: "Ver Sitio Web",
      googlePlay: "Google Play",
      privateImplementation: "Implementación Privada",
      comingSoonPlay: "Próximamente en Google Play",
      items: [
        {
          title: "Anizen",
          description:
            "App Android nativa para descubrir y seguir anime, construida con MVVM y Jetpack Compose. Tiene un buscador que tolera errores y reconoce acrónimos, fichas, favoritos con estado y nota, progreso por episodio, horario semanal de emisión y notificaciones push. Firebase gestiona las cuentas y los datos, Room guarda el progreso local y un proceso en Python mantiene el catálogo actualizado. En desarrollo.",
          tech: ["Kotlin", "Jetpack Compose", "MVVM", "Firebase", "Room", "Python"],
          github: null,
          demo: null,
          comingSoon: true,
          image: "/assets/projects/anizen.webp",
        },
        {
          title: "CEDE · Web y Panel de Gestión",
          description:
            "Proyecto para el Centro Educativo Divina Enseñanza, un colegio de Santa Marta (Colombia): sitio público y panel interno. Las familias solicitan certificados en línea, suben el comprobante de pago y siguen el estado con un código, mientras el personal gestiona certificados, noticias, admisiones y mensajes según su rol. Incluye bloqueo de acceso tras intentos fallidos e historial de cada cambio de estado. Entregado, pendiente de despliegue por parte del cliente.",
          tech: ["Next.js", "TypeScript", "PostgreSQL", "Prisma", "Zod", "Tailwind CSS"],
          github: null,
          demo: null,
          isPrivate: true,
          image: "/assets/projects/cede.webp",
        },
        {
          title: "Okarina",
          description:
            "App de streaming de música anime. Construida en Flutter aplicando Clean Architecture y patrón BLoC para gestión de estado. Integra Dio para peticiones, GetIt para inyección de dependencias y GoRouter para navegación escalable. Cuenta con playlists personalizadas, soporte multi-idioma (ES, EN, PT) y una interfaz optimizada.",
          tech: ["Flutter", "Dart", "Bloc", "Clean Arch", "GetIt", "Dio"],
          github: null,
          demo: "https://play.google.com/store/apps/details?id=com.animotion.okarina&hl=es_CO&gl=US",
          image: "/assets/projects/okarina.webp",
        },
        {
          title: "Tornimaq ERP & Nube Privada",
          description:
            "Diseño y desarrollo de un ERP a medida que centralizó inventario, ventas, facturación, contabilidad, nómina y cálculo de comisiones por asesor, reemplazando por completo la gestión manual y mejorando la trazabilidad de la información. También implementé la infraestructura IT desde cero: nube privada local, red segura, servidores y múltiples terminales (POS), con control de accesos y respaldos para asegurar alta disponibilidad y continuidad operativa.",
          tech: ["React", "Node.js", "PostgreSQL", "Docker", "Nube Privada", "Windows Server"],
          github: null,
          demo: null,
          isPrivate: true,
          image: "/assets/projects/tornimaq.webp",
        },
        {
          title: "Predicción del Mundial 2026",
          description:
            "Sistema que pronostica marcadores combinando un modelo Dixon-Coles anclado a Elo con las cuotas de las casas de apuestas, y que simula el torneo completo con Monte Carlo. Una capa de decisión elige cada marcador según las reglas de puntuación de la competición. Lo usé en una porra de la app Polla Ya con otros desarrolladores y quedé 1.º, con un premio de 500 €. Panel en Flask con resultados en vivo, desplegado con Docker en un VPS.",
          tech: ["Python", "pandas", "SciPy", "Monte Carlo", "Flask", "Docker"],
          github: "https://github.com/Juliorubiodev/worldcup2026-predictor",
          demo: null,
          image: "/assets/projects/mundial-2026.webp",
        },
        {
          title: "Solución IA Agro-Tech",
          description:
            "Sistema de Inteligencia Artificial para la detección de fitopatologías (cordana, sigatoka, pestalotiopsis) por reconocimiento de imágenes en cultivos de plátano en todas las etapas de crecimiento, reduciendo pérdidas económicas significativas y permitiendo predecir las existencias futuras de plátanos de cara a la exportación.",
          tech: ["Python", "TensorFlow", "Kotlin", "Firebase", "Firebase Auth"],
          github: "https://github.com/Juliorubiodev/Banana-REPO",
          demo: null,
          image: "/assets/projects/ia-agro-tech.webp",
        },
        {
          title: "Gestor de Cartas One Piece TCG",
          description:
            "Plataforma full-stack para catalogar, valorar y vender una colección de One Piece TCG de más de 850 cartas. El backend en FastAPI + SQLite guarda el catálogo y los precios de mercado, y un sistema de visión por computador (OpenCV + OCR ONNX) identifica cada carta, su código, edición y cantidad a partir de fotos de móvil. La web en React + TypeScript sirvió como catálogo público de venta, y una tienda de Málaga compró la colección completa por 4.500 €.",
          tech: ["FastAPI", "Python", "React", "TypeScript", "SQLite", "OpenCV", "OCR"],
          github: "https://github.com/Juliorubiodev/onepiece-cards",
          demo: null,
          image: "/assets/projects/onepiece-cards.webp",
        },
        {
          title: "Smash OBS API",
          description:
            "Herramienta creada por encargo para las retransmisiones de Smash Granada. Los baneos y la elección de escenario se hacen desde una tablet y aparecen al instante en la emisión de OBS mediante WebSockets. Controla el orden de baneos de cada partida, admite varios enfrentamientos a la vez y permite al árbitro deshacer, reiniciar o forzar una fase.",
          tech: ["Node.js", "Express", "Socket.IO", "JavaScript", "OBS Studio"],
          github: null,
          demo: null,
          isPrivate: true,
          image: "/assets/projects/smash-obs.webp",
        },
      ],
    },
    footer: {
      ready: "¿Listo para comenzar un proyecto?",
      letsTalk: "Construyamos algo increíble juntos.",
      contactMe: "Contáctame",
      downloadResume: "Descargar CV",
      author: "Julio Rubio · Ingeniero Informático",
      slogan: "Convirtamos tus ideas en software escalable.",
    },
    emailCopy: {
      success: "¡Email copiado al portapapeles!",
      error: "Error al copiar el email",
    },
  },
} as const;

export type Language = "en" | "es";
export type Translations = typeof translations;
