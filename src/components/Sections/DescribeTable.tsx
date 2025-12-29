import React, { useEffect, useState } from 'react';
import { getUserTables, describeTable, type TableInfo } from '../../services/api';
import { RefreshCw } from 'lucide-react';

export const DescribeTable: React.FC = () => {
  const [tables, setTables] = useState<string[]>([]);
  const [selectedTable, setSelectedTable] = useState('');
  const [schema, setSchema] = useState<TableInfo[] | null>(null);
  const [loading, setLoading] = useState(false);
  const [loadingTables, setLoadingTables] = useState(false);

  const fetchTables = async () => {
    setLoadingTables(true);
    try {
      const tableNames = await getUserTables();
      setTables(tableNames);
      if (tableNames.length > 0 && !selectedTable) setSelectedTable(tableNames[0]);
    } catch (e) {
      console.error("Failed to fetch tables", e);
    } finally {
      setLoadingTables(false);
    }
  };

  useEffect(() => {
    fetchTables();
  }, []);

  const handleDescribe = async () => {
    if (!selectedTable) return;
    setLoading(true);
    setSchema(null);
    try {
      const data = await describeTable(selectedTable);
      setSchema(data);
    } catch (e) {
      console.error("Failed to describe table", e);
    } finally {
      setLoading(false);
    }
  };

  return (
    <div className="section-container">
      <div style={{ display: 'flex', gap: 5, marginBottom: 10 }}>
        <select 
          value={selectedTable} 
          onChange={(e) => { setSelectedTable(e.target.value); setSchema(null); }}
          style={{ flex: 1, marginBottom: 0 }}
        >
          <option value="" disabled>Select Table</option>
          {tables.map(t => <option key={t} value={t}>{t}</option>)}
        </select>
        <button onClick={fetchTables} title="Refresh Table List" className="secondary" style={{ padding: '0 8px' }}>
          <RefreshCw size={14} className={loadingTables ? 'spinner' : ''} />
        </button>
      </div>

      <button onClick={handleDescribe} disabled={!selectedTable || loading} style={{ width: '100%', marginBottom: 15 }}>
        {loading ? 'Loading...' : 'Describe Table'}
      </button>

      {schema && (
        <div className="schema-view">
          <h4>Schema: {selectedTable}</h4>
          <table>
            <thead>
              <tr>
                <th>Column</th>
                <th>Type</th>
              </tr>
            </thead>
            <tbody>
              {schema.map((col, idx) => (
                <tr key={idx}>
                  <td className="text-blue">{col.name}</td>
                  <td className="text-orange">{col.datatype}</td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      )}
    </div>
  );
};
