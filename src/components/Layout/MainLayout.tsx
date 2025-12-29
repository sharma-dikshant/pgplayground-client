import React, { useState } from 'react';
import { CreateTable } from '../Sections/CreateTable';
import { DescribeTable } from '../Sections/DescribeTable';
import { QueryEditor } from '../Sections/QueryEditor';
import { ResultPanel } from '../Sections/ResultPanel';
import { SessionControl } from '../Session/SessionControl';
import { BugReportModal } from '../BugReport/BugReportModal';
import { CollapsibleSection } from './CollapsibleSection';
import { MessageSquareWarning, Database, List, Code, Terminal } from 'lucide-react';
import { executeQuery } from '../../services/api';

interface MainLayoutProps {
  userId: string;
}

export const MainLayout: React.FC<MainLayoutProps> = ({ userId }) => {
  const [isBugModalOpen, setIsBugModalOpen] = useState(false);
  const [queryResults, setQueryResults] = useState<any[] | null>(null);
  const [queryError, setQueryError] = useState<string | null>(null);
  const [isExecuting, setIsExecuting] = useState(false);

  const handleExecuteQuery = async (query: string) => {
    setIsExecuting(true);
    setQueryResults(null);
    setQueryError(null);
    try {
      const response = await executeQuery(query);
      
      if (Array.isArray(response.data)) {
         setQueryResults(response.data);
      } else if (response.data && Array.isArray(response.data.rows)) {
         setQueryResults(response.data.rows);
      } else {
         setQueryResults(response.data);
      }
      
    } catch (err: any) {
      console.error("Query Execution Failed", err);
      const msg = err.response?.data?.message || err.response?.data?.error || err.message || "Unknown Error";
      setQueryError(msg);
    } finally {
      setIsExecuting(false);
    }
  };

  return (
    <div className="layout-root">
      <header className="app-header">
        <div className="logo">Postgres Playground</div>
        <SessionControl userId={userId} />
      </header>

      <div className="main-content">
        <div className="grid-layout">
          {/* Left Column */}
          <div className="grid-column left-column">
            <CollapsibleSection title="Create Table" icon={<Database size={16} />}>
              <CreateTable />
            </CollapsibleSection>
            
            <CollapsibleSection title="Describe Table" icon={<List size={16} />}>
              <DescribeTable />
            </CollapsibleSection>
          </div>

          {/* Right Column */}
          <div className="grid-column right-column">
            <CollapsibleSection title="Query Editor" icon={<Code size={16} />}>
              <QueryEditor onExecute={handleExecuteQuery} isExecuting={isExecuting} />
            </CollapsibleSection>
            
            <CollapsibleSection title="Result Panel" icon={<Terminal size={16} />}>
              <ResultPanel results={queryResults} error={queryError} />
            </CollapsibleSection>
          </div>
        </div>
      </div>

      <footer className="app-footer">
        <button className="bug-report-btn" onClick={() => setIsBugModalOpen(true)}>
          <MessageSquareWarning size={16} /> Report Bug
        </button>
      </footer>
      
      {isBugModalOpen && <BugReportModal onClose={() => setIsBugModalOpen(false)} />}
    </div>
  );
};
