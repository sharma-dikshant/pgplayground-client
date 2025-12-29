import React from 'react';

interface ResultPanelProps {
  results?: any[] | null;
  error?: string | null;
}

export const ResultPanel: React.FC<ResultPanelProps> = ({ results, error }) => {
  return (
    <div className="section-container" style={{ padding: 0, overflow: 'hidden' }}>
      <div className="results-content" style={{ 
        flex: 1, 
        overflow: 'auto', 
        background: 'var(--bg-dark)', 
        padding: '16px'
      }}>
        {error ? (
          <div style={{ padding: 20 }} className="text-error">
            <strong>Error:</strong>
            <pre style={{ marginTop: 10, whiteSpace: 'pre-wrap', fontFamily: 'monospace' }}>{error}</pre>
          </div>
        ) : results ? (
           Array.isArray(results) && results.length > 0 ? (
            <div style={{ overflow: 'auto', maxHeight: '100%' }}>
              <table>
                <thead>
                  <tr>
                    {Object.keys(results[0]).map(key => (
                      <th key={key}>
                        {key}
                      </th>
                    ))}
                  </tr>
                </thead>
                <tbody>
                  {results.map((row, i) => (
                    <tr key={i}>
                      {Object.values(row).map((val: any, j) => (
                        <td key={j}>
                          {val === null ? <span style={{ color: 'var(--text-secondary)' }}>NULL</span> : String(val)}
                        </td>
                      ))}
                    </tr>
                  ))}
                </tbody>
              </table>
            </div>
           ) : Array.isArray(results) && results.length === 0 ? (
             <div style={{ padding: 20, color: 'var(--text-secondary)', fontStyle: 'italic' }}>Query executed successfully. No results returned.</div>
           ) : (
            <div style={{ padding: 20, color: 'var(--text-secondary)' }}>
                <pre>{JSON.stringify(results, null, 2)}</pre>
            </div>
           )
        ) : (
          <div style={{ padding: 20, color: 'var(--text-secondary)', textAlign: 'center', marginTop: 40 }}>
            Run a query to see results here.
          </div>
        )}
      </div>
    </div>
  );
};
