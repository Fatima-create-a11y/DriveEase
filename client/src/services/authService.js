// This is a temporary frontend-only service. It simulates account creation and
// login using browser localStorage.
// It does NOT provide secure, real authentication. Real authentication will be
// implemented later through the backend.

const USERS_KEY = 'driveeaseDemoUsers';

const getUsers = () => {
  return JSON.parse(localStorage.getItem(USERS_KEY) || '[]');
};

export const registerUser = async (formData) => {
  const users = getUsers();
  const email = formData.email.trim().toLowerCase();
  const existingUser = users.find(
    (user) => user.email === email
  );
  if (existingUser) {
    throw new Error('An account with this email already exists.');
  }
  const newUser = {
    name: formData.name.trim(),
    email: email,
    password: formData.password,
  };
  users.push(newUser);
  localStorage.setItem(USERS_KEY, JSON.stringify(users));
  return {
    success: true,
    message: 'Demo account created successfully.'
  };
};

export const loginUser = async (formData) => {
  const users = getUsers();
  const email = formData.email.trim().toLowerCase();
  const user = users.find(
    (user) => user.email === email && user.password === formData.password
  );
  if (!user) {
    throw new Error('Invalid email or password.');
  }
  localStorage.setItem('driveeaseDemoUser', JSON.stringify({
    name: user.name,
    email: user.email
  }));
  return {
    success: true,
    message: `Welcome back, ${user.name}!`
  };
};

export const logoutUser = () => {
  localStorage.removeItem('driveeaseDemoUser');
  return {
    success: true,
    message: 'You have logged out successfully.'
  };
};