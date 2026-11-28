import React, { useState, useEffect, useRef } from 'react';
import { X, Terminal as TerminalIcon, CornerDownLeft } from 'lucide-react';
import { projectsData } from '../data/projects';
import { certificatesData } from '../data/certificates';
import { skillsData } from '../data/skills';

interface CommandPaletteProps {
  isOpen: boolean;
  onClose: () => void;
  onSelectProject: (id: string) => void;
}

interface OutputLine {
  id: string;
  type: 'input' | 'output' | 'error' | 'success';
  content: string | React.ReactNode;
}

export const CommandPalette: React.FC<CommandPaletteProps> = ({
  isOpen,
  onClose,
  onSelectProject
}) => {
  const [input, setInput] = useState('');
  const [history, setHistory] = useState<string[]>([]);
  const [historyIndex, setHistoryIndex] = useState<number>(-1);
  const [output, setOutput] = useState<OutputLine[]>([
    {
      id: 'welcome-1',
      type: 'output',
      content: 'ALPHA PRIME // DEV — J.A.R.V.I.S. TELEMETRY TERMINAL v2.5'
    },
    {
      id: 'welcome-2',
      type: 'success',
      content: 'System ready. Type "help" to inspect available command routines.'
    }
  ]);

  const inputRef = useRef<HTMLInputElement>(null);
  const terminalEndRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    if (isOpen) {
      setTimeout(() => inputRef.current?.focus(), 50);
    }
  }, [isOpen]);

  useEffect(() => {
    terminalEndRef.current?.scrollIntoView({ behavior: 'smooth' });
  }, [output]);

  // Handle global escape key
  useEffect(() => {
    const handleKeyDown = (e: KeyboardEvent) => {
      if (e.key === 'Escape' && isOpen) {
        onClose();
      }
    };
    window.addEventListener('keydown', handleKeyDown);
    return () => window.removeEventListener('keydown', handleKeyDown);
  }, [isOpen, onClose]);

  const executeCommand = (cmdStr: string) => {
    const trimmed = cmdStr.trim();
    if (!trimmed) return;

    setHistory((prev) => [...prev, trimmed]);
    setHistoryIndex(-1);

    const parts = trimmed.split(' ');
    const mainCmd = parts[0].toLowerCase();
    const args = parts.slice(1);

    const inputEntry: OutputLine = {
      id: `in-${Date.now()}`,
      type: 'input',
      content: `guest@alphaprime:~$ ${trimmed}`
    };

    let resultEntry: OutputLine;

    switch (mainCmd) {
      case 'help':
        resultEntry = {
          id: `out-${Date.now()}`,
          type: 'output',
          content: (
            <div className="space-y-1 text-slate-300">
              <p className="text-cyan-400 font-semibold mb-1">Available Terminal Commands:</p>
              <div className="grid grid-cols-1 sm:grid-cols-2 gap-1 text-xs">
                <div><span className="text-cyan-300 font-bold">projects</span>: List all engineering systems</div>
                <div><span className="text-cyan-300 font-bold">certs</span>: List {certificatesData.length} verified certificates</div>
                <div><span className="text-cyan-300 font-bold">skills</span>: Display technical competencies</div>
                <div><span className="text-cyan-300 font-bold">about</span>: Executive background summary</div>
                <div><span className="text-cyan-300 font-bold">contact</span>: Communications & contact links</div>
                <div><span className="text-cyan-300 font-bold">resume</span>: Trigger verified resume download</div>
                <div><span className="text-cyan-300 font-bold">clear</span>: Clear terminal console buffer</div>
                <div><span className="text-cyan-300 font-bold">exit</span>: Close this terminal dialog</div>
              </div>
            </div>
          )
        };
        break;

      case 'projects':
        resultEntry = {
          id: `out-${Date.now()}`,
          type: 'output',
          content: (
            <div className="space-y-2">
              <p className="text-cyan-400 font-semibold">Cataloged Engineering Projects (Click to inspect):</p>
              <div className="space-y-1.5 text-xs">
                {projectsData.slice(0, 8).map((p) => (
                  <div key={p.id} className="flex items-center justify-between gap-2 p-1 rounded hover:bg-slate-800/60">
                    <button
                      onClick={() => {
                        onSelectProject(p.id);
                        onClose();
                      }}
                      className="text-left font-mono text-cyan-300 hover:text-cyan-200 underline"
                    >
                      &gt; {p.title}
                    </button>
                    <span className="text-[10px] text-slate-500 font-mono">{p.category}</span>
                  </div>
                ))}
              </div>
            </div>
          )
        };
        break;

      case 'certs':
        resultEntry = {
          id: `out-${Date.now()}`,
          type: 'output',
          content: (
            <div className="space-y-2">
              <p className="text-purple-400 font-semibold">15 Verified Accreditations & Badges:</p>
              <ul className="text-xs space-y-1 text-slate-300 list-disc list-inside">
                {certificatesData.map((c) => (
                  <li key={c.id}>
                    <span className="text-slate-100 font-medium">{c.title}</span> —{' '}
                    <span className="text-slate-400">{c.issuer} ({c.issueDate})</span>
                  </li>
                ))}
              </ul>
            </div>
          )
        };
        break;

      case 'skills':
        resultEntry = {
          id: `out-${Date.now()}`,
          type: 'output',
          content: (
            <div className="space-y-2">
              <p className="text-teal-400 font-semibold">Technical Core Competencies:</p>
              <div className="grid grid-cols-1 sm:grid-cols-2 gap-2 text-xs">
                {skillsData.map((s) => (
                  <div key={s.domain} className="p-2 rounded bg-slate-900/60 border border-slate-800">
                    <p className="text-cyan-300 font-semibold mb-1">{s.domain}</p>
                    <p className="text-slate-400 text-[11px]">
                      {s.skills.map((k) => k.name).join(', ')}
                    </p>
                  </div>
                ))}
              </div>
            </div>
          )
        };
        break;

      case 'about':
        resultEntry = {
          id: `out-${Date.now()}`,
          type: 'output',
          content: (
            <div className="text-xs text-slate-300 leading-relaxed space-y-1">
              <p className="text-cyan-300 font-semibold">Saisriram S — Professional Dossier</p>
              <p>Founder of Alpha Prime Developers | B.E. Computer Science and Engineering (Class of 2029) at Sri Ramakrishna Institute of Technology.</p>
              <p>Top 7% national builder on HackIndia (Rank #3,793 / 53,912). Shipped full-stack systems across React 19, Gemini multimodal AI, Kotlin Android, and Edge IoT.</p>
            </div>
          )
        };
        break;

      case 'contact':
        resultEntry = {
          id: `out-${Date.now()}`,
          type: 'output',
          content: (
            <div className="text-xs text-slate-300 space-y-1">
              <p className="text-emerald-400 font-semibold">Communications Routing:</p>
              <p>• Email: <a href="mailto:srsaisriram@gmail.com" className="text-cyan-300 hover:underline">srsaisriram@gmail.com</a></p>
              <p>• Phone: <span className="text-slate-200">+91 9092576055</span></p>
              <p>• LinkedIn: <a href="https://www.linkedin.com/in/saisriram-sr-a22a333b2" target="_blank" rel="noreferrer" className="text-cyan-300 hover:underline">linkedin.com/in/saisriram-sr-a22a333b2</a></p>
              <p>• GitHub: <a href="https://github.com/radhashankar38-ai" target="_blank" rel="noreferrer" className="text-cyan-300 hover:underline">github.com/radhashankar38-ai</a></p>
            </div>
          )
        };
        break;

      case 'resume':
        resultEntry = {
          id: `out-${Date.now()}`,
          type: 'success',
          content: (
            <div>
              <p className="text-emerald-400 font-semibold">Initiating resume download...</p>
              <a
                href="/resume.pdf"
                download="Saisriram_S_Software_Engineer_Resume.pdf"
                className="inline-block mt-1 text-cyan-300 underline font-mono text-xs"
              >
                Click here if download does not start automatically.
              </a>
            </div>
          )
        };
        // Auto trigger download
        const link = document.createElement('a');
        link.href = '/resume.pdf';
        link.download = 'Saisriram_S_Software_Engineer_Resume.pdf';
        link.click();
        break;

      case 'clear':
        setOutput([]);
        setInput('');
        return;

      case 'exit':
      case 'quit':
        onClose();
        setInput('');
        return;

      default:
        resultEntry = {
          id: `err-${Date.now()}`,
          type: 'error',
          content: `Command not recognized: "${trimmed}". Type "help" to inspect valid system routines.`
        };
    }

    setOutput((prev) => [...prev, inputEntry, resultEntry]);
    setInput('');
  };

  const handleKeyDown = (e: React.KeyboardEvent<HTMLInputElement>) => {
    if (e.key === 'Enter') {
      executeCommand(input);
    } else if (e.key === 'ArrowUp') {
      e.preventDefault();
      if (history.length > 0) {
        const nextIndex = historyIndex === -1 ? history.length - 1 : Math.max(0, historyIndex - 1);
        setHistoryIndex(nextIndex);
        setInput(history[nextIndex]);
      }
    } else if (e.key === 'ArrowDown') {
      e.preventDefault();
      if (historyIndex !== -1) {
        const nextIndex = historyIndex + 1;
        if (nextIndex >= history.length) {
          setHistoryIndex(-1);
          setInput('');
        } else {
          setHistoryIndex(nextIndex);
          setInput(history[nextIndex]);
        }
      }
    }
  };

  if (!isOpen) return null;

  return (
    <div className="fixed inset-0 z-50 flex items-center justify-center p-4 sm:p-6 bg-black/80 backdrop-blur-md animate-in fade-in duration-200">
      <div 
        className="relative w-full max-w-3xl glass-panel-glow rounded-2xl overflow-hidden border border-cyan-500/40 shadow-2xl shadow-cyan-950/80 flex flex-col max-h-[85vh]"
        onClick={(e) => e.stopPropagation()}
      >
        {/* Terminal Header */}
        <div className="flex items-center justify-between px-4 py-3 bg-slate-950/90 border-b border-slate-800">
          <div className="flex items-center gap-2 font-mono text-xs text-slate-300">
            <div className="flex items-center gap-1.5 mr-2">
              <span className="w-3 h-3 rounded-full bg-red-500/80 inline-block" />
              <span className="w-3 h-3 rounded-full bg-yellow-500/80 inline-block" />
              <span className="w-3 h-3 rounded-full bg-emerald-500/80 inline-block" />
            </div>
            <TerminalIcon className="w-4 h-4 text-cyan-400" />
            <span className="font-bold text-slate-100">ALPHA PRIME // HUD TELEMETRY</span>
          </div>

          <div className="flex items-center gap-3">
            <span className="text-[10px] font-mono text-slate-400 hidden sm:inline">ESC to close</span>
            <button
              onClick={onClose}
              className="p-1 rounded-lg text-slate-400 hover:text-white hover:bg-slate-800/60 transition-colors"
            >
              <X className="w-4 h-4" />
            </button>
          </div>
        </div>

        {/* Terminal Console Output Scroll Area */}
        <div className="flex-1 p-4 font-mono text-xs overflow-y-auto space-y-2 bg-[#080C14]/95 min-h-[280px]">
          {output.map((line) => (
            <div key={line.id} className="leading-relaxed">
              {line.type === 'input' && (
                <div className="text-cyan-300 font-semibold flex items-center gap-2">
                  <span>{line.content}</span>
                </div>
              )}
              {line.type === 'output' && (
                <div className="text-slate-300 pl-2 border-l border-slate-700/60 my-1">
                  {line.content}
                </div>
              )}
              {line.type === 'success' && (
                <div className="text-emerald-400 pl-2 border-l border-emerald-500/60 my-1">
                  {line.content}
                </div>
              )}
              {line.type === 'error' && (
                <div className="text-red-400 pl-2 border-l border-red-500/60 my-1">
                  {line.content}
                </div>
              )}
            </div>
          ))}
          <div ref={terminalEndRef} />
        </div>

        {/* Input Command Line Prompt */}
        <div className="flex items-center gap-2 px-4 py-3 bg-slate-950/90 border-t border-slate-800">
          <span className="text-cyan-400 font-mono text-xs font-bold">&gt;</span>
          <input
            ref={inputRef}
            type="text"
            value={input}
            onChange={(e) => setInput(e.target.value)}
            onKeyDown={handleKeyDown}
            placeholder="Type 'help', 'projects', 'certs', 'skills', 'about'..."
            className="flex-1 bg-transparent font-mono text-xs text-white focus:outline-none placeholder:text-slate-600"
          />
          <button
            onClick={() => executeCommand(input)}
            className="p-1.5 rounded-lg bg-slate-800 hover:bg-cyan-500/20 text-slate-300 hover:text-cyan-300 transition-colors"
          >
            <CornerDownLeft className="w-3.5 h-3.5" />
          </button>
        </div>
      </div>
    </div>
  );
};
