
const USERS_KEY = 'driveeaseDemoUsers';
const CURRENT_USER_KEY = 'driveeaseDemoUser';

const getUsers = () => {
  return JSON.parse(localStorage.getItem(USERS_KEY) || '[]');
};

export const getCurrentUser = () => {
  const user = localStorage.getItem(CURRENT_USER_KEY);
  return user ? JSON.parse(user) : null;
};

export const isAuthenticated = () => {
  return Boolean(getCurrentUser());
};

export const registerUser = async (formData) => {
  const users = getUsers();
const USERS_KEY = 'diveaseDemoUsers';
const CURRENT_USER_KEY = 'diveaseDemoUser';

const getUsers = () => {
  return JSON.parse(
    localStorage.getItem(USERS_KEY) || '[]'
  );
};

// Registration
export const registerUser = async (formData) => {
  const users = getUsers();

  const email = formData.email.trim().toLowerCase();

  const existingUser = users.find(
    (user) => user.email === email
  );

  if (existingUser) {
    throw new Error('An account with this email already exists.');
    throw new Error(
      'An account with this email already exists.'
    );
  }

  const newUser = {
    name: formData.name.trim(),
    email,
    phone: formData.phone,
    password: formData.password,
    role: 'customer',
    password: formData.password,
    role: 'customer'
  };

  users.push(newUser);

  localStorage.setItem(USERS_KEY, JSON.stringify(users));

  const sessionUser = {
    name: newUser.name,
    email: newUser.email,
    phone: newUser.phone,
    role: newUser.role,
  };

  localStorage.setItem(
    CURRENT_USER_KEY,
    JSON.stringify(sessionUser)
  localStorage.setItem(
    USERS_KEY,
    JSON.stringify(users)
  );

  return {
    success: true,
    message: `Welcome to DriveEase, ${newUser.name}!`,
    user: sessionUser,
  };
};

export const loginUser = async (formData) => {
  const users = getUsers();
  const email = formData.email.trim().toLowerCase();

  const user = users.find(
    (user) =>
      user.email === email &&
      user.password === formData.password
    message: 'Demo account created successfully.'
  };
};

// Login
export const loginUser = async (formData) => {
  const users = getUsers();

  const email = formData.email.trim().toLowerCase();

  const user = users.find(
    (item) =>
      item.email === email &&
      item.password === formData.password
  );

  if (!user) {
    throw new Error('Invalid email or password.');
  }

  const sessionUser = {
    name: user.name,
    email: user.email,
    phone: user.phone,
    role: user.role || 'customer',
  const safeUser = {
    name: user.name,
    email: user.email,
    role: user.role
  };

  localStorage.setItem(
    CURRENT_USER_KEY,
    JSON.stringify(sessionUser)
    JSON.stringify(safeUser)
  );

  return {
    success: true,
    message: `Welcome back, ${user.name}!`,
    user: sessionUser,
  };
};

    user: safeUser
  };
};

// Logout
export const logoutUser = () => {
  localStorage.removeItem(CURRENT_USER_KEY);

  return {
    success: true,
    message: 'You have logged out successfully.',
  };
};
    message: 'Logged out successfully.'
  };
};
