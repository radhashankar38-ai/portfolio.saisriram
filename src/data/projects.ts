import { Project } from '../types';

export const projectsData: Project[] = [
  // --- TIER 1: FLAGSHIP ENGINEERING SYSTEMS ---
  {
    id: 'ner-landslide-intelligence-system',
    title: 'NER Landslide Intelligence System',
    tagline: 'AI-Powered Topographic GIS Early Warning Platform for North-East India (SIH26001)',
    description: 'Autonomous disaster management and situational awareness platform monitoring 8 North-Eastern Indian states. Features a custom vector topographic GIS risk engine, explainable ML scoring with SHAP feature attribution, a 4-tier alert system (Normal/Watch/Warning/Critical), role-based access control, and automated PDF/CSV telemetry exports.',
    tier: 'flagship',
    category: 'AI & Multimodal',
    techStack: ['React 19', 'TypeScript', 'Tailwind CSS v4', 'Express', 'Node.js', 'Python', 'SHAP ML', 'Leaflet GIS'],
    liveUrl: 'https://sihapplication-neon.vercel.app/',
    landingUrl: 'https://sih-landingpage-77b6.vercel.app/',
    githubUrl: 'https://github.com/radhashankar38-ai/SIHAPPLICATION',
    image: 'https://images.unsplash.com/photo-1451187580459-43490279c0fa?w=800&q=80&auto=format&fit=crop',
    accent: '#00f0ff',
    metrics: ['8 States Covered', '4-Tier Telemetry', 'SHAP ML Attribution', 'Real-Time Topographic GIS'],
    architecture: {
      overview: 'End-to-end early warning telemetry pipeline combining live rainfall sensor inputs, digital elevation topography, and SHAP-explainable machine learning inference to predict landslide risks up to 48 hours in advance.',
      dataFlow: 'Sensory Feeds & Rain Gauges ➔ Express Ingestion Gateway ➔ Python SHAP ML Scorer ➔ Topographic GIS Vector Engine ➔ 4-Tier Alert Dispatch (Normal/Watch/Warning/Critical) ➔ Webhook & PDF/CSV Export',
      failureModes: 'Gracefully switches to offline cached hazard maps via service worker when remote telemetry sinks lose satellite connectivity; implements debounced geofenced risk thresholding to prevent alert fatigue.',
      shapExplainability: 'Extracts exact Shapley contribution values for slope steepness, 72-hour cumulative precipitation, and soil moisture saturation, rendering human-interpretable risk attribution charts for NDRF relief coordinators.'
    }
  },
  {
    id: 'pj-public-journal-social-platform',
    title: 'PJ — Public Journal Social Platform',
    tagline: 'Full-Stack Geospatial Social Journaling Engine with Supabase PostgreSQL RLS',
    description: 'A full-stack social journaling media platform supporting user follows, direct real-time messaging, Supabase PostgreSQL Row-Level Security (RLS) policies, interactive Leaflet map coordinate views, and Gemini AI integration for writing enhancement.',
    tier: 'flagship',
    category: 'Full-Stack Web',
    techStack: ['React 19', 'TypeScript', 'Vite 6', 'Tailwind CSS v4', 'Supabase (RLS)', 'Express', 'Gemini API', 'Leaflet'],
    liveUrl: 'https://pj-alpha-navy.vercel.app/',
    githubUrl: 'https://github.com/radhashankar38-ai/PJ',
    image: 'https://images.unsplash.com/photo-1524661135-423995f22d0b?w=800&q=80&auto=format&fit=crop',
    accent: '#38bdf8',
    metrics: ['PostgreSQL RLS Protected', 'Geospatial Map Views', 'Gemini AI Integration', 'Real-Time Messaging'],
    architecture: {
      overview: 'Multi-tenant social platform built around strict PostgreSQL Row-Level Security (RLS) policies enforcing privacy boundaries across user journal entries, geolocation coordinates, and private messaging threads.',
      dataFlow: 'Client UI ➔ Supabase Auth JWT ➔ PostgreSQL RLS Evaluation ➔ PostGIS Coordinates ➔ Leaflet Map Clustering ➔ Gemini Multimodal Text Polishing Pipeline',
      failureModes: 'Unauthorized cross-user queries are terminated directly at the database engine level via RLS; connection drops trigger optimistic UI queueing with automatic backoff retry.'
    }
  },
  {
    id: 'cloud-based-management-system',
    title: 'Cloud-Based Management System',
    tagline: 'Real-Time Enterprise Cloud Resource Tracking & Operations Dashboard',
    description: 'High-performance cloud resource monitoring and management system featuring live telemetry widgets, administrative role boundaries, state tracking, and analytical reporting across distributed cloud resources.',
    tier: 'flagship',
    category: 'Full-Stack Web',
    techStack: ['React', 'TypeScript', 'Vite', 'Tailwind CSS', 'Recharts', 'State Telemetry'],
    liveUrl: 'https://cloud-based-management-system-t8su.vercel.app/',
    image: 'https://images.unsplash.com/photo-1558494949-ef010cbdcc31?w=800&q=80&auto=format&fit=crop',
    accent: '#34d399',
    metrics: ['Real-Time Resource Metrics', 'Zero-Latency State Sync', 'Multi-Tenant RBAC', 'Cloud Telemetry'],
    architecture: {
      overview: 'Modular dashboard architecture with real-time SVG charting, server health telemetry streams, and atomic state updates.',
      dataFlow: 'Cloud Metric Streams ➔ Web Worker Aggregator ➔ Recharts Visualizer ➔ Administrative State Controller ➔ Telemetry Export'
    }
  },
  {
    id: 'jarvis-ai-system',
    title: 'J.A.R.V.I.S. AI System',
    tagline: 'Iron Man HUD Desktop AI Assistant with Computer-Vision Gesture Control',
    description: 'Multimodal desktop AI assistant featuring a webview Iron Man HUD, background Windows daemon, computer-vision Air Mouse hand-gesture tracking with OpenCV, ONNX Runtime acceleration, wakeword detection with emotional TTS, persistent JSON memory, and full OS/screen automation via PyAutoGUI.',
    tier: 'flagship',
    category: 'AI & Multimodal',
    techStack: ['Python', 'OpenCV', 'ONNX Runtime', 'PyAutoGUI', 'pywebview', 'pyttsx3', 'Bottle WSGI'],
    githubUrl: 'https://github.com/radhashankar38-ai/jarvis',
    demoDriveUrl: 'https://drive.google.com/drive/folders/1fCFvu2nho8nNC6dEIXz7BN2jEnQMJIUR',
    image: 'https://images.unsplash.com/photo-1508739773434-c26b3d09e071?w=800&q=80&auto=format&fit=crop',
    accent: '#f43f5e',
    metrics: ['Computer Vision Air Mouse', 'ONNX Accelerated', 'Iron Man HUD Webview', 'OS Automation Daemon'],
    architecture: {
      overview: 'Multi-process desktop system running a background Windows daemon that polls video frames from webcam for hand landmark coordinates, maps finger pinches to OS mouse events, and provides voice interaction via an Iron Man HUD.',
      dataFlow: 'Webcam Stream ➔ OpenCV ➔ ONNX Landmark Detector ➔ Pinch Gesture Classifier ➔ PyAutoGUI OS Event ➔ Bottle Local Bridge ➔ pywebview HUD Render',
      failureModes: 'Fails gracefully to keyboard/mouse input if lighting drops below OpenCV confidence threshold; voice recognition isolates background noise with ambient decibel calibration.'
    }
  },
  {
    id: 'cropdoc-ai',
    title: 'CropDoc AI',
    tagline: 'Multimodal Farm Health Intelligence & Plant Pathology Diagnostics',
    description: 'AgriTech diagnostic platform engineered for smallholder farmers. Combines live webcam crop capture, Google Gemini Multimodal API pathology diagnosis rendered in structured Markdown, and offline-capable local storage via IndexedDB.',
    tier: 'flagship',
    category: 'AI & Multimodal',
    techStack: ['React 19', 'TypeScript', 'Vite 6', 'Tailwind CSS v4', 'Gemini Vision API', 'react-webcam', 'IndexedDB'],
    githubUrl: 'https://github.com/radhashankar38-ai/cropdoc-ai',
    image: 'https://images.unsplash.com/photo-1530836369250-ef72a3f5cda8?w=800&q=80&auto=format&fit=crop',
    accent: '#10b981',
    metrics: ['Multimodal Plant Vision', 'Offline-First IndexedDB', 'Structured Markdown Remedies', 'Real-Time Webcam'],
    architecture: {
      overview: 'Edge-friendly agricultural diagnostic tool designed to operate reliably in low-connectivity rural environments by caching symptom databases locally and transmitting compressed image tensors to Gemini.',
      dataFlow: 'Webcam / File Upload ➔ Canvas Downsampling ➔ Gemini Multimodal Vision API ➔ Structured Plant Pathology Report ➔ IndexedDB Local Cache',
      failureModes: 'When internet connectivity is severed, previous diagnoses and emergency botanical treatment guides remain immediately readable from IndexedDB.'
    }
  },

  // --- TIER 2: SPECIALIZED APPLICATIONS & TOOLS ---
  {
    id: 'do-something',
    title: 'Do Something Platform',
    tagline: 'High-Velocity Interactive Task Execution Engine',
    description: 'Productivity and action execution platform designed for high-velocity personal workflow execution, dynamic state management, and frictionless task dispatch.',
    tier: 'specialized',
    category: 'Full-Stack Web',
    techStack: ['React', 'TypeScript', 'Tailwind CSS', 'Motion'],
    liveUrl: 'https://do-something-plum.vercel.app/',
    image: 'https://images.unsplash.com/photo-1484480974693-6ca0a78fb36b?w=800&q=80&auto=format&fit=crop',
    accent: '#a855f7',
    metrics: ['Frictionless UX', 'Zero-Lag State', 'Responsive Motion']
  },
  {
    id: 'vitality-plan-aura-health',
    title: 'Vitality Plan & Aura Health',
    tagline: 'AI Health Telemetry & Tool-Calling Nutrition Architecture',
    description: 'Dual health platforms: Vitality Plan uses Gemini structured tool-calling with Firebase to generate personalized nutrition plans; Aura Health delivers a real-time BMI and wearable telemetry stream dashboard with Recharts analytics.',
    tier: 'specialized',
    category: 'AI & Multimodal',
    techStack: ['React 19', 'TypeScript', 'Gemini API Tool-Calling', 'Firebase', 'Recharts', 'Express'],
    githubUrl: 'https://github.com/radhashankar38-ai/vitality-plan',
    image: 'https://images.unsplash.com/photo-1576091160399-112ba8d25d1d?w=800&q=80&auto=format&fit=crop',
    accent: '#ec4899',
    metrics: ['Gemini Tool-Calling', 'Firebase Realtime DB', 'Biometric Telemetry']
  },
  {
    id: 'oracle-android',
    title: 'Oracle — Native Android AI Chat',
    tagline: 'Native Kotlin Conversational Agent with ViewModel State Management',
    description: 'Native Android decision-making chat application built in Kotlin with persistent local conversation history, clean Android ViewModel architecture, custom mobile chat UI components, and Gemini AI integration.',
    tier: 'specialized',
    category: 'Mobile & Systems',
    techStack: ['Kotlin', 'Android Studio', 'Gradle Kotlin DSL', 'ViewModel Architecture', 'Gemini API'],
    githubUrl: 'https://github.com/radhashankar38-ai/oracle',
    image: 'https://images.unsplash.com/photo-1551650975-87deedd944c3?w=800&q=80&auto=format&fit=crop',
    accent: '#3b82f6',
    metrics: ['Native Android (Kotlin)', 'Clean Architecture', 'Persistent SQLite History']
  },
  {
    id: 'milos-starshard-odyssey',
    title: "Milo's Starshard Odyssey",
    tagline: '3D WebGL Browser Adventure Engine',
    description: 'Immersive 3D web game blending Three.js WebGL physics, canvas animations, Gemini procedural narrative generation, and interactive audio.',
    tier: 'specialized',
    category: '3D & Creative',
    techStack: ['Three.js', 'React', 'TypeScript', 'Gemini API', 'Canvas Confetti', 'Vite'],
    githubUrl: 'https://github.com/radhashankar38-ai/milos-starshard-odyssey',
    image: 'https://images.unsplash.com/photo-1506703719100-a0f3a48c0f86?w=800&q=80&auto=format&fit=crop',
    accent: '#8b5cf6',
    metrics: ['Three.js WebGL', 'Procedural Game Loop', '60 FPS Physics']
  },
  {
    id: 'pixelforge',
    title: 'PixelForge',
    tagline: 'Next-Generation AI Photo Retouching & Manipulation Workspace',
    description: 'Browser-based image manipulation suite combining HTML5 canvas pixel shaders with Gemini Vision for automated generative retouching and edge-aware filtering.',
    tier: 'specialized',
    category: '3D & Creative',
    techStack: ['React', 'TypeScript', 'Gemini Vision API', 'HTML5 Canvas', 'Tailwind CSS'],
    githubUrl: 'https://github.com/radhashankar38-ai/pixelforge',
    image: 'https://images.unsplash.com/photo-1541701494587-cb58502866ab?w=800&q=80&auto=format&fit=crop',
    accent: '#f97316',
    metrics: ['Hardware-Accelerated Canvas', 'Generative Inpainting', 'Client-Side Export']
  },
  {
    id: 'lyricist',
    title: 'Lyricist — Exact Lyrics Finder',
    tagline: 'Real-Time Synchronized Lyrics Engine with Socket.io & YouTube Sync',
    description: 'Synchronized music lyrics companion app featuring Fuse.js fuzzy search algorithms, Supabase database, QR code mobile pairing, and synchronized YouTube playback streams.',
    tier: 'specialized',
    category: 'Full-Stack Web',
    techStack: ['TypeScript', 'Socket.io', 'Supabase', 'Fuse.js', 'YouTube API', 'QR Code'],
    githubUrl: 'https://github.com/radhashankar38-ai/lyricist-exact-lyrics-finder',
    image: 'https://images.unsplash.com/photo-1511671782779-c97d3d27a1d4?w=800&q=80&auto=format&fit=crop',
    accent: '#06b6d4',
    metrics: ['Socket.io WebSocket Sync', 'Fuzzy Match Search', 'Multi-Screen QR Pairing']
  },
  {
    id: 'atomic-habits',
    title: 'Atomic-Habits — Native Android App',
    tagline: 'Flutter & Kotlin Habit Tracker with 4 Native Android Home Screen Widgets (v1.2.0)',
    description: 'Dark frosted-glass Android habit tracker, daily checklist, analytics suite, customizable AlarmManager notification engine, and 4 native Kotlin home-screen widgets built with Flutter and Kotlin. Features activity rings, quadratic streak scaling, offline-first SharedPreferences JSON backups, and exportable mastery certificates.',
    tier: 'specialized',
    category: 'Mobile & Systems',
    techStack: ['Flutter', 'Dart', 'Kotlin', 'Android Widgets', 'AlarmManager', 'SharedPreferences'],
    githubUrl: 'https://github.com/radhashankar38-ai/Atomic-Habits',
    downloadUrl: 'https://github.com/radhashankar38-ai/Atomic-Habits/raw/main/Atomic-Habits.apk',
    downloadLabel: 'Download APK',
    image: 'https://images.unsplash.com/photo-1434030216411-0b793f4b4173?w=800&q=80&auto=format&fit=crop',
    accent: '#eab308',
    metrics: ['Flutter + Kotlin (v1.2.0)', '4 Native Home Widgets', 'AlarmManager Notifications', 'Offline-First Backups'],
    architecture: {
      overview: 'Hybrid Flutter + native Kotlin Android architecture combining a frosted-glass Dart UI with native AppWidgetProviders, RemoteViewsService, and AlarmManager scheduling.',
      dataFlow: 'Flutter HabitStore ➔ SharedPreferences JSON Persistence ➔ Native Android Bridge ➔ Kotlin AppWidgetProviders (Rings, Motivation, To-Do, Timing) & BootReceiver Alarms',
      failureModes: 'Persists all habits, completions, and notification schedules locally with BootReceiver alarm restoration after device reboots and full JSON export/import backup.'
    }
  },
  {
    id: 'project-aura',
    title: 'PROJECT-A.U.R.A',
    tagline: 'Automated Database Telemetry & Dynamic State Bindings',
    description: 'Intelligent web application with automated database bindings, real-time data streaming, and state telemetry.',
    tier: 'specialized',
    category: 'Full-Stack Web',
    techStack: ['TypeScript', 'Supabase', 'Tailwind CSS', 'Vite'],
    githubUrl: 'https://github.com/radhashankar38-ai/PROJECT-A.U.R.A',
    image: 'https://images.unsplash.com/photo-1518770660439-4636190af475?w=800&q=80&auto=format&fit=crop',
    accent: '#06b6d4',
    metrics: ['Real-Time DB Sync', 'Reactive State Graph']
  },
  {
    id: 'reality-glitch',
    title: 'Reality Glitch',
    tagline: 'Branching Interactive Narrative & Procedural Adventure Canvas',
    description: 'Interactive AI-driven storytelling engine generating dynamic branching plotlines, procedural visual styles, and real-time choice trees via Google Gemini.',
    tier: 'specialized',
    category: '3D & Creative',
    techStack: ['React', 'TypeScript', 'Gemini API', 'Tailwind CSS', 'Canvas'],
    githubUrl: 'https://github.com/radhashankar38-ai/reality-glitch',
    image: 'https://images.unsplash.com/photo-1618005182384-a83a8bd57fbe?w=800&q=80&auto=format&fit=crop',
    accent: '#ec4899',
    metrics: ['Branching Decision DAG', 'Generative Story Engine']
  },
  {
    id: 'end4-pc',
    title: 'end4-pC — Custom Linux QML Shell',
    tagline: 'Declarative Linux Desktop Shell Architecture & System Customization',
    description: 'High-performance declarative Linux desktop environment setup written in QML and Shell/Bash for custom Linux distributions, optimized for low RAM footprint and keyboard navigation.',
    tier: 'specialized',
    category: 'Mobile & Systems',
    techStack: ['QML', 'Shell / Bash', 'Linux', 'Window Management'],
    githubUrl: 'https://github.com/radhashankar38-ai/end4-pC',
    image: 'https://images.unsplash.com/photo-1629654297299-c8506221ca97?w=800&q=80&auto=format&fit=crop',
    accent: '#6366f1',
    metrics: ['Ultra-Low Footprint', 'Hardware Compositor', 'Custom QML Widgets']
  },
  {
    id: 'personal-learning-agent',
    title: 'AI Personal Learning Agent (PLA)',
    tagline: 'Autonomous Directed Acyclic Graph (DAG) Career Mentorship Engine',
    description: 'National AI Hackathon architecture transforming user career targets into dynamic DAG learning roadmaps, backed by persistent vector memory, micro-assessments, and dropout prevention.',
    tier: 'specialized',
    category: 'AI & Multimodal',
    techStack: ['Flutter Web', 'FastAPI', 'Gemini 2.5 Flash', 'PostgreSQL', 'Vector DB', 'Docker'],
    demoDriveUrl: 'https://drive.google.com/file/d/18NZ7bYxR7iY6NZRv5ivhKLnjsF5F6zm8/view?usp=drivesdk',
    image: 'https://images.unsplash.com/photo-1620712943543-bcc4688e7485?w=800&q=80&auto=format&fit=crop',
    accent: '#14b8a6',
    metrics: ['DAG Learning Graph', 'FastAPI + Vector DB', 'Micro-Evaluation Engine']
  }
];
