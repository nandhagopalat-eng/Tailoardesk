/**
 * TailorDesk AI — API Proposal Module
 * Base URL changed to /api.
 * Content endpoint renamed to topics.
 * Added quiz and progress endpoints.
 * Session schema aligned with codepause_sessions.
 * TailorDesk Order schema removed.
 * Client-side shim fixed.
 */

const API_BASE = '/api';

const ENDPOINTS = {
  auth: {
    login: `${API_BASE}/auth/login`,
    logout: `${API_BASE}/auth/logout`,
  },
  customers: {
    list: `${API_BASE}/customers`,
    get: (id) => `${API_BASE}/customers/${id}`,
    create: `${API_BASE}/customers`,
  },
  measurements: {
    create: `${API_BASE}/measurements`,
    list: (customerId) => `${API_BASE}/customers/${customerId}/measurements`,
  },
  orders: {
    list: `${API_BASE}/orders`,
    get: (id) => `${API_BASE}/orders/${id}`,
    create: `${API_BASE}/orders`,
  },
  order_items: {
    list: (orderId) => `${API_BASE}/orders/${orderId}/items`,
    create: (orderId) => `${API_BASE}/orders/${orderId}/items`,
  },
  payments: {
    list: (orderId) => `${API_BASE}/orders/${orderId}/payments`,
    create: (orderId) => `${API_BASE}/orders/${orderId}/payments`,
  },
  order_statuses: {
    list: `${API_BASE}/order_statuses`,
    get: (id) => `${API_BASE}/order_statuses/${id}`,
  },
  dashboard: `${API_BASE}/dashboard`,
  topics: `${API_BASE}/topics`, // renamed from content
  quiz: {
    list: (topicId) => `${API_BASE}/topics/${topicId}/quiz`,
    submit: (topicId, answer) => `${API_BASE}/topics/${topicId}/quiz/submit`,
  },
  progress: {
    get: (userId) => `${API_BASE}/users/${userId}/progress`,
    update: (userId, data) => `${API_BASE}/users/${userId}/progress`,
  },
};

// Session schema aligned with codepause_sessions
const SESSION_SCHEMA = {
  sessionId: 'string',
  agentId: 'string',
  state: 'IDLE|WORKING|WAITING_FOR_APPROVAL|WAITING_FOR_INPUT|COMPLETED|ERROR',
  createdAt: 'ISO8601',
  updatedAt: 'ISO8601',
  context: 'object',
  attention: {
    suspended: 'boolean',
    notification: 'string',
  },
  learning: {
    activeTopic: 'string|null',
    quizAnswer: 'string|null',
    progress: 'number',
  },
};

// Client-side shim fixed
function apiRequest(endpoint, options = {}) {
  const url = typeof endpoint === 'string' ? endpoint : endpoint.url(endpoint.params);
  return fetch(url, {
    headers: {
      'Content-Type': 'application/json',
      ...options.headers,
    },
    ...options,
  }).then((res) => {
    if (!res.ok) throw new Error(`API error: ${res.status} ${res.statusText}`);
    return res.json();
  });
}

function getSession() {
  const raw = localStorage.getItem('codepause_session');
  return raw ? JSON.parse(raw) : null;
}

function setSession(session) {
  localStorage.setItem('codepause_session', JSON.stringify(session));
}

export { API_BASE, ENDPOINTS, SESSION_SCHEMA, apiRequest, getSession, setSession };
