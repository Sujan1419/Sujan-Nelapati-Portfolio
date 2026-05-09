import { useState, useEffect } from 'react';
import { X, Minimize2, Maximize2 } from 'lucide-react';

interface TerminalLine {
  type: 'input' | 'output' | 'command';
  text: string;
}

export default function TerminalWidget() {
  const [isVisible, setIsVisible] = useState(true);
  const [isMinimized, setIsMinimized] = useState(false);
  const [lines, setLines] = useState<TerminalLine[]>([
    { type: 'command', text: '$ whoami' },
    { type: 'output', text: 'sujan_nelapati' },
    { type: 'command', text: '$ tail -f /var/log/obsession.log' },
    { type: 'output', text: 'Sigma Rules | YARA Hunting | 3 AM Malware Analysis' },
    { type: 'command', text: '$ status' },
    { type: 'output', text: 'Hunting APTs and tracing lateral movement ✓' },
  ]);

  useEffect(() => {
    // Auto-scroll effect could be added here
  }, [lines]);

  if (!isVisible) return null;

  return (
    <div
      className={`fixed bottom-6 right-6 w-96 bg-background border border-accent/30 rounded-lg overflow-hidden shadow-2xl neon-glow transition-all duration-300 z-40 ${
        isMinimized ? 'h-12' : 'h-80'
      }`}
    >
      {/* Header */}
      <div className="bg-card/80 border-b border-accent/20 px-4 py-3 flex items-center justify-between">
        <div className="flex items-center gap-2">
          <div className="w-3 h-3 rounded-full bg-accent animate-pulse"></div>
          <span className="font-mono text-sm text-accent">terminal.sh</span>
        </div>
        <div className="flex items-center gap-2">
          <button
            onClick={() => setIsMinimized(!isMinimized)}
            className="p-1 hover:bg-accent/10 rounded transition-colors"
            title={isMinimized ? 'Maximize' : 'Minimize'}
          >
            {isMinimized ? <Maximize2 size={16} /> : <Minimize2 size={16} />}
          </button>
          <button
            onClick={() => setIsVisible(false)}
            className="p-1 hover:bg-accent/10 rounded transition-colors"
            title="Close"
          >
            <X size={16} />
          </button>
        </div>
      </div>

      {/* Content */}
      {!isMinimized && (
        <div className="p-4 h-64 overflow-y-auto font-mono text-sm space-y-1 bg-background/50">
          {lines.map((line, index) => (
            <div key={index} className="flex gap-2">
              {line.type === 'command' && (
                <>
                  <span className="text-accent">$</span>
                  <span className="text-foreground">{line.text.substring(2)}</span>
                </>
              )}
              {line.type === 'output' && (
                <span className="text-foreground/80">{line.text}</span>
              )}
            </div>
          ))}
          <div className="flex gap-2">
            <span className="text-accent">$</span>
            <span className="text-accent animate-pulse">_</span>
          </div>
        </div>
      )}
    </div>
  );
}
