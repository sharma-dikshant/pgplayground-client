import axios from 'axios';

const API_BASE_URL = import.meta.env.VITE_API_BASE_URL || 'http://localhost:3001';
const SESSION_KEY = 'user_id';

// Create Axios Instance
const api = axios.create({
  baseURL: API_BASE_URL,
});

// Request Interceptor to inject X-Session header
api.interceptors.request.use((config) => {
  const userId = localStorage.getItem(SESSION_KEY);
  if (userId) {
    config.headers['X-Session'] = userId;
  }
  return config;
});

// Types
interface CreateTableSchema {
  name: string;
  datatype: string;
}

interface CreateTablePayload {
  tableName: string;
  schema: CreateTableSchema[];
}

interface SeedTablePayload {
  tableName: string;
  rows: number;
}

export interface TableInfo {
  name: string;
  datatype: string;
}

// API Functions

// 1. Create user session
export const createUserSession = async (): Promise<string | null> => {
  let userId = localStorage.getItem(SESSION_KEY);
  if (userId) return userId;

  try {
    const response = await api.post('/users', {}, {
      headers: { 'X-Session': '' } // Explicitly empty as per requirement if new
    });

    const newUserId = response.data?.id || response.data; 
    
    if (newUserId && typeof newUserId === 'string') {
        localStorage.setItem(SESSION_KEY, newUserId);
        return newUserId;
    }
    console.error("Invalid session response", response.data);
    return null;
  } catch (error) {
    console.error("Failed to create session", error);
    return null;
  }
};

// Delete session
export const deleteSession = async () => {
  try {
     // await api.delete('/users'); // Commented out to adhere to strict endpoint list
  } catch (e) { console.error(e); }
  
  localStorage.removeItem(SESSION_KEY);
  window.location.reload();
};

// 2. Create table
export const createTable = async (payload: CreateTablePayload) => {
  return api.post('/tables', payload);
};

// 3. Seed table
export const seedTable = async (payload: SeedTablePayload) => {
  return api.post('/tables/seeds', payload);
};

// 4. Get all user tables
export const getUserTables = async (): Promise<string[]> => {
  // Returns list of table names presumably.
  const response = await api.get('/tables/users');
  const data = response.data;
  
  // Handle both string[] and object[] responses
  if (Array.isArray(data)) {
    return data.map(item => 
      typeof item === 'string' ? item : (item.table_name || item.name || String(item))
    );
  }
  
  return [];
};

// 5. Describe table
export const describeTable = async (tableName: string): Promise<TableInfo[]> => {
  const response = await api.get(`/tables/describe/${tableName}`);
  const data = response.data;
  
  // Transform API response to match our TableInfo interface
  if (Array.isArray(data)) {
    return data.map(col => ({
      name: col.column_name || col.name,
      datatype: col.data_type || col.datatype
    }));
  }
  
  return [];
};

// 6. Execute query
export const executeQuery = async (query: string) => {
  return api.post('/query', { query });
};

export default api;
