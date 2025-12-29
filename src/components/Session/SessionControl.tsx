import React from 'react';
import { deleteSession } from '../../services/api';
import { Trash2 } from 'lucide-react';

export const SessionControl: React.FC<{ userId: string }> = ({ userId }) => {
  return (
    <div className="session-control">
      <span className="user-id">User: {userId}</span>
      <button onClick={deleteSession} className="delete-btn" title="Delete Session">
        <Trash2 size={16} /> Delete Session
      </button>
    </div>
  );
};
