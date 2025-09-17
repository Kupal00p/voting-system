import api from './apiConfig';

// Authentication Services
export const authService = {
  login: async (credentials) => {
    try {
      const response = await api.post('/login', credentials);
      if (response.data.token) {
        localStorage.setItem('token', response.data.token);
      }
      return response.data;
    } catch (error) {
      throw error.response ? error.response.data : error.message;
    }
  },

  register: async (userData) => {
    try {
      const response = await api.post('/register', userData);
      return response.data;
    } catch (error) {
      throw error.response ? error.response.data : error.message;
    }
  },

  logout: () => {
    localStorage.removeItem('token');
  }
};

// Candidate Services
export const candidateService = {
  fetchAllCandidates: async () => {
    try {
      const response = await api.get('/candidates');
      return response.data;
    } catch (error) {
      throw error.response ? error.response.data : error.message;
    }
  },

  fetchCandidateById: async (id) => {
    try {
      const response = await api.get(`/candidates/${id}`);
      return response.data;
    } catch (error) {
      throw error.response ? error.response.data : error.message;
    }
  },

  submitVote: async (voteData) => {
    try {
      const response = await api.post('/vote', voteData);
      return response.data;
    } catch (error) {
      throw error.response ? error.response.data : error.message;
    }
  }
};

// Election Services
export const electionService = {
  fetchCurrentElection: async () => {
    try {
      const response = await api.get('/elections/current');
      return response.data;
    } catch (error) {
      throw error.response ? error.response.data : error.message;
    }
  },

  fetchElectionResults: async (electionId) => {
    try {
      const response = await api.get(`/elections/${electionId}/results`);
      return response.data;
    } catch (error) {
      throw error.response ? error.response.data : error.message;
    }
  }
};

// User Profile Services
export const userService = {
  fetchProfile: async () => {
    try {
      const response = await api.get('/user/profile');
      return response.data;
    } catch (error) {
      throw error.response ? error.response.data : error.message;
    }
  },

  updateProfile: async (profileData) => {
    try {
      const response = await api.put('/user/profile', profileData);
      return response.data;
    } catch (error) {
      throw error.response ? error.response.data : error.message;
    }
  },

  checkVoteStatus: async (electionId) => {
    try {
      const response = await api.get(`/user/vote-status/${electionId}`);
      return response.data;
    } catch (error) {
      throw error.response ? error.response.data : error.message;
    }
  }
};

// Example usage in components:
/*
import { authService, candidateService, electionService, userService } from '../services/apiService';

// Login
const handleLogin = async (credentials) => {
  try {
    const response = await authService.login({
      email: credentials.email,
      password: credentials.password
    });
    // Handle successful login
  } catch (error) {
    // Handle login error
  }
};

// Fetch candidates
const loadCandidates = async () => {
  try {
    const candidates = await candidateService.fetchAllCandidates();
    // Update state with candidates
  } catch (error) {
    // Handle error
  }
};
*/