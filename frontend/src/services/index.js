import api from './api';

export const authService = {
    login: async (email, password) => {
        const response = await api.post('/auth/login', { email, password });
        return response.data;
    },

    register: async (email, password, role) => {
        const response = await api.post('/auth/register', { email, password, role });
        return response.data;
    },

    getMe: async () => {
        const response = await api.get('/auth/me');
        return response.data;
    },

    logout: async () => {
        localStorage.removeItem('token');
        localStorage.removeItem('user');
    }
};

export const studentService = {
    getProfile: async () => {
        const response = await api.get('/students/profile');
        return response.data;
    },

    updateProfile: async (data) => {
        const response = await api.put('/students/profile', data);
        return response.data;
    },

    uploadResume: async (file) => {
        const formData = new FormData();
        formData.append('resume', file);
        const response = await api.post('/students/upload-resume', formData, {
            headers: { 'Content-Type': 'multipart/form-data' }
        });
        return response.data;
    },

    uploadPhoto: async (file) => {
        const formData = new FormData();
        formData.append('photo', file);
        const response = await api.post('/students/upload-photo', formData, {
            headers: { 'Content-Type': 'multipart/form-data' }
        });
        return response.data;
    },

    getJobs: async (filters = {}) => {
        const response = await api.get('/students/jobs', { params: filters });
        return response.data;
    },

    getJobById: async (id) => {
        const response = await api.get(`/students/jobs/${id}`);
        return response.data;
    },

    applyForJob: async (jobId) => {
        const response = await api.post(`/students/apply/${jobId}`);
        return response.data;
    },

    getApplications: async () => {
        const response = await api.get('/students/applications');
        return response.data;
    },

    getInterviews: async () => {
        const response = await api.get('/students/interviews');
        return response.data;
    }
};

export const recruiterService = {
    getProfile: async () => {
        const response = await api.get('/recruiters/profile');
        return response.data;
    },

    updateProfile: async (data) => {
        const response = await api.put('/recruiters/profile', data);
        return response.data;
    },

    createJob: async (data) => {
        const response = await api.post('/recruiters/jobs', data);
        return response.data;
    },

    getJobs: async () => {
        const response = await api.get('/recruiters/jobs');
        return response.data;
    },

    updateJob: async (id, data) => {
        const response = await api.put(`/recruiters/jobs/${id}`, data);
        return response.data;
    },

    deleteJob: async (id) => {
        const response = await api.delete(`/recruiters/jobs/${id}`);
        return response.data;
    },

    getJobApplications: async (jobId) => {
        const response = await api.get(`/recruiters/jobs/${jobId}/applications`);
        return response.data;
    },

    updateApplicationStatus: async (applicationId, status) => {
        const response = await api.put(`/recruiters/applications/${applicationId}/status`, { status });
        return response.data;
    },

    scheduleInterview: async (data) => {
        const response = await api.post('/recruiters/interviews', data);
        return response.data;
    }
};

export const adminService = {
    getStats: async () => {
        const response = await api.get('/admin/stats');
        return response.data;
    },

    getPendingStudents: async () => {
        const response = await api.get('/admin/students');
        return response.data;
    },

    approveStudent: async (id, isApproved) => {
        const response = await api.put(`/admin/students/${id}/approve`, { is_approved: isApproved });
        return response.data;
    },

    getPendingRecruiters: async () => {
        const response = await api.get('/admin/recruiters');
        return response.data;
    },

    verifyRecruiter: async (id, isVerified) => {
        const response = await api.put(`/admin/recruiters/${id}/verify`, { is_verified: isVerified });
        return response.data;
    },

    getPendingJobs: async () => {
        const response = await api.get('/admin/jobs');
        return response.data;
    },

    approveJob: async (id, status) => {
        const response = await api.put(`/admin/jobs/${id}/approve`, { status });
        return response.data;
    },

    createPlacement: async (data) => {
        const response = await api.post('/admin/placements', data);
        return response.data;
    },

    getPlacements: async (filters = {}) => {
        const response = await api.get('/admin/placements', { params: filters });
        return response.data;
    }
};

export const publicService = {
    getPlacementGallery: async (filters = {}) => {
        const response = await api.get('/public/placement-gallery', { params: filters });
        return response.data;
    },

    getPlacementsByYear: async (year) => {
        const response = await api.get(`/public/placements/${year}`);
        return response.data;
    },

    getPlacementYears: async () => {
        const response = await api.get('/public/placement-years');
        return response.data;
    }
};
