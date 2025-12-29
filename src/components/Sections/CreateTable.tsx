import React, { useState } from 'react';
import { createTable, seedTable, type TableInfo } from '../../services/api';
import { Plus, Trash2 } from 'lucide-react';

const ALLOWED_COLUMN_NAMES = ['id', 'firstname', 'lastname', 'email', 'age', 'salary', 'department', 'join_date', 'active'];
const ALLOWED_DATATYPES = ['int', 'varchar', 'boolean', 'date', 'float'];

export const CreateTable: React.FC = () => {
  const [step, setStep] = useState<1 | 2>(1);
  const [tableName, setTableName] = useState('');
  const [columns, setColumns] = useState<TableInfo[]>([{ name: 'id', datatype: 'int' }]);
  const [seedRows, setSeedRows] = useState(10);
  const [loading, setLoading] = useState(false);
  const [message, setMessage] = useState<{ text: string, type: 'success' | 'error' } | null>(null);

  const addColumn = () => {
    setColumns([...columns, { name: ALLOWED_COLUMN_NAMES[0], datatype: ALLOWED_DATATYPES[0] }]);
  };

  const removeColumn = (index: number) => {
    if (columns.length > 1) {
      setColumns(columns.filter((_, i) => i !== index));
    }
  };

  const updateColumn = (index: number, field: keyof TableInfo, value: string) => {
    const newCols = [...columns];
    newCols[index] = { ...newCols[index], [field]: value };
    setColumns(newCols);
  };

  const handleCreate = async () => {
    if (!tableName) {
      setMessage({ text: "Table name is required", type: 'error' });
      return;
    }
    setLoading(true);
    setMessage(null);
    try {
      await createTable({ tableName, schema: columns });
      setMessage({ text: `Table '${tableName}' created! Proceed to seed data.`, type: 'success' });
      setStep(2);
    } catch (err: any) {
      setMessage({ text: "Error creating table. It may already exist.", type: 'error' });
      console.error(err);
    } finally {
      setLoading(false);
    }
  };

  const handleSeed = async () => {
    setLoading(true);
    try {
      await seedTable({ tableName, rows: Number(seedRows) });
      setMessage({ text: `Successfully seeded ${seedRows} rows into '${tableName}'.`, type: 'success' });
    } catch (err) {
       console.error(err);
       setMessage({ text: "Error seeding table.", type: 'error' });
    } finally {
      setLoading(false);
    }
  };

  const resetForm = () => {
    setStep(1);
    setTableName('');
    setColumns([{ name: 'id', datatype: 'int' }]);
    setMessage(null);
  };

  return (
    <div className="section-container">
      {message && (
        <div className={`alert ${message.type === 'error' ? 'alert-error' : 'alert-success'}`}>
          {message.text}
        </div>
      )}

      {step === 1 ? (
        <div className="form-step">
          <label>Table Name</label>
          <input 
            type="text" 
            placeholder="e.g. employees" 
            value={tableName}
            onChange={(e) => setTableName(e.target.value)} 
          />

          <label>Columns</label>
          <div className="columns-list" style={{ maxHeight: '200px', overflowY: 'auto', marginBottom: 10 }}>
            {columns.map((col, idx) => (
              <div key={idx} style={{ display: 'flex', gap: 5, marginBottom: 5 }}>
                <select 
                  value={col.name} 
                  onChange={(e) => updateColumn(idx, 'name', e.target.value)}
                  style={{ flex: 1, marginBottom: 0 }}
                >
                  {ALLOWED_COLUMN_NAMES.map(n => <option key={n} value={n}>{n}</option>)}
                </select>
                <select 
                  value={col.datatype} 
                  onChange={(e) => updateColumn(idx, 'datatype', e.target.value)}
                  style={{ width: 80, marginBottom: 0 }}
                >
                  {ALLOWED_DATATYPES.map(t => <option key={t} value={t}>{t}</option>)}
                </select>
                <button 
                  onClick={() => removeColumn(idx)} 
                  disabled={columns.length === 1}
                  className="secondary"
                  style={{ padding: '0 8px' }}
                >
                  <Trash2 size={12}/>
                </button>
              </div>
            ))}
          </div>
          
          <button onClick={addColumn} className="secondary" style={{ width: '100%', marginBottom: 15 }}>
            <Plus size={14}/> Add Column
          </button>

          <button onClick={handleCreate} disabled={loading} style={{ width: '100%' }}>
            {loading ? 'Creating...' : 'Create Table'}
          </button>
        </div>
      ) : (
        <div className="form-step">
          <div style={{ marginBottom: 10, fontSize: 13, color: 'var(--text-secondary)' }}>
            Table <strong>{tableName}</strong> ready.
          </div>
          
          <label>Number of Rows to Seed</label>
          <input 
            type="number" 
            value={seedRows} 
            onChange={(e) => setSeedRows(Number(e.target.value))}
            min={1}
          />
          
          <button onClick={handleSeed} disabled={loading} style={{ width: '100%', marginBottom: 10 }}>
            {loading ? 'Seeding...' : 'Seed Data'}
          </button>

          <button onClick={resetForm} className="ghost" style={{ width: '100%' }}>
            Create Another Table
          </button>
        </div>
      )}
    </div>
  );
};
