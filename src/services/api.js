const TOKEN_KEY = 'bhogapuram_solar_token';

export function getStoredToken() {
  return localStorage.getItem(TOKEN_KEY);
}

export function setStoredToken(token) {
  if (token) {
    localStorage.setItem(TOKEN_KEY, token);
  } else {
    localStorage.removeItem(TOKEN_KEY);
  }
}

async function request(path, options = {}) {
  const token = getStoredToken();
  const headers = { ...(options.headers || {}) };

  if (!(options.body instanceof FormData) && !headers['Content-Type']) {
    headers['Content-Type'] = 'application/json';
  }
  if (token) {
    headers.Authorization = `Bearer ${token}`;
  }

  const response = await fetch(`/api${path}`, {
    ...options,
    headers,
  });

  const data = await response.json().catch(() => ({}));
  if (!response.ok) {
    throw new Error(data.error || `Request failed (${response.status})`);
  }
  return data;
}

export const authApi = {
  login: (payload) => request('/auth/login', { method: 'POST', body: JSON.stringify(payload) }),
  register: (payload) => request('/auth/register', { method: 'POST', body: JSON.stringify(payload) }),
  me: () => request('/auth/me'),
};

export const dashboardApi = {
  summary: (includeDemo = true) => request(`/dashboard/summary?includeDemo=${includeDemo}`),
  loadDemo: () => request('/dashboard/demo/load', { method: 'POST' }),
  clearDemo: () => request('/dashboard/demo/clear', { method: 'DELETE' }),
};

export const surveyApi = {
  list: (params = {}) => {
    const query = new URLSearchParams(
      Object.entries(params).filter(([, value]) => value !== undefined && value !== '')
    ).toString();
    return request(`/surveys${query ? `?${query}` : ''}`);
  },
  submit: (payload) => request('/surveys', { method: 'POST', body: JSON.stringify(payload) }),
  remove: (id) => request(`/surveys/${id}`, { method: 'DELETE' }),
};

export const lightApi = {
  list: () => request('/lights'),
  create: (payload) => request('/lights', { method: 'POST', body: JSON.stringify(payload) }),
  update: (id, payload) => request(`/lights/${id}`, { method: 'PUT', body: JSON.stringify(payload) }),
  remove: (id) => request(`/lights/${id}`, { method: 'DELETE' }),
};

export const complaintApi = {
  list: () => request('/complaints'),
  submit: (formData) => request('/complaints', { method: 'POST', body: formData }),
  update: (id, payload) => request(`/complaints/${id}`, { method: 'PUT', body: JSON.stringify(payload) }),
  remove: (id) => request(`/complaints/${id}`, { method: 'DELETE' }),
};

export const locationApi = {
  list: () => request('/locations'),
  create: (payload) => request('/locations', { method: 'POST', body: JSON.stringify(payload) }),
  update: (id, payload) => request(`/locations/${id}`, { method: 'PUT', body: JSON.stringify(payload) }),
  remove: (id) => request(`/locations/${id}`, { method: 'DELETE' }),
};

export const activityApi = {
  list: () => request('/activities'),
  create: (payload) => request('/activities', { method: 'POST', body: JSON.stringify(payload) }),
  update: (id, payload) => request(`/activities/${id}`, { method: 'PUT', body: JSON.stringify(payload) }),
  remove: (id) => request(`/activities/${id}`, { method: 'DELETE' }),
};

export const contactApi = {
  send: (payload) => request('/contact', { method: 'POST', body: JSON.stringify(payload) }),
  list: () => request('/contact'),
};
