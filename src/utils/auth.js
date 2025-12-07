// Simple localStorage-based auth (replace with real backend in production)
export const signup = (username, password) => {
  const users = JSON.parse(localStorage.getItem('users') || '{}');
  if (users[username]) {
    throw new Error('Username already exists');
  }
  users[username] = { password, history: [] };
  localStorage.setItem('users', JSON.stringify(users));
  localStorage.setItem('currentUser', username);
  return { username };
};

export const login = (username, password) => {
  const users = JSON.parse(localStorage.getItem('users') || '{}');
  const user = users[username];
  if (!user || user.password !== password) {
    throw new Error('Invalid credentials');
  }
  localStorage.setItem('currentUser', username);
  return { username };
};

export const logout = () => {
  localStorage.removeItem('currentUser');
};

export const getCurrentUser = () => {
  return localStorage.getItem('currentUser');
};

export const addToHistory = (username, recommendation) => {
  const users = JSON.parse(localStorage.getItem('users') || '{}');
  if (users[username]) {
    users[username].history = users[username].history || [];
    users[username].history.unshift({
      ...recommendation,
      timestamp: new Date().toISOString()
    });
    // Keep last 50 recommendations
    users[username].history = users[username].history.slice(0, 50);
    localStorage.setItem('users', JSON.stringify(users));
  }
};

export const getHistory = (username) => {
  const users = JSON.parse(localStorage.getItem('users') || '{}');
  return users[username]?.history || [];
};

