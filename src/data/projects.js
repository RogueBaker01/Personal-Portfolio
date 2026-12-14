import { processImagePaths } from '@/utils/paths';

const projectsDataRaw = [
  {
    id: "iris",
    title: {
      es: "IRIS — Sistema de Asistencia Visual en Tiempo Real",
      en: "IRIS — Real-Time Visual Assistance System",
    },
    subtitle: {
      es: "Hackathon Troyano 2026 · Visión por Computadora & Edge AI",
      en: "Hackathon Troyano 2026 · Computer Vision & Edge AI",
    },
    status: {
      es: "Terminado",
      en: "Completed",
    },
    isOngoing: false,
    year: "2026",
    duration: {
      es: "Hackathon",
      en: "Hackathon",
    },
    team: {
      es: "Equipo multidisciplinario",
      en: "Multidisciplinary team",
    },
    role: {
      es: "Ingeniero de Visión por Computadora",
      en: "Computer Vision Engineer",
    },
    overview: {
      es: "Asistente visual para personas con discapacidad visual. Una cámara montada en el pecho transmite video hacia un pipeline de inferencia YOLOv8 + MiDaS (CUDA FP16), alcanzando 17–25 FPS con alertas de audio pre-generadas para navegación segura.",
      en: "Visual aid for the visually impaired. A chest-mounted camera streams video to a YOLOv8 + MiDaS inference pipeline (CUDA FP16), achieving 17–25 FPS with pre-generated audio alerts for safe navigation.",
    },
    objectives: {
      es: [
        "Detección de obstáculos y estimación de profundidad en tiempo real.",
        "Optimización de inferencia en GPU con CUDA FP16 para mantener 17–25 FPS.",
        "Retroalimentación auditiva inmediata de baja latencia.",
      ],
      en: [
        "Real-time obstacle detection and depth estimation.",
        "GPU inference optimization with CUDA FP16 to sustain 17–25 FPS.",
        "Low-latency immediate audio feedback.",
      ],
    },
    responsibilities: {
      es: [
        "Integración de YOLOv8 y MiDaS en un pipeline de inferencia continuo.",
        "Optimización de rendimiento en CUDA FP16 y generación de alertas de audio.",
      ],
      en: [
        "Integration of YOLOv8 and MiDaS into a continuous inference pipeline.",
        "CUDA FP16 performance optimization and audio alert generation.",
      ],
    },
    technologies: ["Python", "PyTorch", "YOLOv8", "MiDaS", "OpenCV", "CUDA"],
    links: {
      github: "https://github.com/RogueBaker01/fuzzy-enigma",
    },
    images: {
      hero: "/images/projects/iris.png",
      gallery: [],
    },
  },
  {
    id: "task-key",
    title: {
      es: "Task Key",
      en: "Task Key",
    },
    subtitle: {
      es: "Control Parental Gamificado · FastAPI & Azure",
      en: "Gamified Parental Control · FastAPI & Azure",
    },
    status: {
      es: "En producción",
      en: "In Production",
    },
    isOngoing: false,
    year: "2025",
    duration: {
      es: "Proyecto completo",
      en: "Full project",
    },
    team: {
      es: "Equipo de desarrollo",
      en: "Development team",
    },
    role: {
      es: "Desarrollador Backend & Cloud",
      en: "Backend & Cloud Developer",
    },
    overview: {
      es: "Aplicación de control parental y gamificación con backend en FastAPI + PostgreSQL desplegado en Azure Web Apps y frontend móvil en React Native.",
      en: "Parental control and gamification app featuring a FastAPI + PostgreSQL backend deployed on Azure Web Apps and a React Native mobile frontend.",
    },
    objectives: {
      es: [
        "Diseñar una API REST segura y escalable para gestión de tareas y recompensas.",
        "Desplegar servicios en producción sobre Azure Web Apps con PostgreSQL.",
      ],
      en: [
        "Design a secure, scalable REST API for task and reward management.",
        "Deploy production services on Azure Web Apps with PostgreSQL.",
      ],
    },
    responsibilities: {
      es: [
        "Arquitectura e implementación de la API REST con FastAPI y PostgreSQL.",
        "Configuración de despliegue continuo en Microsoft Azure.",
      ],
      en: [
        "Architecture and implementation of the REST API with FastAPI and PostgreSQL.",
        "Continuous deployment setup on Microsoft Azure.",
      ],
    },
    technologies: ["FastAPI", "PostgreSQL", "Python", "React Native", "Azure"],
    links: {
      github: "https://github.com/RogueBaker01/TaskKey-Back1",
    },
    images: {
      hero: "/images/projects/taskkey.png",
      gallery: [],
    },
  },
  {
    id: "sharks-from-space",
    title: {
      es: "Sharks from Space",
      en: "Sharks from Space",
    },
    subtitle: {
      es: "NASA Space Apps Challenge 2025",
      en: "NASA Space Apps Challenge 2025",
    },
    status: {
      es: "Terminado",
      en: "Completed",
    },
    isOngoing: false,
    year: "2025",
    duration: {
      es: "48 horas",
      en: "48 hours",
    },
    team: {
      es: "Equipo BlueSentinel",
      en: "BlueSentinel Team",
    },
    role: {
      es: "Desarrollador & Modelado de Datos",
      en: "Developer & Data Modeling",
    },
    overview: {
      es: "Modelo predictivo y marco matemático para analizar hábitats de depredadores marinos utilizando datos oceanográficos satelitales de la NASA.",
      en: "Predictive model and mathematical framework for analyzing marine predator habitats using NASA satellite oceanographic data.",
    },
    objectives: {
      es: [
        "Correlacionar variables oceanográficas satelitales con patrones de hábitat marino.",
        "Construir un modelo predictivo reproducible para conservación marina.",
      ],
      en: [
        "Correlate satellite oceanographic variables with marine habitat patterns.",
        "Build a reproducible predictive model for marine conservation.",
      ],
    },
    responsibilities: {
      es: [
        "Procesamiento de datos satelitales y desarrollo del modelo predictivo.",
      ],
      en: [
        "Satellite data processing and predictive model development.",
      ],
    },
    technologies: ["Python", "Data Science", "Satellite Data"],
    links: {
      github: "https://github.com/RogueBaker01/BlueSentinel",
    },
    images: {
      hero: "/images/projects/sharks.png",
      gallery: [],
    },
  },
  {
    id: "motion-segmentation",
    title: {
      es: "Segmentación de Movimiento por Clustering",
      en: "Motion Segmentation via Clustering",
    },
    subtitle: {
      es: "Investigación publicada en Revista TeCEO · Verano de la Ciencia UAQ 2024",
      en: "Published in TeCEO Journal · UAQ Science Summer 2024",
    },
    status: {
      es: "Publicado",
      en: "Published",
    },
    isOngoing: false,
    year: "2024",
    duration: {
      es: "Verano de Investigación",
      en: "Research Summer",
    },
    team: {
      es: "Investigación UAQ",
      en: "UAQ Research",
    },
    role: {
      es: "Investigador Principal",
      en: "Lead Researcher",
    },
    overview: {
      es: "Segmentación de movimiento en video mediante algoritmos de clustering DBSCAN y K-Means. Presentado en el Verano de la Ciencia UAQ 2024 y publicado en la revista TeCEO (doi:10.56913/teceo.6.12.119-128).",
      en: "Video motion segmentation using DBSCAN and K-Means clustering algorithms. Presented at UAQ Science Summer 2024 and published in the TeCEO journal (doi:10.56913/teceo.6.12.119-128).",
    },
    objectives: {
      es: [
        "Evaluar DBSCAN y K-Means para segmentación de movimiento en secuencias de video.",
        "Publicar resultados reproducibles en revista científica arbitrada.",
      ],
      en: [
        "Evaluate DBSCAN and K-Means for motion segmentation in video sequences.",
        "Publish reproducible results in a peer-reviewed scientific journal.",
      ],
    },
    responsibilities: {
      es: [
        "Implementación de algoritmos de clustering, experimentación y redacción del artículo.",
      ],
      en: [
        "Clustering algorithm implementation, experimentation, and paper authoring.",
      ],
    },
    technologies: ["Python", "OpenCV", "DBSCAN", "K-Means"],
    links: {
      github: "https://github.com/RogueBaker01/expert-pancake",
      demo: "https://teceo.slp.tecnm.mx/index.php/teceo/article/view/143",
    },
    images: {
      hero: "/images/projects/clustering.png",
      gallery: [],
    },
  },
  {
    id: "deck",
    title: {
      es: "Deck",
      en: "Deck",
    },
    subtitle: {
      es: "Multiplexor de terminal ligero para Google Antigravity",
      en: "Lightweight terminal multiplexer for Google Antigravity",
    },
    status: {
      es: "Activo",
      en: "Active",
    },
    isOngoing: true,
    year: "2026",
    duration: {
      es: "Proyecto continuo",
      en: "Ongoing",
    },
    team: {
      es: "Individual",
      en: "Solo",
    },
    role: {
      es: "Creador",
      en: "Creator",
    },
    overview: {
      es: "Multiplexor de terminal ligero inspirado en cmux para Google Antigravity (agy).",
      en: "Lightweight cmux-inspired terminal multiplexer for Google Antigravity (agy).",
    },
    objectives: {
      es: ["Gestionar múltiples sesiones de terminal de forma rápida y minimalista."],
      en: ["Manage multiple terminal sessions in a fast, minimalist way."],
    },
    responsibilities: {
      es: ["Diseño e implementación completa de la herramienta."],
      en: ["Full design and implementation of the tool."],
    },
    technologies: ["Terminal", "CLI", "JavaScript"],
    links: {
      github: "https://github.com/RogueBaker01/deck",
    },
    images: {
      hero: "/images/projects/deck.png",
      gallery: [],
    },
  },
  {
    id: "tablet-deck",
    title: {
      es: "Tablet Deck",
      en: "Tablet Deck",
    },
    subtitle: {
      es: "Stream Deck nativo para tablet Android + servidor ligero 24/7",
      en: "Native Stream Deck for Android tablet + lightweight 24/7 server",
    },
    status: {
      es: "Activo",
      en: "Active",
    },
    isOngoing: true,
    year: "2026",
    duration: {
      es: "Proyecto continuo",
      en: "Ongoing",
    },
    team: {
      es: "Individual",
      en: "Solo",
    },
    role: {
      es: "Creador",
      en: "Creator",
    },
    overview: {
      es: "Stream Deck nativo para tablet Android acompañado de un servidor ligero 24/7 sin dependencias externas (0 node_modules).",
      en: "Native Stream Deck for Android tablets paired with a lightweight 24/7 server with zero external dependencies (0 node_modules).",
    },
    objectives: {
      es: ["Control remoto de escritorio desde tablet Android con latencia mínima y cero dependencias."],
      en: ["Remote desktop control from an Android tablet with minimal latency and zero dependencies."],
    },
    responsibilities: {
      es: ["Desarrollo de la app cliente y del servidor ligero."],
      en: ["Development of the client app and lightweight server."],
    },
    technologies: ["Android", "Node.js", "WebSockets"],
    links: {
      github: "https://github.com/RogueBaker01/tablet-deck",
    },
    images: {
      hero: "/images/projects/tablet-deck.png",
      gallery: [],
    },
  },
  {
    id: "tof-camera-clustering",
    title: {
      es: "ToF Camera Clustering",
      en: "ToF Camera Clustering",
    },
    subtitle: {
      es: "Procesamiento de nubes de puntos y profundidad ToF",
      en: "ToF depth and point cloud clustering",
    },
    status: {
      es: "Terminado",
      en: "Completed",
    },
    isOngoing: false,
    year: "2025",
    duration: {
      es: "Proyecto de investigación",
      en: "Research project",
    },
    team: {
      es: "Individual",
      en: "Solo",
    },
    role: {
      es: "Desarrollador",
      en: "Developer",
    },
    overview: {
      es: "Segmentación y clustering de datos de profundidad capturados con cámara Time-of-Flight (ToF).",
      en: "Segmentation and clustering of depth data captured with a Time-of-Flight (ToF) camera.",
    },
    objectives: {
      es: ["Agrupar objetos en escenas 3D usando mapas de profundidad ToF."],
      en: ["Cluster objects in 3D scenes using ToF depth maps."],
    },
    responsibilities: {
      es: ["Implementación de algoritmos de clustering sobre datos de profundidad."],
      en: ["Implementation of clustering algorithms on depth data."],
    },
    technologies: ["Python", "Computer Vision", "ToF"],
    links: {
      github: "https://github.com/RogueBaker01/ToF_Camera_Clustering",
    },
    images: {
      hero: "/images/projects/tof.png",
      gallery: [],
    },
  },
];

export const PROJECTS_DATA = processImagePaths(projectsDataRaw);
export const projectsData = PROJECTS_DATA;
