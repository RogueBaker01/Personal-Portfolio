import { getImagePath } from '@/utils/paths';

export const JOURNEY_DATA = [
  {
    id: 'hackathon-apolo',
    marker: { es: '2º Lugar', en: '2nd Place' },
    markerSub: { es: 'Apolo', en: 'Apolo' },
    title: {
      es: 'Hackathon Apolo — 2º Lugar',
      en: 'Hackathon Apolo — 2nd Place',
    },
    role: {
      es: 'Segundo Lugar General',
      en: '2nd Place Overall',
    },
    date: {
      es: 'Hackathon Apolo',
      en: 'Hackathon Apolo',
    },
    description: {
      es: 'Obtención del 2º lugar en el Hackathon Apolo desarrollando una solución técnica completa en equipo.',
      en: 'Awarded 2nd place at Hackathon Apolo building a complete technical solution as a team.',
    },
    imageUrl: getImagePath('/logos/github.png'),
    invertLogo: false,
  },
  {
    id: 'hackathon-troyano-2026',
    marker: { es: '2026', en: '2026' },
    markerSub: { es: 'IRIS', en: 'IRIS' },
    title: {
      es: 'Hackathon Troyano 2026 — IRIS',
      en: 'Hackathon Troyano 2026 — IRIS',
    },
    role: {
      es: 'Visión por Computadora & Edge AI',
      en: 'Computer Vision & Edge AI',
    },
    date: {
      es: '2026',
      en: '2026',
    },
    description: {
      es: 'Sistema de asistencia visual en tiempo real para personas con discapacidad visual. Cámara montada en el pecho conectada a un pipeline de inferencia YOLOv8 + MiDaS (CUDA FP16) a 17–25 FPS con alertas de audio pre-generadas.',
      en: 'Real-time visual assistance system for the visually impaired. Chest-mounted camera streaming to a YOLOv8 + MiDaS inference pipeline (CUDA FP16) at 17–25 FPS with pre-generated audio alerts.',
    },
    imageUrl: getImagePath('/logos/github.png'),
    invertLogo: false,
  },
  {
    id: 'nasa-space-apps-2025',
    marker: { es: '2025', en: '2025' },
    markerSub: { es: 'NASA', en: 'NASA' },
    title: {
      es: 'NASA Space Apps Challenge 2025',
      en: 'NASA Space Apps Challenge 2025',
    },
    role: {
      es: 'Sharks from Space (BlueSentinel)',
      en: 'Sharks from Space (BlueSentinel)',
    },
    date: {
      es: 'Octubre 2025',
      en: 'October 2025',
    },
    description: {
      es: 'Modelo predictivo y marco matemático para analizar hábitats de depredadores marinos utilizando datos oceanográficos satelitales de la NASA.',
      en: 'Predictive model and mathematical framework for analyzing marine predator habitats using NASA satellite oceanographic data.',
    },
    imageUrl: getImagePath('/logos/nasa.png'),
    invertLogo: false,
  },
  {
    id: 'task-key',
    marker: { es: '2025', en: '2025' },
    markerSub: { es: 'Cloud', en: 'Cloud' },
    title: {
      es: 'Task Key — Control Parental Gamificado',
      en: 'Task Key — Gamified Parental Control',
    },
    role: {
      es: 'Backend & Cloud (FastAPI · PostgreSQL · Azure)',
      en: 'Backend & Cloud (FastAPI · PostgreSQL · Azure)',
    },
    date: {
      es: '2025',
      en: '2025',
    },
    description: {
      es: 'Diseño y despliegue en producción de API REST con FastAPI y PostgreSQL sobre Microsoft Azure Web Apps, integrada con aplicación móvil en React Native.',
      en: 'Design and production deployment of a FastAPI + PostgreSQL REST API on Microsoft Azure Web Apps, paired with a React Native mobile app.',
    },
    imageUrl: getImagePath('/logos/taskkey.png'),
    invertLogo: false,
  },
  {
    id: 'teceo-publication-2024',
    marker: { es: '2024', en: '2024' },
    markerSub: { es: 'Paper', en: 'Paper' },
    title: {
      es: 'Investigación Publicada — Revista TeCEO',
      en: 'Published Research — TeCEO Journal',
    },
    role: {
      es: 'Verano de la Ciencia UAQ 2024',
      en: 'UAQ Science Summer 2024',
    },
    date: {
      es: '2024',
      en: '2024',
    },
    description: {
      es: 'Segmentación de movimiento en video mediante clustering (DBSCAN y K-Means). Presentado en el Verano de la Ciencia UAQ 2024 y publicado en la revista TeCEO (doi:10.56913/teceo.6.12.119-128).',
      en: 'Video motion segmentation using DBSCAN and K-Means clustering. Presented at UAQ Science Summer 2024 and published in the TeCEO journal (doi:10.56913/teceo.6.12.119-128).',
    },
    imageUrl: getImagePath('/logos/github.png'),
    invertLogo: false,
  },
  {
    id: 'uaq',
    marker: { es: '2023', en: '2023' },
    markerSub: { es: 'UAQ', en: 'UAQ' },
    title: {
      es: 'Universidad Autónoma de Querétaro (UAQ)',
      en: 'Autonomous University of Querétaro (UAQ)',
    },
    role: {
      es: 'Ingeniería de Software (Graduación esperada 2027 · Promedio 9.3/10)',
      en: 'Software Engineering (Expected graduation 2027 · GPA 9.3/10)',
    },
    date: {
      es: '2023 - Presente',
      en: '2023 - Present',
    },
    description: {
      es: 'Formación en Ingeniería de Software con enfoque en Visión por Computadora, arquitectura backend y despliegues de Edge AI en la nube (Azure y AWS).',
      en: 'Software Engineering degree focused on Computer Vision, backend architecture, and cloud/Edge AI deployments (Azure & AWS).',
    },
    imageUrl: getImagePath('/logos/github.png'),
    invertLogo: false,
  },
];
