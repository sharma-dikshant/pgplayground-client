import React, { useState } from 'react';
import { Play } from 'lucide-react';

interface QueryEditorProps {
  onExecute: (query: string) => void;
  isExecuting: boolean;
}

export const QueryEditor: React.FC<QueryEditorProps> = ({ onExecute, isExecuting }) => {
  const [query, setQuery] = useState('');

  const handleKeyDown = (e: React.KeyboardEvent) => {
    // Ctrl/Cmd + Enter to execute
    if ((e.metaKey || e.ctrlKey) && e.key === 'Enter') {
      onExecute(query);
    }
  };

  return (
    <div className="section-container" style={{ display: 'flex', flexDirection: 'column', height: '100%' }}>
      <div className="alert alert-warning">
        ⚠️ Table names must be written as <code>&lt;table_name&gt;</code> Example: <code>SELECT * FROM &lt;employees&gt;;</code>
      </div>

      <textarea
        value={query}
        onChange={(e) => setQuery(e.target.value)}
        onKeyDown={handleKeyDown}
        placeholder="SELECT * FROM <employees>;"
        className="code-editor"
        style={{ 
          flex: 1, 
          resize: 'none',
          marginBottom: '10px',
        }}
        spellCheck={false}
      />

      <div style={{ display: 'flex', justifyContent: 'flex-end' }}>
        <button onClick={() => onExecute(query)} disabled={isExecuting || !query.trim()}>
          <Play size={14} fill={isExecuting ? "none" : "currentColor"} /> 
          {isExecuting ? 'Running...' : 'Execute Query'}
        </button>
      </div>
    </div>
  );
};
