import React, { useState, useEffect } from 'react';
import { 
  Radar, 
  Activity, 
  ShieldCheck, 
  Cpu, 
  Terminal, 
  MapPin, 
  Eye, 
  Scan, 
  Server, 
  Database,
  Lock,
  Layers,
  Zap,
  Crosshair
} from 'lucide-react';

/* 1. NER Landslide Intelligence HUD */
export const NerLandslideHud: React.FC = () => {
  const [selectedState, setSelectedState] = useState<'SKM' | 'ASM' | 'MLY' | 'MNP'>('SKM');

  const stateData = {
    SKM: { name: 'Sikkim', risk: 'Critical', rain: '88.4 mm/h', slope: '38°', shap: '+0.42 precip' },
    ASM: { name: 'Assam', risk: 'Watch', rain: '32.1 mm/h', slope: '14°', shap: '+0.15 soil' },
    MLY: { name: 'Meghalaya', risk: 'Warning', rain: '64.8 mm/h', slope: '29°', shap: '+0.31 slope' },
    MNP: { name: 'Manipur', risk: 'Normal', rain: '12.0 mm/h', slope: '19°', shap: '-0.08 precip' },
  };

  const current = stateData[selectedState];
  const riskColor = 
    current.risk === 'Critical' ? 'text-red-400 border-red-500/40 bg-red-950/40' :
    current.risk === 'Warning' ? 'text-amber-400 border-amber-500/40 bg-amber-950/40' :
    current.risk === 'Watch' ? 'text-yellow-300 border-yellow-500/40 bg-yellow-950/40' :
    'text-emerald-400 border-emerald-500/40 bg-emerald-950/40';

  return (
    <div className="relative w-full h-56 rounded-xl bg-[#060a12] border border-cyan-900/40 overflow-hidden p-3.5 flex flex-col justify-between font-mono select-none">
      {/* Top telemetry bar */}
      <div className="flex items-center justify-between text-xs border-b border-cyan-950/80 pb-2">
        <div className="flex items-center gap-2 text-cyan-400">
          <Radar className="w-3.5 h-3.5 animate-spin" style={{ animationDuration: '6s' }} />
          <span className="font-bold tracking-wider">TOPOGRAPHIC GIS RADAR // 8 STATES</span>
        </div>
        <span className={`px-2 py-0.5 rounded text-[10px] font-semibold border ${riskColor}`}>
          SECTOR: {current.name.toUpperCase()} • {current.risk.toUpperCase()}
        </span>
      </div>

      {/* Main Radar & Topo Viewport */}
      <div className="relative flex-1 flex items-center justify-between my-2">
        {/* Radar Graphic */}
        <div className="relative w-28 h-28 mx-auto flex items-center justify-center">
          {/* Concentric rings */}
          <div className="absolute inset-0 rounded-full border border-cyan-500/20" />
          <div className="absolute inset-3 rounded-full border border-cyan-500/30 border-dashed" />
          <div className="absolute inset-7 rounded-full border border-cyan-500/40" />
          <div className="absolute w-full h-px bg-cyan-500/20" />
          <div className="absolute h-full w-px bg-cyan-500/20" />
          
          {/* Rotating radar line */}
          <div className="absolute inset-0 animate-radar-sweep flex items-center justify-center pointer-events-none">
            <div className="w-1/2 h-0.5 bg-gradient-to-r from-transparent to-cyan-400 origin-right shadow-sm shadow-cyan-400" />
          </div>

          {/* Active target blip */}
          <div className="absolute top-4 right-6 w-2 h-2 rounded-full bg-red-400 animate-ping" />
          <div className="absolute top-4 right-6 w-2 h-2 rounded-full bg-red-500" />
          
          <div className="absolute bottom-6 left-5 w-1.5 h-1.5 rounded-full bg-emerald-400" />
          <div className="absolute top-10 left-4 w-1.5 h-1.5 rounded-full bg-amber-400" />
        </div>

        {/* State Telemetry & SHAP readouts */}
        <div className="w-44 text-[11px] space-y-1.5 text-slate-300">
          <div className="flex justify-between items-center text-slate-400">
            <span>Precipitation:</span>
            <span className="text-cyan-300 font-bold">{current.rain}</span>
          </div>
          <div className="flex justify-between items-center text-slate-400">
            <span>Slope Incline:</span>
            <span className="text-cyan-300 font-bold">{current.slope}</span>
          </div>
          <div className="border-t border-slate-800/80 pt-1">
            <span className="text-[10px] text-slate-400 block mb-0.5">SHAP Attribution:</span>
            <div className="h-1.5 w-full bg-slate-800 rounded-full overflow-hidden flex">
              <div className="bg-red-400 h-full" style={{ width: '45%' }} title="Rainfall Factor" />
              <div className="bg-amber-400 h-full" style={{ width: '35%' }} title="Slope Steepness" />
              <div className="bg-cyan-400 h-full" style={{ width: '20%' }} title="Soil Moisture" />
            </div>
            <div className="flex justify-between text-[9px] text-slate-400 mt-0.5">
              <span>Rain 45%</span>
              <span>Slope 35%</span>
              <span>Soil 20%</span>
            </div>
          </div>
        </div>
      </div>

      {/* State Selector Buttons */}
      <div className="flex items-center gap-1.5 pt-2 border-t border-cyan-950/80">
        <span className="text-[10px] text-slate-400 mr-1">MONITOR:</span>
        {(['SKM', 'ASM', 'MLY', 'MNP'] as const).map((code) => (
          <button
            key={code}
            type="button"
            onClick={(e) => {
              e.stopPropagation();
              setSelectedState(code);
            }}
            className={`px-2 py-0.5 rounded text-[10px] transition-colors ${
              selectedState === code
                ? 'bg-cyan-500 text-slate-950 font-bold'
                : 'bg-slate-900 text-slate-400 hover:text-cyan-300 hover:bg-slate-800'
            }`}
          >
            {code}
          </button>
        ))}
      </div>
    </div>
  );
};

/* 2. J.A.R.V.I.S. AI System HUD */
export const JarvisHud: React.FC = () => {
  const [logIndex, setLogIndex] = useState(0);

  const logs = [
    'ONNX_INFER // landmark_hand: 21 points (0.428, 0.715)',
    'GESTURE // Index-Thumb Pinch detected [L-CLICK]',
    'AUDIO_IN // 16kHz PCM stream online • dB: -24.2',
    'DAEMON // PyAutoGUI OS automation queue: [DISPATCHED]',
    'SYSTEM // pywebview HUD synced • FPS: 60.0'
  ];

  useEffect(() => {
    const interval = setInterval(() => {
      setLogIndex((prev) => (prev + 1) % logs.length);
    }, 2400);
    return () => clearInterval(interval);
  }, [logs.length]);

  return (
    <div className="relative w-full h-56 rounded-xl bg-[#060a12] border border-cyan-900/40 overflow-hidden p-3.5 flex flex-col justify-between font-mono select-none">
      {/* HUD Header */}
      <div className="flex items-center justify-between text-xs border-b border-cyan-950/80 pb-2">
        <div className="flex items-center gap-2 text-cyan-400">
          <Crosshair className="w-3.5 h-3.5 animate-pulse text-cyan-400" />
          <span className="font-bold tracking-wider">IRON MAN HUD // ONNX VISION DAEMON</span>
        </div>
        <span className="text-[10px] px-2 py-0.5 rounded bg-cyan-950/60 border border-cyan-800/60 text-cyan-300 font-semibold">
          60.0 FPS • AIR MOUSE
        </span>
      </div>

      {/* Target Reticle & Hand Landmark Visualizer */}
      <div className="relative flex-1 flex items-center justify-around my-1">
        {/* Reticle */}
        <div className="relative w-24 h-24 flex items-center justify-center">
          <div className="absolute inset-0 rounded-full border border-cyan-400/30 border-dashed animate-spin" style={{ animationDuration: '10s' }} />
          <div className="absolute inset-3 rounded-full border border-cyan-500/50" />
          <div className="absolute inset-7 rounded-full border border-cyan-300/80" />
          <div className="w-2 h-2 rounded-full bg-cyan-400 animate-ping" />
          
          {/* Iron Man Reticle ticks */}
          <div className="absolute -top-1 w-2 h-1 bg-cyan-400" />
          <div className="absolute -bottom-1 w-2 h-1 bg-cyan-400" />
          <div className="absolute -left-1 h-2 w-1 bg-cyan-400" />
          <div className="absolute -right-1 h-2 w-1 bg-cyan-400" />
        </div>

        {/* Landmark tracking telemetry */}
        <div className="text-[11px] space-y-1.5 text-slate-300">
          <div className="flex items-center gap-1.5 text-emerald-400">
            <span className="w-1.5 h-1.5 rounded-full bg-emerald-400 animate-pulse" />
            <span>Landmark[8]: INDEX_TIP</span>
          </div>
          <div className="text-slate-400 text-[10px]">
            X: <span className="text-cyan-300">0.4281</span> • Y: <span className="text-cyan-300">0.7154</span> • Z: <span className="text-cyan-300">-0.021</span>
          </div>
          <div className="px-2 py-1 rounded bg-cyan-950/60 border border-cyan-800/60 text-[10px] text-cyan-300">
            GESTURE: <span className="font-bold text-white">PINCH_DETECTED</span>
          </div>
          <div className="text-[10px] text-slate-400">
            ENGINE: <span className="text-purple-300">ONNX CPU / DirectML</span>
          </div>
        </div>
      </div>

      {/* Live Log Stream Feed */}
      <div className="pt-2 border-t border-cyan-950/80 flex items-center gap-2 text-[10px] text-cyan-300/90 truncate">
        <Terminal className="w-3 h-3 text-cyan-400 shrink-0" />
        <span className="text-slate-500">&gt;</span>
        <span className="truncate">{logs[logIndex]}</span>
      </div>
    </div>
  );
};

/* 3. Cloud-Based Management System HUD */
export const CloudManagementHud: React.FC = () => {
  const [metricTab, setMetricTab] = useState<'CPU' | 'MEM' | 'NET'>('CPU');

  return (
    <div className="relative w-full h-56 rounded-xl bg-[#060a12] border border-cyan-900/40 overflow-hidden p-3.5 flex flex-col justify-between font-mono select-none">
      {/* Header */}
      <div className="flex items-center justify-between text-xs border-b border-cyan-950/80 pb-2">
        <div className="flex items-center gap-2 text-cyan-400">
          <Server className="w-3.5 h-3.5 text-cyan-400" />
          <span className="font-bold tracking-wider">CLOUD TELEMETRY // REAL-TIME OPS</span>
        </div>
        <div className="flex items-center gap-1.5 text-emerald-400 text-[10px]">
          <span className="w-1.5 h-1.5 rounded-full bg-emerald-400 animate-pulse" />
          <span>ALL CLUSTERS HEALTHY</span>
        </div>
      </div>

      {/* Sparkline Graphic */}
      <div className="relative my-2 flex-1 flex flex-col justify-center">
        <div className="flex items-center justify-between text-[11px] mb-1">
          <span className="text-slate-400">
            {metricTab === 'CPU' ? 'Aggregate CPU Load' : metricTab === 'MEM' ? 'Cluster Memory Heap' : 'Network Throughput'}:
          </span>
          <span className="text-cyan-300 font-bold">
            {metricTab === 'CPU' ? '24.8% • 16 vCPUs' : metricTab === 'MEM' ? '4.8 GB / 8.0 GB' : '184.2 MB/s'}
          </span>
        </div>

        {/* Animated SVG Sparkline */}
        <div className="relative w-full h-16 bg-slate-950/60 rounded border border-slate-800/80 overflow-hidden">
          <svg className="w-full h-full" viewBox="0 0 200 60" preserveAspectRatio="none">
            <defs>
              <linearGradient id="cyanGradient" x1="0" y1="0" x2="0" y2="1">
                <stop offset="0%" stopColor="#06b6d4" stopOpacity="0.4" />
                <stop offset="100%" stopColor="#06b6d4" stopOpacity="0.0" />
              </linearGradient>
            </defs>
            {metricTab === 'CPU' && (
              <>
                <polygon points="0,60 0,40 25,32 50,45 75,20 100,28 125,18 150,30 175,15 200,22 200,60" fill="url(#cyanGradient)" />
                <polyline points="0,40 25,32 50,45 75,20 100,28 125,18 150,30 175,15 200,22" fill="none" stroke="#22d3ee" strokeWidth="2" />
              </>
            )}
            {metricTab === 'MEM' && (
              <>
                <polygon points="0,60 0,25 25,24 50,26 75,22 100,24 125,20 150,21 175,19 200,18 200,60" fill="url(#cyanGradient)" />
                <polyline points="0,25 25,24 50,26 75,22 100,24 125,20 150,21 175,19 200,18" fill="none" stroke="#a855f7" strokeWidth="2" />
              </>
            )}
            {metricTab === 'NET' && (
              <>
                <polygon points="0,60 0,48 25,15 50,52 75,12 100,42 125,10 150,38 175,25 200,15 200,60" fill="url(#cyanGradient)" />
                <polyline points="0,48 25,15 50,52 75,12 100,42 125,10 150,38 175,25 200,15" fill="none" stroke="#34d399" strokeWidth="2" />
              </>
            )}
          </svg>
        </div>

        {/* Regional Beacons */}
        <div className="flex items-center justify-between text-[10px] text-slate-400 mt-2">
          <span className="flex items-center gap-1">
            <span className="w-1.5 h-1.5 rounded-full bg-emerald-400" />
            <span>US-East (14ms)</span>
          </span>
          <span className="flex items-center gap-1">
            <span className="w-1.5 h-1.5 rounded-full bg-emerald-400" />
            <span>IN-South (4ms)</span>
          </span>
          <span className="flex items-center gap-1">
            <span className="w-1.5 h-1.5 rounded-full bg-emerald-400" />
            <span>EU-Central (28ms)</span>
          </span>
        </div>
      </div>

      {/* Metric Selector Tabs */}
      <div className="flex items-center gap-1.5 pt-2 border-t border-cyan-950/80">
        <span className="text-[10px] text-slate-400 mr-1">METRIC:</span>
        {(['CPU', 'MEM', 'NET'] as const).map((tab) => (
          <button
            key={tab}
            type="button"
            onClick={(e) => {
              e.stopPropagation();
              setMetricTab(tab);
            }}
            className={`px-2.5 py-0.5 rounded text-[10px] transition-colors ${
              metricTab === tab
                ? 'bg-cyan-500 text-slate-950 font-bold'
                : 'bg-slate-900 text-slate-400 hover:text-cyan-300 hover:bg-slate-800'
            }`}
          >
            {tab}
          </button>
        ))}
      </div>
    </div>
  );
};

/* 4. CropDoc AI Viewport */
export const CropDocHud: React.FC = () => {
  return (
    <div className="relative w-full h-56 rounded-xl bg-[#060a12] border border-cyan-900/40 overflow-hidden p-3.5 flex flex-col justify-between font-mono select-none">
      {/* Header */}
      <div className="flex items-center justify-between text-xs border-b border-cyan-950/80 pb-2">
        <div className="flex items-center gap-2 text-emerald-400">
          <Scan className="w-3.5 h-3.5" />
          <span className="font-bold tracking-wider">GEMINI MULTIMODAL PLANT SCANNER</span>
        </div>
        <span className="text-[10px] px-2 py-0.5 rounded bg-emerald-950/60 border border-emerald-800/60 text-emerald-300 font-semibold">
          INDEXEDDB OFFLINE READY
        </span>
      </div>

      {/* Viewfinder with Laser Scanner */}
      <div className="relative flex-1 flex items-center justify-between my-2">
        {/* Camera Reticle Box */}
        <div className="relative w-36 h-28 bg-slate-950/80 rounded border border-emerald-500/30 overflow-hidden flex items-center justify-center">
          {/* Laser beam */}
          <div className="absolute inset-x-0 h-0.5 bg-gradient-to-r from-transparent via-emerald-400 to-transparent animate-laser-scan shadow-sm shadow-emerald-400" />
          
          {/* Corner brackets */}
          <div className="absolute top-1 left-1 w-2.5 h-2.5 border-t-2 border-l-2 border-emerald-400" />
          <div className="absolute top-1 right-1 w-2.5 h-2.5 border-t-2 border-r-2 border-emerald-400" />
          <div className="absolute bottom-1 left-1 w-2.5 h-2.5 border-b-2 border-l-2 border-emerald-400" />
          <div className="absolute bottom-1 right-1 w-2.5 h-2.5 border-b-2 border-r-2 border-emerald-400" />
          
          {/* Leaf target watermark */}
          <div className="text-center">
            <div className="text-xs text-emerald-400 font-bold mb-0.5">[LEAF_SAMPLE]</div>
            <span className="text-[9px] text-slate-400 font-mono">BBOX: (42, 88, 160, 210)</span>
          </div>
        </div>

        {/* Multimodal Diagnostic Results */}
        <div className="w-48 text-[11px] space-y-1.5 text-slate-300">
          <div className="flex justify-between items-center text-slate-400">
            <span>Pathology:</span>
            <span className="text-amber-300 font-bold">Early Blight</span>
          </div>
          <div className="flex justify-between items-center text-slate-400">
            <span>Confidence:</span>
            <span className="text-emerald-300 font-bold">98.4% Match</span>
          </div>
          <div className="flex justify-between items-center text-slate-400">
            <span>Remedy:</span>
            <span className="text-cyan-300">Copper Hydroxide</span>
          </div>
          <div className="text-[10px] text-slate-400 border-t border-slate-800/80 pt-1">
            Prompt Token Latency: <span className="text-white font-semibold">410ms</span>
          </div>
        </div>
      </div>

      {/* Footer Status */}
      <div className="pt-2 border-t border-cyan-950/80 flex items-center justify-between text-[10px] text-slate-400">
        <span>Vision Engine: Gemini 1.5 Pro</span>
        <span className="text-emerald-400 font-semibold">100% Client-Side Fallback</span>
      </div>
    </div>
  );
};

/* 5. PJ Public Journal Platform HUD */
export const PjSocialHud: React.FC = () => {
  return (
    <div className="relative w-full h-56 rounded-xl bg-[#060a12] border border-cyan-900/40 overflow-hidden p-3.5 flex flex-col justify-between font-mono select-none">
      {/* Header */}
      <div className="flex items-center justify-between text-xs border-b border-cyan-950/80 pb-2">
        <div className="flex items-center gap-2 text-cyan-400">
          <Database className="w-3.5 h-3.5" />
          <span className="font-bold tracking-wider">SUPABASE POSTGRESQL // RLS SECURITY</span>
        </div>
        <div className="flex items-center gap-1.5 text-cyan-300 text-[10px] font-semibold">
          <Lock className="w-3 h-3 text-cyan-400" />
          <span>ROW-LEVEL SECURITY ENFORCED</span>
        </div>
      </div>

      {/* Geospatial Map Pin + Cryptographic Policy Stream */}
      <div className="relative flex-1 flex items-center justify-between my-2">
        {/* Map Coordinates Visualizer */}
        <div className="relative w-32 h-28 bg-slate-950/80 rounded border border-cyan-500/30 flex flex-col items-center justify-center p-2 text-center">
          <div className="relative mb-2">
            <MapPin className="w-6 h-6 text-cyan-400 animate-bounce" />
            <div className="absolute -bottom-1 left-1/2 -translate-x-1/2 w-4 h-1.5 bg-cyan-400/40 rounded-full blur-sm" />
          </div>
          <div className="text-[10px] text-slate-300 font-bold">POSTGIS LOCUS</div>
          <span className="text-[9px] text-slate-400 font-mono">11.0168° N, 76.9558° E</span>
        </div>

        {/* RLS Policy State */}
        <div className="w-52 text-[11px] space-y-1.5 text-slate-300">
          <div className="flex justify-between items-center text-slate-400">
            <span>Auth Tenant:</span>
            <span className="text-cyan-300 font-bold">JWT (RS256)</span>
          </div>
          <div className="flex justify-between items-center text-slate-400">
            <span>RLS Evaluation:</span>
            <span className="text-emerald-300 font-bold">0ms / In-Kernel</span>
          </div>
          <div className="flex justify-between items-center text-slate-400">
            <span>Cross-Tenant Leak:</span>
            <span className="text-emerald-400 font-bold">0.00% (Protected)</span>
          </div>
          <div className="border-t border-slate-800/80 pt-1 text-[10px] text-slate-400">
            Realtime: <span className="text-cyan-300 font-semibold">WebSocket PostgreSQL CDC</span>
          </div>
        </div>
      </div>

      {/* Footer */}
      <div className="pt-2 border-t border-cyan-950/80 flex items-center justify-between text-[10px] text-slate-400">
        <span>Stack: React 19 • Leaflet • Supabase RLS</span>
        <span className="text-cyan-300 font-semibold">Production Monitored</span>
      </div>
    </div>
  );
};
