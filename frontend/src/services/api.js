import axios from 'axios';

const BASE_URL = import.meta.env.VITE_API_BASE_URL || '';

const apiClient = axios.create({
  baseURL: BASE_URL,
  timeout: 45000,
  headers: {
    'Content-Type': 'application/json'
  }
});

export function extractApiError(error) {
  if (error.response && error.response.data) {
    const data = error.response.data;
    return {
      status: error.response.status,
      code: data.code || 'API_ERROR',
      message: data.message || 'An unexpected server error occurred.',
      demoAvailable: Boolean(data.demoAvailable),
      fieldErrors: data.fieldErrors || null
    };
  }
  if (error.request) {
    return {
      status: 0,
      code: 'NETWORK_ERROR',
      message: 'Unable to reach the BriefReady backend server. Make sure the Express server is running.',
      demoAvailable: false,
      fieldErrors: null
    };
  }
  return {
    status: 0,
    code: 'CLIENT_ERROR',
    message: error.message || 'Request failed.',
    demoAvailable: false,
    fieldErrors: null
  };
}

export const briefReadyApi = {
  async getHealth() {
    const res = await apiClient.get('/api/health');
    return res.data;
  },

  async analyseRequest(projectRequest) {
    const res = await apiClient.post('/api/analysis', { projectRequest });
    return res.data;
  },

  async analyseDemo(projectRequest) {
    const res = await apiClient.post('/api/analysis/demo', { projectRequest });
    return res.data;
  },

  async listProjects() {
    const res = await apiClient.get('/api/projects');
    return res.data;
  },

  async getProject(id) {
    const res = await apiClient.get(`/api/projects/${id}`);
    return res.data;
  },

  async createProject(payload) {
    const res = await apiClient.post('/api/projects', payload);
    return res.data;
  },

  async updateProject(id, payload) {
    const res = await apiClient.put(`/api/projects/${id}`, payload);
    return res.data;
  },

  async deleteProject(id) {
    await apiClient.delete(`/api/projects/${id}`);
  }
};
