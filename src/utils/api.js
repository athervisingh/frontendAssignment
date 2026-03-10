// students-table/src/utils/api.js
// Centralized API calls to the NestJS backend
//
// HOW TO SWITCH:
// In StudentsContext.jsx, set USE_BACKEND = true
// and make sure VITE_API_URL is set in your .env file

const BASE_URL = import.meta.env.VITE_API_URL || 'http://localhost:3001/api';

async function request(path, options = {}) {
  const res = await fetch(`${BASE_URL}${path}`, {
    headers: { 'Content-Type': 'application/json' },
    ...options,
  });

  const data = await res.json();

  if (!res.ok) {
    // Throw the error message from NestJS (e.g. validation errors, conflicts)
    throw new Error(data.message || 'Something went wrong');
  }

  return data;
}

export const studentsApi = {
  /** GET /api/students?search= */
  getAll: (search = '') =>
    request(`/students${search ? `?search=${encodeURIComponent(search)}` : ''}`),

  /** GET /api/students/:id */
  getOne: (id) => request(`/students/${id}`),

  /** POST /api/students */
  create: (body) =>
    request('/students', { method: 'POST', body: JSON.stringify(body) }),

  /** PATCH /api/students/:id */
  update: (id, body) =>
    request(`/students/${id}`, { method: 'PATCH', body: JSON.stringify(body) }),

  /** DELETE /api/students/:id */
  remove: (id) => request(`/students/${id}`, { method: 'DELETE' }),
};
