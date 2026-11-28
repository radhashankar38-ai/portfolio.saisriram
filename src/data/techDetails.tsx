import React from 'react';
import {
  SiReact,
  SiNextdotjs,
  SiTypescript,
  SiTailwindcss,
  SiPython,
  SiJavascript,
  SiHtml5,
  SiCss,
  SiCplusplus,
  SiKotlin,
  SiGnubash,
  SiNodedotjs,
  SiExpress,
  SiFastapi,
  SiSupabase,
  SiPostgresql,
  SiFirebase,
  SiDocker,
  SiLinux,
  SiGit,
  SiGithub,
  SiVercel,
  SiThreedotjs,
  SiOpencv,
  SiOnnx,
  SiArduino,
  SiLeaflet,
  SiSocketdotio,
  SiGoogle,
  SiAnthropic,
  SiVite,
  SiAndroid,
  SiEspressif,
  SiScikitlearn
} from 'react-icons/si';

export interface AppliedProject {
  id: string;
  name: string;
  role: string;
  description: string;
  impact: string;
  url?: string;
  github?: string;
}

export interface TechDetail {
  id: string;
  name: string;
  category: 'AI & Vision' | 'Frontend & 3D' | 'Backend & Cloud' | 'Languages & Systems' | 'Embedded & IoT';
  icon: React.ReactNode;
  hoverColor: string;
  level: string;
  proficiencyScore: number;
  progressJourney: string;
  capabilities: string[];
  appliedProjects: AppliedProject[];
  officialDocUrl?: string;
}

export const techDetailsData: TechDetail[] = [
  {
    id: 'typescript',
    name: 'TypeScript',
    category: 'Languages & Systems',
    icon: <SiTypescript />,
    hoverColor: '#3178c6',
    level: 'Production Expert • Strict Typing',
    proficiencyScore: 96,
    progressJourney:
      'Transitioned from dynamic JavaScript to rigorous, strict-mode TypeScript across enterprise systems. Mastered advanced generics, discriminated union state machines, utility type transformations, and schema-driven end-to-end validation. Now standardizes all production web architectures with zero "any" tolerances, guaranteed type safety between database schema definitions and client state graphs.',
    capabilities: [
      'Discriminated unions & exhaustive pattern matching',
      'Generic type inference & custom type utilities',
      'End-to-end type sharing with Supabase PostgreSQL schemas',
      'Runtime schema validation with zero runtime overhead',
      'Strict null checking and immutable state structures'
    ],
    appliedProjects: [
      {
        id: 'ner-landslide-intelligence-system',
        name: 'NER Landslide Intelligence System (SIH26001)',
        role: 'Lead Architect & Topographic Vector Engine',
        description:
          'Constructed strict domain type contracts modeling geospatial sensor streams, 4-tier alert threshold states, and SHAP explainability tensors across 8 North-Eastern states.',
        impact: 'Zero runtime type faults during peak sensor simulation stress tests.',
        url: 'https://sihapplication-neon.vercel.app/',
        github: 'https://github.com/radhashankar38-ai/SIHAPPLICATION'
      },
      {
        id: 'pj-public-journal-social-platform',
        name: 'PJ — Public Journal Social Platform',
        role: 'Full-Stack Type Integration',
        description:
          'Synced auto-generated Supabase PostgreSQL database types with client state, ensuring end-to-end integrity across user journals, GPS coordinate clusters, and real-time direct messages.',
        impact: 'Full compile-time safety across multi-user RLS database queries.',
        url: 'https://pj-alpha-navy.vercel.app/',
        github: 'https://github.com/radhashankar38-ai/PJ'
      },
      {
        id: 'cropdoc-ai',
        name: 'CropDoc AI',
        role: 'Client Engine & Offline Cache State',
        description:
          'Designed typed state controllers managing webcam image frame buffers, Gemini Multimodal API pathology response parsers, and IndexedDB caching records.',
        impact: 'Seamless fallback and offline diagnostic persistence.',
        github: 'https://github.com/radhashankar38-ai/cropdoc-ai'
      }
    ],
    officialDocUrl: 'https://www.typescriptlang.org'
  },
  {
    id: 'react',
    name: 'React 19',
    category: 'Frontend & 3D',
    icon: <SiReact />,
    hoverColor: '#61dafb',
    level: 'Production Expert • Modern Primitives',
    proficiencyScore: 95,
    progressJourney:
      'Progressed through classic component lifecycles to modern React 19 concurrent features, Actions, optimistic UI state transitions, and server-client composition boundaries. Specializes in building low-latency, fluid interfaces that render complex real-time telemetry, 3D WebGL canvases, and interactive geospatial mapping tools without frame drops.',
    capabilities: [
      'React 19 concurrent rendering & optimistic UI mutations',
      'Custom reactive hook architectures & telemetry streams',
      'High-performance WebGL / Three.js canvas integration',
      'Frictionless component modularity with Tailwind CSS v4',
      'Debounced state controllers for intense GIS data feeds'
    ],
    appliedProjects: [
      {
        id: 'ner-landslide-intelligence-system',
        name: 'NER Landslide Intelligence System',
        role: 'Frontend Telemetry & Map Visualization',
        description:
          'Engineered the mission-control situational awareness dashboard displaying live topographic risk layers, multi-layer GIS controls, and SHAP feature attribution charts.',
        impact: 'Maintained 60 FPS performance even while rendering live multi-state geospatial overlays.',
        url: 'https://sihapplication-neon.vercel.app/'
      },
      {
        id: 'pj-public-journal-social-platform',
        name: 'PJ — Public Journal Social Platform',
        role: 'Interactive Social UI & Real-Time Feed',
        description:
          'Implemented instant optimistic journal publishing, real-time message feeds, interactive Leaflet coordinate browsing, and AI-assisted text editor controls.',
        impact: 'Instantaneous UI feedback with sub-50ms perceived latency.',
        url: 'https://pj-alpha-navy.vercel.app/'
      },
      {
        id: 'vitality-plan-aura-health',
        name: 'Vitality Plan & Aura Health',
        role: 'Biometric Stream Visualizer',
        description:
          'Built responsive biometric monitoring panels and Recharts analytical dashboards synchronized with Firebase real-time database feeds.',
        impact: 'Instantaneous biometrics recalculation and interactive dietary plan generator.',
        github: 'https://github.com/radhashankar38-ai/vitality-plan'
      }
    ],
    officialDocUrl: 'https://react.dev'
  },
  {
    id: 'python',
    name: 'Python',
    category: 'Languages & Systems',
    icon: <SiPython />,
    hoverColor: '#3776ab',
    level: 'Production Expert • Systems & AI',
    proficiencyScore: 94,
    progressJourney:
      'Grew from scripting fundamentals to building production-grade asynchronous services, machine learning explainability pipelines, computer-vision background daemons, and OS-level automation frameworks. Frequently leverages NumPy, OpenCV, ONNX Runtime, and FastAPI to deliver high-throughput, latency-critical intelligent automation.',
    capabilities: [
      'Asynchronous microservices with FastAPI & asyncio',
      'Computer vision frame manipulation with OpenCV & NumPy',
      'Low-latency model execution via ONNX Runtime',
      'SHAP explainable AI attribution computations',
      'Background daemonization & OS automation with PyAutoGUI'
    ],
    appliedProjects: [
      {
        id: 'jarvis-ai-system',
        name: 'J.A.R.V.I.S. AI System',
        role: 'Core Daemon & Computer Vision Pipeline',
        description:
          'Engineered a persistent Windows background daemon that continuously captures webcam frames, detects hand landmarks in real time, classifies pinch gestures into mouse clicks, and bridges to a webview Iron Man HUD.',
        impact: 'Smooth air-mouse control with sub-25ms gesture classification response.',
        github: 'https://github.com/radhashankar38-ai/jarvis'
      },
      {
        id: 'ner-landslide-intelligence-system',
        name: 'NER Landslide Intelligence System',
        role: 'SHAP Explainability Backend',
        description:
          'Created machine learning evaluation workers calculating exact Shapley values for slope angles, rainfall precipitation, and soil moisture saturation to demystify neural network danger predictions.',
        impact: 'Generated actionable, human-interpretable risk attribution scores for disaster rescue coordinators.',
        github: 'https://github.com/radhashankar38-ai/SIHAPPLICATION'
      },
      {
        id: 'personal-learning-agent',
        name: 'AI Personal Learning Agent (PLA)',
        role: 'FastAPI Backend & Vector Memory',
        description:
          'Developed async FastAPI endpoints to dynamically construct Directed Acyclic Graph (DAG) study roadmaps and manage semantic embeddings in vector storage.',
        impact: 'Handled multi-step career target breakdowns with sub-second DAG graph synthesis.'
      }
    ],
    officialDocUrl: 'https://www.python.org'
  },
  {
    id: 'gemini-api',
    name: 'Google Gemini API',
    category: 'AI & Vision',
    icon: <SiGoogle />,
    hoverColor: '#4285f4',
    level: 'Production Expert • Multimodal & Tool-Calling',
    proficiencyScore: 97,
    progressJourney:
      'Deeply integrated Google Gemini (@google/genai SDK) across diverse modalities: high-resolution image pathology parsing, real-time structured function tool-calling, semantic content refinement, and multi-turn conversational agents. Designed robust prompt engineering schemas with strict JSON output formatting, token usage budgeting, and graceful fallback mechanisms.',
    capabilities: [
      'Multimodal image analysis (crop pathology, document parsing)',
      'Deterministic structured tool-calling & schema execution',
      'System prompt calibration & context window optimization',
      'Streaming responses for real-time conversational UX',
      'Error resilient retry loops and fallback generation'
    ],
    appliedProjects: [
      {
        id: 'cropdoc-ai',
        name: 'CropDoc AI',
        role: 'Multimodal Plant Pathology Diagnostician',
        description:
          'Piped high-res farm crop webcam captures into Gemini Vision to diagnose botanical diseases, leaf blight, and nutrient deficiencies with structured remediation guides.',
        impact: 'Delivered accurate diagnostic breakdowns with organic and chemical treatment plans in seconds.',
        github: 'https://github.com/radhashankar38-ai/cropdoc-ai'
      },
      {
        id: 'pj-public-journal-social-platform',
        name: 'PJ — Public Journal Social Platform',
        role: 'AI Writing Enhancement Engine',
        description:
          'Constructed in-app AI writing assistant using Gemini to polish author journal entries, suggest narrative enhancements, and synthesize contextual post tags.',
        impact: 'Enhanced journal engagement with seamless single-click prose refinement.',
        url: 'https://pj-alpha-navy.vercel.app/'
      },
      {
        id: 'vitality-plan-aura-health',
        name: 'Vitality Plan & Aura Health',
        role: 'Structured Tool-Calling Nutritionist',
        description:
          'Implemented Gemini function calling to evaluate calorie metrics, dietary restrictions, and biometric parameters to query and update Firebase records deterministically.',
        impact: 'Guaranteed 100% structured JSON outputs without hallucinated schema properties.',
        github: 'https://github.com/radhashankar38-ai/vitality-plan'
      }
    ],
    officialDocUrl: 'https://ai.google.dev'
  },
  {
    id: 'mcp',
    name: 'Model Context Protocol (MCP)',
    category: 'AI & Vision',
    icon: <SiAnthropic />,
    hoverColor: '#d97706',
    level: 'Accredited Specialist • Anthropic Academy',
    proficiencyScore: 95,
    progressJourney:
      'Completed official Anthropic Claude Academy certifications in Model Context Protocol (Foundations & Advanced Topics). Proficient in developing custom MCP server-client architectures, JSON-RPC communication pipelines, dynamic tool schemas, resource URIs, and secure context isolation for autonomous agents.',
    capabilities: [
      'MCP specification & JSON-RPC protocol implementation',
      'Distributed tool routing & dynamic schema registration',
      'Resource URIs & context snapshot streaming',
      'Agent sandboxing and zero-trust parameter boundaries',
      'Client-server topology design for multi-agent systems'
    ],
    appliedProjects: [
      {
        id: 'autonomous-mcp-agent-workflows',
        name: 'Autonomous Agent Workflows & Tool Server Routing',
        role: 'Systems & Protocol Implementer',
        description:
          'Architected custom MCP tool servers enabling agents to read system telemetry, execute verified workspace commands, and coordinate external API integrations.',
        impact: 'Verified by official Anthropic Claude Academy Technical Track accreditations.'
      }
    ],
    officialDocUrl: 'https://modelcontextprotocol.io'
  },
  {
    id: 'supabase',
    name: 'Supabase & PostgreSQL',
    category: 'Backend & Cloud',
    icon: <SiSupabase />,
    hoverColor: '#3ecf8e',
    level: 'Production Expert • RLS & Realtime',
    proficiencyScore: 94,
    progressJourney:
      'Architected secure, multi-tenant databases leveraging PostgreSQL Row-Level Security (RLS) policies, PostGIS spatial data coordinates, database triggers, and WebSocket-powered real-time synchronization. Specializes in enforcing bulletproof data tenancy directly at the database engine level.',
    capabilities: [
      'Row-Level Security (RLS) policies for zero-trust tenancy',
      'PostGIS geospatial indexing and spatial coordinate queries',
      'Realtime change-data-capture subscriptions over WebSockets',
      'Database functions, triggers, and automated telemetry logging',
      'Auto-generated TypeScript schema type generation'
    ],
    appliedProjects: [
      {
        id: 'pj-public-journal-social-platform',
        name: 'PJ — Public Journal Social Platform',
        role: 'Database Architect & Security Engineer',
        description:
          'Designed strict RLS policies ensuring users can only read/write authorized journal entries, private messages, and location pins, eliminating cross-tenant leakage at the DB level.',
        impact: 'Zero unauthorized data access vulnerabilities; sub-30ms query latency.',
        url: 'https://pj-alpha-navy.vercel.app/'
      },
      {
        id: 'lyricist',
        name: 'Lyricist — Exact Lyrics Finder',
        role: 'Data Persistence & Session Sync',
        description:
          'Used Supabase for song database indexing, playlist management, and user preference synchronization.',
        impact: 'Instantaneous multi-client state syncing with zero backend maintenance overhead.',
        github: 'https://github.com/radhashankar38-ai/lyricist-exact-lyrics-finder'
      },
      {
        id: 'atomic-habits',
        name: 'Atomic-Habits (Web Prototype → Android App)',
        role: 'Realtime Data Store',
        description:
          'Engineered the initial web prototype with Supabase streak calculations and completion logs before shipping the v1.2.0 Flutter + Kotlin native Android application with 4 home-screen widgets.',
        impact: 'Evolved from a Supabase web prototype into a full offline-first Android app with downloadable APK.',
        github: 'https://github.com/radhashankar38-ai/Atomic-Habits'
      }
    ],
    officialDocUrl: 'https://supabase.com'
  },
  {
    id: 'threejs',
    name: 'Three.js / WebGL',
    category: 'Frontend & 3D',
    icon: <SiThreedotjs />,
    hoverColor: '#ffffff',
    level: 'Advanced Practitioner • 3D Graphics',
    proficiencyScore: 90,
    progressJourney:
      'Built interactive 3D browser worlds, procedural geometry shaders, particle systems, and 3D card projections using Three.js and WebGL. Strong understanding of 3D projection matrices, quaternion camera rotations, raycasting collision detection, and performance optimization for 60 FPS mobile and desktop browsers.',
    capabilities: [
      '3D scene graphs, lighting models & PBR materials',
      'Custom vertex & fragment GLSL shaders',
      'Raycasting, object picking & mouse drag physics',
      'Spherical & parametric geometry projections',
      'Performance profiling, draw-call minimization & texture atlasing'
    ],
    appliedProjects: [
      {
        id: 'milos-starshard-odyssey',
        name: "Milo's Starshard Odyssey",
        role: '3D Game Engine Developer',
        description:
          'Built an entire browser-based 3D adventure featuring procedural terrain, lighting effects, particle starshard collections, and responsive third-person character physics.',
        impact: 'Stable 60 FPS rendering in modern WebGL-capable desktop and mobile browsers.',
        github: 'https://github.com/radhashankar38-ai/milos-starshard-odyssey'
      },
      {
        id: 'infinite-menu-credentials',
        name: '3D Spherical Credentials Sphere',
        role: '3D Interactive Component',
        description:
          'Implemented the 3D rotating spherical carousel projecting 22 verified certificate tiles with quaternion rotational physics, mouse drag momentum, and card focus magnification.',
        impact: 'Engaging, interactive 3D showcase replacing static credential grids.'
      }
    ],
    officialDocUrl: 'https://threejs.org'
  },
  {
    id: 'opencv',
    name: 'OpenCV & Computer Vision',
    category: 'AI & Vision',
    icon: <SiOpencv />,
    hoverColor: '#5c3ee8',
    level: 'Advanced Practitioner • Real-Time Vision',
    proficiencyScore: 92,
    progressJourney:
      'Engineered real-time computer vision pipelines analyzing live webcam video streams at 30+ FPS. Experienced with color-space conversions (BGR to RGB/HSV), contour detection, background subtraction, convex hulls, facial/hand landmark detection, and morphological noise filtering.',
    capabilities: [
      'Real-time webcam video stream ingestion & frame downsampling',
      'Hand landmark tracking & fingertip distance calculations',
      'Dynamic thresholding & adaptive background subtraction',
      'Spatial coordinate mapping from webcam space to screen resolution',
      'Integration with ONNX models for neural landmark classification'
    ],
    appliedProjects: [
      {
        id: 'jarvis-ai-system',
        name: 'J.A.R.V.I.S. AI System',
        role: 'Vision Air Mouse & Gesture Recognition',
        description:
          'Processed live 60 FPS video frames to isolate hand silhouettes, extract 21 skeletal landmark points, calculate pinch proximities, and map coordinates directly to desktop mouse cursor events.',
        impact: 'Achieved fluid, touchless desktop control without external hardware sensors.',
        github: 'https://github.com/radhashankar38-ai/jarvis'
      },
      {
        id: 'cropdoc-ai',
        name: 'CropDoc AI',
        role: 'Camera Capture & Pre-Processing',
        description:
          'Optimized crop leaf image tensor capture and contrast enhancement before passing image arrays to multimodal inference models.',
        impact: 'Reduced false positives caused by outdoor solar glare and shadowing.',
        github: 'https://github.com/radhashankar38-ai/cropdoc-ai'
      }
    ],
    officialDocUrl: 'https://opencv.org'
  },
  {
    id: 'onnx',
    name: 'ONNX Runtime Acceleration',
    category: 'AI & Vision',
    icon: <SiOnnx />,
    hoverColor: '#005ced',
    level: 'Advanced Practitioner • Low-Latency Edge',
    proficiencyScore: 89,
    progressJourney:
      'Deployed quantized machine learning models to the edge using ONNX Runtime for high-throughput inference on CPU and GPU. Overcame Python GIL bottlenecks by compiling neural models into optimized ONNX computation graphs with sub-20ms per-frame execution times.',
    capabilities: [
      'Model serialization and graph optimization to .onnx format',
      'FP16 / INT8 quantization for edge device deployment',
      'Multi-threaded execution provider configuration',
      'Zero-copy tensor allocation between OpenCV and model inputs',
      'Low CPU utilization during continuous video inference'
    ],
    appliedProjects: [
      {
        id: 'jarvis-ai-system',
        name: 'J.A.R.V.I.S. AI System',
        role: 'Edge Model Acceleration',
        description:
          'Accelerated the deep-learning hand landmark detection network using ONNX Runtime CPU execution provider, reducing per-frame inference latency from 75ms down to 18ms.',
        impact: 'Enabled true real-time air mouse tracking with negligible CPU thermal throttling.',
        github: 'https://github.com/radhashankar38-ai/jarvis'
      }
    ],
    officialDocUrl: 'https://onnxruntime.ai'
  },
  {
    id: 'tailwind',
    name: 'Tailwind CSS v4',
    category: 'Frontend & 3D',
    icon: <SiTailwindcss />,
    hoverColor: '#38bdf8',
    level: 'Production Expert • High-Velocity UI',
    proficiencyScore: 96,
    progressJourney:
      'Adopted Tailwind CSS across large-scale design systems, standardizing clean dark-mode interfaces, glassmorphism frosted effects, neon accent borders, and responsive grid layouts. Leverages Tailwind CSS v4 CSS-first configuration and lightningcss compilation for micro-second rebuilds.',
    capabilities: [
      'Tailwind CSS v4 Vite integration & CSS-first theme tokens',
      'Custom glassmorphism & backdrop-filter utility abstractions',
      'Complex responsive grid and flexbox dashboard choreography',
      'Dynamic CSS variables for ambient glow and cursor auras',
      'Zero unused CSS overhead in production builds'
    ],
    appliedProjects: [
      {
        id: 'ner-landslide-intelligence-system',
        name: 'NER Landslide Intelligence System',
        role: 'Lead UI/UX Engineering',
        description:
          'Constructed high-density situational telemetry interfaces, collapsible side drawers, interactive threat meters, and mobile-responsive crisis command grids.',
        impact: 'Clean visual hierarchy accessible to field rescue operators.',
        url: 'https://sihapplication-neon.vercel.app/'
      },
      {
        id: 'pj-public-journal-social-platform',
        name: 'PJ — Public Journal Social Platform',
        role: 'Social Media UI Theme',
        description:
          'Styled interactive post cards, geolocation modal sheets, and messaging bubble layouts with modern dark-mode aesthetic.',
        impact: 'Polished, consumer-grade social media visual experience.',
        url: 'https://pj-alpha-navy.vercel.app/'
      }
    ],
    officialDocUrl: 'https://tailwindcss.com'
  },
  {
    id: 'nodejs',
    name: 'Node.js & Express',
    category: 'Backend & Cloud',
    icon: <SiNodedotjs />,
    hoverColor: '#5fa04e',
    level: 'Production Expert • Scalable APIs',
    proficiencyScore: 93,
    progressJourney:
      'Built production REST APIs, real-time WebSocket event bridges, authentication middleware, and rate-limited ingestion endpoints. Proficient in stream handling, child process management, background worker synchronization, and secure reverse proxy deployment.',
    capabilities: [
      'Express routing, error handling middleware & input validation',
      'JWT token verification and role-based access control (RBAC)',
      'Real-time duplex communication with Socket.io',
      'High-concurrency event loops & non-blocking file streaming',
      'Production deployment on cloud hosts (Vercel, Render, Node)'
    ],
    appliedProjects: [
      {
        id: 'ner-landslide-intelligence-system',
        name: 'NER Landslide Intelligence System',
        role: 'API Ingestion Gateway',
        description:
          'Built the Express server gateway aggregating simulated rainfall telemetry, geographical coordinates, and sensor status packets before forwarding to ML scoring engines.',
        impact: 'Successfully handled continuous burst data payloads without packet loss.',
        url: 'https://sihapplication-neon.vercel.app/'
      },
      {
        id: 'lyricist',
        name: 'Lyricist — Exact Lyrics Finder',
        role: 'WebSocket Realtime Sync Server',
        description:
          'Created real-time event synchronization server orchestrating YouTube playback timestamps with synchronized lyrics across paired mobile and desktop browsers.',
        impact: 'Sub-50ms playback synchronization between cross-device screens.',
        github: 'https://github.com/radhashankar38-ai/lyricist-exact-lyrics-finder'
      }
    ],
    officialDocUrl: 'https://nodejs.org'
  },
  {
    id: 'kotlin',
    name: 'Kotlin & Android',
    category: 'Languages & Systems',
    icon: <SiKotlin />,
    hoverColor: '#7f52ff',
    level: 'Advanced Practitioner • Native Mobile',
    proficiencyScore: 88,
    progressJourney:
      'Engineered native Android applications adhering to modern Android architecture components: ViewModel, LiveData/StateFlow, Coroutines, Room/SQLite persistence, and clean Separation of Concerns. Experienced with Gradle Kotlin DSL and AOSP system ROM customization.',
    capabilities: [
      'Modern Android Architecture (MVVM, ViewModel, StateFlow)',
      'Asynchronous coroutines & reactive state pipelines',
      'Local persistence with SQLite & Android Room',
      'Custom Android view components & chat interaction interfaces',
      'Gradle Kotlin DSL build automation'
    ],
    appliedProjects: [
      {
        id: 'oracle-android',
        name: 'Oracle — Native Android AI Chat',
        role: 'Native Android Engineer',
        description:
          'Constructed a native Android AI decision-support mobile chat app featuring persistent conversation threads, custom chat bubbles, and asynchronous Gemini API network calls.',
        impact: 'Smooth 120Hz scrolling, zero main-thread network blocking, and offline chat persistence.',
        github: 'https://github.com/radhashankar38-ai/oracle'
      }
    ],
    officialDocUrl: 'https://kotlinlang.org'
  },
  {
    id: 'cpp',
    name: 'C / C++ (Embedded & OOP)',
    category: 'Languages & Systems',
    icon: <SiCplusplus />,
    hoverColor: '#00599c',
    level: 'Advanced Practitioner • Hardware & Systems',
    proficiencyScore: 89,
    progressJourney:
      'Solid foundation in system-level memory management, pointers, bitwise manipulation, and object-oriented architecture in C and C++. Applied extensively in microcontroller firmware, hardware register manipulation, interrupt service routines (ISRs), and communication protocol drivers.',
    capabilities: [
      'Manual memory management & pointer arithmetic',
      'Direct hardware register bit-masking (DDRB, PORTB, PINB)',
      'Hardware interrupt vectors & timer overflow calculations',
      'Object-oriented embedded drivers for sensors and actuators',
      'Data serialization for bandwidth-constrained radio networks'
    ],
    appliedProjects: [
      {
        id: 'embedded-microcontroller-telemetry',
        name: 'AVR & ESP32 Microcontroller Firmware',
        role: 'Firmware & Hardware Engineer',
        description:
          'Wrote optimized C/C++ firmware routines directly writing to AVR ATmega328P and ESP32 registers to measure environmental sensor pulses and transmit data over UART.',
        impact: 'Reduced firmware binary memory footprint by 40% compared to standard Arduino libraries.'
      }
    ],
    officialDocUrl: 'https://isocpp.org'
  },
  {
    id: 'fastapi',
    name: 'FastAPI',
    category: 'Backend & Cloud',
    icon: <SiFastapi />,
    hoverColor: '#009688',
    level: 'Advanced Practitioner • Async Python',
    proficiencyScore: 91,
    progressJourney:
      'Built high-velocity asynchronous Python REST APIs backed by Pydantic data validation and auto-generated OpenAPI documentation. Highly skilled in setting up async connection pools, background worker queues, and vector database query interfaces for AI systems.',
    capabilities: [
      'Asynchronous endpoint design with async/await concurrency',
      'Strict Pydantic request/response schema serialization',
      'Fast dependency injection for authentication and DB sessions',
      'Streaming responses for generative AI outputs',
      'Containerized deployment with Uvicorn and Docker'
    ],
    appliedProjects: [
      {
        id: 'personal-learning-agent',
        name: 'AI Personal Learning Agent (PLA)',
        role: 'Backend API Architect',
        description:
          'Developed async FastAPI microservices responsible for generating dynamic learning graphs, indexing user progress in vector storage, and providing personalized skill assessments.',
        impact: 'Low memory overhead, automated Swagger documentation, and high-throughput concurrent requests.'
      }
    ],
    officialDocUrl: 'https://fastapi.tiangolo.com'
  },
  {
    id: 'docker',
    name: 'Docker',
    category: 'Languages & Systems',
    icon: <SiDocker />,
    hoverColor: '#2496ed',
    level: 'Advanced Practitioner • Containerization',
    proficiencyScore: 88,
    progressJourney:
      'Containerized full-stack and machine-learning systems into reproducible, multi-stage Docker builds. Experienced in writing minimal Alpine/Debian Dockerfiles, optimizing image layer caching, Docker Compose multi-container networks, and environmental secrets management.',
    capabilities: [
      'Multi-stage Dockerfiles for minimal production image footprints',
      'Docker Compose orchestration for multi-service architectures',
      'Container volume persistence and networking bridges',
      'Environment variable segregation and runtime security',
      'Reproducible dev-to-production parity'
    ],
    appliedProjects: [
      {
        id: 'personal-learning-agent',
        name: 'AI Personal Learning Agent (PLA)',
        role: 'DevOps & Containerization',
        description:
          'Packaged the Python FastAPI service, vector database instances, and database dependencies into multi-container Docker Compose definitions.',
        impact: 'Allowed one-command local orchestration and deterministic cloud deployment.'
      }
    ],
    officialDocUrl: 'https://www.docker.com'
  },
  {
    id: 'leaflet',
    name: 'Leaflet (Geospatial GIS)',
    category: 'Frontend & 3D',
    icon: <SiLeaflet />,
    hoverColor: '#199900',
    level: 'Advanced Practitioner • Vector GIS',
    proficiencyScore: 91,
    progressJourney:
      'Implemented vector topographic map interfaces, dynamic risk polygon heatmaps, custom marker clustering, and geoJSON polygon boundaries over OpenStreetMap and satellite tiles. Focused on responsive viewport recalculation and smooth gesture panning on high-density data maps.',
    capabilities: [
      'GeoJSON polygon boundary loading & dynamic choropleth styling',
      'Coordinate clustering for thousands of geospatial markers',
      'Custom SVG map overlays and interactive popup tooltips',
      'Viewport bounding-box data querying to minimize payload sizes',
      'Offline tile caching strategies via Progressive Web App layers'
    ],
    appliedProjects: [
      {
        id: 'ner-landslide-intelligence-system',
        name: 'NER Landslide Intelligence System',
        role: 'Topographic GIS Engine Developer',
        description:
          'Rendered 8 North-Eastern states on an interactive Leaflet canvas with custom color-coded landslide hazard zones, live weather station overlays, and GPS pinpoints.',
        impact: 'Delivered intuitive, real-time spatial risk awareness for disaster authorities.',
        url: 'https://sihapplication-neon.vercel.app/'
      },
      {
        id: 'pj-public-journal-social-platform',
        name: 'PJ — Public Journal Social Platform',
        role: 'Geospatial Social Map',
        description:
          'Constructed an interactive world map where users can view and filter journal memories pinned to exact geographical coordinates.',
        impact: 'Elevated static journal logs into an interactive travel and memory timeline.',
        url: 'https://pj-alpha-navy.vercel.app/'
      }
    ],
    officialDocUrl: 'https://leafletjs.com'
  },
  {
    id: 'esp32-arduino',
    name: 'ESP32 & Arduino (Embedded)',
    category: 'Embedded & IoT',
    icon: <SiEspressif />,
    hoverColor: '#e7352f',
    level: 'Advanced Practitioner • IoT Firmware',
    proficiencyScore: 90,
    progressJourney:
      'Engineered embedded systems with ESP32 and Arduino UNO (ATmega328P). Built sensor telemetry arrays reading analog/digital inputs, configuring hardware timers, managing Wi-Fi/Bluetooth connections, and streaming telemetry packets over MQTT and serial buses.',
    capabilities: [
      'Wi-Fi & BLE networking stacks on dual-core ESP32',
      'UART, I2C, and SPI serial communication bus protocols',
      'Analog-to-digital converter (ADC) sampling and signal filtering',
      'Low-power sleep state transitions for battery-powered sensor nodes',
      'Wokwi simulation modeling and hardware breadboard prototyping'
    ],
    appliedProjects: [
      {
        id: 'iot-sensor-telemetry-array',
        name: 'IoT Sensor Mesh & Environmental Telemetry',
        role: 'Hardware Firmware Lead',
        description:
          'Programmed ESP32 microcontrollers to sample soil moisture, rain gauge pulses, and vibration metrics, transmitting serialized JSON telemetry to remote gateways.',
        impact: 'Continuous autonomous data collection for early warning simulation models.'
      }
    ],
    officialDocUrl: 'https://www.espressif.com'
  },
  {
    id: 'linux-bash',
    name: 'Linux / Unix & Shell',
    category: 'Languages & Systems',
    icon: <SiLinux />,
    hoverColor: '#fcc624',
    level: 'Advanced Practitioner • Systems Automation',
    proficiencyScore: 92,
    progressJourney:
      'Extensive experience with Linux environments (Arch, Debian, Ubuntu), systemd service management, Bash scripting, process scheduling, and custom desktop shells. Comfortable navigating CLI environments, writing automated deploy scripts, and managing server processes.',
    capabilities: [
      'Complex Bash shell scripts for build and deployment automation',
      'Linux systemd service configuration for persistent background daemons',
      'Process monitoring, socket inspection, and resource profiling',
      'User permissions, SSH key management, and server hardening',
      'Custom desktop window management and QML integration'
    ],
    appliedProjects: [
      {
        id: 'end4-pc',
        name: 'end4-pC — Custom Linux QML Shell',
        role: 'Desktop Shell Architect',
        description:
          'Developed a declarative, keyboard-driven Linux desktop shell combining QML and Bash script hooks for rapid workspace management and low-RAM desktop computing.',
        impact: 'Ultra-fast workspace navigation with minimal system memory consumption.',
        github: 'https://github.com/radhashankar38-ai/end4-pC'
      }
    ],
    officialDocUrl: 'https://www.kernel.org'
  },
  {
    id: 'socketio',
    name: 'WebSockets & Socket.io',
    category: 'Backend & Cloud',
    icon: <SiSocketdotio />,
    hoverColor: '#ffffff',
    level: 'Advanced Practitioner • Real-Time Duplex',
    proficiencyScore: 89,
    progressJourney:
      'Engineered bi-directional, event-driven socket pipelines connecting web browsers and mobile clients to real-time Node.js servers. Skilled in room-based broadcasting, connection heartbeats, automatic reconnection backoff, and state synchronization across multiple screens.',
    capabilities: [
      'Duplex full-duplex WebSocket event routing',
      'Room-based broadcasting and channel isolation',
      'Cross-device pairing via QR codes and ephemeral room keys',
      'Sub-millisecond event dispatching with low payload sizes',
      'Graceful HTTP long-polling fallback'
    ],
    appliedProjects: [
      {
        id: 'lyricist',
        name: 'Lyricist — Exact Lyrics Finder',
        role: 'Real-Time Sync Engine',
        description:
          'Used Socket.io to synchronize lyrics display timestamps with active YouTube video playback across paired mobile and desktop clients in real time.',
        impact: 'Frame-accurate lyric highlight transitions with seamless device handoff.',
        github: 'https://github.com/radhashankar38-ai/lyricist-exact-lyrics-finder'
      }
    ],
    officialDocUrl: 'https://socket.io'
  },
  {
    id: 'git-github',
    name: 'Git & GitHub Workflows',
    category: 'Languages & Systems',
    icon: <SiGithub />,
    hoverColor: '#ffffff',
    level: 'Production Expert • Version Control & CI/CD',
    proficiencyScore: 95,
    progressJourney:
      'Standardized version control practices across multi-repository projects: structured feature branching, atomic commit hygiene, pull request reviews, and GitHub Actions continuous integration pipelines with automated linting and Vercel preview deployments.',
    capabilities: [
      'Interactive rebasing, cherry-picking, and conflict resolution',
      'Git submodule and multi-package monorepo management',
      'Automated CI/CD workflows with GitHub Actions',
      'Release tagging, semantic versioning, and changelog automation',
      'Secret protection and security token masking'
    ],
    appliedProjects: [
      {
        id: 'all-systems-version-control',
        name: 'Complete Portfolio & Hackathon Repositories',
        role: 'Release & Versioning Lead',
        description:
          'Maintains 15+ production and open-source GitHub repositories with clean commit histories, automated deployment hooks, and exhaustive README documentation.',
        impact: 'Reliable, repeatable deployments with zero regression incidents.',
        github: 'https://github.com/radhashankar38-ai'
      }
    ],
    officialDocUrl: 'https://github.com'
  }
];
