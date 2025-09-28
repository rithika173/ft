// src/services/workouts.js

const API_URL = 'http://localhost:4000/api/workouts';

// Helper for authenticated fetch requests
async function authFetch(url, options = {}) {
  const token = localStorage.getItem('ft_jwt');
  const headers = {
    'Content-Type': 'application/json',
    ...(token ? { Authorization: `Bearer ${token}` } : {}),
    ...options.headers,
  };

  const response = await fetch(`${API_URL}${url}`, { ...options, headers });
  
  if (!response.ok) {
    if (response.status === 401) {
      localStorage.removeItem('ft_jwt');
      localStorage.removeItem('ft_user');
    }
    const error = await response.json();
    throw new Error(error.error || 'Request failed');
  }
  
  if (response.status === 204) return null; // No content for DELETE
  return response.json();
}

// Get all workouts
export async function getWorkouts() {
  return authFetch('/');
}

// Create workout
export async function createWorkout(workout) {
  return authFetch('/', {
    method: 'POST',
    body: JSON.stringify(workout),
  });
}

// Update workout
export async function updateWorkout(id, workout) {
  return authFetch(`/${id}`, {
    method: 'PUT',
    body: JSON.stringify(workout),
  });
}

// Delete workout
export async function deleteWorkout(id) {
  return authFetch(`/${id}`, {
    method: 'DELETE',
  });
}
