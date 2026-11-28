import { SkillGroup } from '../types';

export const skillsData: SkillGroup[] = [
  {
    domain: 'Programming Languages',
    description: 'System-level and high-level typed programming languages for production applications',
    iconName: 'Code',
    skills: [
      { name: 'TypeScript', level: 'Proficient', highlight: true },
      { name: 'Python', level: 'Proficient', highlight: true },
      { name: 'Kotlin', level: 'Advanced', highlight: true },
      { name: 'C / C++ (OOP & Embedded)', level: 'Advanced', highlight: true },
      { name: 'JavaScript (ESNext)', level: 'Proficient' },
      { name: 'HTML5 / CSS3', level: 'Proficient' },
      { name: 'Shell / Bash', level: 'Advanced' },
      { name: 'QML', level: 'Core' }
    ]
  },
  {
    domain: 'Frontend & Mobile',
    description: 'Modern reactive component architectures, 3D WebGL, and native mobile ecosystems',
    iconName: 'Layout',
    skills: [
      { name: 'React 19', level: 'Proficient', highlight: true },
      { name: 'Next.js (App Router)', level: 'Advanced' },
      { name: 'Vite 6', level: 'Proficient', highlight: true },
      { name: 'Tailwind CSS v4', level: 'Proficient', highlight: true },
      { name: 'Three.js / WebGL', level: 'Advanced', highlight: true },
      { name: 'Leaflet (Geospatial GIS)', level: 'Advanced' },
      { name: 'Recharts', level: 'Advanced' },
      { name: 'Android Studio (Kotlin / Gradle DSL)', level: 'Advanced', highlight: true },
      { name: 'PWAs & IndexedDB', level: 'Advanced' }
    ]
  },
  {
    domain: 'Backend & Databases',
    description: 'Scalable APIs, relational databases with row-level security, and real-time sockets',
    iconName: 'Database',
    skills: [
      { name: 'Node.js & Express', level: 'Proficient', highlight: true },
      { name: 'Supabase (PostgreSQL & RLS)', level: 'Proficient', highlight: true },
      { name: 'FastAPI', level: 'Advanced' },
      { name: 'Firebase Realtime DB', level: 'Advanced' },
      { name: 'REST APIs & WebSockets (Socket.io)', level: 'Proficient' },
      { name: 'JWT Auth & RBAC', level: 'Advanced' }
    ]
  },
  {
    domain: 'AI, ML & Computer Vision',
    description: 'Multimodal vision, structured LLM tool-calling, ONNX acceleration, and explainability',
    iconName: 'Cpu',
    skills: [
      { name: 'Gemini API (@google/genai, Tool-Calling)', level: 'Proficient', highlight: true },
      { name: 'Model Context Protocol (MCP)', level: 'Proficient', highlight: true },
      { name: 'OpenCV (Computer Vision)', level: 'Advanced', highlight: true },
      { name: 'ONNX Runtime Acceleration', level: 'Advanced' },
      { name: 'SHAP Explainable ML', level: 'Advanced', highlight: true },
      { name: 'RAG Pipelines & Vector DBs', level: 'Advanced' },
      { name: 'PyAutoGUI Desktop Automation', level: 'Proficient' },
      { name: 'Whisper Audio & pyttsx3', level: 'Advanced' }
    ]
  },
  {
    domain: 'Embedded Systems & IoT',
    description: 'Microcontroller firmware, register-level hardware control, and telemetry protocols',
    iconName: 'Radio',
    skills: [
      { name: 'ESP32 & Arduino UNO (ATmega328P)', level: 'Advanced', highlight: true },
      { name: 'UART / I2C / SPI Bus Protocols', level: 'Advanced' },
      { name: 'AVR Register-Level GPIO', level: 'Advanced' },
      { name: 'LoRaWAN & NB-IoT Telemetry', level: 'Core' },
      { name: 'MQTT / CoAP Protocol Stacks', level: 'Advanced' },
      { name: 'Wokwi Simulation Modeling', level: 'Advanced' }
    ]
  },
  {
    domain: 'DevOps, Systems & Security',
    description: 'Containerization, Linux administration, version control, and cybersecurity protocols',
    iconName: 'Shield',
    skills: [
      { name: 'Git & GitHub Workflows', level: 'Proficient', highlight: true },
      { name: 'Vercel Deployment Automation', level: 'Proficient', highlight: true },
      { name: 'Docker Containerization', level: 'Advanced' },
      { name: 'Linux / Unix Shell Scripting', level: 'Advanced' },
      { name: 'AOSP / Custom Android ROMs', level: 'Advanced' },
      { name: 'Information Security & Cryptography', level: 'Advanced' },
      { name: 'Agile & DevOps Thinking', level: 'Proficient' }
    ]
  }
];
