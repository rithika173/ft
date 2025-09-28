// src/services/auth.js

const TOKEN_KEY = 'ft_jwt';
const USER_KEY = 'ft_user';
const API_URL = 'http://localhost:4000/api/auth';

// Get JWT token from localStorage
export function getToken() {
  return localStorage.getItem(TOKEN_KEY);
}

// Get current logged-in user from localStorage
export function getCurrentUser() {
  const raw = localStorage.getItem(USER_KEY);
  try {
    return raw ? JSON.parse(raw) : null;
  } catch {
    return null;
  }
}

// Check if user is authenticated
export function isAuthenticated() {
  return Boolean(getToken());
}

// Logout user
export function logout() {
  localStorage.removeItem(TOKEN_KEY);
  localStorage.removeItem(USER_KEY);
}

// Signup using backend API
export async function signup({ name, email, password, height, weight }) {
  console.log('Signup request:', { name, email, password, height, weight });
  console.log('API URL:', `${API_URL}/signup`);
  
  const response = await fetch(`${API_URL}/signup`, {
    method: 'POST',
    headers: { 'Content-Type': 'application/json' },
    body: JSON.stringify({ name, email, password, height, weight }),
  });

  console.log('Response status:', response.status);
  const data = await response.json();
  console.log('Response data:', data);

  if (!response.ok) {
    throw new Error(data.message || 'Signup failed');
  }

  localStorage.setItem(TOKEN_KEY, data.token);
  localStorage.setItem(USER_KEY, JSON.stringify(data.user));
  console.log('Stored user data from signup:', data.user);
  return data;
}

// Login using backend API
export async function login({ email, password }) {
  console.log('Login request:', { email, password });
  console.log('API URL:', `${API_URL}/login`);
  
  const response = await fetch(`${API_URL}/login`, {
    method: 'POST',
    headers: { 'Content-Type': 'application/json' },
    body: JSON.stringify({ email, password }),
  });

  console.log('Response status:', response.status);
  const data = await response.json();
  console.log('Response data:', data);

  if (!response.ok) {
    throw new Error(data.message || 'Login failed');
  }

  localStorage.setItem(TOKEN_KEY, data.token);
  localStorage.setItem(USER_KEY, JSON.stringify(data.user));
  console.log('Stored user data from login:', data.user);
  return data;
}

// Get current user from backend
export async function getCurrentUserFromAPI() {
  const token = getToken();
  if (!token) return null;

  const response = await fetch(`${API_URL}/me`, {
    headers: { 'Authorization': `Bearer ${token}` },
  });

  if (!response.ok) {
    logout(); // Clear invalid token
    return null;
  }

  const data = await response.json();
  localStorage.setItem(USER_KEY, JSON.stringify(data.user));
  return data.user;
}

// Helper for authenticated fetch requests
export async function authFetch(url, options = {}) {
  const token = getToken();
  const headers = {
    'Content-Type': 'application/json',
    ...(token ? { Authorization: `Bearer ${token}` } : {}),
    ...options.headers,
  };

  const response = await fetch(`http://localhost:4000${url}`, { ...options, headers });
  const data = await response.json();
  
  if (!response.ok) {
    if (response.status === 401) {
      logout(); // Clear invalid token
    }
    throw new Error(data.message || 'Request failed');
  }
  
  return data;
}
