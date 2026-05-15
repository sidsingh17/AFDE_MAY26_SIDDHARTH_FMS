import api from '../api'

export const feedbackService = {
  getAll: (skip = 0, limit = 100) =>
    api.get('/feedback', { params: { skip, limit } }).then((r) => r.data),

  getById: (id) =>
    api.get(`/feedback/${id}`).then((r) => r.data),

  create: (data) =>
    api.post('/feedback', data).then((r) => r.data),

  update: (id, data) =>
    api.put(`/feedback/${id}`, data).then((r) => r.data),

  delete: (id) =>
    api.delete(`/feedback/${id}`),

  search: (params) =>
    api.get('/feedback/search', { params }).then((r) => r.data),

  getStats: () =>
    api.get('/feedback/stats').then((r) => r.data),
}
