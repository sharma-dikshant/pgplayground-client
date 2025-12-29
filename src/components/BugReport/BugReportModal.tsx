import React, { useState } from 'react';
import { X } from 'lucide-react';

interface BugReportModalProps {
  onClose: () => void;
}

export const BugReportModal: React.FC<BugReportModalProps> = ({ onClose }) => {
  const [description, setDescription] = useState('');

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    console.log("Reporting bug:", description);
    alert("Bug reported successfully (Mock).");
    onClose();
  };

  return (
    <div className="modal-overlay">
      <div className="modal-content">
        <div className="modal-header">
          <h3>Report a Bug</h3>
          <button className="close-btn" onClick={onClose}><X size={16}/></button>
        </div>
        <form onSubmit={handleSubmit}>
          <textarea 
            placeholder="Describe the bug..." 
            rows={5} 
            value={description}
            onChange={(e) => setDescription(e.target.value)}
            required
          />
          <div className="modal-actions">
            <button type="button" onClick={onClose} style={{ background: '#555' }}>Cancel</button>
            <button type="submit">Report</button>
          </div>
        </form>
      </div>
    </div>
  );
};
